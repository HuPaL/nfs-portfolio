<script setup>
import { computed } from 'vue'
import { state } from '../store'
import { CHAPTERS } from '../data/chapters'
import { triggerNitroBoost } from '../game'

const chap = computed(() => CHAPTERS[state.chapterIdx])
</script>

<template>
  <footer class="fixed bottom-0 left-0 right-0 z-30 px-3 sm:px-6 pb-3 pointer-events-none">
    <div class="max-w-7xl mx-auto flex flex-wrap items-end justify-between gap-2">
      <!-- Active Sector & Car Plate -->
      <div class="pointer-events-auto bg-black/85 backdrop-blur-md border border-stone-800 border-l-4 border-l-cyan-400 px-3.5 py-2 shadow-xl">
        <div class="flex items-center gap-2 text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
          <span class="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          <span>{{ chap.location }}</span>
        </div>
        <div class="font-display font-bold text-sm sm:text-base text-white tracking-wider uppercase mt-0.5">
          {{ chap.carName }}
        </div>
      </div>

      <!-- Speedometer & Nitrous Gauge -->
      <div class="pointer-events-auto bg-black/85 backdrop-blur-md border border-stone-800 border-r-4 border-r-amber-500 px-4 py-2 flex items-center gap-4 shadow-xl">
        <div>
          <div class="flex items-center justify-between text-[9px] font-mono text-cyan-400 mb-1">
            <span>N2O</span>
            <span>{{ state.scrollPct }}%</span>
          </div>
          <div class="w-20 sm:w-28 h-2 bg-stone-900 border border-stone-700 overflow-hidden">
            <div class="h-full bg-cyan-400 transition-all duration-150" :style="{ width: state.nitroPct + '%' }"></div>
          </div>
        </div>

        <button
          type="button"
          class="px-2.5 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400 text-cyan-300 font-mono font-bold text-[11px] uppercase cursor-pointer"
          @click="triggerNitroBoost"
        >
          NITRO [N]
        </button>

        <div class="text-right min-w-[68px]">
          <div class="font-mono font-extrabold text-xl sm:text-2xl text-amber-400 leading-none">{{ state.speed }}</div>
          <div class="text-[9px] font-mono text-stone-400 tracking-widest">KM/H • <span class="text-white">{{ state.gear }}</span></div>
        </div>
      </div>
    </div>
  </footer>
</template>
