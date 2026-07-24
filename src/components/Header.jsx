import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { company } from '../data/company'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/enquiry', label: 'Enquiry' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-white/10 bg-navy-deep/95 shadow-lg shadow-navy/20 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={company.logo}
            alt={`${company.name} logo`}
            className="h-11 w-auto sm:h-12"
          />
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-bold tracking-[0.18em] text-white">
              {company.shortName}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-green/90">
              Global Trade
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-white/75 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={`tel:${company.phoneTel}`}
            className="ml-2 rounded-md bg-gradient-to-r from-blue to-emerald px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue/30 transition hover:brightness-110"
          >
            Call Us
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-white lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-0.5 w-full bg-white transition ${open ? 'translate-y-2 rotate-45' : ''}`}
            />
            <span className={`h-0.5 w-full bg-white transition ${open ? 'opacity-0' : ''}`} />
            <span
              className={`h-0.5 w-full bg-white transition ${open ? '-translate-y-2 -rotate-45' : ''}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy-deep px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-base font-medium ${
                    isActive ? 'bg-white/10 text-white' : 'text-white/80'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <a
              href={company.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-md bg-gradient-to-r from-blue to-emerald px-3 py-3 text-center text-base font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              WhatsApp Enquiry
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
