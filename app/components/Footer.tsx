import { Github, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] px-6 py-7 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Omkar Mozar. Built with care in Pune.</p><div className="flex items-center gap-5"><a className="transition hover:text-lime-200" href="https://www.linkedin.com/in/omkar-mozar" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /></a><a className="transition hover:text-lime-200" href="https://github.com/OmkarMozar" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a><a className="transition hover:text-lime-200" href="#home">Back to top ↑</a></div></div>
    </footer>
  )
}
