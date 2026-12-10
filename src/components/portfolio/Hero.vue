<script setup lang="ts">
import { ArrowDown, FileDown, Github, Instagram, Linkedin } from 'lucide-vue-next'
import { useTypewriter } from '../../composables/useTypewriter'
import { useLocale } from '../../composables/useLocale'
import TextScramble from '../ui/TextScramble.vue'

const { t } = useLocale()

const socials = [
  { href: 'https://github.com/daviniccacio', label: 'GitHub', Icon: Github },
  { href: 'https://www.linkedin.com/in/daviniccacio', label: 'LinkedIn', Icon: Linkedin },
  { href: 'https://www.instagram.com/daviniccacio', label: 'Instagram', Icon: Instagram }
]

const platforms = ['web', 'desktop', 'mobile']
const typed = useTypewriter(platforms)
</script>

<template>
  <section id="top" class="grain mesh-hero relative overflow-hidden">
    <div
      class="container-portfolio hero-shell flex min-h-svh flex-col justify-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      <!-- Badge de Localização -->
      <p
        data-reveal
        class="reveal mb-5 inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur-sm sm:mb-6"
      >
        <span class="relative flex size-2 items-center justify-center">
          <span
            class="absolute inline-flex size-full animate-ping rounded-full bg-accent/60 opacity-75 duration-1000"
          />
          <span
            class="relative inline-flex size-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent-glow)]"
          />
        </span>

        {{ t.hero.location }}
      </p>

      <!-- Título Principal -->
      <h1
        data-reveal
        class="reveal hero-title text-glow text-[clamp(2.75rem,11vw,9rem)] leading-[0.88] font-bold"
      >
        <TextScramble text="Davi" />
        <br />
        <TextScramble text="Nicacio" />
      </h1>

      <div data-reveal class="reveal mt-6 flex flex-col gap-1.5 sm:mt-7 sm:gap-2">
        <p class="font-display text-lg font-medium sm:text-2xl">
          <TextScramble text="Front-End Developer" />
        </p>

        <!-- Texto Animado com Cursor -->
        <p class="min-h-7 font-mono text-sm text-accent sm:text-lg">
          <span class="sr-only">{{ platforms.join(', ') }}</span>
          <span aria-hidden="true">{{ typed }}</span
          ><span
            aria-hidden="true"
            class="ml-1 inline-block h-[1.1em] w-0.5 translate-y-0.5 bg-accent align-middle animate-terminal-blink"
          />
        </p>
      </div>

      <!-- Descrição do Perfil -->
      <p
        data-reveal
        class="reveal mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-base lg:text-lg"
      >
        {{ t.hero.description }}
      </p>

      <!-- Botões de Ação -->
      <div data-reveal class="reveal mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
        <a
          href="#projetos"
          class="group inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-[0_0_40px_var(--accent-glow)] transition-transform hover:-translate-y-0.5 sm:px-6 sm:py-3"
        >
          {{ t.hero.viewProjects }}
          <ArrowDown class="size-4 transition-transform group-hover:translate-y-0.5" />
        </a>
        <a
          href="/cv-davi-nicacio.pdf"
          download="CV-Davi-Nicacio.pdf"
          class="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent/60 hover:text-accent sm:px-6 sm:py-3"
        >
          <FileDown class="size-4" />
          {{ t.hero.downloadCv }}
        </a>
        <a
          href="#contato"
          class="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent/60 hover:text-accent sm:px-6 sm:py-3"
        >
          {{ t.hero.talkToMe }}
        </a>
      </div>

      <!-- Ícones de Redes Sociais -->
      <div data-reveal class="reveal mt-8 flex items-center gap-3 sm:mt-10 sm:gap-4">
        <a
          v-for="social in socials"
          :key="social.label"
          :href="social.href"
          target="_blank"
          rel="noreferrer"
          :aria-label="social.label"
          class="flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
        >
          <component :is="social.Icon" class="size-4" />
        </a>
      </div>
    </div>
  </section>
</template>