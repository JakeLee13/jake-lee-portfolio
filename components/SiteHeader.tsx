import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-gray-200">
      <div className="max-w-content mx-auto px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
        >
          Jake Lee
        </Link>
        <Link
          href="/blog"
          className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          Blog
        </Link>
      </div>
    </header>
  );
}
