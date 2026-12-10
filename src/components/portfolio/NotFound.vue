<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ArrowLeft, FolderKanban, Home, Terminal } from 'lucide-vue-next'
import SectionLabel from '../ui/SectionLabel.vue'
import TextScramble from '../ui/TextScramble.vue'

const emit = defineEmits<{
  (e: 'navigateHome', hash?: string): void
}>()

const currentPath = ref('/404')
const isEnglish = ref(false)

onMounted(() => {
  currentPath.value = window.location.pathname
  const savedLocale = localStorage.getItem('portfolio-locale')
  isEnglish.value = savedLocale === 'en' || document.documentElement.lang === 'en'
})

const copy = computed(() =>
  isEnglish.value
    ? {
        label: 'ERROR // 404',
        title: 'Page not found',
        description:
          'The route you tried to access does not exist, was moved, or is temporarily unavailable.',
        backHome: 'Back to home',
        viewProjects: 'View projects',
        goBack: 'Previous page'
      }
    : {
        label: 'ERRO // 404',
        title: 'Página não encontrada',
        description:
          'A rota que você tentou acessar não existe, foi movida ou está temporariamente indisponível.',
        backHome: 'Voltar ao início',
        viewProjects: 'Ver projetos',
        goBack: 'Página anterior'
      }
)

const goHome = (hash = '') => {
  window.history.pushState({}, '', `/${hash}`)
  emit('navigateHome', hash)
}

const goBack = () => {
  if (window.history.length > 1) {
    window.history.back()
  } else {
    goHome()
  }
}
</script>

<template>
  <main class="grain mesh-hero relative flex min-h-svh items-center overflow-hidden">
    <div class="mx-auto flex w-full max-w-6xl flex-col justify-center px-5 py-24 sm:px-8">
      <!-- Badge com o caminho inválido acessado -->
      <div
        class="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur-sm"
      >
        <Terminal class="size-3.5 text-accent" />
        <span>GET {{ currentPath }}</span>
        <span class="rounded bg-accent/15 px-1.5 py-0.5 text-[11px] font-semibold text-accent">
          404
        </span>
      </div>

      <SectionLabel>{{ copy.label }}</SectionLabel>

      <!-- Código 404 em destaque -->
      <h1 class="text-glow font-display text-[clamp(5rem,20vw,12rem)] leading-[0.85] font-bold">
        <TextScramble text="404 :/" />
      </h1>

      <h2 class="mt-6 font-display text-2xl font-semibold sm:text-4xl">
        {{ copy.title }}
      </h2>

      <p class="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
        {{ copy.description }}
      </p>

      <!-- Ações de recuperação -->
      <div class="mt-10 flex flex-wrap items-center gap-3">
        <a
          href="/"
          @click.prevent="goHome()"
          class="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-[0_0_40px_var(--accent-glow)] transition-transform hover:-translate-y-0.5"
        >
          <Home class="size-4" />
          {{ copy.backHome }}
        </a>

        <a
          href="/#projetos"
          @click.prevent="goHome('#projetos')"
          class="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-accent/60 hover:text-accent"
        >
          <FolderKanban class="size-4" />
          {{ copy.viewProjects }}
        </a>

        <button
          type="button"
          @click="goBack"
          class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
        >
          <ArrowLeft class="size-4" />
          {{ copy.goBack }}
        </button>
      </div>
    </div>
  </main>
</template>