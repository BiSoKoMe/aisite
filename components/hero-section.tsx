"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const trusted = [
  "Developers",
  "Designers",
  "Writers",
  "Researchers",
  "Product Teams",
  "Startups",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,hsl(190_90%_50%/0.08),transparent_60%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[600px] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,hsl(190_90%_50%/0.3),transparent)]" />

      <motion.div
        className="relative mx-auto max-w-4xl px-6 pb-24 pt-28 text-center lg:px-8 lg:pb-32 lg:pt-40"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={item} className="mb-8 inline-block">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm">
            <Sparkles className="h-3 w-3 text-primary" />
            <span>120+ AI tools curated across 6 categories</span>
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={item}
          className="text-balance text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          Discover the best
          <br />
          <span className="text-primary">AI tools</span> for every workflow
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground lg:text-lg"
        >
          The most comprehensive directory of artificial intelligence tools for
          coding, writing, design, video, automation, and research.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            href="#categories"
            className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:brightness-110"
          >
            Browse Categories
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </Link>
          <Link
            href="#about"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-transparent px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-secondary"
          >
            Learn More
          </Link>
        </motion.div>

        {/* Trusted by */}
        <motion.div variants={item} className="mt-20">
          <p className="mb-5 text-xs font-medium uppercase tracking-widest text-muted-foreground/60">
            Trusted by professionals worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {trusted.map((name) => (
              <span
                key={name}
                className="text-sm font-medium text-muted-foreground/50 transition-colors duration-200 hover:text-muted-foreground"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-[linear-gradient(to_top,hsl(225_25%_3%),transparent)]" />
    </section>
  );
}
