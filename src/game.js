import { state } from './store'
import { revEngine } from './audio'

// The Three.js scene is imperative and non-reactive; it registers itself here.
let sceneApi = null
let lastScrollY = 0
let toastTimer = null

export function registerScene(api) {
  sceneApi = api
}

export function triggerNitroBoost() {
  sceneApi?.nitro()
  state.flash = true
  setTimeout(() => {
    state.flash = false
  }, 260)
  revEngine()
}

export function applyChapterSwitch(idx) {
  if (idx === state.chapterIdx) return
  if (!sceneApi?.setChapter(idx)) return
  state.chapterIdx = idx
  triggerNitroBoost()
}

export function jumpToSection(index) {
  document.getElementById(`sec-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  applyChapterSwitch(index)
}

export function onScroll() {
  const currentY = window.scrollY
  sceneApi?.addScrollVelocity(Math.abs(currentY - lastScrollY))
  lastScrollY = currentY

  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  const scrollProgress = Math.min(1, Math.max(0, currentY / maxScroll))

  // Active chapter (0..4)
  applyChapterSwitch(Math.min(4, Math.floor(scrollProgress * 4.99)))
  state.scrollPct = Math.round(scrollProgress * 100)
}

export function onKeydown(e) {
  const tag = document.activeElement?.tagName
  if (e.key.toLowerCase() === 'n' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
    triggerNitroBoost()
  }
  if (e.key === 'Escape') {
    state.modalIdx = null
  }
}

export function showToast(msg) {
  state.toast = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    state.toast = ''
  }, 4500)
}

export async function copyContact(value, label) {
  try {
    await navigator.clipboard.writeText(value)
  } catch (e) {
    // Fallback for non-secure contexts
    const tempInput = document.createElement('input')
    tempInput.value = value
    document.body.appendChild(tempInput)
    tempInput.select()
    document.execCommand('copy')
    document.body.removeChild(tempInput)
  }
  showToast(`📋 ${label} COPIED: ${value}`)
}
