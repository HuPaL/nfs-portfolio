<script setup>
import { computed } from 'vue'
import { state } from '../store'
import { CHAPTERS } from '../data/chapters'
import { jumpToSection } from '../game'
import { toggleEngineAudio } from '../audio'

const chap = computed(() => CHAPTERS[state.chapterIdx])

const NAV = ['01. START', '02. EXPERIENCE', '03. PROJECTS', '04. TUNING', '05. SAFEHOUSE']
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-30 px-3 sm:px-6 pt-3 pointer-events-none">
    <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
      <!-- Left HUD: Heat Level & Bounty -->
      <div class="pointer-events-auto bg-black/85 backdrop-blur-md border border-stone-800 border-l-4 border-l-amber-500 px-3 py-2 flex items-center gap-4 shadow-xl">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 bg-red-600/20 border border-red-500 flex items-center justify-center font-display font-bold text-red-400 text-sm">
            <span>X{{ chap.heat }}</span>
          </div>
          <div>
            <div class="text-[9px] font-mono tracking-widest text-stone-400 uppercase">HEAT LEVEL</div>
            <div class="flex items-center gap-1 mt-0.5">
              <span
                v-for="i in 5"
                :key="i"
                class="w-2.5 h-1.5"
                :class="i <= chap.heat ? 'bg-red-500' : 'bg-stone-700'"
              ></span>
            </div>
          </div>
        </div>

        <div class="h-7 w-px bg-stone-800 hidden sm:block"></div>

        <div>
          <div class="text-[9px] font-mono tracking-widest text-stone-400 uppercase">RATING / BOUNTY</div>
          <div class="font-mono font-extrabold text-amber-400 text-xs sm:text-sm tracking-tight">
            {{ chap.bountyLabel }}
          </div>
        </div>
      </div>

      <!-- Right HUD: Navigation & Audio Toggle -->
      <div class="pointer-events-auto flex items-center gap-2">
        <nav
          aria-label="Route navigation"
          class="mw-nav relative bg-black/85 backdrop-blur-md border border-stone-800 p-1 flex items-center gap-1 shadow-xl overflow-x-auto max-w-[92vw]"
        >
          <!-- Sliding hover pill: positioned purely in CSS via anchor positioning -->
          <span aria-hidden="true" class="nav-hover-pill"></span>
          <button
            v-for="(label, i) in NAV"
            :key="label"
            type="button"
            class="nav-item relative z-10 px-2.5 py-1.5 text-xs font-display font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
            :class="i === state.chapterIdx ? 'bg-amber-500 text-black' : 'text-stone-300 hover:text-amber-400'"
            @click="jumpToSection(i)"
          >
            {{ label }}
          </button>
        </nav>

        <button
          type="button"
          title="Toggle engine sound"
          class="bg-black/85 hover:bg-stone-900 border hover:border-amber-500 px-3 py-2 text-xs font-mono hover:text-amber-400 transition-all cursor-pointer shadow-xl"
          :class="state.audioOn ? 'border-amber-500 text-amber-400' : 'border-stone-700 text-stone-300'"
          @click="toggleEngineAudio"
        >
          {{ state.audioOn ? '🔊 V8 ON' : '🔇 V8' }}
        </button>
      </div>
    </div>
  </header>
</template>
