<script setup lang="ts">
import { computed, onMounted, ref, type Component } from 'vue'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Moon,
  Share2,
  Store,
  Sun
} from 'lucide-vue-next'
import TextScramble from '../ui/TextScramble.vue'
import { useTheme } from '../../composables/useTheme'

const emit = defineEmits<{
  (e: 'navigate', path: string): void
}>()

interface LinkCard {
  title: string
  subtitle: string
  href: string
  icon: Component
  highlight?: boolean
  external?: boolean
  download?: string
  internalPath?: string
}

const { currentTheme, toggleTheme } = useTheme()
const isEnglish = ref(false)
const copiedEmail = ref(false)
const sharedPage = ref(false)

const EMAIL = 'daviniccacio@gmail.com'

onMounted(() => {
  const savedLocale = localStorage.getItem('portfolio-locale')
  isEnglish.value = savedLocale === 'en' || document.documentElement.lang === 'en'
})

const toggleLanguage = () => {
  isEnglish.value = !isEnglish.value
  const nextLocale = isEnglish.value ? 'en' : 'pt'
  localStorage.setItem('portfolio-locale', nextLocale)
  document.documentElement.lang = isEnglish.value ? 'en' : 'pt-BR'
}

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL)
    copiedEmail.value = true
    setTimeout(() => {
      copiedEmail.value = false
    }, 2500)
  } catch {
    window.location.href = `mailto:${EMAIL}`
  }
}

const shareLinksPage = async () => {
  const shareUrl = window.location.href
  try {
    if (navigator.share) {
      await navigator.share({
        title: 'Davi Nicacio — Links',
        text: isEnglish.value
          ? 'Portfolio, projects and contact channels of Davi Nicacio.'
          : 'Portfólio, projetos e canais de contato de Davi Nicacio.',
        url: shareUrl
      })
      return
    }
    await navigator.clipboard.writeText(shareUrl)
    sharedPage.value = true
    setTimeout(() => {
      sharedPage.value = false
    }, 2500)
  } catch {
    // Usuário cancelou o diálogo nativo de compartilhamento
  }
}

const copy = computed(() =>
  isEnglish.value
    ? {
        backPortfolio: 'Portfolio',
        available: 'Available for freelance & projects',
        role: 'Front-End Developer · Web, Desktop & Mobile',
        location: 'São Luís, Maranhão — Brazil',
        copyEmail: 'Copy email',
        emailCopied: 'Email copied!',
        share: 'Share',
        linkCopied: 'Link copied!',
        featuredLabel: 'Featured',
        socialLabel: 'Social & Code',
        links: [
          {
            title: 'Chat on WhatsApp',
            subtitle: 'Direct contact for quotes and projects',
            href: 'https://wa.me/5598985597868',
            icon: MessageCircle,
            highlight: true,
            external: true
          },
          {
            title: 'Full Portfolio',
            subtitle: 'Case studies, experience and interactive gallery',
            href: '/',
            icon: Globe,
            internalPath: '/'
          },
          {
            title: 'Treino Pesado App — Google Play',
            subtitle: 'Published Android app built with React Native',
            href: 'https://play.google.com/store/apps/details?id=com.daviniccacio.treinopesado',
            icon: Store,
            external: true
          },
          {
            title: 'Download Resume (PDF)',
            subtitle: 'Updated CV with stack, projects and background',
            href: '/cv-davi-nicacio.pdf',
            icon: FileDown,
            download: 'CV-Davi-Nicacio.pdf'
          }
        ] as LinkCard[]
      }
    : {
        backPortfolio: 'Portfólio',
        available: 'Disponível para freelas e projetos',
        role: 'Desenvolvedor Front-End · Web, Desktop & Mobile',
        location: 'São Luís, Maranhão — Brasil',
        copyEmail: 'Copiar e-mail',
        emailCopied: 'E-mail copiado!',
        share: 'Compartilhar',
        linkCopied: 'Link copiado!',
        featuredLabel: 'Destaques',
        socialLabel: 'Redes & Código',
        links: [
          {
            title: 'Falar no WhatsApp',
            subtitle: 'Atendimento direto para orçamentos e projetos',
            href: 'https://wa.me/5598985597868',
            icon: MessageCircle,
            highlight: true,
            external: true
          },
          {
            title: 'Portfólio Completo',
            subtitle: 'Projetos, trajetória e galeria interativa',
            href: '/',
            icon: Globe,
            internalPath: '/'
          },
          {
            title: 'Treino Pesado App — Google Play',
            subtitle: 'Aplicativo publicado na Play Store (React Native)',
            href: 'https://play.google.com/store/apps/details?id=com.daviniccacio.treinopesado',
            icon: Store,
            external: true
          },
          {
            title: 'Baixar Currículo (PDF)',
            subtitle: 'CV atualizado com stack, experiências e projetos',
            href: '/cv-davi-nicacio.pdf',
            icon: FileDown,
            download: 'CV-Davi-Nicacio.pdf'
          }
        ] as LinkCard[]
      }
)

const socials = [
  { label: 'GitHub', href: 'https://github.com/daviniccacio', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/daviniccacio', icon: Linkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/daviniccacio', icon: Instagram },
  { label: 'Email', href: `mailto:${EMAIL}`, icon: Mail }
]

const handleCardClick = (e: MouseEvent, item: LinkCard) => {
  if (item.internalPath) {
    e.preventDefault()
    emit('navigate', item.internalPath)
  }
}
</script>

<template>
  <main class="grain mesh-hero relative min-h-svh overflow-hidden">
    <div class="mx-auto flex min-h-svh max-w-xl flex-col justify-between px-5 py-8 sm:px-6 sm:py-12">
      <!-- Barra superior minimalista -->
      <header class="flex items-center justify-between gap-3">
        <a
          href="/"
          @click.prevent="emit('navigate', '/')"
          class="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 py-2 font-display text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-foreground"
        >
          <ArrowLeft class="size-3.5" />
          {{ copy.backPortfolio }}
        </a>

        <div class="flex items-center gap-2">
          <button
            type="button"
            @click="toggleLanguage"
            class="cursor-pointer rounded-full border border-border bg-surface/60 px-3 py-2 font-mono text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-foreground"
            :aria-label="isEnglish ? 'Mudar para Português' : 'Switch to English'"
          >
            {{ isEnglish ? 'PT' : 'EN' }}
          </button>

          <button
            type="button"
            @click="toggleTheme($event)"
            class="cursor-pointer rounded-full border border-border bg-surface/60 p-2 text-muted-foreground backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-foreground"
            :aria-label="currentTheme === 'monochrome' ? 'Ativar tema colorido' : 'Ativar tema monocromático'"
          >
            <Moon v-if="currentTheme === 'monochrome'" class="size-4" />
            <Sun v-else class="size-4" />
          </button>
        </div>
      </header>

      <!-- Perfil e Lista de Links -->
      <div class="my-10 flex flex-col items-center text-center">
        <!-- Avatar / Monograma -->
        <div class="relative mb-5">
          <div
            class="flex size-24 items-center justify-center rounded-3xl border border-border bg-surface/80 shadow-xl backdrop-blur-md"
          >
            <img
              src="/img/icon_portfolio.png"
              alt="Davi Nicacio"
              width="96"
              height="96"
              class="size-16 rounded-2xl object-contain"
            />
          </div>
          <span
            class="absolute -right-1 -bottom-1 flex size-4 items-center justify-center rounded-full border-2 border-background bg-accent"
            aria-hidden="true"
          />
        </div>

        <!-- Status -->
        <p
          class="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 py-1 text-xs text-muted-foreground backdrop-blur-sm"
        >
          <span class="size-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent-glow)]" />
          {{ copy.available }}
        </p>

        <!-- Nome -->
        <h1 class="text-glow font-display text-3xl font-bold tracking-tight sm:text-4xl">
          <TextScramble text="Davi Nicacio" />
        </h1>
        <p class="mt-2 font-display text-sm font-medium text-foreground/90 sm:text-base">
          {{ copy.role }}
        </p>
        <p class="mt-1 font-mono text-xs text-muted-foreground">
          {{ copy.location }}
        </p>

        <!-- Ações rápidas: Copiar e-mail e Compartilhar -->
        <div class="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            @click="copyEmail"
            class="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-2 font-mono text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-foreground"
          >
            <Check v-if="copiedEmail" class="size-3.5 text-accent" />
            <Copy v-else class="size-3.5" />
            <span>{{ copiedEmail ? copy.emailCopied : copy.copyEmail }}</span>
          </button>

          <button
            type="button"
            @click="shareLinksPage"
            class="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-2 font-mono text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-foreground"
          >
            <Check v-if="sharedPage" class="size-3.5 text-accent" />
            <Share2 v-else class="size-3.5" />
            <span>{{ sharedPage ? copy.linkCopied : copy.share }}</span>
          </button>
        </div>

        <!-- Cartões de Links -->
        <nav :aria-label="copy.featuredLabel" class="mt-8 flex w-full flex-col gap-3 text-left">
          <a
            v-for="item in copy.links"
            :key="item.title"
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noreferrer' : undefined"
            :download="item.download"
            @click="handleCardClick($event, item)"
            class="group flex min-h-16 items-center justify-between gap-4 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5"
            :class="
              item.highlight
                ? 'border-accent/50 bg-accent text-accent-foreground shadow-[0_0_35px_var(--accent-glow)]'
                : 'border-border bg-surface/60 backdrop-blur-md hover:border-accent/50'
            "
          >
            <div class="flex items-center gap-3.5">
              <div
                class="flex size-11 shrink-0 items-center justify-center rounded-xl border transition-colors"
                :class="
                  item.highlight
                    ? 'border-accent-foreground/20 bg-accent-foreground/10 text-accent-foreground'
                    : 'border-border bg-background/60 text-accent group-hover:border-accent/40'
                "
              >
                <component :is="item.icon" class="size-5" />
              </div>

              <div>
                <p class="font-display text-sm font-semibold sm:text-base">
                  {{ item.title }}
                </p>
                <p
                  class="mt-0.5 text-xs"
                  :class="item.highlight ? 'text-accent-foreground/80' : 'text-muted-foreground'"
                >
                  {{ item.subtitle }}
                </p>
              </div>
            </div>

            <ArrowUpRight
              class="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              :class="item.highlight ? 'text-accent-foreground' : 'text-muted-foreground group-hover:text-accent'"
            />
          </a>
        </nav>

        <!-- Ícones Sociais -->
        <div class="mt-8 flex items-center justify-center gap-3" :aria-label="copy.socialLabel">
          <a
            v-for="social in socials"
            :key="social.label"
            :href="social.href"
            target="_blank"
            rel="noreferrer"
            :aria-label="social.label"
            class="flex size-11 items-center justify-center rounded-full border border-border bg-surface/60 text-muted-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
          >
            <component :is="social.icon" class="size-4" />
          </a>
        </div>
      </div>

      <!-- Rodapé discreto -->
      <footer class="text-center font-mono text-xs text-muted-foreground">
        daviniccacio.dev/links
      </footer>
    </div>
  </main>
</template>