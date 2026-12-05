import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const anton = localFont({
  src: "../../public/fonts/anton-400.woff2",
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const oswald = localFont({
  src: [
    { path: "../../public/fonts/oswald-300.woff2", weight: "300" },
    { path: "../../public/fonts/oswald-400.woff2", weight: "400" },
    { path: "../../public/fonts/oswald-500.woff2", weight: "500" },
    { path: "../../public/fonts/oswald-600.woff2", weight: "600" },
    { path: "../../public/fonts/oswald-700.woff2", weight: "700" },
  ],
  variable: "--font-oswald",
  display: "swap",
});

const bodoni = localFont({
  src: [
    { path: "../../public/fonts/bodonimoda-400.woff2", weight: "400" },
    { path: "../../public/fonts/bodonimoda-500.woff2", weight: "500" },
  ],
  variable: "--font-bodoni",
  display: "swap",
});

const SITE_URL = "https://karthi2001mca.github.io/Karthik_Portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "KARTHIK BABU — AI Engineer · Data Scientist · Builder",
    template: "%s | Karthik Babu",
  },
  description:
    "Welcome to my world. Cinematic portfolio of Karthik Babu — AI/ML Engineer & Data Scientist. Explore all GitHub projects, case studies, and a live in-browser ML demo.",
  keywords: [
    "Karthik Babu",
    "AI Engineer",
    "Data Scientist",
    "Machine Learning",
    "Computer Vision",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: "Karthik Babu" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "KARTHIK BABU — AI Engineer · Data Scientist",
    description:
      "AI/ML Engineer & Data Scientist. Cinematic portfolio, all GitHub repositories, live ML demo, and interactive project case studies.",
    siteName: "Karthik Babu Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "KARTHIK BABU — AI Engineer · Data Scientist",
    description:
      "AI/ML Engineer & Data Scientist. Live in-browser ML demo and interactive project case studies.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${oswald.variable} ${bodoni.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
