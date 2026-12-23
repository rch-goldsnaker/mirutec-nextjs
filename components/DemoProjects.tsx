"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Car,
  Hotel,
  House,
  KeyRound,
  Layers3,
  MonitorSmartphone,
  PanelsTopLeft,
  ShoppingBag,
  Smile,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import type dictionary from "@/dictionaries/es.json";
import {
  demoProjects,
  landingExamples,
  type DemoGroup,
  type DemoProject,
} from "@/lib/demo-projects";

type DemoDictionary = typeof dictionary.demos;
const filters: DemoGroup[] = ["all", "business", "landings", "immersive"];
const icons = {
  dental: Smile,
  comercio: ShoppingBag,
  miga: UtensilsCrossed,
  hotel: Hotel,
  taller: Wrench,
  inmobiliaria: Building2,
  estancias: KeyRound,
  landings: PanelsTopLeft,
  restaurant: UtensilsCrossed,
  smarthome: House,
  smartcar: Car,
};
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

function BrowserBar({ host }: { host: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
      <div aria-hidden="true" className="flex shrink-0 gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
      </div>
      <span className="truncate font-mono text-[10px] text-gray-400">
        {host}
      </span>
      <ArrowUpRight
        size={13}
        aria-hidden="true"
        className="ml-auto shrink-0 text-gray-500"
      />
    </div>
  );
}

function ProjectCard({
  project,
  dict,
}: {
  project: DemoProject;
  dict: DemoDictionary;
}) {
  const content = dict.projects[project.id];
  const Icon = icons[project.id];
  const href = `https://${project.host}/`;
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_16px_48px_rgba(249,115,22,0.08)] motion-reduce:transform-none">
      <BrowserBar host={project.host} />
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${dict.cta}: ${project.name}. ${dict.newTab}`}
        className={`relative block aspect-video overflow-hidden bg-black ${focus}`}
      >
        <Image
          src={`/demos/${project.id}.jpg`}
          alt={content.imageAlt}
          fill
          sizes="(min-width: 1280px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-contain transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none"
        />
      </a>
      <div className="flex flex-1 flex-col p-6">
        <p className="mb-3 font-mono text-[10px] tracking-wider text-secondary">
          {content.category}
        </p>
        <h3 className="mb-3 flex items-center gap-3 text-xl font-bold text-white">
          <Icon
            size={21}
            aria-hidden="true"
            className="shrink-0 text-primary"
          />
          {project.name}
        </h3>
        <p className="mb-5 text-sm leading-relaxed text-gray-400">
          {content.description}
        </p>
        <ul aria-label={project.name} className="mb-6 flex flex-wrap gap-2">
          {content.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-gray-300"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-white hover:text-primary ${focus}`}
          >
            {dict.cta}
            <span className="sr-only">
              : {project.name}. {dict.newTab}
            </span>
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="text-primary"
            />
          </a>
          {"managementPath" in project && (
            <a
              href={`https://${project.host}${project.managementPath}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-sm text-xs text-gray-400 hover:text-white ${focus}`}
            >
              {dict.management}
              <span className="sr-only">
                : {project.name}. {dict.newTab}
              </span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function LandingCollection({ dict }: { dict: DemoDictionary }) {
  const project = demoProjects.find((project) => project.id === "landings")!;
  const base = `https://${project.host}`;
  return (
    <article className="col-span-full overflow-hidden rounded-2xl border border-secondary/20 bg-gradient-to-br from-secondary/[0.08] via-zinc-900/80 to-primary/[0.05]">
      <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-wider text-secondary">
            <PanelsTopLeft size={16} aria-hidden="true" />
            {dict.projects.landings.category}
          </p>
          <h3 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
            {dict.landings.title}
          </h3>
          <p className="text-sm leading-relaxed text-gray-400">
            {dict.projects.landings.description}
          </p>
        </div>
        <a
          href={`${base}/`}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex shrink-0 items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-primary/50 hover:bg-primary/10 ${focus}`}
        >
          {dict.landings.cta}
          <span className="sr-only">. {dict.newTab}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="grid grid-cols-1 gap-5 px-6 pb-6 sm:grid-cols-3 sm:gap-4 sm:px-8 sm:pb-8">
        {landingExamples.map((example) => (
          <a
            key={example.id}
            href={`${base}${example.path}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`group min-w-0 overflow-hidden rounded-xl border border-white/10 bg-black/25 transition hover:border-secondary/50 ${focus}`}
          >
            <div className="relative aspect-video overflow-hidden bg-black">
              <Image
                src={`/demos/${example.id}.jpg`}
                alt={dict.landings.examples[example.id].imageAlt}
                fill
                sizes="(min-width: 1280px) 367px, (min-width: 640px) 33vw, 100vw"
                className="object-contain transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none"
              />
            </div>
            <div className="flex items-center justify-between gap-3 p-4">
              <div>
                <h4 className="mb-1 text-base font-semibold text-white">
                  {example.name}
                </h4>
                <p className="text-xs text-gray-400">
                  {dict.landings.examples[example.id].category}
                </p>
              </div>
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="text-secondary"
              />
              <span className="sr-only">{dict.newTab}</span>
            </div>
          </a>
        ))}
      </div>
    </article>
  );
}

export default function DemoProjects({ dict }: { dict: DemoDictionary }) {
  const [filter, setFilter] = useState<DemoGroup>("all");
  const visible = demoProjects.filter(
    (project) => filter === "all" || project.group === filter,
  );
  return (
    <section
      id="demos"
      aria-labelledby="demos-title"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/5 bg-background py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.08),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 md:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-xs tracking-[0.2em] text-secondary">
              {dict.eyebrow}
            </p>
            <h2
              id="demos-title"
              className="mb-6 text-4xl font-bold text-white md:text-6xl"
            >
              {dict.title_prefix}{" "}
              <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                {dict.title_highlight}
              </span>
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-gray-400 md:text-lg">
              {dict.description}
            </p>
          </div>
          <div className="flex items-center gap-3 self-start rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-gray-400 lg:self-auto">
            <MonitorSmartphone
              size={22}
              aria-hidden="true"
              className="text-secondary"
            />
            <span>{dict.experience}</span>
          </div>
        </div>
        <div className="mb-8 flex flex-col gap-5 border-b border-white/10 pb-6 sm:mb-10 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label={dict.filterLabel}
            className="flex flex-wrap gap-2"
          >
            {filters.map((group) => {
              const count =
                group === "all"
                  ? demoProjects.length
                  : demoProjects.filter((project) => project.group === group)
                      .length;
              return (
                <button
                  key={group}
                  type="button"
                  aria-pressed={filter === group}
                  aria-controls="demo-project-grid"
                  onClick={() => setFilter(group)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition sm:text-sm ${focus} ${filter === group ? "border-primary/60 bg-primary/15 text-white" : "border-white/10 bg-white/[0.02] text-gray-400 hover:border-white/25 hover:text-white"}`}
                >
                  {group === "all" && <Layers3 size={14} aria-hidden="true" />}
                  {dict.filters[group]}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${filter === group ? "bg-primary/20 text-orange-200" : "bg-white/5 text-gray-500"}`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <p
            aria-live="polite"
            aria-atomic="true"
            className="text-xs text-gray-500"
          >
            {visible.length}{" "}
            {visible.length === 1 ? dict.resultOne : dict.resultMany}
          </p>
        </div>
        <div
          id="demo-project-grid"
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((project) =>
            project.id === "landings" ? (
              <LandingCollection key={project.id} dict={dict} />
            ) : (
              <ProjectCard key={project.id} project={project} dict={dict} />
            ),
          )}
        </div>
        <p className="mt-7 max-w-3xl text-xs leading-relaxed text-gray-500">
          {dict.disclaimer}
        </p>
        <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="mb-2 font-mono text-[10px] tracking-[0.15em] text-secondary">
              {dict.contact.eyebrow}
            </p>
            <h3 className="text-xl font-semibold text-white sm:text-2xl">
              {dict.contact.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-400">
              {dict.contact.description}
            </p>
          </div>
          <a
            href="#contact"
            className={`inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-500 ${focus}`}
          >
            {dict.contact.cta}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
