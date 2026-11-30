const experiences = [
  {
    company: 'Druva', role: 'Senior Staff Software Engineer', period: 'May 2025 — Present', location: 'Pune, India', current: true,
    summary: 'Leading AI engineering and platform performance for enterprise data protection products.',
    highlights: [
      'Led Dru AI SRE, an AI-powered SRE assistant built with Amazon Bedrock, AWS Strands, Copilot v2, and MCP tools.',
      'Shipped Dru AI 3.0, the product’s first AI feature, bringing LLM-powered insights and automated workflows to reporting.',
      'Built reusable AI agents and MCP servers for automated debugging, bottleneck detection, and actionable engineering recommendations.',
      'Introduced account-level locking and concurrency controls so processing workflows can run independently and customer requests move faster.',
      'Optimized application and database performance, reducing execution time by 18× and infrastructure costs by over 50%.',
    ],
  },
  {
    company: 'Acquia', role: 'Staff Software Engineer · Senior Software Engineer', period: 'May 2021 — 2025', location: 'Pune, India',
    summary: 'Built data-intensive, multi-tenant product capabilities and modernized distributed data platforms.',
    highlights: [
      'Delivered product features that improved search and data handling across a multi-tenant digital experience platform.',
      'Built Java applications and Oozie workflows on Snowflake, with real-time data pipelines across AWS and GCP.',
      'Led performance work that cut processing times by more than 50%.',
      'Modernized legacy Cloudera workloads by migrating Spark and Hadoop applications to Snowflake.',
      'Partnered across engineering teams on code quality, technical planning, and continuous delivery.',
    ],
  },
  {
    company: 'Avaya', role: 'Software Engineer', period: 'Jan 2019 — May 2021', location: 'Pune, India',
    summary: 'Developed cloud-ready services for enterprise outbound communications and campaign management.',
    highlights: [
      'Designed a Java Spring Boot contact-list import microservice for campaign management workflows.',
      'Built REST services and product features backed by PostgreSQL, Microsoft SQL Server, and Oracle.',
      'Contributed to Campaign Director and Campaign Manager, and developed AngularJS product pages.',
    ],
  },
  {
    company: 'OnlineSales.AI', role: 'Software Design Engineer', period: 'Sep 2017 — Dec 2018', location: 'Pune, India',
    summary: 'Built reporting, campaign, and cloud infrastructure capabilities for a marketing platform.',
    highlights: [
      'Created a scalable data-population framework for AWS reporting clusters using Java, Ruby, and PostgreSQL.',
      'Integrated marketing campaign services and built management reports and hygiene alerts.',
      'Helped migrate product applications and services to Google Cloud and Azure.',
    ],
  },
  {
    company: 'OpenSpecimen · Krishagni', role: 'Software Development Intern', period: 'Jul 2017 — Aug 2017', location: 'Pune, India',
    summary: 'Contributed Java and Hibernate modules to a research biospecimen management platform.',
    highlights: ['Built a reusable mail task tracker and a Study Based Collections module for OpenSpecimen.'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-5 md:grid-cols-[1fr_0.8fr] md:items-end"><div><p className="section-kicker">Career / 01</p><h2 className="section-title">Built through<br className="hidden sm:block" /> real-world scale.</h2></div><p className="max-w-lg text-base leading-7 text-zinc-400">From product engineering to staff-level architecture, I’ve worked across SaaS, communications, cloud data, and now production AI.</p></div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {experiences.map((item, index) => <article className="grid gap-5 py-8 md:grid-cols-[190px_1fr] md:gap-12 md:py-10" key={item.company}>
            <div><p className="font-mono text-xs font-semibold text-white">{item.period}</p><p className="mt-2 text-sm text-zinc-600">{item.location}</p></div>
            <div><div className="flex flex-wrap items-center gap-3"><h3 className="text-xl font-semibold text-white">{item.company}</h3>{item.current && <span className="rounded-full border border-lime-300/25 bg-lime-300/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-lime-200">Current</span>}</div><p className="mt-1 text-sm text-lime-200">{item.role}</p><p className="mt-4 max-w-3xl text-sm leading-6 text-zinc-400">{item.summary}</p><ul className="mt-5 grid gap-3">{item.highlights.map((highlight) => <li className="flex gap-3 text-sm leading-6 text-zinc-300" key={highlight}><span className="mt-2 size-1 shrink-0 rounded-full bg-lime-300" />{highlight}</li>)}</ul><span className="sr-only">Experience {index + 1} of {experiences.length}</span></div>
          </article>)}
        </div>
      </div>
    </section>
  )
}
