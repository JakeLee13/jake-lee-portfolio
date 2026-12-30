import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { getAllSlugs, getPost } from "@/lib/blog";
import { PipelineDiagram } from "@/components/blog/PipelineDiagram";
import { ComparisonTable } from "@/components/blog/ComparisonTable";
import { SdkComparison } from "@/components/blog/SdkComparison";
import { ComputeInsightCards } from "@/components/blog/ComputeInsightCards";
import { BottleneckTimeline } from "@/components/blog/BottleneckTimeline";
import { AllocationTable } from "@/components/blog/AllocationTable";
import { Scorecard } from "@/components/blog/Scorecard";
import { SAPortfolioTable } from "@/components/blog/SAPortfolioTable";
import { VerdictBox } from "@/components/blog/VerdictBox";
import { SideNote, SideNotes, SideNoteItem } from "@/components/blog/SideNote";
import { ComputeIndexTracker } from "@/components/blog/ComputeIndexTracker";
import { BlogImage } from "@/components/blog/BlogImage";
import { EUVSupplyChain } from "@/components/blog/EUVSupplyChain";
import { TransistorEvolution } from "@/components/blog/TransistorEvolution";
import { HBMStackDiagram } from "@/components/blog/HBMStackDiagram";
import { GPUEvolution } from "@/components/blog/GPUEvolution";
import { DataCenterDiagram } from "@/components/blog/DataCenterDiagram";
import { InferencePhases } from "@/components/blog/InferencePhases";
import { RequestPath } from "@/components/blog/RequestPath";
import { ConsumptionModes } from "@/components/blog/ConsumptionModes";
import { FiveMultipliers } from "@/components/blog/FiveMultipliers";
import { MarginStack } from "@/components/blog/MarginStack";
import { RotationTable } from "@/components/blog/RotationTable";
import { CatalystWatch } from "@/components/blog/CatalystWatch";
import { CodeCollapse } from "@/components/blog/CodeCollapse";
import { LayerPipeline } from "@/components/blog/revradar/LayerPipeline";
import { ContextFunnel } from "@/components/blog/revradar/ContextFunnel";
import { ActionRoutingFlow } from "@/components/blog/revradar/ActionRoutingFlow";
import { RagPipeline } from "@/components/blog/revradar/RagPipeline";
import { TimelineLanes } from "@/components/blog/revradar/TimelineLanes";
import { ScoringBreakdown } from "@/components/blog/revradar/ScoringBreakdown";
import { Results, Flood, Recommendations } from "@/components/blog/search/Results";
import { LivingMap } from "@/components/blog/search/LivingMap";
import { Needs } from "@/components/blog/search/Needs";
import { Cosine } from "@/components/blog/search/Cosine";
import { Doors } from "@/components/blog/search/Doors";
import { Embed } from "@/components/blog/search/Embed";
import { Eval } from "@/components/blog/search/Eval";
import { Fusion } from "@/components/blog/search/Fusion";
import { Scale } from "@/components/blog/search/Scale";
import { Words } from "@/components/blog/search/Words";
import { Flow } from "@/components/blog/search/Flow";
import { Rules } from "@/components/blog/search/Rules";
import { Demo } from "@/components/blog/search/Demo";
import { postTitle } from "@/components/postTitle";
import type { Metadata } from "next";

const mdxComponents = {
  PipelineDiagram,
  ComparisonTable,
  SdkComparison,
  ComputeInsightCards,
  BottleneckTimeline,
  AllocationTable,
  Scorecard,
  SAPortfolioTable,
  VerdictBox,
  SideNote,
  SideNotes,
  SideNoteItem,
  ComputeIndexTracker,
  BlogImage,
  EUVSupplyChain,
  TransistorEvolution,
  HBMStackDiagram,
  GPUEvolution,
  DataCenterDiagram,
  InferencePhases,
  RequestPath,
  ConsumptionModes,
  FiveMultipliers,
  MarginStack,
  RotationTable,
  CatalystWatch,
  CodeCollapse,
  LayerPipeline,
  ContextFunnel,
  ActionRoutingFlow,
  RagPipeline,
  TimelineLanes,
  ScoringBreakdown,
  Results,
  Flood,
  Recommendations,
  LivingMap,
  Needs,
  Cosine,
  Doors,
  Embed,
  Eval,
  Fusion,
  Scale,
  Words,
  Flow,
  Rules,
  Demo,
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: `${postTitle(post.title).title} — Jacob Lee`,
    description: post.description,
  };
}

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { title, draft } = postTitle(post.title);
  const sections = post.headings.filter((h) => h.level === 2);
  const contents = sections.map((h) => (
    <a
      key={h.slug}
      href={`#${h.slug}`}
      className="block py-0.5 text-sm leading-snug text-gray-500 transition-colors hover:text-[#0071f6]"
    >
      {h.text}
    </a>
  ));

  return (
    <div className="max-w-prose min-[1220px]:max-w-wide min-[1220px]:px-[18rem] mx-auto px-7 pt-32 pb-32">
      <article className="relative">
        <header className="mb-14">
          <p className="mb-4 font-mono text-xs text-gray-500">
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            })}
            {draft && " · in progress"}
          </p>
          <h1 data-grain-title className="text-[34px] sm:text-[44px] font-semibold leading-[1.1] tracking-[-0.032em] text-gray-900">
            {title}
          </h1>
        </header>

        {sections.length >= 3 && (
          <>
            {/* wide screens: the contents wait in the margin and follow you down */}
            <aside className="absolute bottom-0 top-0 -left-[16rem] hidden w-[13rem] min-[1220px]:block">
              <nav aria-label="On this page" className="sticky top-10 max-h-[calc(100dvh-5rem)] overflow-y-auto">
                {contents}
              </nav>
            </aside>
            <details className="mb-12 min-[1220px]:hidden">
              <summary className="cursor-pointer font-mono text-xs text-gray-500 hover:text-[#0071f6]">On this page</summary>
              <nav className="mt-3">{contents}</nav>
            </details>
          </>
        )}

        <div className="prose prose-jake max-w-none [--tw-prose-pre-code:var(--color-gray-900)] prose-pre:bg-[#f7f7f7]">
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [
                  rehypeSlug,
                  [
                    rehypePrettyCode,
                    {
                      theme: "github-light-high-contrast",
                      keepBackground: false,
                      // unlabeled fences would otherwise get dark-theme text on our light block
                      defaultLang: { block: "plaintext" },
                    },
                  ],
                ],
              },
            }}
          />
        </div>
      </article>
    </div>
  );
}
