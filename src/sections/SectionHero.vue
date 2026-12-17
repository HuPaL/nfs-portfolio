<script setup>
import { jumpToSection } from '../game'
</script>

<template>
  <!-- SECTION 1: HERO / ROCKPORT DOWNTOWN -->
  <section id="sec-0" class="story-section justify-start">
    <div class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-span-6 mw-panel p-6 sm:p-8">
        <div class="flex items-center justify-between gap-2 mb-4">
          <span class="px-2.5 py-1 bg-amber-500 text-black font-display font-bold text-xs tracking-widest uppercase">
            BLACKLIST #01 // FRONT-END LEAD
          </span>
          <span class="font-mono text-xs text-amber-400">SECTOR 01: DOWNTOWN</span>
        </div>

        <h1 class="mw-stamp text-4xl sm:text-6xl font-bold text-white leading-[0.95] mb-3">
          PAVLO <br />
          <span class="text-amber-500">HUPALO</span>
        </h1>

        <p class="text-amber-300/90 font-mono text-xs sm:text-sm uppercase tracking-wider mb-4">
          SENIOR FRONT-END DEVELOPER &amp; FRONT-END LEAD • HTML • CSS • JS • ANGULAR • VUE.JS • REACT • WORDPRESS
        </p>

        <p class="text-stone-300 text-sm sm:text-base leading-relaxed mb-5">
          6+ years of experience (2019–2026) building high-performance web applications, CRMs, iGaming platforms, e-commerce stores, and content-driven websites for international clients. Team leadership, code reviews, mentoring, and architectural optimization.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 text-xs font-mono">
          <div class="bg-black/70 border border-stone-800 p-2.5">
            <div class="text-stone-500 text-[10px]">BASE / ENGLISH</div>
            <div class="text-amber-300 font-bold mt-0.5">Ternopil, UA (Remote) • English C1</div>
          </div>
          <div class="bg-black/70 border border-stone-800 p-2.5">
            <div class="text-stone-500 text-[10px]">EDUCATION (2009–2015)</div>
            <div class="text-stone-200 font-bold mt-0.5">MSc Solid-State Physics, Ivan Franko National Univ.</div>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <button type="button" class="mw-btn bg-amber-500 hover:bg-amber-400 text-black font-display font-bold text-sm sm:text-base px-6 py-3 uppercase tracking-wider cursor-pointer shadow-[0_0_25px_rgba(245,158,11,0.4)]" @click="jumpToSection(1)">
            CAREER DOSSIER (SCROLL) ↓
          </button>
          <button type="button" class="mw-btn bg-stone-900 hover:bg-stone-800 border border-amber-500/50 text-amber-400 font-display font-bold text-sm sm:text-base px-5 py-3 uppercase tracking-wider cursor-pointer" @click="jumpToSection(2)">
            PROJECTS &amp; CASES
          </button>
        </div>

        <div class="mt-6 pt-4 border-t border-stone-800 flex items-center justify-between text-xs font-mono text-stone-400">
          <span>↓ SCROLL TO SWITCH LOCATIONS</span>
          <span class="text-amber-400">M3 GTR SPEC</span>
        </div>
      </div>
    </div>
  </section>
</template>
