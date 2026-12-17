<script setup>
import { state } from '../store'
import { PROJECT_CARDS } from '../data/projectCards'
</script>

<template>
  <!-- SECTION 3: PROJECTS & MILESTONES — CAMDEN BEACH / WATERFRONT -->
  <section id="sec-2" class="story-section justify-start">
    <div class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-span-8 mw-panel p-6 sm:p-8">
        <div class="flex items-center justify-between gap-2 mb-4">
          <span class="px-2.5 py-1 bg-amber-500 text-black font-display font-bold text-xs tracking-widest uppercase">
            BLACKLIST RACES // REAL CASES &amp; ACHIEVEMENTS
          </span>
          <span class="font-mono text-xs text-amber-400">SECTOR 03: WATERFRONT</span>
        </div>

        <h2 class="mw-stamp text-3xl sm:text-5xl font-bold text-white mb-2">
          KEY <span class="text-amber-500">PROJECTS</span>
        </h2>
        <p class="text-stone-400 text-xs sm:text-sm font-mono mb-5">
          CLICK ANY RACE CARD TO OPEN DETAILED TELEMETRY AND RESULTS
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div
            v-for="(card, i) in PROJECT_CARDS"
            :key="card.label"
            class="group bg-black/75 hover:bg-amber-500/10 border border-stone-700 hover:border-amber-500 p-3.5 transition-all cursor-pointer flex flex-col justify-between"
            :class="{ 'sm:col-span-2 lg:col-span-2': card.wide }"
            @click="state.modalIdx = i"
          >
            <div>
              <div class="flex justify-between items-start mb-1.5">
                <span class="font-display font-bold text-base text-amber-500">{{ card.label }}</span>
                <span class="text-[10px] font-mono px-1.5 py-0.5" :class="card.badgeCls">{{ card.badge }}</span>
              </div>
              <h3 class="font-display font-bold text-lg text-white group-hover:text-amber-300 transition-colors leading-tight">
                {{ card.title }}
              </h3>
              <p class="text-stone-400 text-xs mt-1.5" :class="{ 'line-clamp-3': !card.noClamp }">{{ card.desc }}</p>
            </div>
            <div class="mt-3 pt-2 border-t border-stone-800/80 flex items-center justify-between text-[10px] font-mono text-stone-400">
              <a
                v-if="card.link"
                :href="card.link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="text-cyan-400 hover:underline"
                @click.stop
              >{{ card.link.text }}</a>
              <span v-else>{{ card.meta }}</span>
              <span class="text-amber-400 group-hover:translate-x-1 transition-transform">TELEMETRY →</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
