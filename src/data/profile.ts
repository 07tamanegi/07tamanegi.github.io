// プロフィール。すべてプレースホルダーです。自由に書き換えてください。
export type Link = { label: string; url: string };

export const profile = {
  name: "Tamanegi07",
  nameEn: "Tamanegi07",
  role: "student",
  tagline: "",
  intro: "プログラミングとか電子工作に興味がある高校生です",
  about: [
    "I'm high school student passionate about programming, electronics, ham radio.",
  ],
  facts: [{ label: "場所", value: "Tokyo/Japan" }],
  email: "your-email@example.com",
  links: [
    { label: "GitHub", url: "https://github.com/07tamanegi" },
    { label: "AtCoder", url: "https://atcoder.jp/users/tamanegi07" },
  ] as Link[],
};
