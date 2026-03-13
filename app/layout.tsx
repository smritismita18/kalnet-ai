import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KALNET AI — Study Topic Explainer",
  description: "Instantly understand any study topic with AI-powered explanations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
