import GrainHome from "@/components/home/GrainHome";
import type { PanelLine, Panels } from "@/components/home/engine";
import { getAllPosts } from "@/lib/blog";

const title = (s: string, h?: string): PanelLine => ({ s, h, c: "t" });
const small = (s: string): PanelLine => ({ s, c: "s" });

const month = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export default function Home() {
  const posts = [...getAllPosts()].sort((a, b) => b.date.localeCompare(a.date));

  const panels: Panels = {
    jake: [
      title("Interested in lots of data things."),
      title("Based out of Salt Lake City."),
      title("Working at Redo.", "https://redo.com"),
      title("jacob.g.lee13@gmail.com", "mailto:jacob.g.lee13@gmail.com"),
      title("LinkedIn  jake-lee", "https://www.linkedin.com/in/jake-lee-219a3a220/"),
      title("GitHub  JakeLee13", "https://github.com/JakeLee13"),
    ],
    blog: posts.flatMap((p) => {
      const draft = /\s*\[In Progress\]/i;
      return [
        title(p.title.replace(draft, ""), `/blog/${p.slug}`),
        small(month(p.date) + (draft.test(p.title) ? " · in progress" : "")),
      ];
    }),
    work: [
      title("Wasatch Weather"),
      small("day reports for the lines you ski"),
      title("Semantic search"),
      small("search by meaning, built from scratch"),
      title("This page"),
      small("one mountain, seven ways of writing it down"),
    ],
  };

  return <GrainHome panels={panels} />;
}
