"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Coffee } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#work", label: "Work" },
  { href: "#ventures", label: "Ventures" },
  { href: "#research", label: "Research" },
  { href: "#writing", label: "Writing" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          minute: "2-digit",
          timeZone: portfolioConfig.timeZone,
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="hidden font-mono text-xs text-muted-foreground md:inline">
      {portfolioConfig.location} · {time || "--:--"}
    </span>
  );
}

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5">
        <div className="flex items-center gap-5">
          <Link href="#top" className="font-mono text-sm font-semibold tracking-tight">
            DI<span className="text-primary-sky">/</span>
          </Link>
          <LocalTime />
        </div>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={portfolioConfig.support.link}
            target="_blank"
            rel="noreferrer"
            aria-label={portfolioConfig.support.title}
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-700 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-600 sm:px-4"
          >
            <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Buy me a coffee</span>
          </a>
          <a
            href={portfolioConfig.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-foreground/70 px-4 py-1.5 text-xs font-medium transition-colors hover:border-primary-sky hover:text-primary-sky"
          >
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
