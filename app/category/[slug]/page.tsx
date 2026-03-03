import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Code, PenTool, Palette, Film, Cog, Search } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AIToolCard } from "@/components/ai-tool-card";
import { CategoryContent } from "./category-content";
import {
  categories,
  getToolsByCategory,
  getCategoryBySlug,
  type CategorySlug,
} from "@/lib/ai-data";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: `${category.name} AI Tools - AI Master`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const tools = getToolsByCategory(slug as CategorySlug);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <CategoryContent category={category} tools={tools} slug={slug} />
      <SiteFooter />
    </div>
  );
}
