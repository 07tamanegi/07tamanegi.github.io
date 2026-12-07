// GitHub Pages のプロジェクトサイトでは basePath（/リポジトリ名）が必要。
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBase(path: string): string {
  if (/^(https?:)?\/\//.test(path)) return path;
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
