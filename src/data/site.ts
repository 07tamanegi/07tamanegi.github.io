// サイト全体の設定。公開前に必ず自分の情報へ書き換えてください。
export const site = {
  title: "tamanegi07 | Portfolio",
  description: "tamanegi07のポートフォリオです。色々まとめてます",
  // 公開URL。GitHub Actions が自動で設定します。独自ドメインを使う場合は書き換えてください。
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tamn.f5.si/",
  ogImage: "/ogp.png", // public/ogp.png を差し替え（1200x630px 推奨）
} as const;

export const nav = [
  { id: "about", label: "プロフィール" },
  { id: "skills", label: "スキル" },
  { id: "works", label: "制作実績" },
  { id: "activities", label: "活動" },
  { id: "contact", label: "連絡" },
] as const;
