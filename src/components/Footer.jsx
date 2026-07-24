import { Link } from 'react-router-dom'
import { company } from '../data/company'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={company.logo} alt="" className="h-12 w-auto" />
            <div>
              <p className="text-lg font-bold tracking-wide">{company.shortName}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-green/90">Global Trade Pvt Ltd</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            {company.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-cerulean">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li>
              <Link to="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-white">
                Products
              </Link>
            </li>
            <li>
              <Link to="/certificates" className="hover:text-white">
                Certificates
              </Link>
            </li>
            <li>
              <Link to="/enquiry" className="hover:text-white">
                Enquiry
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-cerulean">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li>
              <a href={`tel:${company.phoneTel}`} className="hover:text-white">
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </li>
            <li className="leading-relaxed">{company.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p>Established {company.established} · {company.city}</p>
        </div>
      </div>
    </footer>
  )
}
