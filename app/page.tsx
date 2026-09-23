import { FaGithub, FaLinkedin, FaXTwitter, FaEnvelope } from "react-icons/fa6";

const links = [
  {
    href: "mailto:jacob.g.lee13@gmail.com",
    icon: FaEnvelope,
    label: "jacob.g.lee13@gmail.com",
  },
  {
    href: "https://x.com/jakelee_13",
    icon: FaXTwitter,
    label: "@jakelee_13",
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/jake-lee-219a3a220/",
    icon: FaLinkedin,
    label: "jake-lee",
    external: true,
  },
  {
    href: "https://github.com/JakeLee13",
    icon: FaGithub,
    label: "JakeLee13",
    external: true,
  },
];

export default function Home() {
  return (
    <div className="max-w-prose mx-auto px-6 pt-24 pb-24">
      <h1 className="text-h1 font-semibold text-gray-900 mb-6">Jake Lee</h1>

      <p className="text-base text-gray-600 leading-relaxed mb-8">
        Interested in lots of data things. Based out of Salt Lake City. Working at{" "}
        <a
          href="https://redo.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-900 border-b border-gray-300 hover:border-accent hover:text-accent-hover transition-colors"
        >
          Redo
        </a>
        .
      </p>

      <hr className="border-dashed border-gray-300 my-10" />

      <div className="flex flex-col gap-3">
        {links.map(({ href, icon: Icon, label, external }) => (
          <a
            key={href}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex items-center gap-2 group w-fit"
          >
            <Icon className="w-4 h-4 flex-shrink-0 text-gray-400 group-hover:text-gray-900 transition-colors" />
            <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
              {label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
