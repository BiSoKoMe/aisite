"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  Calendar,
  User,
  DollarSign,
  Sparkles,
  CheckCircle,
  Lightbulb,
} from "lucide-react";
import { AIToolCard } from "@/components/ai-tool-card";
import { FadeIn, StaggerContainer, StaggerItem, ScaleIn } from "@/components/motion";
import type { AITool, Category } from "@/lib/ai-data";

interface ToolDetailContentProps {
  tool: AITool;
  category: Category;
  slug: string;
  relatedTools: AITool[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export function ToolDetailContent({
  tool,
  category,
  slug,
  relatedTools,
}: ToolDetailContentProps) {
  return (
    <main className="px-4 py-12 lg:px-8">
      <motion.div
        className="mx-auto max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Back link */}
        <motion.div variants={itemVariants}>
          <Link
            href={`/category/${slug}`}
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 hover:-translate-x-1" />
            Back to {category.name} Tools
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between"
        >
          <div className="flex items-start gap-4">
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-secondary text-lg font-bold text-primary"
            >
              {tool.logo}
            </motion.div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {tool.name}
              </h1>
              <p className="mt-1 text-muted-foreground">
                {tool.shortDescription}
              </p>
            </div>
          </div>
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            href={tool.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/25"
          >
            Visit Website
            <ExternalLink className="h-4 w-4" />
          </motion.a>
        </motion.div>

        {/* Info Grid */}
        <motion.div variants={itemVariants} className="mb-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Calendar, label: "Year Created", value: String(tool.year) },
            { icon: User, label: "Creator", value: tool.creator },
            { icon: DollarSign, label: "Pricing", value: tool.pricing },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 transition-colors duration-300 hover:border-primary/30"
            >
              <item.icon className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-lg font-semibold text-foreground">
                  {item.value}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Description */}
        <motion.div
          variants={itemVariants}
          className="mb-10 rounded-xl border border-border bg-card p-8"
        >
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold text-foreground">
              About {tool.name}
            </h2>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            {tool.description}
          </p>
        </motion.div>

        {/* Features & Use Cases */}
        <motion.div variants={itemVariants} className="mb-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/20">
            <div className="mb-4 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">
                Key Features
              </h2>
            </div>
            <ul className="flex flex-col gap-3">
              {tool.features.map((feature, i) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.05, duration: 0.35 }}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {feature}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/20">
            <div className="mb-4 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">
                Use Cases
              </h2>
            </div>
            <ul className="flex flex-col gap-3">
              {tool.useCases.map((useCase, i) => (
                <motion.li
                  key={useCase}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.05, duration: 0.35 }}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {useCase}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Visit CTA */}
        <motion.div
          variants={itemVariants}
          className="mb-16 overflow-hidden rounded-xl border border-primary/30 bg-secondary p-8 text-center"
        >
          <h2 className="mb-2 text-2xl font-bold text-foreground">
            Ready to try {tool.name}?
          </h2>
          <p className="mb-6 text-muted-foreground">
            Visit the official website to get started with {tool.name} today.
          </p>
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href={tool.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/25"
          >
            Go to {tool.name}
            <ExternalLink className="h-4 w-4" />
          </motion.a>
        </motion.div>

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <FadeIn>
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              More {category.name} Tools
            </h2>
            <StaggerContainer
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
              staggerDelay={0.08}
            >
              {relatedTools.map((t) => (
                <StaggerItem key={t.id}>
                  <AIToolCard tool={t} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>
        )}
      </motion.div>
    </main>
  );
}
