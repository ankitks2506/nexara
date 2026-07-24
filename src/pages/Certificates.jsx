import Reveal from '../components/Reveal'
import PageMeta from '../components/PageMeta'
import { company } from '../data/company'

const coreLicenses = [
  {
    title: 'IEC (Import Export Code)',
    detail: 'Mandatory DGFT code for commercial import/export. Keep the annual profile update current (Apr–Jun).',
  },
  {
    title: 'GST Registration + LUT',
    detail: 'GST for compliant trade; file LUT each financial year for zero-rated goods exports without paying IGST upfront.',
  },
  {
    title: 'Company / firm registration',
    detail: 'Valid MCA registration for the Pvt Ltd entity conducting trade.',
  },
  {
    title: 'Bank AD Code',
    detail: 'Obtain from your bank and register on ICEGATE for ports you ship from.',
  },
  {
    title: 'Local trade license',
    detail: 'Municipal / shop establishment trade license for commercial operations.',
  },
]

const categoryGuidance = [
  {
    cluster: 'Food, agri, marine',
    items: 'FSSAI; APEDA (many agri/food exports); MPEDA (fish/marine); phytosanitary / health certificates as applicable.',
  },
  {
    cluster: 'Pharmaceuticals',
    items: 'CDSCO / drug licenses; quality docs (e.g. COA); export NOCs as required.',
  },
  {
    cluster: 'Chemicals',
    items: 'Product-dependent clearances; always check ITC(HS) restricted lists on DGFT.',
  },
  {
    cluster: 'Electronics / electrical / mechanical',
    items: 'Often BIS Compulsory Registration for notified goods.',
  },
  {
    cluster: 'Gems & jewellery',
    items: 'GJEPC membership strongly recommended; hallmarking for gold jewellery.',
  },
  {
    cluster: 'Textiles & apparel',
    items: 'AEPC / related EPC membership useful for schemes and networking.',
  },
  {
    cluster: 'Leather',
    items: 'CLE (Council for Leather Exports) membership often helpful.',
  },
  {
    cluster: 'Wood & articles',
    items: 'Phytosanitary certificates; CITES where restricted species apply.',
  },
  {
    cluster: 'Automobiles / transport equipment',
    items: 'Type approvals and DGFT restrictions for specific HS codes.',
  },
  {
    cluster: 'General trading',
    items: 'Core IEC + GST + AD Code may suffice until a regulated line is shipped.',
  },
]

export default function Certificates() {
  return (
    <>
      <PageMeta
        title="Certificates"
        description="GST, Trade License, and Indian import-export compliance guidance from Nexara Global Trade."
      />

      <section className="bg-brand-gradient pt-28 pb-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-lime/90">
              Certificates
            </p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Licenses & compliance</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/85">
              We maintain GST and Trade License documentation, and obtain or renew category-specific
              clearances as required for each trade.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">Our certificates</h2>
            <p className="mt-2 text-slate">
              Scans can be shared on request. Placeholder tiles below until certificate images are uploaded.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {company.certificates.map((cert, i) => (
              <Reveal key={cert.id} delay={i * 0.06}>
                <article className="h-full rounded-xl border border-mist bg-soft-mesh p-6">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                      cert.status === 'held'
                        ? 'bg-green/15 text-emerald'
                        : 'bg-blue/10 text-blue'
                    }`}
                  >
                    {cert.status === 'held' ? 'Held' : 'As required'}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-navy">{cert.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{cert.description}</p>
                  <div className="mt-6 flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-slate/25 bg-white text-center text-xs text-slate">
                    Certificate image placeholder
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft-mesh">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">
              Core licenses for Indian import-export businesses
            </h2>
            <p className="mt-2 max-w-3xl text-slate">
              Typical foundational requirements for companies trading goods internationally from India.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {coreLicenses.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.04}>
                <div className="rounded-xl border border-mist bg-white p-5">
                  <h3 className="font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 text-sm text-slate">
            Per-shipment documents typically include commercial invoice, packing list, bill of
            lading / airway bill, shipping bill, and Certificate of Origin when buyers or FTAs
            require it.
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">
              Category-specific clearances
            </h2>
            <p className="mt-2 max-w-3xl text-slate">
              Because our registered portfolio is broad, additional licenses apply only when that
              product line is actually traded. Always verify HS-code rules on DGFT before shipment.
            </p>
          </Reveal>
          <div className="mt-8 overflow-hidden rounded-xl border border-mist">
            <div className="divide-y divide-mist">
              {categoryGuidance.map((row, i) => (
                <Reveal key={row.cluster} delay={i * 0.03} className="grid gap-2 bg-white px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                  <p className="text-sm font-semibold text-navy">{row.cluster}</p>
                  <p className="text-sm leading-relaxed text-slate">{row.items}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="mt-8 rounded-xl border border-amber-200/80 bg-amber-50 px-5 py-4 text-sm text-amber-950/80">
            This page is for general business guidance only and is not legal advice. Requirements
            vary by exact HS code, destination, and shipment type.
          </Reveal>
        </div>
      </section>
    </>
  )
}
