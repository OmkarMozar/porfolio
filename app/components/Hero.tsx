'use client'

import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles } from 'lucide-react'

const focusAreas = [
  'AI SRE and LLM-powered product workflows',
  'Reusable agents and Model Context Protocol servers',
  'Debugging automation and system bottleneck detection',
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pb-20 pt-36 sm:px-10 sm:pt-40 lg:px-16 lg:pb-28">
      <div className="hero-glow pointer-events-none absolute right-[-10rem] top-20 h-[30rem] w-[30rem] rounded-full" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300">
            <span className="size-2 rounded-full bg-lime-300 shadow-[0_0_12px_#bef264]" /> Pune, India <span className="text-zinc-600">/</span> Open to meaningful challenges
          </p>
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.28em] text-lime-300">Senior Staff Software Engineer</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-7xl lg:text-[5.5rem]">
            I build systems<br />that <span className="text-lime-300">scale</span> and think.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
            Distributed platforms, real-time data, and production AI agents. I turn complex engineering problems into resilient products and measurable impact.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a className="inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3.5 font-semibold text-zinc-950 transition hover:bg-lime-200" href="#experience">Explore my work <ArrowDown size={17} /></a>
            <a className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-medium text-white transition hover:border-lime-300/60 hover:text-lime-200" href="mailto:omimozar@gmail.com">Get in touch <ArrowUpRight size={17} /></a>
          </div>
          <div className="mt-10 flex items-center gap-5 text-zinc-400">
            <a aria-label="LinkedIn profile" className="transition hover:text-lime-300" href="https://www.linkedin.com/in/omkar-mozar" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
            <a aria-label="GitHub profile" className="transition hover:text-lime-300" href="https://github.com/OmkarMozar" target="_blank" rel="noreferrer"><Github size={20} /></a>
            <span className="h-5 w-px bg-white/15" />
            <span className="font-mono text-xs font-bold tracking-wide text-white">JAVA · PYTHON · GO · AI</span>
          </div>
        </div>
        <aside aria-labelledby="current-focus-title" className="relative rounded-[2rem] border border-white/10 bg-[#111310] p-7 shadow-2xl shadow-black/20 sm:p-9">
          <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-lime-300/10 text-lime-300"><Sparkles size={19} /></span><p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">Current focus / Druva</p></div>
          <h2 id="current-focus-title" className="mt-8 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl">Making AI useful in the real world.</h2>
          <p className="mt-4 text-sm leading-6 text-zinc-400">Building practical AI capabilities for engineering teams—from product insights to automated investigation.</p>
          <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">{focusAreas.map((area) => <li className="flex gap-3 py-4 text-sm leading-6 text-zinc-300" key={area}><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-lime-300" />{area}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-2">{['Amazon Bedrock', 'AWS Strands', 'MCP'].map((technology) => <span className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] text-zinc-400" key={technology}>{technology}</span>)}</div>
        </aside>
      </div>
      <div className="mx-auto mt-20 max-w-7xl border-t border-white/10 pt-6"><p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-white">Building since 2017 <span className="px-2 text-lime-300">—</span> Druva · Acquia · Avaya · OnlineSales.AI</p></div>
    </section>
  )
}
