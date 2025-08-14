import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "OanicAI - AI-Powered Data Labeling Platform",
  description: "AI Data Reinvented: Reward Based Labeling, Trusted Validation & NFT Datasets",
  generator: "v0.app",
  keywords: "AI, data labeling, blockchain, NFT datasets, machine learning",
  openGraph: {
    title: "OanicAI - AI-Powered Data Labeling Platform",
    description: "AI Data Reinvented: Reward Based Labeling, Trusted Validation & NFT Datasets",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
