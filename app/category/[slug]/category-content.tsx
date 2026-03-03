"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Code, PenTool, Palette, Film, Cog, Search } from "lucide-react";
import { AIToolCard } from "@/components/ai-tool-card";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import type { AITool, Category } from "@/lib/ai-data";

const iconMap: Record<string, React.ElementType> = {
  Code,
  PenTool,
  Palette,
  Film,
  Cog,
  Search,
};

interface CategoryContentProps {
  category: Category;
  tools: AITool[];
  slug: string;
}

export function CategoryContent({ category, tools, slug }: CategoryContentProps) {
  const Icon = iconMap[category.icon] || Code;

  return (
    <main className="px-4 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn direction="left">
          <Link
            href="/#categories"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 hover:-translate-x-1" />
            Back to Categories
          </Link>
        </FadeIn>

        <FadeIn className="mb-12 flex items-center gap-4">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            className={`flex h-14 w-14 items-center justify-center rounded-xl bg-secondary ${category.color}`}
          >
            <Icon className="h-7 w-7" />
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {category.name} AI Tools
            </h1>
            <p className="mt-1 text-muted-foreground">
              {tools.length} tools &middot; {category.description}
            </p>
          </div>
        </FadeIn>

        <StaggerContainer
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          staggerDelay={0.06}
        >
          {tools.map((tool) => (
            <StaggerItem key={tool.id}>
              <AIToolCard tool={tool} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </main>
  );
}
