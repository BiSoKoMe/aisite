"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code,
  PenTool,
  Palette,
  Film,
  Cog,
  Search,
  ArrowRight,
} from "lucide-react";
import { categories, getToolsByCategory } from "@/lib/ai-data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";

const iconMap: Record<string, React.ElementType> = {
  Code,
  PenTool,
  Palette,
  Film,
  Cog,
  Search,
};

const colorBg: Record<string, string> = {
  "text-cyan-400": "bg-cyan-500/10",
  "text-emerald-400": "bg-emerald-500/10",
  "text-pink-400": "bg-pink-500/10",
  "text-orange-400": "bg-orange-500/10",
  "text-yellow-400": "bg-yellow-500/10",
  "text-blue-400": "bg-blue-500/10",
};

export function CategoryGrid() {
  return (
    <section id="categories" className="relative px-6 py-24 lg:px-8">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-30" />
      <div className="relative mx-auto max-w-7xl">
        <FadeIn className="mb-16 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            Categories
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Explore AI by category
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Select a category to discover the best AI tools available. Each
            section features over 20 curated tools with detailed information.
          </p>
        </FadeIn>

        <StaggerContainer
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.08}
        >
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || Code;
            const toolCount = getToolsByCategory(cat.slug).length;
            const bgTint = colorBg[cat.color] || "bg-secondary";

            return (
              <StaggerItem key={cat.slug}>
                <Link
                  href={`/category/${cat.slug}`}
                  className="card-glow group relative flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:bg-secondary/40"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${bgTint} ${cat.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-foreground" />
                  </div>

                  <h3 className="text-base font-semibold text-foreground">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {cat.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-border/60 pt-4 text-xs">
                    <span className="font-medium text-primary">{toolCount} tools</span>
                    <span className="text-muted-foreground/60">available</span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
