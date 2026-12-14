import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nisha Nagendra Chendke | AI & Data Science · Full-Stack Portfolio",
  description:
    "Interactive full-stack & AI engineering portfolio of Nisha Nagendra Chendke — featuring Weather Explorer integration, AI Music Recommender, Power BI competency analytics, and recruiter AI assistant.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-white text-black selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
