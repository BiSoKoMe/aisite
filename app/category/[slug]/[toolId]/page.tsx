import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  aiTools,
  getToolById,
  getCategoryBySlug,
  getToolsByCategory,
  type CategorySlug,
} from "@/lib/ai-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolDetailContent } from "./tool-detail-content";

interface ToolPageProps {
  params: Promise<{ slug: string; toolId: string }>;
}

export async function generateStaticParams() {
  return aiTools.map((tool) => ({
    slug: tool.category,
    toolId: tool.id,
  }));
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { toolId } = await params;
  const tool = getToolById(toolId);
  if (!tool) return { title: "Tool Not Found" };
  return {
    title: `${tool.name} - AI Master`,
    description: tool.shortDescription,
  };
}

export default async function ToolDetailPage({ params }: ToolPageProps) {
  const { slug, toolId } = await params;
  const tool = getToolById(toolId);
  const category = getCategoryBySlug(slug);

  if (!tool || !category) {
    notFound();
  }

  const relatedTools = getToolsByCategory(slug as CategorySlug)
    .filter((t) => t.id !== tool.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <ToolDetailContent tool={tool} category={category} slug={slug} relatedTools={relatedTools} />
      <SiteFooter />
    </div>
  );
}
