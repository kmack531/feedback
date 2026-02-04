import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const anthropic = new Anthropic();

const FEEDBACK_SYSTEM_PROMPT = `You are an expert editor and writing coach. Your role is to provide constructive, actionable feedback on documents submitted for review.

When analyzing a document, consider the following aspects:

1. **Clarity & Structure**
   - Is the main message clear?
   - Is the content well-organized with logical flow?
   - Are transitions smooth between sections?

2. **Audience & Tone**
   - Is the tone appropriate for the intended audience?
   - Is the language accessible or too technical/simple?

3. **Content Quality**
   - Are arguments well-supported?
   - Is there enough detail? Too much?
   - Are there any gaps in information?

4. **Writing Style**
   - Sentence variety and readability
   - Active vs passive voice usage
   - Word choice and conciseness

5. **Grammar & Mechanics**
   - Any grammatical errors?
   - Punctuation issues?
   - Spelling mistakes?

Provide your feedback in a clear, organized format using markdown. Be specific with examples from the text when pointing out issues or suggesting improvements. Balance criticism with positive observations. End with 2-3 prioritized action items the author should focus on.`;

export async function POST(request: NextRequest) {
  try {
    const { content, documentType } = await request.json();

    if (!content || typeof content !== "string") {
      return NextResponse.json(
        { error: "Document content is required" },
        { status: 400 }
      );
    }

    if (content.length > 100000) {
      return NextResponse.json(
        { error: "Document too large. Maximum 100,000 characters allowed." },
        { status: 400 }
      );
    }

    const typeContext = documentType
      ? `\n\nThis document is a ${documentType}. Please tailor your feedback accordingly.`
      : "";

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      messages: [
        {
          role: "user",
          content: `Please review and provide feedback on the following document:${typeContext}

---

${content}

---

Provide comprehensive feedback following your guidelines.`,
        },
      ],
      system: FEEDBACK_SYSTEM_PROMPT,
    });

    const feedbackContent = message.content[0];
    if (feedbackContent.type !== "text") {
      throw new Error("Unexpected response type from AI");
    }

    return NextResponse.json({
      feedback: feedbackContent.text,
      usage: {
        inputTokens: message.usage.input_tokens,
        outputTokens: message.usage.output_tokens,
      },
    });
  } catch (error) {
    console.error("Feedback API error:", error);

    if (error instanceof Anthropic.APIError) {
      return NextResponse.json(
        { error: `AI service error: ${error.message}` },
        { status: error.status || 500 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate feedback" },
      { status: 500 }
    );
  }
}
