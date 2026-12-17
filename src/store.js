import { reactive } from 'vue'

// Shared UI state. The 3D engine writes the HUD telemetry each frame;
// components only read it.
export const state = reactive({
  chapterIdx: 0,
  speed: 124,
  gear: '3G',
  nitroPct: 100,
  scrollPct: 0,
  audioOn: false,
  flash: false,
  toast: '',
  modalIdx: null
})
