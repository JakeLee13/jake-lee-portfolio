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
    title: `${post.title} — Jacob Lee`,
    description: post.description,
  };
}

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="max-w-prose min-[1220px]:max-w-wide min-[1220px]:px-[18rem] mx-auto px-6 pt-24 pb-32">
      <article>
        <header className="mb-16">
          <p className="text-eyebrow font-mono uppercase text-gray-500 mb-3">
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
            })}
          </p>
          <h1 className="text-h1-post font-semibold text-gray-900 leading-tight">
            {post.title}
          </h1>
          <hr className="border-dashed border-gray-300 mt-10" />
        </header>

        {post.headings.length >= 3 && (
          <nav className="mb-10 border-l border-gray-200 pl-4 space-y-1">
            <p className="text-eyebrow font-mono uppercase text-gray-400 mb-2">
              On this page
            </p>
            {post.headings
              .filter((h) => h.level === 2)
              .map((h) => (
                <a
                  key={h.slug}
                  href={`#${h.slug}`}
                  className="block text-sm text-gray-500 hover:text-gray-900 transition-colors leading-relaxed"
                >
                  {h.text}
                </a>
              ))}
          </nav>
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
