// 活動の記録（新しい順）。登壇、執筆、受賞、コミュニティ活動などを追加できます。
export type Activity = {
  period: string;
  title: string;
  description: string;
  url?: string;
};

export const activities: Activity[] = [
  {
  },
];
