import Link from "next/link"
import { FaGithub, FaLinkedin, FaXTwitter, FaEnvelope } from "react-icons/fa6"

export default function Home() {
  return (
    <div className="min-h-screen px-6 pt-20 md:pt-28">
      <div className="w-full max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-black dark:text-white mb-6">
          Jake Lee
        </h1>

        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
          Interested in lots of data things. Based out of Salt Lake City. Working at{" "}
          <a
            href="https://redo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors underline"
          >
            Redo
          </a>
          .
        </p>

        <div className="flex flex-col gap-2 mb-8">
          <a
            href="mailto:jacob.g.lee13@gmail.com"
            className="flex items-center gap-2 group"
          >
            <FaEnvelope className="w-5 h-5 flex-shrink-0 text-gray-600 dark:text-gray-400" />
            <span className="text-sm text-blue-600 dark:text-blue-400 group-hover:text-blue-800 dark:group-hover:text-blue-300 transition-colors">jacob.g.lee13@gmail.com</span>
          </a>
          <a
            href="https://x.com/jakelee_13"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group"
          >
            <FaXTwitter className="w-5 h-5 flex-shrink-0 text-gray-600 dark:text-gray-400" />
            <span className="text-sm text-blue-600 dark:text-blue-400 group-hover:text-blue-800 dark:group-hover:text-blue-300 transition-colors">@jakelee_13</span>
          </a>
          <a
            href="https://www.linkedin.com/in/jake-lee-219a3a220/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group"
          >
            <FaLinkedin className="w-5 h-5 flex-shrink-0 text-gray-600 dark:text-gray-400" />
            <span className="text-sm text-blue-600 dark:text-blue-400 group-hover:text-blue-800 dark:group-hover:text-blue-300 transition-colors">jake-lee</span>
          </a>
          <a
            href="https://github.com/JakeLee13"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group"
          >
            <FaGithub className="w-5 h-5 flex-shrink-0 text-gray-600 dark:text-gray-400" />
            <span className="text-sm text-blue-600 dark:text-blue-400 group-hover:text-blue-800 dark:group-hover:text-blue-300 transition-colors">JakeLee13</span>
          </a>
        </div>

        <Link
          href="/blog"
          className="text-sm text-gray-500 dark:text-gray-500 hover:text-black dark:hover:text-white transition-colors"
        >
          Blog/Side Projects
        </Link>
      </div>
    </div>
  );
}
