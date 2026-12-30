import Link from "next/link";

// The same two words, in the same places, as on the home page, so they hold still between the two.
// Above the grain transition (z-50) so they never flicker.
const word = "-my-2 py-2 text-[14px] leading-5 text-gray-900 transition-colors hover:text-[#0071f6]";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-7 top-7 z-[60] flex justify-between">
      <Link href="/" className={word}>
        Jake Lee
      </Link>
      <Link href="/blog" className={word}>
        Blog
      </Link>
    </header>
  );
}
