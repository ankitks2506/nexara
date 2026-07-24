import Reveal from '../components/Reveal'
import CategoryGrid from '../components/CategoryGrid'
import PageMeta from '../components/PageMeta'
import { exportCategories, importCategories } from '../data/categories'

export default function Products() {
  return (
    <>
      <PageMeta
        title="Products"
        description="Import and export product categories handled by Nexara Global Trade Pvt Ltd."
      />

      <section className="bg-brand-gradient pt-28 pb-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-lime/90">
              Products
            </p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Our trade portfolio</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/85">
              Full registered import and export category coverage for flexible general trading —
              with short blurbs for each line we are set up to handle.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">Export goods</h2>
            <p className="mt-2 max-w-2xl text-slate">
              Categories we export from India, including agricultural and allied products.
            </p>
          </Reveal>
          <div className="mt-8">
            <CategoryGrid categories={exportCategories} columns="full" />
          </div>
        </div>
      </section>

      <section className="bg-soft-mesh">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">Import goods</h2>
            <p className="mt-2 max-w-2xl text-slate">
              Categories we import to support manufacturing, retail, and commercial demand in India.
            </p>
          </Reveal>
          <div className="mt-8">
            <CategoryGrid categories={importCategories} columns="full" />
          </div>
        </div>
      </section>
    </>
  )
}
