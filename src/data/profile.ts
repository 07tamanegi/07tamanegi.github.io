// プロフィール。すべてプレースホルダーです。自由に書き換えてください。
export type Link = { label: string; url: string };

export const profile = {
  name: "Tamanegi07",
  nameEn: "Tamanegi07",
  role: "student",
  tagline: "",
  intro: "",
  about: [
    "プログラミングとか電子工作に興味がある高校生です",
  ],
  facts: [
    { label: "Place", value: "Tokyo/Japan" }
    { label: "場所", value: "Tokyo/Japan" }
  ],
  email: "",
  links: [
    { label: "GitHub", url: "https://github.com/07tamanegi" },
    { label: "AtCoder", url: "https://atcoder.jp/users/tamanegi07" },
  ] as Link[],
};
