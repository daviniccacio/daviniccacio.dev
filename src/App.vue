<script setup lang="ts">
import { defineComponent, nextTick, onMounted, onUnmounted, ref } from 'vue'

// Componentes principais de layout
import Nav from './components/portfolio/Nav.vue'
import Hero from './components/portfolio/Hero.vue'
import About from './components/portfolio/About.vue'
import Timeline from './components/portfolio/Timeline.vue'
import Projects from './components/portfolio/Projects.vue'
import Contact from './components/portfolio/Contact.vue'
import Footer from './components/portfolio/Footer.vue'
import LinksPage from './components/portfolio/LinksPage.vue'
import NotFound from './components/portfolio/NotFound.vue'

// Componentes de usabilidade global
import ScrollProgress from './components/ui/ScrollProgress.vue'
import BackToTop from './components/ui/BackToTop.vue'

// Composables reativos
import { useReveal } from './composables/useReveal'
import { useLenis } from './composables/useLenis'

type AppRoute = 'home' | 'links' | 'not-found'

const ROUTE_META: Record<AppRoute, { title: string; description: string }> = {
  home: {
    title: 'Davi Nicacio — Front-End Developer',
    description:
      'Portfólio profissional de Davi Nicacio. Desenvolvedor Front-End especializado em interfaces modernas e eficientes para Web, Desktop e Mobile.'
  },
  links: {
    title: 'Links — Davi Nicacio',
    description:
      'Acesse o portfólio, WhatsApp, aplicativos publicados, currículo e redes sociais de Davi Nicacio.'
  },
  'not-found': {
    title: '404 — Davi Nicacio',
    description: 'Página não encontrada no portfólio de Davi Nicacio.'
  }
}

const resolveRoute = (pathname: string): AppRoute => {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (normalized === '/' || normalized === '/index.html') return 'home'
  if (normalized === '/links') return 'links'
  return 'not-found'
}

const currentRoute = ref<AppRoute>(resolveRoute(window.location.pathname))

// Inicializa o scroll suave com Lenis
useLenis()

// Executa useReveal() sempre que a Home é montada (inclusive ao voltar de /links ou /404)
const RevealBoundary = defineComponent({
  name: 'RevealBoundary',
  setup(_, { slots }) {
    useReveal()
    return () => slots.default?.()
  }
})

const applyRouteMetadata = (route: AppRoute) => {
  const meta = ROUTE_META[route]
  document.title = meta.title
  const descTag = document.querySelector('meta[name="description"]')
  if (descTag) {
    descTag.setAttribute('content', meta.description)
  }
}

const syncRouteFromLocation = () => {
  currentRoute.value = resolveRoute(window.location.pathname)
  applyRouteMetadata(currentRoute.value)
}

const navigateTo = async (target: string) => {
  const [rawPath, hashPart] = target.split('#')
  const pathname = rawPath || '/'

  window.history.pushState({}, '', target)
  currentRoute.value = resolveRoute(pathname)
  applyRouteMetadata(currentRoute.value)

  await nextTick()

  if (hashPart) {
    document.getElementById(hashPart)?.scrollIntoView({ behavior: 'smooth' })
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }
}

const handleNavigateHome = (hash?: string) => {
  navigateTo(hash ? `/${hash}` : '/')
}

onMounted(() => {
  syncRouteFromLocation()
  window.addEventListener('popstate', syncRouteFromLocation)
})

onUnmounted(() => {
  window.removeEventListener('popstate', syncRouteFromLocation)
})
</script>

<template>
  <div class="min-h-screen bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
    <!-- Página de Links (/links) -->
    <LinksPage v-if="currentRoute === 'links'" @navigate="navigateTo" />

    <!-- Página 404 -->
    <NotFound v-else-if="currentRoute === 'not-found'" @navigate-home="handleNavigateHome" />

    <!-- Portfólio Principal (/) -->
    <RevealBoundary v-else>
      <ScrollProgress />
      <Nav @navigate="navigateTo" />

      <main>
        <Hero />
        <About />
        <Timeline />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </RevealBoundary>
  </div>
</template>