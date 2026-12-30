import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { postTitle } from "@/components/postTitle";

export default function Blog() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-prose px-7 pb-32 pt-32">
      <h1 className="sr-only">Blog</h1>

      {posts.length === 0 ? (
        <p className="text-sm text-gray-500">Coming soon...</p>
      ) : (
        <ul className="space-y-12">
          {posts.map((post) => {
            const { title, draft } = postTitle(post.title);
            return (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <h2
                    data-grain-title
                    className="text-[22px] leading-snug tracking-tight text-gray-900 transition-colors group-hover:text-[#0071f6]"
                  >
                    {title}
                  </h2>
                  <p className="mt-1.5 font-mono text-xs text-gray-500">
                    {new Date(post.date).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })}
                    {draft && " · in progress"}
                  </p>
                  {post.description && <p className="mt-2 text-sm leading-relaxed text-gray-600">{post.description}</p>}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
