import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export default function Blog() {
  const posts = getAllPosts();

  return (
    <div className="max-w-content mx-auto px-6 pt-24 pb-24">
      <h1 className="text-h1 font-semibold text-gray-900 mb-8">
        Blog/Side Projects
      </h1>

      {posts.length === 0 ? (
        <p className="text-sm text-gray-500">Coming soon...</p>
      ) : (
        <div className="border-t border-gray-200 divide-y divide-gray-200">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block py-6">
              <article>
                <p className="text-eyebrow font-mono uppercase text-gray-500 mb-1.5">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "UTC",
                  })}
                </p>
                <h2 className="text-lg font-medium text-gray-900 group-hover:text-gray-600 transition-colors">
                  {post.title}
                </h2>
                {post.description && (
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                    {post.description}
                  </p>
                )}
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
