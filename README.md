# Document Feedback App

A web application that allows team members to upload documents and receive AI-powered feedback on their drafts. After reviewing the AI feedback, users can easily share their document with Kyle via Slack for additional human review.

## Features

- **Document Upload**: Drag-and-drop or paste text content for review
- **Multiple Document Types**: Supports writing samples, marketing content, blog posts, internal product reviews, and more
- **AI-Powered Feedback**: Get instant, comprehensive feedback using Claude AI covering:
  - Clarity and structure
  - Audience and tone
  - Content quality
  - Writing style
  - Grammar and mechanics
- **Slack Integration**: Share documents to a dedicated Slack channel for human feedback from Kyle
- **Dark Mode Support**: Automatic theme detection based on system preferences

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Anthropic API key
- Slack webhook URL (for the feedback channel)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd feedback
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```

4. Edit `.env` and add your API keys:
   ```
   ANTHROPIC_API_KEY=your_anthropic_api_key_here
   SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
   ```

### Running the App

Development mode:
```bash
npm run dev
```

Production build:
```bash
npm run build
npm start
```

The app will be available at [http://localhost:3000](http://localhost:3000)

## Setting Up Slack Integration

1. Go to [Slack API](https://api.slack.com/apps) and create a new app
2. Enable "Incoming Webhooks" for your app
3. Add a new webhook to your feedback channel
4. Copy the webhook URL to your `.env` file

## Usage

1. **Select Document Type**: Choose the category that best describes your document
2. **Submit Content**: Either paste your text directly or upload a file (.txt, .md, .html, .json)
3. **Review AI Feedback**: Read through the comprehensive feedback provided by Claude
4. **Request Human Review**: Optionally click "Share to Slack for Review" to send the document and AI feedback to Kyle for additional input

## Supported File Formats

- Plain text (.txt)
- Markdown (.md, .markdown)
- HTML (.html, .htm)
- JSON (.json)

## Tech Stack

- [Next.js 15](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Anthropic Claude API](https://www.anthropic.com/) - AI feedback
- [react-dropzone](https://react-dropzone.js.org/) - File uploads
- [react-markdown](https://github.com/remarkjs/react-markdown) - Markdown rendering

## License

Private - Internal use only
