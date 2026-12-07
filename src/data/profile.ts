// プロフィール。すべてプレースホルダーです。自由に書き換えてください。
export type Link = { label: string; url: string };

export const profile = {
  name: "Tamanegi07",
  nameEn: "Tamanegi07",
  role: "student",
  tagline: "",
  intro: "プログラミングとか電子工作に興味がある高校生です",
  about: [
    "こんにちは。電子工作でCPU作ったりプログラミングやったりしてます",
  ],
  facts: [
    { label: "Place", value: "Tokyo/Japan" },
    { label: "Age", value: "16" },
  ],
  email: "",
  links: [
    { label: "GitHub", url: "https://github.com/07tamanegi" },
    { label: "AtCoder", url: "https://atcoder.jp/users/tamanegi07" },
  ] as Link[],
};
