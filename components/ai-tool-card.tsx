"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, User } from "lucide-react";
import type { AITool } from "@/lib/ai-data";

interface AIToolCardProps {
  tool: AITool;
}

export function AIToolCard({ tool }: AIToolCardProps) {
  return (
    <motion.div whileHover={{ y: -3, transition: { duration: 0.2 } }}>
      <Link
        href={`/category/${tool.category}/${tool.id}`}
        className="card-glow group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:bg-secondary/40"
      >
        {/* Top row: logo + external icon */}
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
            {tool.logo}
          </div>
          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground/30 transition-all duration-300 group-hover:text-foreground" />
        </div>

        {/* Name + description */}
        <h3 className="text-sm font-semibold text-foreground transition-colors duration-200 group-hover:text-primary">
          {tool.name}
        </h3>
        <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-muted-foreground">
          {tool.shortDescription}
        </p>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tool.features.slice(0, 2).map((feature) => (
            <span
              key={feature}
              className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Meta row */}
        <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
          <div className="flex items-center gap-3 text-[11px] text-muted-foreground/70">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {tool.year}
            </span>
            <span className="flex items-center gap-1">
              <User className="h-3 w-3" />
              {tool.creator}
            </span>
          </div>
          <span className="text-[11px] font-medium text-primary">
            {tool.pricing}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
