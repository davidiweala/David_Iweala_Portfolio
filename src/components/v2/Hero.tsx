"use client";

import dynamic from "next/dynamic";
import { portfolioConfig } from "@/config/portfolio.config";
import ContactButton from "./ContactButton";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

export default function Hero() {
  const [first, ...rest] = portfolioConfig.name.split(" ");
  const last = rest.pop();
  const middle = rest.join(" ");

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-14">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="absolute inset-y-0 right-0 w-full opacity-35 lg:w-[52%] lg:opacity-100">
        <Scene />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-20">
        <p className="eyebrow mb-6">{portfolioConfig.title}</p>
        <h1 className="text-[clamp(3.5rem,11vw,9rem)] font-bold leading-[0.88] tracking-tighter">
          {first} {middle}
          <br />
          <span className="text-primary-sky">{last}</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-muted-foreground">{portfolioConfig.about.bio}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ContactButton className="rounded-full bg-blue-700 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-600" />
          <a
            href={portfolioConfig.socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-primary-sky"
          >
            Repo
          </a>
          <a
            href={portfolioConfig.socialLinks.external}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-primary-sky"
          >
            Writing
          </a>
          <span className="ml-1 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> {portfolioConfig.availability}
          </span>
        </div>

        <dl className="mt-16 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
          {portfolioConfig.about.stats.map((s) => (
            <div key={s.label} className="border-l border-border pl-4">
              <dt className="font-mono text-2xl font-semibold">{s.value}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
