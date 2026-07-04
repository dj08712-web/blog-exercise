import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import remarkGfm from "remark-gfm";

const postsDirectory = path.join(process.cwd(), "posts");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  description: string;
  year: string;
  month: string;
};

export type Post = PostMeta & {
  contentHtml: string;
};

function walkMarkdownFiles(dir: string, files: string[] = []): string[] {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkMarkdownFiles(full, files);
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(full);
    }
  }
  return files;
}

function toSlug(filePath: string): string {
  const rel = path.relative(postsDirectory, filePath).replace(/\\/g, "/");
  return rel.replace(/\.md$/, "");
}

function parseMeta(filePath: string): PostMeta {
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data } = matter(fileContents);
  const slug = toSlug(filePath);
  const [year = "", month = ""] = slug.split("/");

  return {
    slug,
    title: String(data.title ?? "제목 없음"),
    date: String(data.date ?? ""),
    category: String(data.category ?? "미분류"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    description: String(data.description ?? ""),
    year,
    month,
  };
}

export function getAllPosts(): PostMeta[] {
  const files = walkMarkdownFiles(postsDirectory);
  return files
    .map(parseMeta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const filePath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);
  const processed = await remark().use(remarkGfm).use(html).process(content);
  const meta = parseMeta(filePath);

  return {
    ...meta,
    title: String(data.title ?? meta.title),
    date: String(data.date ?? meta.date),
    category: String(data.category ?? meta.category),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : meta.tags,
    description: String(data.description ?? meta.description),
    contentHtml: processed.toString(),
  };
}

export function getAllCategories(): string[] {
  return [...new Set(getAllPosts().map((p) => p.category))].sort();
}

export function getAllTags(): string[] {
  return [...new Set(getAllPosts().flatMap((p) => p.tags))].sort();
}

export function getPostsByCategory(category: string): PostMeta[] {
  return getAllPosts().filter((p) => p.category === category);
}

export function getPostsByTag(tag: string): PostMeta[] {
  return getAllPosts().filter((p) => p.tags.includes(tag));
}

export function getPostsByMonth(year: string, month: string): PostMeta[] {
  return getAllPosts().filter((p) => p.year === year && p.month === month);
}

export function getMonthGroups(): { year: string; month: string; count: number }[] {
  const map = new Map<string, number>();
  for (const post of getAllPosts()) {
    const key = `${post.year}/${post.month}`;
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([key, count]) => {
      const [year, month] = key.split("/");
      return { year, month, count };
    })
    .sort((a, b) => `${b.year}${b.month}`.localeCompare(`${a.year}${a.month}`));
}
