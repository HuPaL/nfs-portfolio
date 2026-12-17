<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { state } from './store'
import { registerScene, onScroll, onKeydown } from './game'
import { createScene } from './three/createScene'
import HudTop from './components/HudTop.vue'
import HudBottom from './components/HudBottom.vue'
import ProjectModal from './components/ProjectModal.vue'
import SectionHero from './sections/SectionHero.vue'
import SectionExperience from './sections/SectionExperience.vue'
import SectionProjects from './sections/SectionProjects.vue'
import SectionTuning from './sections/SectionTuning.vue'
import SectionContact from './sections/SectionContact.vue'

const canvasRef = ref(null)
let sceneApi = null

onMounted(() => {
  sceneApi = createScene(canvasRef.value)
  registerScene(sceneApi)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  sceneApi?.dispose()
})
</script>

<template>
  <!-- 3D WebGL Canvas + overlays -->
  <canvas id="webgl-canvas" ref="canvasRef"></canvas>
  <div class="mw-vignette"></div>
  <div class="mw-scanlines"></div>
  <div id="nitro-flash" :style="{ opacity: state.flash ? 1 : 0 }"></div>

  <HudTop />
  <HudBottom />

  <main id="scroll-container" class="relative z-10">
    <SectionHero />
    <SectionExperience />
    <SectionProjects />
    <SectionTuning />
    <SectionContact />
  </main>

  <ProjectModal />
</template>
