import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import PageMeta from '../components/PageMeta'
import { company } from '../data/company'

export default function About() {
  return (
    <>
      <PageMeta
        title="About"
        description="About Nexara Global Trade Pvt Ltd — established 2026, based in Mumbai, India."
      />

      <section className="bg-brand-gradient pt-28 pb-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-lime/90">About</p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{company.name}</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/85">{company.tagline}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl font-bold text-navy">Our story</h2>
            <p className="mt-4 text-base leading-relaxed text-slate">
              Founded in {company.established}, {company.name} was created to help businesses move
              goods across borders with clarity and care. We operate as a general trading partner —
              sourcing, coordinating, and supporting import and export requirements across a wide
              registered product portfolio.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate">
              Based in Mumbai, India, we work closely with suppliers and buyers to match product
              quality, documentation readiness, and shipment timelines to real market needs.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-2xl bg-soft-mesh p-8">
              <dl className="space-y-6">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
                    Established
                  </dt>
                  <dd className="mt-1 text-2xl font-bold text-navy">{company.established}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
                    Headquarters
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-navy">{company.address}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
                    Markets served
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-navy">Domestic & Global</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
                    Business type
                  </dt>
                  <dd className="mt-1 text-lg font-semibold text-navy">
                    Importers, Exporters & General Traders
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft-mesh">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-bold text-navy">What we do</h2>
            <p className="mt-4 text-slate leading-relaxed">
              We connect producers and manufacturers with international and domestic buyers. Our
              process typically covers requirement capture, supplier alignment, commercial
              negotiation support, documentation coordination, and logistics follow-through.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: 'Source',
                text: 'Identify reliable suppliers matched to your product brief and quality expectations.',
              },
              {
                title: 'Coordinate',
                text: 'Align pricing, packaging, and paperwork so shipments move without unnecessary friction.',
              },
              {
                title: 'Deliver',
                text: 'Support dispatch and communication through to delivery milestones at destination.',
              },
            ].map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="h-full rounded-xl border border-mist bg-white p-6">
                  <p className="text-sm font-bold text-blue">0{i + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <Link
              to="/enquiry"
              className="inline-flex rounded-md bg-gradient-to-r from-blue to-emerald px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Start a conversation
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
