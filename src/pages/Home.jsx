import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Reveal from '../components/Reveal'
import CategoryGrid from '../components/CategoryGrid'
import PageMeta from '../components/PageMeta'
import { company } from '../data/company'
import { highlightCategories, whyUs } from '../data/categories'

const trustItems = [
  { label: 'Established', value: String(company.established) },
  { label: 'Based in', value: 'Mumbai, India' },
  { label: 'Focus', value: 'Import & Export' },
  { label: 'Coverage', value: 'Domestic & Global' },
]

export default function Home() {
  return (
    <>
      <PageMeta
        title="Home"
        description="Nexara Global Trade Pvt Ltd — trusted import-export partner from Mumbai, India."
      />
      <Hero />

      <section className="border-b border-mist bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {trustItems.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.05}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
                {item.label}
              </p>
              <p className="mt-1 text-xl font-bold text-navy">{item.value}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-soft-mesh">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue">
              Who we are
            </p>
            <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
              Leading general trade across India&apos;s key export & import lines
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate">
              {company.description}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate">
              Based in Mumbai, India, we work with producers and buyers to move goods reliably —
              with transparent communication and compliance-aware execution.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue"
            >
              Learn more about us
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src="/images/hero-port.jpg"
                alt="Global shipping and logistics"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy/30 to-transparent" />
              <div className="absolute inset-0 flex items-end p-6 sm:p-8">
                <p className="text-lg font-semibold text-white sm:text-xl">
                  Simplifying imports and exports for growing businesses
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald">
              Portfolio
            </p>
            <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
              Trade categories we handle
            </h2>
            <p className="mt-3 text-slate">
              A broad registered portfolio spanning agri, textiles, chemicals, electronics, pharma,
              metals, and more.
            </p>
          </Reveal>
          <div className="mt-12">
            <CategoryGrid categories={highlightCategories} />
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-lime">
              Why Nexara
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Built for dependable cross-border trade
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="h-full border-l-2 border-green/60 pl-4">
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft-mesh">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal className="overflow-hidden rounded-2xl bg-brand-gradient px-6 py-12 text-center text-white sm:px-12">
            <h2 className="text-3xl font-bold sm:text-4xl">Ready to discuss your requirement?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              Share your product interest and destination market — we will respond with next steps.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/enquiry"
                className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:bg-mist"
              >
                Send Enquiry
              </Link>
              <a
                href={company.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                WhatsApp Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
