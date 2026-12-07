// スキル。カテゴリ名とスキル名を自由に編集・追加できます。
export type SkillGroup = { category: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      "C",
      "C++",
      "Python",
      "Swift",
      "HTML",
      "CSS",
      "Javascript",
      "Discord.js",
      "Lua",
    ],
  },
  {
    category: "カテゴリ名 2",
    items: [
      "Docker",
      "Blender",
      "Figma",
      "Illustrator",
      "Photoshop",
      "After Effects",
      "Premiere Pro",
    ],
  },
];
