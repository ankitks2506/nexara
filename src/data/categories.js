const images = {
  chemicals: '/categories/chemicals.jpg',
  electronics: '/categories/electronics.jpg',
  engineering: '/categories/engineering.jpg',
  marine: '/categories/marine.jpg',
  food: '/categories/food.jpg',
  leather: '/categories/leather.jpg',
  plastic: '/categories/plastic.jpg',
  textile: '/categories/textile.jpg',
  gems: '/categories/gems.jpg',
  pharma: '/categories/pharma.jpg',
  wood: '/categories/wood.jpg',
  metal: '/categories/metal.jpg',
  mechanical: '/categories/mechanical.jpg',
  transport: '/categories/transport.jpg',
  agri: '/categories/agri.jpg',
  general: '/categories/general.jpg',
}

export const importCategories = [
  {
    id: 'chemicals',
    name: 'Chemicals or Allied Products',
    image: images.chemicals,
    blurb: 'Industrial chemicals and allied materials sourced for manufacturing and trade partners.',
  },
  {
    id: 'electronics',
    name: 'Electronic Products',
    image: images.electronics,
    blurb: 'Consumer and industrial electronics aligned to buyer specifications and compliance needs.',
  },
  {
    id: 'engineering',
    name: 'Engineering Products',
    image: images.engineering,
    blurb: 'Engineering goods and components supporting infrastructure and industrial demand.',
  },
  {
    id: 'marine',
    name: 'Fish or Marine Products',
    image: images.marine,
    blurb: 'Marine and seafood products handled with care for quality-sensitive global buyers.',
  },
  {
    id: 'food',
    name: 'Food Products',
    image: images.food,
    blurb: 'Food commodities and packaged goods for retail, wholesale, and institutional channels.',
  },
  {
    id: 'leather',
    name: 'Leather Products',
    image: images.leather,
    blurb: 'Leather goods and related articles for fashion, industrial, and lifestyle markets.',
  },
  {
    id: 'plastic',
    name: 'Plastic and Allied Products',
    image: images.plastic,
    blurb: 'Plastics, polymers, and allied materials for packaging and manufacturing use.',
  },
  {
    id: 'textile',
    name: 'Textile & Apparel Products',
    image: images.textile,
    blurb: 'Fabrics, apparel, and textile products connecting Indian makers to overseas demand.',
  },
  {
    id: 'gems',
    name: 'Gems and Jewellery Products',
    image: images.gems,
    blurb: 'Gems, jewellery, and related products for specialised international trade partners.',
  },
  {
    id: 'pharma',
    name: 'Pharmaceutical Products',
    image: images.pharma,
    blurb: 'Pharmaceutical products traded with attention to documentation and quality standards.',
  },
  {
    id: 'wood',
    name: 'Wood and Articles',
    image: images.wood,
    blurb: 'Wood and wood articles for construction, furniture, and industrial applications.',
  },
  {
    id: 'metal',
    name: 'Metal & Articles of Metal',
    image: images.metal,
    blurb: 'Metals and fabricated metal articles for engineering and commercial supply chains.',
  },
  {
    id: 'mechanical',
    name: 'Mechanical and Electrical Equipments',
    image: images.mechanical,
    blurb: 'Mechanical and electrical equipment for plants, workshops, and project requirements.',
  },
  {
    id: 'transport',
    name: 'Automobiles, Aircrafts and Other Transport Equipment',
    image: images.transport,
    blurb: 'Transport equipment and related parts for automotive and mobility markets.',
  },
  {
    id: 'general-import',
    name: 'General Trading',
    image: images.general,
    blurb: 'Flexible general trading across additional HS lines based on buyer requirements.',
  },
]

export const exportCategories = [
  {
    id: 'exp-chemicals',
    name: 'Chemicals or Allied Products',
    image: images.chemicals,
    blurb: 'Indian-origin chemicals and allied products for international industrial buyers.',
  },
  {
    id: 'exp-electronics',
    name: 'Electronic Products',
    image: images.electronics,
    blurb: 'Electronics exports coordinated with packaging, labelling, and shipment readiness.',
  },
  {
    id: 'exp-engineering',
    name: 'Engineering Products',
    image: images.engineering,
    blurb: 'Engineering exports connecting Indian manufacturers to overseas projects.',
  },
  {
    id: 'exp-marine',
    name: 'Fish or Marine Products',
    image: images.marine,
    blurb: 'Marine product exports managed with cold-chain and compliance awareness.',
  },
  {
    id: 'exp-food',
    name: 'Food Products',
    image: images.food,
    blurb: 'Food product exports for wholesalers, distributors, and brand partners abroad.',
  },
  {
    id: 'exp-leather',
    name: 'Leather Products',
    image: images.leather,
    blurb: 'Leather exports spanning finished goods and related trade categories.',
  },
  {
    id: 'exp-plastic',
    name: 'Plastic and Allied Products',
    image: images.plastic,
    blurb: 'Plastic and allied product exports for packaging and industrial use cases.',
  },
  {
    id: 'exp-textile',
    name: 'Textile & Apparel Products',
    image: images.textile,
    blurb: 'Textile and apparel exports showcasing Indian craftsmanship and scale.',
  },
  {
    id: 'exp-gems',
    name: 'Gems and Jewellery Products',
    image: images.gems,
    blurb: 'Gems and jewellery exports for specialised global trading networks.',
  },
  {
    id: 'exp-agri',
    name: 'Agricultural or Allied Products',
    image: images.agri,
    blurb: 'Agricultural and allied products from India for food and commodity markets.',
  },
  {
    id: 'exp-general',
    name: 'General Trading',
    image: images.general,
    blurb: 'End-to-end general export trading tailored to buyer briefs and market needs.',
  },
  {
    id: 'exp-pharma',
    name: 'Pharmaceutical Products',
    image: images.pharma,
    blurb: 'Pharmaceutical exports supported by quality documentation and careful logistics.',
  },
  {
    id: 'exp-wood',
    name: 'Wood and Articles',
    image: images.wood,
    blurb: 'Wood and articles exports for furniture, construction, and industrial partners.',
  },
  {
    id: 'exp-metal',
    name: 'Metal & Articles of Metal',
    image: images.metal,
    blurb: 'Metal and metal-article exports for engineering and commercial buyers.',
  },
  {
    id: 'exp-mechanical',
    name: 'Mechanical and Electrical Equipments',
    image: images.mechanical,
    blurb: 'Mechanical and electrical equipment exports for project and industrial demand.',
  },
  {
    id: 'exp-transport',
    name: 'Automobiles, Aircrafts and Other Transport Equipment',
    image: images.transport,
    blurb: 'Transport equipment exports aligned to destination market requirements.',
  },
]

export const highlightCategories = [
  exportCategories.find((c) => c.id === 'exp-agri'),
  exportCategories.find((c) => c.id === 'exp-textile'),
  exportCategories.find((c) => c.id === 'exp-chemicals'),
  exportCategories.find((c) => c.id === 'exp-electronics'),
  exportCategories.find((c) => c.id === 'exp-pharma'),
  exportCategories.find((c) => c.id === 'exp-metal'),
  importCategories.find((c) => c.id === 'food'),
  importCategories.find((c) => c.id === 'engineering'),
].filter(Boolean)

export const whyUs = [
  {
    title: 'End-to-end trade support',
    description: 'From sourcing and negotiation to documentation and dispatch coordination.',
  },
  {
    title: 'Broad product portfolio',
    description: 'Registered across major import and export categories for flexible general trading.',
  },
  {
    title: 'Compliance-aware process',
    description: 'GST-registered operations with attention to category-specific trade requirements.',
  },
  {
    title: 'Responsive partnership',
    description: 'Direct communication, clear timelines, and buyer-first coordination from Mumbai.',
  },
]
