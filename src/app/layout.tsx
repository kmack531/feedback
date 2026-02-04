import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Document Feedback App",
  description: "Get AI-powered feedback on your documents and share them for review",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
