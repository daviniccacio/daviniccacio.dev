<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
// Importação individual dos ícones necessários para navegação e tema (Tree-Shaking)
import { Menu, X, Palette, Languages } from 'lucide-vue-next'
import { useTheme } from '../../composables/useTheme'
import { useLocale } from '../../composables/useLocale'

const emit = defineEmits<{
  (e: 'navigate', path: string): void
}>()

// Importa a lógica de alternância de tema e idioma
const { currentTheme, toggleTheme } = useTheme()
const { currentLocale, toggleLocale, t } = useLocale()

// Mapeamento dos links de navegação da página
const navIds = ['#sobre', '#experiencia', '#projetos', '#contato']

// Estados reativos do componente
const scrolled = ref(false)
const open = ref(false)
const activeSection = ref('')

let observer: IntersectionObserver | null = null
let ticking = false // Variável de controlo para evitar execuções repetidas no mesmo frame de animação

/**
 * Atualiza o estado da barra de navegação com base na posição atual da rolagem.
 * Executada de forma sincronizada com a taxa de atualização do ecrã do utilizador.
 */
const updateScrollState = () => {
  const currentScrollY = window.scrollY
  const isTop = currentScrollY < 100

  scrolled.value = currentScrollY > 24

  if (isTop) {
    activeSection.value = '#top'
  }

  // Libera a trava para a próxima verificação no próximo quadro
  ticking = false
}

/**
 * Listener do evento de rolagem otimizado com requestAnimationFrame
 */
const onScroll = () => {
  if (!ticking) {
    window.requestAnimationFrame(updateScrollState)
    ticking = true
  }
}

const handleLinksClick = (e: MouseEvent) => {
  e.preventDefault()
  open.value = false
  emit('navigate', '/links')
}

// Configura os ouvintes de evento e o observador de interseção
onMounted(() => {
  onScroll()
  // O parâmetro { passive: true } garante que a rolagem não seja bloqueada pela execução do JS
  window.addEventListener('scroll', onScroll, { passive: true })

  const allTargets = ['#top', ...navIds]
  const sectionElements = allTargets
    .map((id) => document.querySelector(id))
    .filter((el): el is HTMLElement => el !== null)

  // Observa qual seção está visível na tela sem realizar cálculos manuais de layout
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSection.value = `#${entry.target.id}`
        }
      })
    },
    {
      rootMargin: '-20% 0px -50% 0px',
      threshold: 0,
    }
  )

  sectionElements.forEach((el) => observer?.observe(el))
})

// Desconecta os ouvintes e observadores ao desmontar o componente
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  if (observer) observer.disconnect()
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-500"
    :class="
      scrolled
        ? 'border-b border-border bg-background/80 backdrop-blur-xl backdrop-saturate-180'
        : 'bg-transparent'
    "
  >
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
      <!-- Marca Principal -->
      <a href="#top" class="font-display text-base font-bold tracking-tight transition-transform hover:scale-105">
        daviniccacio<span class="text-accent">.</span>dev
      </a>

      <!-- Menu Desktop -->
      <ul class="hidden items-center gap-7 lg:gap-10 md:flex">
        <li v-for="link in t.nav.links" :key="link.href">
          <a
            :href="link.href"
            class="text-sm transition-all duration-300"
            :class="
              activeSection === link.href
                ? 'text-accent font-medium [text-shadow:0_0_12px_var(--accent-glow)]'
                : 'text-muted-foreground hover:text-foreground'
            "
          >
            {{ link.label }}
          </a>
        </li>
        <li>
          <a
            href="/links"
            @click="handleLinksClick"
            class="text-sm text-muted-foreground transition-all duration-300 hover:text-foreground"
          >
            Links
          </a>
        </li>
      </ul>

      <!-- Ações do Cabeçalho Desktop -->
      <div class="hidden items-center gap-3 md:flex">
        <!-- Seletor de Idioma (PT / EN) -->
        <button
          type="button"
          @click="toggleLocale()"
          class="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface/50 px-3 font-mono text-xs font-medium text-muted-foreground transition-all duration-300 hover:border-accent hover:text-accent active:scale-95 cursor-pointer"
          :title="t.nav.switchLocale"
          :aria-label="t.nav.switchLocale"
        >
          <Languages class="size-3.5 text-accent" />
          <span>{{ currentLocale.toUpperCase() }}</span>
        </button>

        <!-- Botão de Tema Animado -->
        <button
          type="button"
          @click="toggleTheme($event)"
          class="group relative flex size-9 items-center justify-center rounded-full border border-border bg-surface/50 text-muted-foreground transition-all duration-300 hover:border-accent hover:text-accent hover:scale-110 hover:shadow-[0_0_15px_var(--accent-glow)] active:scale-90 cursor-pointer"
          :title="currentTheme === 'normal' ? t.nav.themeToMono : t.nav.themeToNormal"
          :aria-label="currentTheme === 'normal' ? t.nav.themeToMono : t.nav.themeToNormal"
        >
          <!-- Animação do Ícone com Vue Transition -->
          <Transition name="icon-spin" mode="out-in">
            <Palette
              v-if="currentTheme === 'normal'"
              key="sparkles"
              class="size-4 text-accent transition-transform duration-500 group-hover:rotate-180"
            />
            <Palette
              v-else
              key="palette"
              class="size-4 transition-transform duration-500 group-hover:rotate-180"
            />
          </Transition>
        </button>

        <a
          href="#contato"
          class="ml-2 rounded-full border border-accent/40 px-5 py-2 text-sm font-medium text-accent transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_20px_var(--accent-glow)]"
        >
          {{ t.nav.talkToMe }}
        </a>
      </div>

      <!-- Botão Menu Mobile + Idioma + Ícone de Tema Mobile -->
      <div class="flex items-center gap-2.5 md:hidden">
        <button
          type="button"
          @click="toggleLocale()"
          class="inline-flex h-9 items-center gap-1 rounded-full border border-border bg-surface/50 px-2.5 font-mono text-xs font-medium text-muted-foreground transition-all active:scale-90 cursor-pointer"
          :aria-label="t.nav.switchLocale"
        >
          <Languages class="size-3.5 text-accent" />
          <span>{{ currentLocale.toUpperCase() }}</span>
        </button>

        <button
          type="button"
          @click="toggleTheme($event)"
          class="group flex size-9 items-center justify-center rounded-full border border-border bg-surface/50 text-muted-foreground transition-all active:scale-90 cursor-pointer"
          :aria-label="currentTheme === 'normal' ? t.nav.themeToMono : t.nav.themeToNormal"
        >
          <Transition name="icon-spin" mode="out-in">
            <Palette v-if="currentTheme === 'normal'" key="sparkles-mobile" class="size-4 text-accent" />
            <Palette v-else key="palette-mobile" class="size-4" />
          </Transition>
        </button>

        <button
          type="button"
          :aria-label="open ? t.nav.closeMenu : t.nav.openMenu"
          :aria-expanded="open"
          class="p-1 text-foreground cursor-pointer"
          @click="open = !open"
        >
          <X v-if="open" class="size-5" />
          <Menu v-else class="size-5" />
        </button>
      </div>
    </nav>

    <!-- Drawer do Menu Mobile -->
    <ul
      v-if="open"
      class="flex flex-col gap-2 border-t border-border bg-background/95 px-6 py-5 backdrop-blur-xl md:hidden"
    >
      <li v-for="link in t.nav.links" :key="link.href">
        <a
          :href="link.href"
          class="block py-2.5 text-base transition-colors"
          :class="
            activeSection === link.href
              ? 'text-accent font-medium [text-shadow:0_0_12px_var(--accent-glow)]'
              : 'text-muted-foreground hover:text-accent'
          "
          @click="open = false"
        >
          {{ link.label }}
        </a>
      </li>
      <li>
        <a
          href="/links"
          class="block py-2.5 text-base text-muted-foreground transition-colors hover:text-accent"
          @click="handleLinksClick"
        >
          Links
        </a>
      </li>
    </ul>
  </header>
</template>

<style scoped>
/* Transição personalizada de rotação e opacidade do ícone */
.icon-spin-enter-active,
.icon-spin-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.icon-spin-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.5);
}

.icon-spin-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.5);
}
</style>