<script setup lang="ts">
// Importação dos ícones para enriquecer a experiência profissional
import { Building2, Calendar } from 'lucide-vue-next'
import SectionLabel from '../ui/SectionLabel.vue'
import { useLocale } from '../../composables/useLocale'

const { t } = useLocale()
</script>

<template>
  <section id="experiencia" class="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
    <div data-reveal class="reveal">
      <SectionLabel>{{ t.timeline.label }}</SectionLabel>
      <h2 class="max-w-lg text-4xl font-bold sm:text-5xl">{{ t.timeline.heading }}</h2>
    </div>

    <ol class="mt-16 border-l border-border">
      <li
        v-for="(job, i) in t.timeline.jobs"
        :key="job.company"
        data-reveal
        class="reveal relative pb-14 pl-8 last:pb-0 sm:pl-12"
        :style="{ transitionDelay: `${i * 90}ms` }"
      >
        <!-- Indicador circular na linha do tempo -->
        <span
          class="absolute top-1.5 -left-1.25 size-2.5 rounded-full"
          :class="
            job.current
              ? 'bg-accent shadow-[0_0_18px_var(--accent-glow)]'
              : 'bg-border'
          "
        />
        
        <!-- Período com ícone de calendário -->
        <p class="inline-flex items-center gap-1.5 font-mono text-xs tracking-widest text-muted-foreground uppercase">
          <Calendar class="size-3.5 text-accent/80" />
          {{ job.period }}
        </p>

        <h3 class="mt-2 text-2xl font-semibold">{{ job.role }}</h3>

        <!-- Nome da empresa com ícone de prédio/organização -->
        <p class="inline-flex items-center gap-1.5 text-accent font-medium mt-0.5">
          <Building2 class="size-4" />
          {{ job.company }}
        </p>
        
        <ul class="mt-4 space-y-2">
          <li
            v-for="bullet in job.bullets"
            :key="bullet"
            class="flex gap-3 text-sm text-muted-foreground"
          >
            <span class="mt-2 size-1 shrink-0 rounded-full bg-accent/60" />
            {{ bullet }}
          </li>
        </ul>
      </li>
    </ol>
  </section>
</template>