import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { company } from '../data/company'

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden">
      <img
        src="/images/hero-port.jpg"
        alt="Cargo ship with containers at sea"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-navy-deep/90 via-navy/75 to-emerald/50" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-20 pt-32 sm:px-6 sm:pb-24 sm:pt-36">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <h1 className="hero-title-gradient text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Nexara Global Trade Pvt Ltd
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {company.tagline} Your partner for quality imports and exports from India across a wide
            general trading portfolio.
          </p>
          <p className="mt-3 text-sm font-medium uppercase tracking-[0.18em] text-lime/90">
            Based in Mumbai, India
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:bg-mist"
            >
              View Products
            </Link>
            <Link
              to="/enquiry"
              className="rounded-md bg-gradient-to-r from-blue to-emerald px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-navy/30 transition hover:brightness-110"
            >
              Send Enquiry
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
