<script setup>
import { ref, computed } from 'vue'
import { TUNING_STAGES, TUNING_PRESETS } from '../data/tuning'
import { triggerNitroBoost } from '../game'

const stage = ref('all')
const preset = computed(() => TUNING_PRESETS[stage.value])

const bars = computed(() => [
  { label: 'ENGINE & CORE // JS (ES6+), TS, ANGULAR, VUE, REACT, GATSBY', val: preset.value.engine, valCls: 'text-amber-400', fillCls: 'tuning-bar-fill' },
  { label: 'TRANSMISSION & CMS // WORDPRESS, GUTENBERG, WOOCOMMERCE, SHOPIFY, DRUPAL', val: preset.value.trans, valCls: 'text-amber-400', fillCls: 'tuning-bar-fill' },
  { label: 'NITROUS & APIS // GRAPHQL, RESTFUL APIS, GIT, GULP, PUG, PERFORMANCE', val: preset.value.turbo, valCls: 'text-cyan-400', fillCls: 'bg-linear-to-r from-cyan-500 to-blue-500 transition-all duration-500' },
  { label: 'AI & CO-PILOT // AI TOOLS, CLAUDE CODE, AGILE/SCRUM, CODE REVIEW, MENTORING', val: preset.value.aero, valCls: 'text-amber-400', fillCls: 'tuning-bar-fill' }
])

function setTuningPreset(key) {
  stage.value = key
  triggerNitroBoost()
}
</script>

<template>
  <!-- SECTION 4: SKILLS / PERFORMANCE TUNING — HIGHWAY 99 NIGHT -->
  <section id="sec-3" class="story-section justify-end">
    <div class="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-start-6 lg:col-span-7 mw-panel p-6 sm:p-8">
        <div class="flex items-center justify-between gap-2 mb-4">
          <span class="px-2.5 py-1 bg-cyan-500 text-black font-display font-bold text-xs tracking-widest uppercase">
            PERFORMANCE SHOP // SKILLS STACK TUNING
          </span>
          <span class="font-mono text-xs text-cyan-400">SECTOR 04: HIGHWAY 99</span>
        </div>

        <h2 class="mw-stamp text-3xl sm:text-5xl font-bold text-white mb-2">
          TECHNICAL <span class="text-cyan-400">CONFIGURATION</span>
        </h2>
        <p class="text-stone-400 text-xs sm:text-sm font-mono mb-5">
          SELECT A TUNING PRESET OR EXPLORE THE FULL TECHNOLOGY STACK
        </p>

        <!-- Tuning Preset Selector -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
          <button
            v-for="s in TUNING_STAGES"
            :key="s.key"
            type="button"
            class="py-2 px-2.5 text-[11px] font-mono font-bold border transition-all cursor-pointer"
            :class="s.key === stage
              ? 'border-amber-500 bg-amber-500/20 text-amber-300'
              : 'border-stone-700 bg-black/60 text-stone-400 hover:border-amber-500'"
            @click="setTuningPreset(s.key)"
          >
            {{ s.label }}
          </button>
        </div>

        <!-- Tuning Bars -->
        <div class="space-y-3.5">
          <div v-for="b in bars" :key="b.label">
            <div class="flex justify-between text-xs font-mono mb-1">
              <span class="text-white font-bold">{{ b.label }}</span>
              <span class="font-bold" :class="b.valCls">{{ b.val }}%</span>
            </div>
            <div class="w-full h-2.5 bg-stone-900 border border-stone-700 p-0.5">
              <div class="h-full" :class="b.fillCls" :style="{ width: b.val + '%' }"></div>
            </div>
          </div>
        </div>

        <!-- Skill Tags -->
        <div class="mt-5 pt-4 border-t border-stone-800 flex flex-wrap gap-1.5">
          <span
            v-for="tag in preset.tags"
            :key="tag.t"
            class="px-2 py-1 bg-stone-900 border text-[11px] font-mono"
            :class="tag.cls"
          >{{ tag.t }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
