const principles = [
  { number: '01', title: 'Systems thinking', text: 'I start with the constraints—throughput, reliability, cost, and the people who operate the system.' },
  { number: '02', title: 'Useful AI', text: 'I focus on AI that fits into real workflows: grounded tools, reusable agents, and observable outcomes.' },
  { number: '03', title: 'Measured impact', text: 'I care about what changes after launch: faster execution, lower operating costs, and better customer outcomes.' },
]

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-white/[0.07] bg-[#0e100e] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div><p className="section-kicker">About / 00</p><h2 className="section-title">Engineering<br />with intent.</h2><p className="mt-7 max-w-md text-base leading-7 text-zinc-400">I’m Omkar, a Pune-based software engineer with 9+ years building distributed systems, multi-tenant SaaS, data platforms, and production AI. I enjoy taking complicated technical challenges and making them simpler, faster, and more useful.</p><p className="mt-5 max-w-md text-base leading-7 text-zinc-400">My approach is grounded in backend engineering and system design—and shaped by curiosity, collaboration, and a relentless focus on quality.</p><a className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-lime-200 underline decoration-lime-300/30 underline-offset-4 transition hover:decoration-lime-300" href="https://snowflakeconcepts.hashnode.dev/" target="_blank" rel="noreferrer">Read my Snowflake notes <span aria-hidden="true">↗</span></a></div>
        <div className="border-t border-white/10">{principles.map((item) => <article className="grid grid-cols-[48px_1fr] gap-4 border-b border-white/10 py-7 sm:grid-cols-[64px_1fr] sm:gap-6" key={item.number}><span className="font-mono text-xs text-lime-300">{item.number}</span><div><h3 className="text-lg font-medium text-white">{item.title}</h3><p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">{item.text}</p></div></article>)}<article className="grid grid-cols-[48px_1fr] gap-4 py-7 sm:grid-cols-[64px_1fr] sm:gap-6"><span className="font-mono text-xs text-lime-300">EDU</span><div><h3 className="text-lg font-medium text-white">B.E. Computer Engineering</h3><p className="mt-2 text-sm leading-6 text-zinc-400">Vishwakarma Institute of Information Technology · 2013–2017</p></div></article></div>
      </div>
    </section>
  )
}
