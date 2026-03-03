"use client";

import { Target, Users, Lightbulb, Shield } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To be the most comprehensive and trusted AI tool directory, helping professionals and enthusiasts discover the right AI solutions for their needs.",
  },
  {
    icon: Users,
    title: "Who We Are",
    description:
      "AI Master is built by a team of AI enthusiasts, developers, and researchers dedicated to curating and reviewing the latest artificial intelligence tools.",
  },
  {
    icon: Lightbulb,
    title: "Our Role",
    description:
      "We research, evaluate, and catalog AI tools across every major category so you can make informed decisions without the overwhelm of searching the web.",
  },
  {
    icon: Shield,
    title: "Our Promise",
    description:
      "Every tool listed on AI Master is thoroughly reviewed with accurate, up-to-date information about features, pricing, and real-world use cases.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative border-t border-border/60 px-6 py-24 lg:px-8">
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-20" />
      <div className="relative mx-auto max-w-7xl">
        <FadeIn className="mb-16 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            About
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            About AI Master
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            We believe everyone should have easy access to the best AI tools.
            Our mission is to organize the AI landscape and make it accessible
            to all.
          </p>
        </FadeIn>

        <StaggerContainer
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          staggerDelay={0.08}
        >
          {values.map((v) => (
            <StaggerItem key={v.title}>
              <div className="card-glow h-full rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:bg-secondary/40">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <v.icon className="h-4 w-4" />
                </div>
                <h3 className="mb-2 text-sm font-semibold text-foreground">
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {v.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
