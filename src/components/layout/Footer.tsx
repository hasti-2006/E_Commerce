import { Link } from 'react-router-dom'

const FOOTER_COLS = [
  {
    title: 'Shop',
    links: [
      { label: 'All Collection',   to: '/shop' },
      { label: 'New Arrivals', to: '/shop?tag=New' },
      { label: 'Outerwear',    to: '/shop?category=outerwear' },
      { label: 'Dresses',      to: '/shop?category=dresses' },
      { label: 'Tops',         to: '/shop?category=tops' },
      { label: 'Bottoms',      to: '/shop?category=bottoms' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Size Guide', to: '#' },
      { label: 'Shipping',   to: '#' },
      { label: 'Returns',    to: '#' },
      { label: 'Care Guide', to: '#' },
      { label: 'Contact',    to: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About',          to: '#' },
      { label: 'Sustainability', to: '#' },
      { label: 'Press',          to: '#' },
      { label: 'Careers',        to: '#' },
    ],
  },
]

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border pt-10 md:pt-16 pb-8 md:pb-10 px-4 md:px-8 mt-16 md:mt-[120px]">
      <div className="max-w-[1400px] mx-auto">

        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-8 md:gap-12 mb-10 md:mb-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <h2 className="font-serif font-light text-[24px] md:text-[28px] tracking-[0.3em] uppercase mb-3 md:mb-4">
              Fashion
            </h2>
            <p className="text-[13px] text-muted leading-[1.8] max-w-[280px]">
              Quiet luxury for the considered wardrobe. Each piece is made to
              last, designed to move with you through every season.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <p className="text-[10px] tracking-[0.18em] uppercase text-muted mb-5 font-medium">
                {col.title}
              </p>
              <ul className="list-none space-y-[10px]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[13px] text-ink no-underline transition-colors duration-200 hover:text-muted"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-5 md:pt-6 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0">
          <p className="text-[12px] text-muted">
            © 2026Fashion. All rights reserved.
          </p>
          <p className="text-[12px] text-muted">Crafted with intention.</p>
        </div>
      </div>
    </footer>
  )
}
