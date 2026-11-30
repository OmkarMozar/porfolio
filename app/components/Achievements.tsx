const highlights = [
  { label: 'Engineering impact', title: '18× faster execution', detail: 'End-to-end application and database optimization at Druva.' },
  { label: 'Cloud economics', title: '50%+ lower infrastructure cost', detail: 'Performance engineering that improved efficiency and reduced spend.' },
  { label: 'Applied AI', title: 'Reusable agent foundations', detail: 'MCP servers and AI agents for debugging, bottleneck discovery, and engineering insights.' },
  { label: 'Innovation', title: 'Patent holder', detail: 'Co-inventor of “Systems and Methods To Terminate an Active Communication.”' },
]

export default function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24 px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14"><p className="section-kicker">Selected outcomes / 03</p><h2 className="section-title">Results over<br />just output.</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{highlights.map((item, index) => <article className="group min-h-56 rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:border-lime-300/30 hover:bg-lime-300/[0.035]" key={item.title}><div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">{item.label}</span><span className="font-mono text-xs text-lime-300">0{index + 1}</span></div><h3 className="mt-10 text-2xl font-semibold leading-tight tracking-tight text-white">{item.title}</h3><p className="mt-3 text-sm leading-6 text-zinc-400">{item.detail}</p></article>)}</div>
        <p className="mt-8 max-w-3xl text-sm leading-6 text-zinc-500">Earlier in my career, I also contributed to the Google Summer of Code project “Code Use Per Android Permission” as part of my computer engineering studies.</p>
      </div>
    </section>
  )
}
