'use client'

import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#090b09]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-4 sm:px-10 lg:px-16">
        <Link href="#home" className="flex items-center gap-3" aria-label="Omkar Mozar, home"><span className="grid size-9 place-items-center rounded-xl bg-lime-300 font-mono text-sm font-bold text-zinc-950">OM</span><span className="whitespace-nowrap text-sm font-semibold tracking-wide text-white">OMKAR MOZAR</span></Link>
        <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-7">
          {links.map((link) => <a className={`text-[11px] text-zinc-400 transition hover:text-lime-200 sm:text-sm ${link.label === 'Expertise' || link.label === 'Experience' ? 'max-[420px]:hidden' : ''}`} href={link.href} key={link.href}>{link.label}</a>)}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
