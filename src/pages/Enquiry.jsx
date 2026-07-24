import { useState } from 'react'
import Reveal from '../components/Reveal'
import PageMeta from '../components/PageMeta'
import { company } from '../data/company'
import { exportCategories, importCategories } from '../data/categories'

const productOptions = [
  ...exportCategories.map((c) => `Export: ${c.name}`),
  ...importCategories.map((c) => `Import: ${c.name}`),
]

const initialForm = {
  name: '',
  email: '',
  phone: '',
  companyName: '',
  productInterest: '',
  message: '',
}

export default function Enquiry() {
  const [form, setForm] = useState(initialForm)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Trade enquiry from ${form.name || 'website visitor'}`)
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone}`,
        `Company: ${form.companyName}`,
        `Product interest: ${form.productInterest}`,
        '',
        'Message:',
        form.message,
      ].join('\n'),
    )
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <PageMeta
        title="Enquiry"
        description="Send a trade enquiry to Nexara Global Trade Pvt Ltd."
      />

      <section className="bg-brand-gradient pt-28 pb-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-lime/90">
              Enquiry
            </p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Let us know your requirements</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/85">
              Tell us what you want to import or export — we will get back with next steps.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft-mesh">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-mist bg-white p-6 shadow-sm shadow-navy/5 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-navy">
                  Full name
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    className="mt-1.5 w-full rounded-md border border-mist bg-snow px-3 py-2.5 text-sm outline-none ring-blue/30 focus:ring-2"
                  />
                </label>
                <label className="block text-sm font-medium text-navy">
                  Email
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    className="mt-1.5 w-full rounded-md border border-mist bg-snow px-3 py-2.5 text-sm outline-none ring-blue/30 focus:ring-2"
                  />
                </label>
                <label className="block text-sm font-medium text-navy">
                  Phone
                  <input
                    required
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    className="mt-1.5 w-full rounded-md border border-mist bg-snow px-3 py-2.5 text-sm outline-none ring-blue/30 focus:ring-2"
                  />
                </label>
                <label className="block text-sm font-medium text-navy">
                  Company
                  <input
                    name="companyName"
                    value={form.companyName}
                    onChange={onChange}
                    className="mt-1.5 w-full rounded-md border border-mist bg-snow px-3 py-2.5 text-sm outline-none ring-blue/30 focus:ring-2"
                  />
                </label>
              </div>

              <label className="mt-4 block text-sm font-medium text-navy">
                Product interest
                <select
                  name="productInterest"
                  value={form.productInterest}
                  onChange={onChange}
                  className="mt-1.5 w-full rounded-md border border-mist bg-snow px-3 py-2.5 text-sm outline-none ring-blue/30 focus:ring-2"
                >
                  <option value="">Select a category</option>
                  {productOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="mt-4 block text-sm font-medium text-navy">
                Requirement details
                <textarea
                  required
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                  className="mt-1.5 w-full rounded-md border border-mist bg-snow px-3 py-2.5 text-sm outline-none ring-blue/30 focus:ring-2"
                />
              </label>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="rounded-md bg-gradient-to-r from-blue to-emerald px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  Submit via Email
                </button>
                <a
                  href={company.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-emerald/40 px-6 py-3 text-sm font-semibold text-emerald transition hover:bg-green/10"
                >
                  WhatsApp instead
                </a>
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl bg-navy p-6 text-white sm:p-8">
              <h2 className="text-xl font-semibold">Contact details</h2>
              <ul className="mt-6 space-y-4 text-sm text-white/80">
                <li>
                  <p className="text-xs uppercase tracking-[0.18em] text-cerulean">Phone / WhatsApp</p>
                  <a href={`tel:${company.phoneTel}`} className="mt-1 block text-base text-white hover:underline">
                    {company.phone}
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-[0.18em] text-cerulean">Email</p>
                  <a href={`mailto:${company.email}`} className="mt-1 block text-base text-white hover:underline">
                    {company.email}
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-[0.18em] text-cerulean">Office</p>
                  <p className="mt-1 text-base leading-relaxed text-white">{company.address}</p>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
