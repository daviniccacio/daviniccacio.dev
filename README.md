# Davi Nicacio — Portfólio Front-End

Portfólio pessoal desenvolvido com **Vue 3**, **TypeScript**, **Tailwind CSS v4** e **Vite**, focado em performance, acessibilidade e uma experiência fluida de navegação.

## Funcionalidades

- **Alternância de Tema (Padrão Escuro / Monocromático):** transição circular via View Transitions API com persistência em `localStorage` e inicialização sem flash visual.
- **Internacionalização (PT / EN):** seletor de idioma no cabeçalho com tradução completa das seções.
- **Projetos com Filtro e Galeria:** filtragem por categoria (`Todos`, `Web`, `Mobile`, `Desktop`) e modal acessível com suporte a imagens, vídeo e navegação por teclado.
- **Scroll Suave:** integrado com **Lenis** e pausa automática quando o modal de galeria está aberto.
- **Formulário de Contato:** envio integrado via **Web3Forms** e botão de cópia rápida de e-mail.

## Stack

- Vue 3 (`<script setup lang="ts">`)
- TypeScript
- Tailwind CSS v4
- Vite
- Lucide Icons (`lucide-vue-next`)
- Lenis

## Executando localmente

```bash
pnpm install
pnpm dev
```

Para habilitar o envio do formulário de contato localmente, crie um arquivo `.env` na raiz com:

```env
VITE_WEB3FORMS_ACCESS_KEY=sua_chave_aqui
```

## Build de produção

```bash
pnpm build
```
