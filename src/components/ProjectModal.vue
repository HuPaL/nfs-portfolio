<script setup>
import { computed } from 'vue'
import { state } from '../store'
import { PROJECTS_DATA } from '../data/projectsData'

const proj = computed(() => (state.modalIdx === null ? null : PROJECTS_DATA[state.modalIdx]))
const close = () => {
  state.modalIdx = null
}
</script>

<template>
  <div
    v-if="proj"
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
  >
    <div class="max-w-xl w-full mw-panel p-6 sm:p-8 relative">
      <div class="flex items-center justify-between gap-2 mb-3">
        <span class="px-2.5 py-1 bg-amber-500 text-black font-display font-bold text-xs tracking-widest uppercase">
          {{ proj.rank }}
        </span>
        <button type="button" class="px-3 py-1 bg-stone-900 hover:bg-red-600 text-white font-mono text-xs border border-stone-700 cursor-pointer" @click="close">
          ✕ CLOSE [ESC]
        </button>
      </div>

      <h3 class="mw-stamp text-2xl sm:text-3xl font-bold text-white mb-3">{{ proj.title }}</h3>

      <p class="text-stone-300 text-sm sm:text-base leading-relaxed mb-5">{{ proj.desc }}</p>

      <div class="space-y-2.5 font-mono text-xs mb-6">
        <div class="bg-black/75 border border-stone-800 p-3">
          <div class="text-stone-500 text-[10px] mb-1">TECH STACK</div>
          <div class="text-cyan-400 font-bold">{{ proj.stack }}</div>
        </div>
        <div class="bg-black/75 border border-stone-800 p-3">
          <div class="text-stone-500 text-[10px] mb-1">KEY RESULT / METRIC</div>
          <div class="text-amber-400 font-bold">{{ proj.metric }}</div>
        </div>
      </div>

      <div class="flex justify-end gap-2">
        <a
          v-if="proj.url"
          :href="proj.url"
          target="_blank"
          rel="noopener noreferrer"
          class="mw-btn bg-stone-900 hover:bg-stone-800 border border-cyan-400 text-cyan-300 font-display font-bold text-sm px-5 py-2.5 uppercase tracking-wider cursor-pointer"
        >
          OPEN LIVE SITE ↗
        </a>
        <button type="button" class="mw-btn bg-amber-500 hover:bg-amber-400 text-black font-display font-bold text-sm px-6 py-2.5 uppercase tracking-wider cursor-pointer" @click="close">
          BACK TO RACE
        </button>
      </div>
    </div>
  </div>
</template>
