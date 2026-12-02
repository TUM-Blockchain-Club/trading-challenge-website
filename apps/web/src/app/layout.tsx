import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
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
  keywords: ["trading challenge", "TUM Blockchain Club", "student trading", "simulated trading"],
  openGraph: { title: "TBC Trading Challenge 2027", description: "Read the market. Defend your edge.", type: "website" },
  twitter: { card: "summary", title: "TBC Trading Challenge 2027", description: "Read the market. Defend your edge." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col"><a href="#main-content" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition focus:translate-y-0">Skip to content</a>{children}</body>
    </html>
  );
}
