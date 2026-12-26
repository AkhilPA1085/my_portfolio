import type { Metadata } from "next";
import { profile } from "@/lib/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  ...(profile.siteUrl ? { metadataBase: new URL(profile.siteUrl) } : {}),
  title: { default: "Akhil P A — Software Engineer", template: "%s | Akhil P A" },
  description: "Frontend software engineer at Pine Labs building payment workflows, scalable React interfaces, and reliable backend systems.",
  keywords: ["Akhil P A", "Software Engineer", "React", "Next.js", "TypeScript", "Fintech", "Frontend Engineer", "Pine Labs"],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Akhil P A",
    title: "Akhil P A — Software Engineer",
    description: "Engineering thoughtful interfaces and reliable systems for payments and commerce.",
  },
  twitter: {
    card: "summary",
    title: "Akhil P A — Software Engineer",
    description: "Frontend engineering, fintech and full-stack projects.",
  },
  icons: { icon: "/icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
