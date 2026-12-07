// 活動の記録（新しい順）。登壇、執筆、受賞、コミュニティ活動などを追加できます。
export type Activity = {
  period: string;
  title: string;
  description: string;
  url?: string;
};

export const activities: Activity[] = [
  {
    period: "2026",
    title: "NOP8",
    description: "独自の命令セットを使用した8bitの自作CPUです。",
    url: "https://github.com/07tamanegi/NOP8",
  },
  {
    period: "2026",
    title: "NOP Studio",
    description: "NOP8用の統合開発環境です。",
    url: "https://github.com/07tamanegi/NOP-Studio",
  },
  {
    period: "2026",
    title: "PyXora",
    description: "ythonで使える高速な2Dゲームエンジンです。",
    url: "https://github.com/07tamanegi/PyXora",
  },
];
