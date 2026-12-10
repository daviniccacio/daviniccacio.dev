<script setup lang="ts">
import { ref, computed, type Component } from 'vue'
// Importação individual dos ícones da seção de projetos (Tree-Shaking ativo)
import { ArrowUpRight, Github, Images, Store } from 'lucide-vue-next'
import SectionLabel from '../ui/SectionLabel.vue'
import MediaModal, { type MediaItem } from './MediaModal.vue'
import { useLocale } from '../../composables/useLocale'

const { t } = useLocale()

// Definição das categorias aceitas no filtro
type Category = 'todos' | 'web' | 'mobile' | 'desktop'

// Estrutura de dados de um projeto
interface Project {
  title: string
  image: string
  description: string
  category: Category
  badge?: string
  tags: string[]
  links: { label: string; href: string; icon: Component }[]
  media: MediaItem[]
}

const selectedCategory = ref<Category>('todos')

const categories = computed<{ label: string; value: Category }[]>(() => [
  { label: t.value.projects.categories.todos, value: 'todos' },
  { label: t.value.projects.categories.web, value: 'web' },
  { label: t.value.projects.categories.mobile, value: 'mobile' },
  { label: t.value.projects.categories.desktop, value: 'desktop' },
])

// Lista de trabalhos desenvolvidos com imagens WebP e links tipados
const projects = computed<Project[]>(() => {
  const items = t.value.projects.items
  return [
    {
      title: 'PomodoroApp',
      image: '/projects/pomodoro/pomodoroapp.webp',
      description: items.pomodoro.description,
      category: 'desktop',
      tags: ['Electron', 'JavaScript', 'Tailwind CSS'],
      links: [
        { label: items.pomodoro.links.repo, href: 'https://github.com/daviniccacio/PomodoroApp', icon: Github },
      ],
      media: [
        { type: 'image', src: '/projects/pomodoro/pomodoroapp.webp', alt: items.pomodoro.mediaAlts[0] },
      ],
    },
    {
      title: 'Horda Crossfit',
      image: '/projects/hordacross/sitehordacross.webp',
      description: items.horda.description,
      category: 'web',
      tags: ['HTML5', 'Tailwind CSS', 'JavaScript'],
      links: [
        { label: items.horda.links.site, href: 'https://horda-cross-website.vercel.app', icon: ArrowUpRight },
      ],
      media: [
        { type: 'image', src: '/projects/hordacross/sitehordacross.webp', alt: items.horda.mediaAlts[0] },
      ],
    },
    {
      title: 'Kashio',
      image: '/projects/kashio/kashio.webp',
      description: items.kashio.description,
      category: 'web',
      tags: ['React', 'Tailwind CSS', 'Vite'],
      links: [
        { label: items.kashio.links.repo, href: 'https://github.com/daviniccacio/Kashio', icon: Github },
      ],
      media: [
        { type: 'image', src: '/projects/kashio/kashio.webp', alt: items.kashio.mediaAlts[0] },
        { type: 'image', src: '/projects/kashio/kashio1.webp', alt: items.kashio.mediaAlts[1] },
        { type: 'image', src: '/projects/kashio/kashio2.webp', alt: items.kashio.mediaAlts[2] },
      ],
    },
    {
      title: 'Treino Pesado App',
      image: '/projects/treinopesadoapp/apptreinopesado.webp',
      description: items.treinoApp.description,
      category: 'mobile',
      badge: items.treinoApp.badge,
      tags: ['React Native', 'Nativewind', 'TypeScript'],
      links: [
        { label: items.treinoApp.links.repo, href: 'https://github.com/daviniccacio/TreinoPesadoApp', icon: Github },
        {
          label: items.treinoApp.links.store,
          href: 'https://play.google.com/store/apps/details?id=com.daviniccacio.treinopesado',
          icon: Store,
        },
      ],
      media: [
        { type: 'video', src: '/projects/treinopesadoapp/TreinoPesadoAppVideo.mp4', alt: items.treinoApp.mediaAlts[0] },
        { type: 'image', src: '/projects/treinopesadoapp/apptreinopesado.webp', alt: items.treinoApp.mediaAlts[1] },
      ],
    },
    {
      title: 'Website Treino Pesado Academia',
      image: '/projects/sitetreinopesadoacademia/sitetreinopesadoacademia.webp',
      description: items.treinoSite.description,
      category: 'web',
      tags: ['Vue', 'Tailwind CSS', 'Vite'],
      links: [
        { label: items.treinoSite.links.site, href: 'https://treinopesadoacademia.com.br', icon: ArrowUpRight },
      ],
      media: [
        {
          type: 'image',
          src: '/projects/sitetreinopesadoacademia/sitetreinopesadoacademia.webp',
          alt: items.treinoSite.mediaAlts[0],
        },
      ],
    },
  ]
})

// Propriedade computada para filtrar os projetos dinamicamente pela aba selecionada
const filteredProjects = computed(() => {
  if (selectedCategory.value === 'todos') return projects.value
  return projects.value.filter((p) => p.category === selectedCategory.value)
})

// Estado de controle da galeria exibida no modal
const activeIndex = ref<number | null>(null)
const activeProject = computed(() => (activeIndex.value !== null ? filteredProjects.value[activeIndex.value] : null))
</script>

<template>
  <section id="projetos" class="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
    <!-- Cabeçalho da Seção e Abas de Filtro -->
    <div data-reveal class="reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <SectionLabel>{{ t.projects.label }}</SectionLabel>
        <h2 class="max-w-lg text-4xl font-bold sm:text-5xl">{{ t.projects.heading }}</h2>
      </div>

      <!-- Abas de Categoria -->
      <div class="flex flex-wrap gap-2 rounded-2xl border border-border bg-surface/40 p-1.5 backdrop-blur-sm">
        <button
          v-for="cat in categories"
          :key="cat.value"
          type="button"
          @click="selectedCategory = cat.value"
          class="rounded-xl px-4 py-2 font-display text-xs font-medium tracking-wide transition-all cursor-pointer"
          :class="
            selectedCategory === cat.value
              ? 'bg-accent text-accent-foreground shadow-md'
              : 'text-muted-foreground hover:text-foreground'
          "
        >
          {{ cat.label }}
        </button>
      </div>
    </div>

    <!-- Grade de Cartões de Projetos -->
    <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
      <article
        v-for="(p, i) in filteredProjects"
        :key="p.title"
        data-reveal
        class="reveal group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface/50 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40"
        :style="{ transitionDelay: `${i * 60}ms` }"
      >
        <!-- Capa do Projeto -->
        <div class="overflow-hidden border-b border-border object-contain relative">
          <img
            :src="p.image"
            :alt="`${t.projects.previewAltPrefix} ${p.title}`"
            loading="lazy"
            width="1280"
            height="800"
            class="aspect-16/10 w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span
            v-if="p.badge"
            class="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-background/85 px-3 py-1 font-mono text-[11px] font-medium text-accent backdrop-blur-md"
          >
            <Store class="size-3.5" />
            {{ p.badge }}
          </span>
        </div>

        <!-- Conteúdo do Cartão -->
        <div class="flex flex-1 flex-col p-6">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-display text-xl font-semibold">{{ p.title }}</h3>
            
            <!-- Badge de Categoria -->
            <span class="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 font-display text-[10px] font-bold tracking-wider uppercase text-accent">
              {{ p.category }}
            </span>
          </div>

          <p class="mt-3 flex-1 text-sm text-muted-foreground leading-relaxed">{{ p.description }}</p>

          <!-- Tags de Tecnologia -->
          <ul class="mt-5 flex flex-wrap gap-2">
            <li
              v-for="t in p.tags"
              :key="t"
              class="rounded-full border border-border/80 bg-surface/80 px-3 py-1 font-sans text-xs font-medium text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
            >
              {{ t }}
            </li>
          </ul>

          <!-- Links e Ação da Galeria -->
          <div class="mt-6 flex flex-wrap items-center gap-4">
            <a
              v-for="link in p.links"
              :key="link.label"
              :href="link.href"
              target="_blank"
              rel="noreferrer"
              class="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-accent transition-opacity hover:opacity-80"
            >
              <component :is="link.icon" class="size-4" />
              {{ link.label }}
            </a>

            <button
              type="button"
              class="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
              @click="activeIndex = i"
              :aria-label="t.projects.viewGalleryAria"
            >
              <Images class="size-4" />
              {{ t.projects.viewGallery }} ({{ p.media.length }})
            </button>
          </div>
        </div>
      </article>
    </div>

    <!-- Modal para Exibição de Galeria -->
    <MediaModal
      :is-open="activeProject !== null"
      :title="activeProject?.title ?? ''"
      :media="activeProject?.media ?? []"
      @close="activeIndex = null"
    />
  </section>
</template>