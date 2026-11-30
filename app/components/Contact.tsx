import { ArrowUpRight, Mail, MapPin } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-6 pb-24 pt-12 sm:px-10 lg:px-16 lg:pb-32">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#111410] p-8 sm:p-12 lg:p-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-lime-300/[0.07] blur-3xl" />
        <div className="relative grid gap-10 md:grid-cols-[1fr_auto] md:items-end"><div><p className="section-kicker">Next / Let’s talk</p><h2 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl">Good systems start with a good conversation.</h2><p className="mt-6 max-w-xl text-base leading-7 text-zinc-400">If you’re solving an interesting systems problem or building practical AI products, I’d be glad to hear about it.</p></div><a className="inline-flex w-fit items-center gap-3 rounded-full bg-lime-300 px-6 py-4 font-semibold text-zinc-950 transition hover:bg-lime-200" href="mailto:omimozar@gmail.com">Say hello <ArrowUpRight size={18} /></a></div>
        <div className="relative mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6 text-sm text-zinc-400"><a className="inline-flex items-center gap-2 transition hover:text-lime-200" href="mailto:omimozar@gmail.com"><Mail size={16} />omimozar@gmail.com</a><span className="inline-flex items-center gap-2"><MapPin size={16} />Pune, Maharashtra, India</span><a className="transition hover:text-lime-200" href="tel:+918668918283">+91 86689 18283</a></div>
      </div>
    </section>
  )
}
