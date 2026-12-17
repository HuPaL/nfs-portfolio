// Card view-model for the Projects grid. Index matches PROJECTS_DATA (modal content).
export const PROJECT_CARDS = [
  {
    label: '#01 INSULALABS', badge: '-30% BUGS', badgeCls: 'bg-amber-500/20 text-amber-300',
    title: 'iGaming Platform & Angular Architecture',
    desc: 'Technical leadership of a 3-developer team, code reviews, quality standards, and faster deployments.',
    meta: 'Angular • TS • Agile'
  },
  {
    label: '#02 INSULALABS', badge: 'VUE.JS CRM', badgeCls: 'bg-emerald-500/20 text-emerald-300',
    title: 'Enterprise Vue.js CRM System',
    desc: 'High-speed, responsive CRM system for operational management and large dataset processing.',
    meta: 'Vue.js • REST API • SCSS'
  },
  {
    label: '#03 DIGITAL SILK', badge: '-50% TIME', badgeCls: 'bg-cyan-500/20 text-cyan-300',
    title: 'High-Velocity WP & Gutenberg Engine',
    desc: 'Reusable Gutenberg block system that cut small WordPress project development time from 20 to 10 hours.',
    meta: 'WordPress • Gutenberg'
  },
  {
    label: '#04 DIGITAL SILK', badge: 'E-COMMERCE', badgeCls: 'bg-purple-500/20 text-purple-300',
    title: 'Custom Shopify & WooCommerce Stores',
    desc: 'International e-commerce platforms with custom UX flows, cross-browser compatibility, and mobile-first design.',
    meta: 'Shopify • WooCommerce'
  },
  {
    label: '#05 SOFTBLUES', badge: 'REACT / GRAPHQL', badgeCls: 'bg-red-500/20 text-red-300',
    title: 'SoftBlues.io Corporate Platform',
    desc: 'Built the official company website (softblues.io) on a modern JAMstack with instant page rendering and performance optimization.',
    meta: 'React • Gatsby.js • GraphQL • SCSS',
    wide: true, noClamp: true
  },
  {
    label: '#06 LIVE SITE', badge: 'ECOM / WP', badgeCls: 'bg-emerald-500/20 text-emerald-300',
    title: 'Absolute Dogs',
    desc: 'Online dog-training platform and e-commerce store with interactive UX and responsive layout.',
    link: { href: 'https://absolute-dogs.com/', text: 'absolute-dogs.com ↗' }
  },
  {
    label: '#07 LIVE SITE', badge: 'ENTERPRISE', badgeCls: 'bg-cyan-500/20 text-cyan-300',
    title: 'IFF.com',
    desc: 'Global corporate web platform for an international leader in flavors, fragrances, and biosciences.',
    link: { href: 'https://www.iff.com/', text: 'iff.com ↗' }
  },
  {
    label: '#08 LIVE SITE', badge: 'LUXURY', badgeCls: 'bg-amber-500/20 text-amber-300',
    title: 'Acqualina Resort',
    desc: 'Five-star luxury resort and residences website in Miami featuring premium design and fast UI.',
    link: { href: 'https://www.acqualinaresort.com/', text: 'acqualinaresort.com ↗' }
  }
]
