<script setup lang="ts">
import { computed } from 'vue'
// Importação de ícones para cada categoria da stack e formação
import {
  Code2,
  Layout,
  Smartphone,
  Database,
  Wrench,
  GraduationCap
} from 'lucide-vue-next'
import SectionLabel from '../ui/SectionLabel.vue'
import { useLocale } from '../../composables/useLocale'

const { t } = useLocale()

// Dados da stack de tecnologias mapeados com ícones correspondentes
const stack = computed(() => [
  { group: t.value.about.stackGroups.languages, icon: Code2, items: ['JavaScript', 'TypeScript'] },
  {
    group: t.value.about.stackGroups.frontend,
    icon: Layout,
    items: ['Vue.js', 'React', 'Tailwind CSS', 'HTML5', 'CSS3']
  },
  {
    group: t.value.about.stackGroups.desktopMobile,
    icon: Smartphone,
    items: ['Tauri', 'Electron', 'React Native', 'Expo']
  },
  { group: t.value.about.stackGroups.backendDb, icon: Database, items: ['Node.js', 'Supabase'] },
  { group: t.value.about.stackGroups.tools, icon: Wrench, items: ['Git', 'GitHub', 'Figma', 'pnpm', 'npm'] }
])
</script>

<template>
<section id="sobre" class="container-portfolio py-16 sm:py-24 lg:py-32">
  
  <div class="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 xl:gap-20">
      <!-- Coluna Principal: Informações e Formação -->
      <div data-reveal class="reveal">
        <SectionLabel>{{ t.about.label }}</SectionLabel>

        <h2 class="text-3xl font-bold sm:text-4xl lg:text-5xl">
          {{ t.about.headingStart }}
          <br />
          <span class="text-accent">{{ t.about.headingAccent }}</span>.
        </h2>

        <p class="mt-5 max-w-prose text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-base">
          {{ t.about.p1 }}
        </p>

        <p class="mt-4 max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          {{ t.about.p2 }}
        </p>

        <!-- Badge de Status Profissional -->
        <div
          class="mt-7 inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-2xl border border-accent/25 bg-surface/60 px-4 py-3 sm:mt-8 sm:gap-3"
        >
          <span class="relative flex size-2 shrink-0">
            <span class="absolute inline-flex size-2 animate-ping rounded-full bg-accent opacity-70" />
            <span class="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          <span class="text-xs sm:text-sm">
            {{ t.about.statusRole }}
            <span class="text-muted-foreground">{{ t.about.statusPeriod }}</span>
          </span>
        </div>

        <!-- Seção de Formação Acadêmica -->
        <div class="mt-8 sm:mt-10">
          <p class="inline-flex items-center gap-2 font-display text-sm font-semibold">
            <GraduationCap class="size-4 shrink-0 text-accent" />
            {{ t.about.educationTitle }}
          </p>
          <ul class="mt-4 space-y-4">
            <li
              v-for="e in t.about.education"
              :key="e.title"
              class="border-l border-border pl-4"
            >
              <p class="text-sm font-medium">{{ e.title }}</p>
              <p class="text-xs text-muted-foreground sm:text-sm">{{ e.place }}</p>
              <p class="mt-0.5 font-mono text-xs text-muted-foreground">{{ e.period }}</p>
            </li>
          </ul>
        </div>
      </div>

      <!-- Coluna Secundária: Exibição da Stack de Tecnologias -->
      <div class="space-y-6 sm:space-y-8">
        <div
          v-for="(s, i) in stack"
          :key="s.group"
          data-reveal
          class="reveal"
          :style="{ transitionDelay: `${i * 70}ms` }"
        >
          <!-- Cabeçalho do Grupo com Ícone Reativo -->
          <p class="mb-3 flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <component :is="s.icon" class="size-4 shrink-0 text-accent" />
            {{ s.group }}
          </p>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="item in s.items"
              :key="item"
              class="rounded-xl border border-border bg-surface/50 px-3 py-1.5 text-xs transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent sm:px-3.5 sm:py-2 sm:text-sm"
            >
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>