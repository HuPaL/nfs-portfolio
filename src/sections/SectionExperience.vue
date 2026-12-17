<template>
  <!-- SECTION 2: EXPERIENCE / RAP SHEET — ROSEWOOD INDUSTRIAL -->
  <section id="sec-1" class="story-section justify-end">
    <div class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-start-6 lg:col-span-7 mw-panel p-6 sm:p-8">
        <div class="flex items-center justify-between gap-2 mb-4">
          <span class="px-2.5 py-1 bg-red-600 text-white font-display font-bold text-xs tracking-widest uppercase">
            RAP SHEET // CAREER HISTORY (2019–2026)
          </span>
          <span class="font-mono text-xs text-amber-400">SECTOR 02: ROSEWOOD</span>
        </div>

        <h2 class="mw-stamp text-3xl sm:text-5xl font-bold text-white mb-4">
          BLACKLIST <span class="text-amber-500">DOSSIER</span>
        </h2>

        <!-- Key Achievements -->
        <div class="grid grid-cols-3 gap-2.5 mb-5">
          <div v-for="m in METRICS" :key="m.value" class="bg-black/75 border border-stone-800 p-2.5 sm:p-3">
            <div class="font-display font-bold text-xl sm:text-3xl" :class="m.cls">{{ m.value }}</div>
            <div class="text-[10px] sm:text-[11px] font-mono text-stone-400 uppercase">{{ m.label }}</div>
          </div>
        </div>

        <!-- Career Timeline -->
        <div class="space-y-3">
          <div class="bg-black/75 border-l-4 border-amber-500 p-3.5">
            <div class="flex flex-wrap justify-between items-center gap-1 mb-1">
              <span class="font-display font-bold text-base sm:text-lg text-white">
                <span class="text-amber-500">#01 | Insulalabs</span> — Front-End Developer (Dev Lead, iGaming)
              </span>
              <span class="text-[11px] font-mono text-amber-300 bg-amber-500/15 px-2 py-0.5">Jan 2024 – Sep 2026 • Remote</span>
            </div>
            <p class="text-stone-300 text-xs sm:text-sm leading-relaxed">
              Led a team of 3 front-end developers (<span class="text-white font-semibold">Angular</span>), built a responsive, fast CRM using <span class="text-white font-semibold">Vue.js</span>, implemented code quality standards and review processes (<span class="text-amber-400">-30% bugs</span>), managed Agile timelines, and mentored junior developers.
            </p>
          </div>

          <div class="bg-black/75 border-l-4 border-red-500 p-3.5">
            <div class="flex flex-wrap justify-between items-center gap-1 mb-1">
              <span class="font-display font-bold text-base sm:text-lg text-white">
                <span class="text-red-400">#02 | Digital Silk</span> — Front-End Developer
              </span>
              <span class="text-[11px] font-mono text-stone-300 bg-stone-800 px-2 py-0.5">Apr 2021 – Jan 2024 • Remote</span>
            </div>
            <p class="text-stone-300 text-xs sm:text-sm leading-relaxed">
              Developed complex <span class="text-white font-semibold">WordPress / WooCommerce</span> and custom <span class="text-white font-semibold">Shopify</span> storefronts with tailored UX flows for international clients. Built custom <span class="text-white font-semibold">Gutenberg</span> components. Reduced small WP project time by <span class="text-amber-400">50% (from 20h to 10h)</span> via reusable block patterns.
            </p>
          </div>

          <div class="bg-black/75 border-l-4 border-cyan-500 p-3.5">
            <div class="flex flex-wrap justify-between items-center gap-1 mb-1">
              <span class="font-display font-bold text-base sm:text-lg text-white">
                <span class="text-cyan-400">#03 | SoftBlues</span> — Front-End Developer
              </span>
              <span class="text-[11px] font-mono text-stone-300 bg-stone-800 px-2 py-0.5">Dec 2019 – Apr 2021 • Lviv, UA</span>
            </div>
            <p class="text-stone-300 text-xs sm:text-sm leading-relaxed">
              Built websites and online stores on <span class="text-white font-semibold">WordPress / WooCommerce</span> (custom themes and plugins). Developed the company website <span class="text-amber-300">softblues.io</span> using <span class="text-white font-semibold">React, Gatsby.js, and GraphQL</span>. Introduced Gulp, SCSS, and Pug workflows.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const METRICS = [
  { value: '6+ YEARS', label: 'COMMERCIAL EXPERIENCE', cls: 'text-amber-400' },
  { value: '-30% BUGS', label: 'CODE REVIEW & QA', cls: 'text-red-400' },
  { value: '-50% TIME', label: 'WP BLOCK PATTERNS', cls: 'text-cyan-400' }
]
</script>
