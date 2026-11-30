const groups = [
  { label: 'AI & agentic systems', description: 'From LLM features to tool-using agents', skills: ['Agentic AI', 'Generative AI', 'Amazon Bedrock', 'AWS Strands', 'MCP servers', 'AI agents', 'Prompt engineering'] },
  { label: 'Architecture & backend', description: 'Systems built for scale and change', skills: ['Distributed systems', 'System design', 'Multi-tenant SaaS', 'Microservices', 'Concurrency control', 'Performance engineering', 'REST APIs'] },
  { label: 'Languages & frameworks', description: 'Practical, language-agnostic engineering', skills: ['Java', 'Python', 'Go', 'Spring Boot', 'Hibernate'] },
  { label: 'Data & platforms', description: 'Pipelines, storage, and cloud infrastructure', skills: ['Apache Kafka', 'Snowflake', 'Apache Oozie', 'AWS', 'GCP', 'Azure', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { label: 'Delivery & developer tools', description: 'Reliable execution from commit to production', skills: ['Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'Maven', 'Git', 'Claude', 'GitHub Copilot', 'Cursor'] },
]

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-y border-white/[0.07] bg-[#0e100e] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-5 md:grid-cols-[1fr_0.8fr] md:items-end"><div><p className="section-kicker">Toolkit / 02</p><h2 className="section-title">The right tools.<br />The right trade-offs.</h2></div><p className="max-w-lg text-base leading-7 text-zinc-400">A language-agnostic foundation across backend systems, cloud data platforms, and the emerging AI stack.</p></div>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => <article className="bg-[#0e100e] p-6 sm:p-7" key={group.label}><div className="mb-8 flex items-start justify-between"><div><p className="text-sm font-semibold text-white">{group.label}</p><p className="mt-1 text-xs text-zinc-500">{group.description}</p></div><span className="font-mono text-xs text-lime-300/70">0{index + 1}</span></div><ul className="flex flex-wrap gap-2">{group.skills.map((skill) => <li key={skill} className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-xs text-zinc-300">{skill}</li>)}</ul></article>)}
        </div>
      </div>
    </section>
  )
}
