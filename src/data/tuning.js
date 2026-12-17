// Tuning-shop presets: 4 stat bars + skill tags.
// `cls` is the tag colour; the "all" preset keeps the original per-group colours.
const amber = 'border-amber-500/40 text-amber-300'
const stone = 'border-stone-700 text-stone-200'
const cyan = 'border-cyan-500/40 text-cyan-300'
const purple = 'border-purple-500/40 text-purple-300'
const plain = (tags) => tags.map((t) => ({ t, cls: 'border-stone-700 text-amber-300' }))

export const TUNING_STAGES = [
  { key: 'all', label: 'JUNKMAN: ALL SPECS' },
  { key: 'engine', label: 'ENGINE & CORE' },
  { key: 'cms', label: 'CMS & E-COM' },
  { key: 'ai', label: 'N2O, API & AI' }
]

export const TUNING_PRESETS = {
  all: {
    engine: 98, trans: 97, turbo: 95, aero: 96,
    tags: [
      { t: 'JavaScript (ES6+)', cls: amber },
      { t: 'TypeScript', cls: amber },
      { t: 'Angular', cls: amber },
      { t: 'Vue.js', cls: amber },
      { t: 'React / Gatsby.js', cls: amber },
      { t: 'HTML5 / CSS3 / SCSS', cls: stone },
      { t: 'WordPress / Gutenberg', cls: stone },
      { t: 'WooCommerce / Shopify', cls: stone },
      { t: 'Drupal / Twig', cls: stone },
      { t: 'GraphQL / REST APIs', cls: cyan },
      { t: 'Git / Gulp / Pug', cls: cyan },
      { t: 'Claude Code / AI Tools', cls: purple },
      { t: 'Agile / Code Review / Mentoring', cls: purple }
    ]
  },
  engine: {
    engine: 99, trans: 84, turbo: 92, aero: 95,
    tags: plain([
      'JavaScript (ES6+)', 'TypeScript', 'Angular (Team Lead)', 'Vue.js (CRM)',
      'React', 'Gatsby.js', 'HTML5', 'CSS3 / SCSS', 'Responsive / Mobile-First'
    ])
  },
  cms: {
    engine: 88, trans: 99, turbo: 86, aero: 94,
    tags: plain([
      'WordPress', 'Custom Gutenberg Blocks', 'WooCommerce', 'Shopify Storefronts',
      'Drupal', 'Twig', 'Reusable Block Patterns (-50% Time)'
    ])
  },
  ai: {
    engine: 92, trans: 88, turbo: 98, aero: 99,
    tags: plain([
      'GraphQL', 'RESTful APIs', 'Git (Version Control)', 'Gulp', 'Pug',
      'Performance Optimization', 'AI Tools', 'Claude Code',
      'Agile / Scrum', 'Code Review (-30% Bugs)', 'Mentoring'
    ])
  }
}
