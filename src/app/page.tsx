"use client";

import { useState } from "react";
import DocumentUploader from "@/components/DocumentUploader";
import TextInput from "@/components/TextInput";
import FeedbackDisplay from "@/components/FeedbackDisplay";

type InputMode = "upload" | "paste";
type DocumentType =
  | "writing_sample"
  | "marketing_content"
  | "blog_post"
  | "product_review"
  | "other";

interface DocumentState {
  title: string;
  content: string;
  type: DocumentType;
}

interface FeedbackState {
  feedback: string;
  document: DocumentState;
}

export default function Home() {
  const [inputMode, setInputMode] = useState<InputMode>("paste");
  const [documentType, setDocumentType] = useState<DocumentType>("other");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedbackState, setFeedbackState] = useState<FeedbackState | null>(
    null
  );

  const documentTypeLabels: Record<DocumentType, string> = {
    writing_sample: "Writing Sample",
    marketing_content: "Marketing Content",
    blog_post: "Blog Post",
    product_review: "Internal Product Review",
    other: "Other",
  };

  const handleDocumentSubmit = async (content: string, title: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content,
          documentType: documentTypeLabels[documentType],
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to get feedback");
      }

      const data = await response.json();

      setFeedbackState({
        feedback: data.feedback,
        document: {
          title,
          content,
          type: documentType,
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequestHumanFeedback = async (message: string) => {
    try {
      const response = await fetch("/api/slack", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      return response.ok;
    } catch {
      return false;
    }
  };

  const handleReset = () => {
    setFeedbackState(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Document Feedback
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Get AI-powered feedback on your drafts, then share with Kyle for
            review
          </p>
        </div>

        {feedbackState ? (
          <FeedbackDisplay
            documentTitle={feedbackState.document.title}
            documentContent={feedbackState.document.content}
            feedback={feedbackState.feedback}
            onRequestHumanFeedback={handleRequestHumanFeedback}
            onReset={handleReset}
          />
        ) : (
          <div className="space-y-8">
            {/* Document Type Selection */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                What type of document is this?
              </label>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(documentTypeLabels) as DocumentType[]).map(
                  (type) => (
                    <button
                      key={type}
                      onClick={() => setDocumentType(type)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors
                        ${
                          documentType === type
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                        }`}
                    >
                      {documentTypeLabels[type]}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Input Mode Toggle */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
              <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
                <button
                  onClick={() => setInputMode("paste")}
                  className={`px-6 py-3 text-sm font-medium border-b-2 -mb-px transition-colors
                    ${
                      inputMode === "paste"
                        ? "border-blue-500 text-blue-600 dark:text-blue-400"
                        : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                    }`}
                >
                  Paste Text
                </button>
                <button
                  onClick={() => setInputMode("upload")}
                  className={`px-6 py-3 text-sm font-medium border-b-2 -mb-px transition-colors
                    ${
                      inputMode === "upload"
                        ? "border-blue-500 text-blue-600 dark:text-blue-400"
                        : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                    }`}
                >
                  Upload File
                </button>
              </div>

              {inputMode === "paste" ? (
                <TextInput
                  onSubmit={handleDocumentSubmit}
                  isLoading={isLoading}
                />
              ) : (
                <div className="space-y-4">
                  <DocumentUploader
                    onDocumentUpload={handleDocumentSubmit}
                    isLoading={isLoading}
                  />
                  {isLoading && (
                    <div className="flex items-center justify-center gap-3 py-4">
                      <svg
                        className="animate-spin h-5 w-5 text-blue-500"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span className="text-gray-600 dark:text-gray-400">
                        Analyzing your document...
                      </span>
                    </div>
                  )}
                </div>
              )}

              {error && (
                <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-sm text-red-700 dark:text-red-400">
                    {error}
                  </p>
                </div>
              )}
            </div>

            {/* Info Section */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-100 dark:border-blue-800">
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                How it works
              </h3>
              <ol className="text-sm text-blue-800 dark:text-blue-200 space-y-2 list-decimal list-inside">
                <li>Select the type of document you&apos;re submitting</li>
                <li>Paste your content or upload a file</li>
                <li>Get instant AI-powered feedback on your draft</li>
                <li>
                  Optionally share with Kyle via Slack for additional human
                  feedback
                </li>
              </ol>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
