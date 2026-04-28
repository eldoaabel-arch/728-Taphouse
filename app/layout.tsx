import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "782 Taphouse",
  description: "Your waterfront local in Port Stanley, Ontario.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-full flex flex-col bg-black">{children}</body>
    </html>
  );
}