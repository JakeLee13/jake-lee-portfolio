import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export interface Heading {
  text: string;
  slug: string;
  level: 2 | 3;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  description: string;
  content: string;
  headings: Heading[];
}

// `draft: true` in a post's frontmatter hides it: not listed, not built, its URL is not found.
function readPost(slug: string) {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const file = matter(fs.readFileSync(filePath, "utf-8"));
  return file.data.draft ? null : file;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function extractHeadings(content: string): Heading[] {
  const headings: Heading[] = [];
  const lines = content.split("\n");
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const h2Match = line.match(/^## (.+)$/);
    if (h2Match) {
      headings.push({ text: h2Match[1].trim(), slug: slugify(h2Match[1]), level: 2 });
      continue;
    }

    const h3Match = line.match(/^### (.+)$/);
    if (h3Match) {
      headings.push({ text: h3Match[1].trim(), slug: slugify(h3Match[1]), level: 3 });
    }
  }

  return headings;
}

export interface BlogMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
}

export function getAllPosts(): BlogMeta[] {
  const posts = getAllSlugs().map((slug) => {
    const { data } = readPost(slug)!;

    return {
      slug,
      title: data.title ?? slug,
      date: data.date ?? "",
      description: data.description ?? "",
    };
  });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPost(slug: string): BlogPost | null {
  const file = readPost(slug);
  if (!file) return null;
  const { data, content } = file;

  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "",
    description: data.description ?? "",
    content,
    headings: extractHeadings(content),
  };
}

export function getAllSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""))
    .filter((slug) => readPost(slug));
}
