import Image from "next/image";
import { ArrowUpRight, Car, House, UtensilsCrossed } from "lucide-react";
import type dictionary from "@/dictionaries/es.json";

const projects = [
  { id: "restaurant", name: "Mirutec Restaurant", host: "restaurant.mirutec.net", icon: UtensilsCrossed },
  { id: "smarthome", name: "Mirutec Home", host: "smarthome.mirutec.net", icon: House },
  { id: "smartcar", name: "Mirutec Drive", host: "smartcar.mirutec.net", icon: Car },
] as const;

export default function DemoProjects({ dict }: { dict: typeof dictionary.demos }) {
  return (
    <section id="demos" aria-labelledby="demos-title" className="relative scroll-mt-24 overflow-hidden border-t border-white/5 bg-background py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.08),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl md:mb-16">
          <p className="mb-4 font-mono text-xs tracking-[0.2em] text-secondary">{dict.eyebrow}</p>
          <h2 id="demos-title" className="mb-6 text-4xl font-bold text-white md:text-6xl">
            {dict.title_prefix} <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">{dict.title_highlight}</span>
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-gray-400">{dict.description}</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(({ id, name, host, icon: Icon }) => {
            const project = dict.projects[id];
            return (
              <a key={id} href={`https://${host}/`} target="_blank" rel="noopener noreferrer" className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_16px_48px_rgba(249,115,22,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
                  <div aria-hidden="true" className="flex shrink-0 gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-white/30" /><span className="h-1.5 w-1.5 rounded-full bg-white/20" /><span className="h-1.5 w-1.5 rounded-full bg-white/10" /></div>
                  <span className="truncate font-mono text-[10px] text-gray-400">{host}</span>
                  <ArrowUpRight size={13} aria-hidden="true" className="ml-auto shrink-0 text-gray-500 group-hover:text-primary" />
                </div>
                <div className="relative aspect-video overflow-hidden bg-black">
                  <Image src={`/demos/${id}.jpg`} alt={project.imageAlt} fill sizes="(min-width: 1280px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-contain" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex items-center gap-2 text-[10px] font-medium text-gray-400"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />{dict.badge}</div>
                  <p className="mb-3 font-mono text-[10px] tracking-wider text-secondary">{project.category}</p>
                  <h3 className="mb-3 flex items-center gap-3 text-xl font-bold text-white xl:text-2xl"><Icon size={22} aria-hidden="true" className="shrink-0 text-primary" />{name}</h3>
                  <p className="mb-6 text-sm leading-relaxed text-gray-400">{project.description}</p>
                  <ul aria-label={name} className="mb-6 flex flex-wrap gap-2">
                    {project.tags.map(tag => <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-gray-300">{tag}</li>)}
                  </ul>
                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5 text-sm font-semibold text-white">
                    <span>{dict.cta}<span className="sr-only">: {name}. {dict.newTab}</span></span>
                    <ArrowUpRight size={18} aria-hidden="true" className="text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
