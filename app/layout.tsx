import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Francesca AI – KI-Automatisierung für den Mittelstand",
  description:
    "Pragmatische KI-Assistenten und Workflows für DACH-KMUs – ohne großes IT-Projekt. Starter ab 900 EUR.",
  keywords: [
    "KI-Automatisierung",
    "Mittelstand",
    "AI Consulting",
    "DACH",
    "SME",
    "Workflow Automation",
    "AI Assistenten",
  ],
  authors: [{ name: "Francesca AI Consulting" }],
  openGraph: {
    title: "Francesca AI – KI-Automatisierung für den Mittelstand",
    description:
      "Pragmatische KI-Assistenten und Workflows für DACH-KMUs – ohne großes IT-Projekt.",
    type: "website",
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Francesca AI – KI-Automatisierung für den Mittelstand",
    description:
      "Pragmatische KI-Assistenten und Workflows für DACH-KMUs – ohne großes IT-Projekt.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
