import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Grain } from "@/components/Grain";
import { CustomCursor } from "@/components/CustomCursor";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteName = "Njoroge Kiriro Advocates";
const title = "Njoroge Kiriro Advocates — IP Counsel, Nairobi";
const description =
  "A Nairobi-based boutique intellectual property firm. Trademarks, patents, copyright, and IP enforcement across Kenya and the region.";
const ogImage =
  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&h=630&q=80";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title,
  description,
  applicationName: siteName,
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    type: "website",
    siteName,
    locale: "en_KE",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F1E8" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0D" },
  ],
};

// Runs synchronously before paint — resolves theme from localStorage or system
// preference and sets data-theme on <html>, eliminating the dark-mode flash.
const themeInitScript = `(function(){try{var k='nk-theme',s=localStorage.getItem(k),t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-ink text-bone">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Grain />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
