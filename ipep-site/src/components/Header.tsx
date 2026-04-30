'use client'

import Link from 'next/link'
import { useState } from 'react'

const navLinks = [
  { label: 'Sobre Nós',   href: '/sobre'       },
  { label: 'Ministérios', href: '/ministerios'  },
  { label: 'Eventos',     href: '/agenda'       },
  { label: 'Recursos',    href: '/estudos'      },
  { label: 'Contato',     href: '/contato'      },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white border-b border-[#e8d5a0]/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between gap-6">

        {/* LOGO — left */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          {/* Arch icon */}
          <div className="relative w-8 h-9 flex items-end justify-center">
            <div className="absolute top-0 w-8 h-8 border-[2.5px] border-[#C8860A] rounded-t-full border-b-0" />
            <div className="w-8 h-[2.5px] bg-[#C8860A] rounded-full" />
          </div>
          <div className="leading-tight">
            <div className="text-[0.58rem] font-black text-[#1C1200] tracking-wide uppercase leading-none">Igreja Pentecostal</div>
            <div className="text-[0.58rem] font-black text-[#C8860A] tracking-wide uppercase leading-none">do Evangelho Pleno</div>
          </div>
        </Link>

        {/* NAV — center */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[0.78rem] font-semibold text-[#2A1C00] hover:text-[#C8860A] transition-colors tracking-wide uppercase"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA — right */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <Link
            href="/ao-vivo"
            className="bg-[#C8860A] hover:bg-[#B8750A] text-white text-[0.72rem] font-bold px-5 py-2.5 rounded tracking-widest uppercase transition-colors"
          >
            Assista Online
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-[#C8860A] text-xl" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#E8D5A0] px-6 py-5 flex flex-col gap-4">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href} className="text-sm font-semibold text-[#2A1C00] uppercase tracking-wide">
              {l.label}
            </Link>
          ))}
          <Link href="/ao-vivo" className="bg-[#C8860A] text-white text-sm font-bold px-4 py-2.5 rounded text-center uppercase tracking-widest">
            Assista Online
          </Link>
        </div>
      )}
    </header>
  )
}
