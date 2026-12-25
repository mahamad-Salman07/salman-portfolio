
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Salman | AI & Full Stack Developer",
  description:
    "Explore Salman's developer portfolio, projects, skills and software development journey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
