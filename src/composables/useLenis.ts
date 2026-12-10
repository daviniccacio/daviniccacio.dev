import { onMounted, onUnmounted } from 'vue'
import Lenis from 'lenis'

let lenisInstance: Lenis | null = null

/**
 * Composable de Scroll Suave Aveludado com Lenis.
 */
export function useLenis() {
  let rafId: number | null = null

  const handleAnchorClick = (e: MouseEvent) => {
    const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null
    if (!anchor) return

    const hash = anchor.getAttribute('href')
    if (!hash || hash === '#') return

    e.preventDefault()

    if (hash === '#top') {
      lenisInstance ? lenisInstance.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const target = document.querySelector<HTMLElement>(hash)
    if (target) {
      lenisInstance ? lenisInstance.scrollTo(target) : target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  onMounted(() => {
    // Parâmetros ajustados para um scroll fluido e responsivo
    lenisInstance = new Lenis({
      duration: 1.2, // Duração do deslizamento
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Curva de desaceleração suave
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1, // Sensibilidade da roda do mouse
      touchMultiplier: 1.8, // Sensibilidade em telas sensíveis ao toque
    })

    lenisInstance.scrollTo(0, { immediate: true })
    document.addEventListener('click', handleAnchorClick)

    function raf(time: number) {
      lenisInstance?.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)
  })

  onUnmounted(() => {
    document.removeEventListener('click', handleAnchorClick)
    if (rafId) cancelAnimationFrame(rafId)
    lenisInstance?.destroy()
    lenisInstance = null
  })

  return {
    lenis: lenisInstance
  }
}

export function pauseLenis() {
  lenisInstance?.stop()
}

export function resumeLenis() {
  lenisInstance?.start()
}
