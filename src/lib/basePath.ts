/** GitHub Pages project site: /blog-exercise */
export const basePath =
  process.env.NODE_ENV === "production" ? "/blog-exercise" : "";

export function withBase(path: string): string {
  if (!path.startsWith("/")) return `${basePath}/${path}`;
  return `${basePath}${path}`;
}
