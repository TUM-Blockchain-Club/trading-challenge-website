import type { Metadata } from "next";
import { IBM_Plex_Mono, Montserrat } from "next/font/google";
import { challengeIntro, organizerName } from "@/lib/content";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "TBC Trading Challenge 2027", template: "%s · TBC Trading Challenge 2027" },
  description:
    "Compete with simulated capital, measure performance and risk, and defend your trading strategy live.",
  applicationName: "TBC Trading Challenge 2027",
  keywords: ["trading challenge", organizerName, "student trading", "simulated trading"],
  openGraph: { title: "TBC Trading Challenge 2027", description: challengeIntro, type: "website" },
  twitter: { card: "summary", title: "TBC Trading Challenge 2027", description: challengeIntro },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a href="#main-content" className="fixed top-4 left-4 z-[100] -translate-y-24 rounded-full bg-white px-4 py-3 text-sm font-semibold text-black transition focus:translate-y-0">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
