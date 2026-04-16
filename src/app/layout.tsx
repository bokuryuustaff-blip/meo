import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
});

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export const metadata: Metadata = {
  title: "無料MEO診断 | あなたの店舗のGoogleマップ対策をチェック",
  description:
    "店舗名を入力するだけで、Googleマップ上の表示状況を100点満点で診断。口コミ・写真・基本情報の改善点を具体的にアドバイスします。",
  openGraph: {
    title: "無料MEO診断 | Googleマップ対策チェックツール",
    description:
      "30秒でGoogleマップの改善点がわかる無料診断ツール。今すぐチェック。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${notoSansJP.variable} h-full`}
    >
      <head>
        {GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
              }}
            />
          </>
        )}
      </head>
      <body className="min-h-full bg-gray-50 font-[var(--font-inter),var(--font-noto-sans-jp),sans-serif] antialiased">
        {children}
      </body>
    </html>
  );
}
