'use client'

import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles } from 'lucide-react'

const highlights = [
  { value: '9+', label: 'years building software' },
  { value: '18×', label: 'faster execution' },
  { value: '50%+', label: 'infra cost saved' },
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
            <span className="font-mono text-xs tracking-wide">JAVA · PYTHON · GO · AI</span>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-[2rem] border border-white/10 bg-[#111310] p-6 shadow-2xl shadow-black/30 sm:p-8">
            <div className="mb-10 flex items-center justify-between">
              <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-lime-300/10 text-lime-300"><Sparkles size={19} /></span><div><p className="text-sm font-medium text-white">Engineering impact</p><p className="text-xs text-zinc-500">A few outcomes I’m proud of</p></div></div>
              <span className="font-mono text-xs text-zinc-600">01 / 03</span>
            </div>
            <div className="space-y-7">
              {highlights.map((item, index) => <div className="border-t border-white/10 pt-5" key={item.label}><div className="flex items-baseline justify-between gap-4"><span className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{item.value}</span><span className="font-mono text-xs text-zinc-600">0{index + 1}</span></div><p className="mt-2 text-sm text-zinc-400">{item.label}</p></div>)}
            </div>
            <div className="mt-8 flex items-center gap-2 rounded-xl border border-lime-300/10 bg-lime-300/[0.05] px-4 py-3 text-sm text-lime-100"><span className="size-1.5 rounded-full bg-lime-300" /> Currently building AI systems at Druva</div>
          </div>
          <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-full border border-lime-300/20" />
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-7xl border-t border-white/10 pt-6"><p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-600">Building since 2017 <span className="px-2 text-lime-300">—</span> Druva · Acquia · Avaya · OnlineSales.AI</p></div>
    </section>
  )
}
