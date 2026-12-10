<script setup lang="ts">
import { computed, onMounted, ref, type Component } from 'vue'
import {
  ArrowLeft,
  Code2,
  Cpu,
  Layers,
  Moon,
  Sparkles,
  Sun,
  Terminal
} from 'lucide-vue-next'
import SectionLabel from '../ui/SectionLabel.vue'
import TextScramble from '../ui/TextScramble.vue'
import { useTheme } from '../../composables/useTheme'

const emit = defineEmits<{
  (e: 'navigate', path: string): void
}>()

type UsesFilter = 'all' | 'stack' | 'tooling' | 'ui' | 'hardware'

interface ToolItem {
  name: string
  tag: string
  description: string
}

interface ToolGroup {
  id: Exclude<UsesFilter, 'all'>
  title: string
  subtitle: string
  icon: Component
  items: ToolItem[]
}

const { currentTheme, toggleTheme } = useTheme()
const isEnglish = ref(false)
const activeFilter = ref<UsesFilter>('all')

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

const copy = computed(() =>
  isEnglish.value
    ? {
        backHome: 'Back to portfolio',
        label: 'SETUP // /USES',
        title: 'Setup & Tools',
        description:
          'A curated overview of the frameworks, build tools, UI libraries and workstation setup I use to ship web, desktop and mobile products.',
        filters: [
          { value: 'all', label: 'All' },
          { value: 'stack', label: 'Stack' },
          { value: 'tooling', label: 'Tooling' },
          { value: 'ui', label: 'UI & Motion' },
          { value: 'hardware', label: 'Workstation' }
        ] as { value: UsesFilter; label: string }[],
        groups: [
          {
            id: 'stack',
            title: 'Front-End, Mobile & Desktop',
            subtitle: 'Core languages and frameworks used across production projects',
            icon: Code2,
            items: [
              {
                name: 'Vue 3 + Composition API',
                tag: 'Web',
                description:
                  'Primary framework for reactive web applications using <script setup lang="ts">, composables and modular architecture.'
              },
              {
                name: 'TypeScript',
                tag: 'Language',
                description:
                  'Strict static typing across components, state composables and API integrations to prevent runtime bugs.'
              },
              {
                name: 'React & React Native',
                tag: 'Web & Mobile',
                description:
                  'Used for component-driven web interfaces and cross-platform Android apps published on Google Play.'
              },
              {
                name: 'Tailwind CSS v4 & Nativewind',
                tag: 'Styling',
                description:
                  'Design tokens via CSS variables, theme switching and consistent utility styling across web and mobile.'
              },
              {
                name: 'Electron',
                tag: 'Desktop',
                description:
                  'Cross-platform desktop applications built with web technologies and native system integration.'
              }
            ]
          },
          {
            id: 'tooling',
            title: 'Editor, Build & Workflow',
            subtitle: 'Daily development environment and package management',
            icon: Terminal,
            items: [
              {
                name: 'Visual Studio Code',
                tag: 'IDE',
                description:
                  'Configured with Volar (Vue Official), ESLint, Prettier, Tailwind CSS IntelliSense and integrated terminal.'
              },
              {
                name: 'Vite',
                tag: 'Bundler',
                description:
                  'Instant HMR during development and optimized production bundles with tree-shaking.'
              },
              {
                name: 'pnpm',
                tag: 'Package Manager',
                description:
                  'Fast, disk-efficient dependency management with strict lockfiles.'
              },
              {
                name: 'Git & GitHub',
                tag: 'Version Control',
                description:
                  'Feature branching workflow (develop/main), pull requests and automated deployments.'
              }
            ]
          },
          {
            id: 'ui',
            title: 'UI, Motion & Performance',
            subtitle: 'Libraries and techniques for fluid, accessible interfaces',
            icon: Sparkles,
            items: [
              {
                name: 'View Transitions API',
                tag: 'Animation',
                description:
                  'Native browser transitions used for the radial circular theme switch without layout flicker.'
              },
              {
                name: 'Lenis',
                tag: 'Smooth Scroll',
                description:
                  'Inertia-based smooth scrolling paused automatically when modal dialogs open.'
              },
              {
                name: 'Lucide Icons',
                tag: 'Iconography',
                description:
                  'Tree-shakeable SVG icons imported individually to keep the final JS bundle lean.'
              },
              {
                name: 'WebP & Sharp',
                tag: 'Assets',
                description:
                  'Image optimization pipeline converting high-resolution screenshots into lightweight WebP assets.'
              }
            ]
          },
          {
            id: 'hardware',
            title: 'Workstation',
            subtitle: 'Customize these cards with your exact hardware specs',
            icon: Cpu,
            items: [
              {
                name: 'Development Machine',
                tag: 'PC / Laptop',
                description: 'Add your CPU, RAM, GPU and OS specs here (e.g., Windows 11 + PowerShell).'
              },
              {
                name: 'Display & Desk',
                tag: 'Setup',
                description: 'Add your primary monitor resolution, refresh rate and desk ergonomics here.'
              },
              {
                name: 'Peripherals',
                tag: 'Accessories',
                description: 'Add your mechanical keyboard, mouse and headset/audio gear here.'
              }
            ]
          }
        ] as ToolGroup[],
        ctaTitle: 'Want to build something with this stack?',
        ctaButton: 'Get in touch'
      }
    : {
        backHome: 'Voltar ao portfólio',
        label: 'SETUP // /USES',
        title: 'Setup & Ferramentas',
        description:
          'Um panorama das tecnologias, ferramentas de build, bibliotecas de interface e ambiente que utilizo no dia a dia para desenvolver produtos web, desktop e mobile.',
        filters: [
          { value: 'all', label: 'Tudo' },
          { value: 'stack', label: 'Stack' },
          { value: 'tooling', label: 'Tooling' },
          { value: 'ui', label: 'UI & Motion' },
          { value: 'hardware', label: 'Estação' }
        ] as { value: UsesFilter; label: string }[],
        groups: [
          {
            id: 'stack',
            title: 'Front-End, Mobile & Desktop',
            subtitle: 'Linguagens e frameworks principais utilizados nos projetos em produção',
            icon: Code2,
            items: [
              {
                name: 'Vue 3 + Composition API',
                tag: 'Web',
                description:
                  'Framework principal para aplicações web reativas com <script setup lang="ts">, composables e arquitetura modular.'
              },
              {
                name: 'TypeScript',
                tag: 'Linguagem',
                description:
                  'Tipagem estática rigorosa em componentes, composables e integrações de API para evitar erros em produção.'
              },
              {
                name: 'React & React Native',
                tag: 'Web & Mobile',
                description:
                  'Utilizado em interfaces web componentizadas e aplicativos Android publicados na Google Play Store.'
              },
              {
                name: 'Tailwind CSS v4 & Nativewind',
                tag: 'Estilização',
                description:
                  'Design tokens via variáveis CSS, alternância de temas e estilização consistente entre web e mobile.'
              },
              {
                name: 'Electron',
                tag: 'Desktop',
                description:
                  'Desenvolvimento de aplicações desktop multiplataforma com tecnologias web e integração com o sistema.'
              }
            ]
          },
          {
            id: 'tooling',
            title: 'Editor, Build & Fluxo de Trabalho',
            subtitle: 'Ambiente diário de desenvolvimento e gerenciamento de pacotes',
            icon: Terminal,
            items: [
              {
                name: 'Visual Studio Code',
                tag: 'IDE',
                description:
                  'Configurado com Vue Official (Volar), ESLint, Prettier, Tailwind CSS IntelliSense e terminal integrado.'
              },
              {
                name: 'Vite',
                tag: 'Bundler',
                description:
                  'HMR instantâneo em desenvolvimento e builds de produção otimizados com tree-shaking.'
              },
              {
                name: 'pnpm',
                tag: 'Gerenciador',
                description:
                  'Instalação rápida, economia de espaço em disco e isolamento estrito de dependências.'
              },
              {
                name: 'Git & GitHub',
                tag: 'Versionamento',
                description:
                  'Fluxo organizado com branches develop/main, pull requests e deploy contínuo.'
              }
            ]
          },
          {
            id: 'ui',
            title: 'UI, Animações & Performance',
            subtitle: 'Bibliotecas e técnicas para interfaces fluidas e acessíveis',
            icon: Sparkles,
            items: [
              {
                name: 'View Transitions API',
                tag: 'Animação',
                description:
                  'Transição nativa do navegador usada no efeito circular expansivo ao alternar temas sem flash visual.'
              },
              {
                name: 'Lenis',
                tag: 'Smooth Scroll',
                description:
                  'Rolagem suave com controle programático de pausa e retomada ao abrir modais.'
              },
              {
                name: 'Lucide Icons',
                tag: 'Iconografia',
                description:
                  'Ícones SVG importados individualmente para manter o bundle final enxuto.'
              },
              {
                name: 'WebP & Sharp',
                tag: 'Assets',
                description:
                  'Pipeline de otimização de imagens convertendo capturas em WebP leve para carregamento rápido.'
              }
            ]
          },
          {
            id: 'hardware',
            title: 'Estação de Trabalho',
            subtitle: 'Personalize estes cartões com as especificações exatas do seu equipamento',
            icon: Cpu,
            items: [
              {
                name: 'Computador Principal',
                tag: 'PC / Notebook',
                description: 'Preencha aqui seu processador, memória RAM, GPU e sistema operacional.'
              },
              {
                name: 'Monitor & Bancada',
                tag: 'Setup',
                description: 'Preencha aqui a resolução/taxa de atualização do monitor e organização da mesa.'
              },
              {
                name: 'Periféricos',
                tag: 'Acessórios',
                description: 'Preencha aqui seu teclado mecânico, mouse e fone/áudio.'
              }
            ]
          }
        ] as ToolGroup[],
        ctaTitle: 'Quer tirar um projeto do papel com essa stack?',
        ctaButton: 'Entrar em contato'
      }
)

const visibleGroups = computed(() => {
  if (activeFilter.value === 'all') return copy.value.groups
  return copy.value.groups.filter((g) => g.id === activeFilter.value)
})
</script>

<template>
  <main class="grain mesh-hero relative min-h-svh overflow-hidden">
    <div class="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      <!-- Barra superior -->
      <header class="flex items-center justify-between gap-3">
        <a
          href="/"
          @click.prevent="emit('navigate', '/')"
          class="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-2 font-display text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-foreground"
        >
          <ArrowLeft class="size-3.5" />
          {{ copy.backHome }}
        </a>

        <div class="flex items-center gap-2">
          <a
            href="/links"
            @click.prevent="emit('navigate', '/links')"
            class="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/60 px-3.5 py-2 font-mono text-xs text-muted-foreground backdrop-blur-sm transition-colors hover:border-accent/60 hover:text-foreground"
          >
            <Layers class="size-3.5 text-accent" />
            /links
          </a>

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

      <!-- Cabeçalho da Página -->
      <section class="mt-14 sm:mt-20">
        <SectionLabel>{{ copy.label }}</SectionLabel>

        <h1 class="text-glow font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.95] font-bold">
          <TextScramble :text="copy.title" />
        </h1>

        <p class="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {{ copy.description }}
        </p>

        <!-- Abas de Filtro -->
        <div
          class="mt-8 inline-flex flex-wrap gap-2 rounded-2xl border border-border bg-surface/40 p-1.5 backdrop-blur-sm"
        >
          <button
            v-for="tab in copy.filters"
            :key="tab.value"
            type="button"
            @click="activeFilter = tab.value"
            class="cursor-pointer rounded-xl px-4 py-2 font-display text-xs font-medium tracking-wide transition-all"
            :class="
              activeFilter === tab.value
                ? 'bg-accent text-accent-foreground shadow-md'
                : 'text-muted-foreground hover:text-foreground'
            "
          >
            {{ tab.label }}
          </button>
        </div>
      </section>

      <!-- Grupos de Ferramentas -->
      <div class="mt-14 flex flex-col gap-14">
        <section
          v-for="group in visibleGroups"
          :key="group.id"
          class="rounded-3xl border border-border bg-surface/40 p-6 backdrop-blur-md sm:p-8"
        >
          <div class="flex flex-col gap-2 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div class="flex items-center gap-3.5">
              <div
                class="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent"
              >
                <component :is="group.icon" class="size-5" />
              </div>
              <div>
                <h2 class="font-display text-xl font-semibold sm:text-2xl">{{ group.title }}</h2>
                <p class="text-xs text-muted-foreground sm:text-sm">{{ group.subtitle }}</p>
              </div>
            </div>
          </div>

          <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <article
              v-for="item in group.items"
              :key="item.name"
              class="flex flex-col justify-between rounded-2xl border border-border/80 bg-background/50 p-5 transition-colors hover:border-accent/40"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <h3 class="font-display text-base font-semibold text-foreground">
                    {{ item.name }}
                  </h3>
                  <span
                    class="shrink-0 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase text-accent"
                  >
                    {{ item.tag }}
                  </span>
                </div>
                <p class="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {{ item.description }}
                </p>
              </div>
            </article>
          </div>
        </section>
      </div>

      <!-- CTA Final -->
      <section
        class="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-surface/60 p-8 backdrop-blur-md sm:flex-row sm:items-center"
      >
        <div>
          <p class="font-mono text-xs uppercase text-accent">daviniccacio.dev</p>
          <h2 class="mt-1 font-display text-2xl font-bold">{{ copy.ctaTitle }}</h2>
        </div>

        <a
          href="/#contato"
          @click.prevent="emit('navigate', '/#contato')"
          class="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-[0_0_35px_var(--accent-glow)] transition-transform hover:-translate-y-0.5"
        >
          {{ copy.ctaButton }}
        </a>
      </section>
    </div>
  </main>
</template>