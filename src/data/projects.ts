// 制作実績。image は public/ に置いたファイルへのパス（例: "/images/work-1.png"）。
// 未設定の場合はプレースホルダー表示になります。
export type Projects = {
  id: string;
  title: string;
  description: string;
  year: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  url?: string; // 公開URL
  repo?: string; // リポジトリURL
};

export const projects: Projects[] = [
  {
    id: "NOP8",
    title: "NOP8",
    description: "独自の命令セットを使用した8bitの自作CPUです。",
    year: "2025-26",
    tags: ["自作CPU", "ハード"],
    repo: "https://github.com/07tamanegi/NOP8",
  },
  {
    id: "NOP Studio",
    title: "NOP Studio",
    description: "NOP8用の統合開発環境です。",
    year: "2026",
    tags: ["自作CPU", "ソフト"],
    repo: "https://github.com/07tamanegi/NOP-Studio",
  },
  {
    id: "PyXora",
    title: "PyXora",
    description: "Pythonで使える高速な2Dゲームエンジンです。",
    year: "2026",
    tags: ["ソフト"],
    repo: "https://github.com/07tamanegi/PyXora",
  },
];
