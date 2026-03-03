"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-border/60 bg-card/50">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <StaggerContainer
          className="grid gap-12 md:grid-cols-2 lg:grid-cols-4"
          staggerDelay={0.08}
        >
          <StaggerItem className="lg:col-span-1">
            <Link href="/" className="group flex items-center gap-2.5">
              <div className="relative flex h-7 w-7 items-center justify-center rounded-md bg-primary">
                <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
              </div>
              <span className="text-base font-semibold tracking-tight text-foreground">
                AI Master
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Your ultimate directory for discovering and comparing the best AI
              tools across every category.
            </p>
          </StaggerItem>

          <StaggerItem>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
              Categories
            </h3>
            <ul className="flex flex-col gap-2.5">
              {["Coding", "Writing", "Image", "Video", "Automation", "Research"].map(
                (cat) => (
                  <li key={cat}>
                    <Link
                      href={`/category/${cat.toLowerCase()}`}
                      className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                    >
                      {cat}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5">
              {["About Us", "Contact", "Privacy Policy", "Terms of Service"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="/#about"
                      className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
              <li>hello@aimaster.com</li>
              <li>San Francisco, CA</li>
            </ul>
          </StaggerItem>
        </StaggerContainer>

        <FadeIn delay={0.2}>
          <div className="mt-12 border-t border-border/60 pt-8">
            <p className="text-xs text-muted-foreground/50">
              &copy; {new Date().getFullYear()} AI Master. All rights reserved.
            </p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
