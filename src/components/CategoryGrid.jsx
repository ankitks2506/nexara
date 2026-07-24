import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

export default function CategoryGrid({ categories, columns = 'home' }) {
  const reduce = useReducedMotion()
  const gridClass =
    columns === 'home'
      ? 'grid gap-5 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'

  return (
    <div className={gridClass}>
      {categories.map((category, index) => (
        <motion.article
          key={category.id}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.45,
            delay: reduce ? 0 : index * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={reduce ? undefined : { y: -6 }}
          className="group overflow-hidden rounded-xl border border-mist bg-white shadow-sm shadow-navy/5 transition hover:border-cerulean/30 hover:shadow-lg hover:shadow-blue/10"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-md bg-white/90 px-2 py-1 text-xs font-bold text-blue">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <div className="p-4 sm:p-5">
            <h3 className="text-base font-semibold text-navy group-hover:text-blue">
              {category.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate">{category.blurb}</p>
          </div>
        </motion.article>
      ))}
      {columns === 'home' && (
        <Link
          to="/products"
          className="flex min-h-[280px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-blue/30 bg-gradient-to-br from-blue/5 to-green/10 p-5 text-center text-sm font-semibold text-blue transition hover:border-blue/50 hover:from-blue/10 hover:to-green/15"
        >
          <span className="text-3xl font-light text-cerulean">+</span>
          View full portfolio
        </Link>
      )}
    </div>
  )
}
