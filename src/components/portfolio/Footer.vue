<script setup lang="ts">
/**
 * Componente de Rodapé Global (Footer)
 * Exibe as informações de copyright e a localização dinamicamente.
 */

import { useLocale } from '../../composables/useLocale'

const { t } = useLocale()
// Obtém o ano atual de forma dinâmica para manter o copyright sempre atualizado
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-border bg-background">
    <div class="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p>© {{ currentYear }} Davi Nicacio de Oliveira Cunha. {{ t.footer.rights }}</p>
      <p class="font-mono">São Luís · MA · Brasil</p>
    </div>
  </footer>
</template>