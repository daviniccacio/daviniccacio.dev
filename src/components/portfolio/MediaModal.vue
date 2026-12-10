<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
// Importação individual dos ícones da galeria (Tree-Shaking)
import { X, ChevronLeft, ChevronRight, ImageOff, Play } from 'lucide-vue-next'
import { pauseLenis, resumeLenis } from '../../composables/useLenis'
import { useLocale } from '../../composables/useLocale'

const { t } = useLocale()

// Definindo os tipos aceitos para os itens da galeria
export type MediaItem = {
  type: 'image' | 'video'
  src: string
  alt?: string
  poster?: string
}

interface MediaModalProps {
  isOpen: boolean
  title: string
  media?: MediaItem[]
}

const props = withDefaults(defineProps<MediaModalProps>(), {
  media: () => []
})

const emit = defineEmits<{
  (e: 'close'): void
}>()

// Estado reativo do índice da mídia visualizada no momento
const index = ref(0)
const dialogRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)
let previousActiveElement: HTMLElement | null = null

const hasMedia = computed(() => props.media.length > 0)
const current = computed(() => (hasMedia.value ? props.media[index.value] : null))

// Funções para navegar entre mídias
const goPrev = () => {
  if (!hasMedia.value) return
  index.value = index.value === 0 ? props.media.length - 1 : index.value - 1
}

const goNext = () => {
  if (!hasMedia.value) return
  index.value = index.value === props.media.length - 1 ? 0 : index.value + 1
}

// Mantém a navegação por Tab / Shift+Tab presa dentro do modal aberto
const trapFocus = (e: KeyboardEvent) => {
  const container = dialogRef.value
  if (!container) return

  const focusableSelectors = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'video[controls]',
    '[tabindex]:not([tabindex="-1"])'
  ].join(', ')

  const focusableElements = Array.from(
    container.querySelectorAll<HTMLElement>(focusableSelectors)
  ).filter((el) => el.offsetParent !== null || el.getClientRects().length > 0)

  if (focusableElements.length === 0) {
    e.preventDefault()
    return
  }

  const firstElement = focusableElements[0]!
  const lastElement = focusableElements[focusableElements.length - 1]!
  const activeElement = document.activeElement as HTMLElement | null

  if (e.shiftKey) {
    if (activeElement === firstElement || !container.contains(activeElement)) {
      e.preventDefault()
      lastElement.focus()
    }
  } else {
    if (activeElement === lastElement || !container.contains(activeElement)) {
      e.preventDefault()
      firstElement.focus()
    }
  }
}

// Atalhos de teclado (Tab, Setas direcionais e tecla ESC)
const handleKeyDown = (e: KeyboardEvent) => {
  if (!props.isOpen) return
  if (e.key === 'Tab') {
    trapFocus(e)
    return
  }
  if (e.key === 'Escape') emit('close')
  if (e.key === 'ArrowRight') goNext()
  if (e.key === 'ArrowLeft') goPrev()
}

// Reseta o índice, pausa o Lenis e gerencia o foco ao abrir/fechar o modal
watch(
  () => props.isOpen,
  async (newVal) => {
    if (newVal) {
      index.value = 0
      previousActiveElement = document.activeElement as HTMLElement | null
      document.body.style.overflow = 'hidden'
      pauseLenis()
      await nextTick()
      closeButtonRef.value?.focus()
    } else {
      document.body.style.overflow = ''
      resumeLenis()
      previousActiveElement?.focus()
      previousActiveElement = null
    }
  }
)

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
  document.body.style.overflow = ''
  resumeLenis()
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      data-lenis-prevent
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md transition-opacity"
      @click.self="emit('close')"
    >
      <div
        ref="dialogRef"
        role="dialog"
        aria-modal="true"
        aria-labelledby="media-modal-title"
        class="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl"
      >
        <!-- Cabeçalho do Modal -->
        <div class="flex items-center justify-between border-b border-border px-6 py-4">
          <div class="flex items-center gap-2">
            <h3 id="media-modal-title" class="font-display text-lg font-semibold">{{ title }}</h3>
            <span
              v-if="hasMedia"
              class="rounded-full bg-border/60 px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
            >
              {{ index + 1 }} / {{ media.length }}
            </span>
          </div>
          <button
            ref="closeButtonRef"
            type="button"
            :aria-label="t.modal.close"
            class="cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-border/60 hover:text-foreground"
            @click="emit('close')"
          >
            <X class="size-5" />
          </button>
        </div>

        <!-- Área de Exibição Principal de Mídia -->
        <div class="relative flex aspect-16/10 items-center justify-center overflow-hidden bg-black/30">
          <template v-if="current">
            <!-- Renderiza Imagem -->
            <img
              v-if="current.type === 'image'"
              :key="'img-' + current.src"
              :src="current.src"
              :alt="current.alt || title"
              class="h-full w-full object-contain"
            />
            <!-- Renderiza Vídeo -->
            <video
              v-else-if="current.type === 'video'"
              :key="'vid-' + current.src"
              :src="current.src"
              :poster="current.poster"
              preload="metadata"
              controls
              autoplay
              loop
              class="h-full w-full object-contain"
            />
          </template>

          <div v-else class="flex flex-col items-center gap-2 text-muted-foreground">
            <ImageOff class="size-10" />
            <p class="text-sm">{{ t.modal.empty }}</p>
          </div>

          <!-- Botões de Navegação -->
          <template v-if="hasMedia && media.length > 1">
            <button
              type="button"
              :aria-label="t.modal.prev"
              class="absolute top-1/2 left-4 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 p-2.5 text-white backdrop-blur-sm transition-all hover:scale-110 hover:bg-black/90"
              @click="goPrev"
            >
              <ChevronLeft class="size-5" />
            </button>
            <button
              type="button"
              :aria-label="t.modal.next"
              class="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 p-2.5 text-white backdrop-blur-sm transition-all hover:scale-110 hover:bg-black/90"
              @click="goNext"
            >
              <ChevronRight class="size-5" />
            </button>
          </template>
        </div>

        <!-- Barra de Miniaturas (Thumbnails) -->
        <div
          v-if="hasMedia && media.length > 1"
          class="flex items-center justify-center gap-2 overflow-x-auto border-t border-border bg-background/50 p-3"
        >
          <button
            v-for="(item, idx) in media"
            :key="idx"
            type="button"
            :aria-label="`${t.modal.thumbLabel} ${idx + 1}`"
            class="relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all"
            :class="
              idx === index ? 'scale-105 border-accent' : 'border-transparent opacity-50 hover:opacity-100'
            "
            @click="index = idx"
          >
            <img
              v-if="item.type === 'image'"
              :src="item.src"
              :alt="item.alt || `Miniatura ${idx + 1}`"
              class="h-full w-full object-cover"
            />
            <div v-else class="flex h-full w-full items-center justify-center bg-zinc-800 text-white">
              <Play class="size-4 fill-white" />
            </div>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>