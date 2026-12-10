<script setup lang="ts">
import { ref } from 'vue'
// Importação individual dos ícones da seção de contato (Tree-Shaking ativo)
import { Github, Linkedin, Mail, MessageCircle, Send, CheckCircle2, AlertCircle } from 'lucide-vue-next'
import SectionLabel from '../ui/SectionLabel.vue'
import { useLocale } from '../../composables/useLocale'

const { t } = useLocale()

// Mapeamento dos canais de contato direto com os respetivos ícones
const actions = [
  { label: 'WhatsApp', href: 'https://wa.me/5598985597868', Icon: MessageCircle, primary: true },
  { label: 'Email', href: 'mailto:daviniccacio@gmail.com', Icon: Mail },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/daviniccacio', Icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/daviniccacio', Icon: Github },
]

// Estado reativo dos campos do formulário
const form = ref({
  name: '',
  email: '',
  message: '',
})

// Estados reativos para gestão do envio da API
const isSubmitting = ref(false)
const isSent = ref(false)
const errorMessage = ref('')

/**
 * Envia os dados do formulário formatados em português para a API do Web3Forms
 */
const handleSubmit = async () => {
  // Validação simples dos campos obrigatórios
  if (!form.value.name || !form.value.email || !form.value.message) return

  isSubmitting.value = true
  errorMessage.value = ''

  // Obtém a chave de acesso configurada no ficheiro .env
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || ''
  if (!accessKey) {
    errorMessage.value = t.value.contact.missingKeyError
    isSubmitting.value = false
    return
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        // Configurações do cabeçalho do e-mail em português
        subject: `Nova Mensagem de Contato: ${form.value.name}`,
        from_name: 'Portfólio Davi Nicacio',

        // Rótulos personalizados para forçar o e-mail em português
        'Nome do Remetente': form.value.name,
        'E-mail de Contato': form.value.email,
        'Mensagem Enviada': form.value.message,
      }),
    })

    const result = await response.json()

    if (result.success) {
      isSent.value = true
      // Limpa os campos do formulário após o sucesso
      form.value = { name: '', email: '', message: '' }

      // Esconde o aviso de sucesso após 5 segundos
      setTimeout(() => {
        isSent.value = false
      }, 5000)
    } else {
      errorMessage.value = result.message || t.value.contact.apiError
    }
  } catch (error) {
    errorMessage.value = t.value.contact.networkError
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section
    id="contato"
    class="grain mesh-hero relative overflow-hidden border-t border-border"
  >
    <div class="mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-36">
      <div class="grid gap-14 lg:grid-cols-2">
        <!-- Coluna Esquerda: Chamada e Botões Rápidos -->
        <div data-reveal class="reveal">
          <SectionLabel>{{ t.contact.label }}</SectionLabel>

          <h2 class="text-glow text-[clamp(2.5rem,7vw,5rem)] leading-[0.9] font-bold">
            {{ t.contact.heading }}
          </h2>

          <p class="mt-6 max-w-md text-muted-foreground">
            {{ t.contact.description }}
          </p>

          <div class="mt-10 flex flex-wrap gap-3">
            <a
              v-for="action in actions"
              :key="action.label"
              :href="action.href"
              target="_blank"
              rel="noreferrer"
              :class="
                action.primary
                  ? 'inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-accent-foreground shadow-[0_0_30px_var(--accent-glow)] transition-transform hover:-translate-y-0.5'
                  : 'inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-semibold transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent'
              "
            >
              <component :is="action.Icon" class="size-4" />
              {{ action.label }}
            </a>
          </div>
        </div>

        <!-- Coluna Direita: Formulário de Mensagem -->
        <div data-reveal class="reveal rounded-3xl border border-border bg-surface/50 p-8 backdrop-blur-md">
          <form @submit.prevent="handleSubmit" class="flex flex-col gap-5">
            <div>
              <label for="name" class="block font-mono text-xs uppercase text-muted-foreground">{{ t.contact.nameLabel }}</label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                required
                :placeholder="t.contact.namePlaceholder"
                class="mt-2 w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
              />
            </div>

            <div>
              <label for="email" class="block font-mono text-xs uppercase text-muted-foreground">{{ t.contact.emailLabel }}</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                required
                :placeholder="t.contact.emailPlaceholder"
                class="mt-2 w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
              />
            </div>

            <div>
              <label for="message" class="block font-mono text-xs uppercase text-muted-foreground">{{ t.contact.messageLabel }}</label>
              <textarea
                id="message"
                v-model="form.message"
                required
                rows="4"
                :placeholder="t.contact.messagePlaceholder"
                class="mt-2 w-full resize-none rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
              ></textarea>
            </div>

            <!-- Feedback de Erro de Conexão ou API -->
            <div
              v-if="errorMessage"
              aria-live="polite"
              class="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400"
            >
              <AlertCircle class="size-4 shrink-0" />
              <span>{{ errorMessage }}</span>
            </div>

            <!-- Botão de Envio com Estados Animados -->
            <button
              type="submit"
              :disabled="isSubmitting"
              :aria-label="t.contact.sendAria"
              class="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-lg transition-all hover:opacity-90 disabled:opacity-50"
            >
              <template v-if="isSubmitting">
                <span>{{ t.contact.sending }}</span>
              </template>
              <template v-else-if="isSent">
                <CheckCircle2 class="size-4" />
                <span>{{ t.contact.sent }}</span>
              </template>
              <template v-else>
                <Send class="size-4" />
                <span>{{ t.contact.send }}</span>
              </template>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>