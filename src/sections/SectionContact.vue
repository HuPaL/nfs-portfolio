<script setup>
import { state } from '../store'
import { jumpToSection, triggerNitroBoost, showToast, copyContact } from '../game'

function handleContactSubmit(e) {
  triggerNitroBoost()
  showToast('✔ MESSAGE DELIVERED TO SAFEHOUSE! Pavlo Hupalo will get back to you shortly.')
  e.target.reset()
}
</script>

<template>
  <!-- SECTION 5: CONTACT / SAFEHOUSE — ROCKPORT BRIDGE FINALE -->
  <section id="sec-4" class="story-section justify-center">
    <div class="max-w-3xl mx-auto w-full mw-panel p-6 sm:p-10">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span class="px-3 py-1 bg-amber-500 text-black font-display font-bold text-xs tracking-widest uppercase">
          SAFEHOUSE // DIRECT CONTACT
        </span>
        <span class="font-mono text-xs text-amber-400">SECTOR 05: ROCKPORT BRIDGE</span>
      </div>

      <h2 class="mw-stamp text-3xl sm:text-5xl font-bold text-white mb-3">
        PAVLO HUPALO — <span class="text-amber-500">SAFEHOUSE</span>
      </h2>

      <p class="text-stone-300 text-sm sm:text-base mb-5">
        Open to <span class="text-white font-semibold">Senior Front-End Developer / Front-End Lead</span> opportunities or ambitious projects. Location: <span class="text-amber-400">Ternopil, Ukraine</span> (available for full Remote collaboration worldwide).
      </p>

      <!-- Direct Contact Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 font-mono text-xs">
        <a href="tel:+380934932369" class="bg-black/80 hover:bg-amber-500/15 border border-stone-700 hover:border-amber-500 p-3.5 transition-all block">
          <div class="text-stone-500 text-[10px] mb-1">PHONE / VIBER / TG</div>
          <div class="text-white font-bold text-sm">+38 (093) 493-23-69</div>
        </a>
        <a href="mailto:pashkogup@gmail.com" class="bg-black/80 hover:bg-amber-500/15 border border-stone-700 hover:border-amber-500 p-3.5 transition-all block">
          <div class="text-stone-500 text-[10px] mb-1">EMAIL ADDRESS</div>
          <div class="text-amber-400 font-bold text-sm truncate">pashkogup@gmail.com</div>
        </a>
        <a href="https://linkedin.com/in/pavlohupalo" target="_blank" rel="noopener noreferrer" class="bg-black/80 hover:bg-amber-500/15 border border-stone-700 hover:border-amber-500 p-3.5 transition-all block">
          <div class="text-stone-500 text-[10px] mb-1">LINKEDIN PROFILE</div>
          <div class="text-cyan-400 font-bold text-sm truncate">in/pavlohupalo ↗</div>
        </a>
      </div>

      <form class="space-y-4" @submit.prevent="handleContactSubmit">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-[11px] font-mono text-amber-400 uppercase mb-1">YOUR NAME / COMPANY</label>
            <input type="text" required placeholder="Enter your name or company name" class="w-full bg-black/80 border border-stone-700 focus:border-amber-500 outline-none px-3.5 py-2.5 text-sm text-white font-mono" />
          </div>
          <div>
            <label class="block text-[11px] font-mono text-amber-400 uppercase mb-1">EMAIL OR TELEGRAM FOR REPLY</label>
            <input type="text" required placeholder="@username or email@company.com" class="w-full bg-black/80 border border-stone-700 focus:border-amber-500 outline-none px-3.5 py-2.5 text-sm text-white font-mono" />
          </div>
        </div>

        <div>
          <label class="block text-[11px] font-mono text-amber-400 uppercase mb-1">MESSAGE / PROJECT DETAILS</label>
          <textarea rows="3" required placeholder="Describe the role, project, or collaboration details..." class="w-full bg-black/80 border border-stone-700 focus:border-amber-500 outline-none px-3.5 py-2.5 text-sm text-white font-mono"></textarea>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button type="submit" class="mw-btn bg-amber-500 hover:bg-amber-400 text-black font-display font-bold text-base px-7 py-3 uppercase tracking-wider cursor-pointer shadow-[0_0_25px_rgba(245,158,11,0.45)]">
            SEND MESSAGE →
          </button>

          <div class="flex flex-wrap items-center gap-2">
            <button type="button" class="mw-btn bg-stone-900 hover:bg-stone-800 border border-stone-600 text-stone-200 px-3.5 py-2.5 text-xs font-mono font-bold cursor-pointer" @click="copyContact('pashkogup@gmail.com', 'EMAIL')">
              📋 EMAIL
            </button>
            <button type="button" class="mw-btn bg-stone-900 hover:bg-stone-800 border border-stone-600 text-stone-200 px-3.5 py-2.5 text-xs font-mono font-bold cursor-pointer" @click="copyContact('+380934932369', 'PHONE')">
              📞 PHONE
            </button>
            <button type="button" class="mw-btn bg-stone-900 hover:bg-stone-800 border border-amber-500/40 text-amber-400 px-3.5 py-2.5 text-xs font-mono font-bold cursor-pointer" @click="jumpToSection(0)">
              ↑ BACK TO START
            </button>
          </div>
        </div>
      </form>

      <!-- Toast feedback (no alert()) -->
      <div v-if="state.toast" class="mt-4 p-3 bg-amber-500/20 border border-amber-500 text-amber-200 font-mono text-xs">
        {{ state.toast }}
      </div>

      <div class="mt-6 pt-4 border-t border-stone-800 flex flex-wrap justify-between items-center gap-2 text-xs font-mono text-stone-400">
        <span>© 2026 PAVLO HUPALO // FRONT-END LEAD • TERNOPIL, UKRAINE</span>
        <div class="flex gap-4">
          <a href="tel:+380934932369" class="hover:text-amber-400">+38 (093) 493-23-69</a>
          <a href="mailto:pashkogup@gmail.com" class="hover:text-amber-400">EMAIL</a>
          <a href="https://linkedin.com/in/pavlohupalo" target="_blank" rel="noopener noreferrer" class="hover:text-amber-400">LINKEDIN</a>
        </div>
      </div>
    </div>
  </section>
</template>
