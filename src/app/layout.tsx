import type { Metadata, Viewport } from "next";
import { DM_Mono, Inter, Noto_Sans_JP } from "next/font/google";
import { site } from "@/data/site";
import { profile } from "@/data/profile";
import { basePath } from "@/lib/path";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono", display: "swap" });
const noto = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: `${basePath}/` },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: `${basePath}/`,
    siteName: profile.name,
    title: site.title,
    description: site.description,
    images: [{ url: `${basePath}${site.ogImage}`, width: 1200, height: 630, alt: site.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [`${basePath}${site.ogImage}`],
  },
  icons: { icon: `${basePath}/favicon.svg` },
};

export const viewport: Viewport = {
  themeColor: "#111310",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${inter.variable} ${dmMono.variable} ${noto.variable}`} suppressHydrationWarning>
      <head>
        {/* JS有効時のみスクロール演出を有効化（JS無効でも内容が見える） */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
