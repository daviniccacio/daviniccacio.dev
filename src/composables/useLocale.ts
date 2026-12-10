import { ref, computed, onMounted } from 'vue'

export type Locale = 'pt' | 'en'

const currentLocale = ref<Locale>('pt')

const messages = {
  pt: {
    nav: {
      links: [
        { href: '#sobre', label: 'Sobre' },
        { href: '#experiencia', label: 'Experiência' },
        { href: '#projetos', label: 'Projetos' },
        { href: '#contato', label: 'Contato' },
      ],
      talkToMe: 'Falar comigo',
      themeToMono: 'Mudar para Tema Monocromático',
      themeToNormal: 'Mudar para Tema Padrão',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      switchLocale: 'Switch to English',
    },
    hero: {
      location: 'São Luís, Maranhão — Brasil',
      description:
        'Construo interfaces eficientes, responsivas e intuitivas para web, desktop e mobile — aplicando boas práticas de código e otimização de processos em projetos reais.',
      viewProjects: 'Ver Projetos',
      talkToMe: 'Falar comigo',
      downloadCv: 'Baixar Currículo',
    },
    about: {
      label: 'Sobre',
      headingStart: 'Interfaces com',
      headingAccent: 'propósito',
      p1: 'Sou desenvolvedor front-end focado em soluções para web, desktop e mobile. Gosto de transformar requisitos confusos em interfaces claras, rápidas e acessíveis — e de deixar o código legível para quem vem depois.',
      p2: 'Além do front, atuo com infraestrutura de TI e automação (PowerShell/Batch, redes, servidores) — um diferencial que me ajuda a entender o sistema de ponta a ponta.',
      statusRole: 'Assistente de TI @ FR Negócios',
      statusPeriod: ' — Fev/2026 – atual',
      educationTitle: 'Formação',
      education: [
        {
          title: 'Bacharelado em Ciência da Computação',
          place: 'Centro Universitário Estácio São Luís',
          period: 'Mar/2023 — Cursando',
        },
        {
          title: 'Técnico em Montagem e Manutenção de Computadores',
          place: 'IEMA',
          period: '2019',
        },
      ],
      stackGroups: {
        languages: 'Linguagens',
        frontend: 'Front-End',
        desktopMobile: 'Desktop & Mobile',
        backendDb: 'Back-End & DB',
        tools: 'Ferramentas',
      },
    },
    timeline: {
      label: 'Experiência',
      heading: 'Trajetória profissional.',
      jobs: [
        {
          role: 'Assistente de TI',
          company: 'FR Negócios',
          period: 'Fev/2026 — Atual',
          current: true,
          bullets: [
            'Desenvolvimento e manutenção de interfaces web responsivas para sistemas internos',
            'Scripts de automação em PowerShell e Batch',
            'Suporte à infraestrutura de TI: rede, servidores e estações de trabalho',
          ],
        },
        {
          role: 'Dev Front-End',
          company: 'Portal Web de Ciência da Computação',
          period: 'Mai/2025 — Set/2025',
          current: false,
          bullets: [
            'Site institucional do curso construído com HTML5, Tailwind CSS e JavaScript',
            'Layout responsivo e conteúdo organizado por seções',
          ],
        },
        {
          role: 'Dev Front-End Voluntário',
          company: 'App de Gestão de Academia',
          period: 'Set/2024 — Nov/2024',
          current: false,
          bullets: [
            'Front-end de aplicativo de gestão operacional',
            'Componentização e padronização visual das telas',
          ],
        },
      ],
    },
    projects: {
      label: 'Projetos',
      heading: 'Trabalhos selecionados.',
      categories: {
        todos: 'Todos',
        web: 'Web',
        mobile: 'Mobile',
        desktop: 'Desktop',
      },
      previewAltPrefix: 'Prévia do projeto',
      viewGallery: 'Ver galeria',
      viewGalleryAria: 'Ver galeria de mídias do projeto',
      items: {
        pomodoro: {
          description:
            'App desktop de produtividade baseado na técnica Pomodoro, com timers configuráveis e interface minimalista.',
          links: { repo: 'Ver Projeto' },
          mediaAlts: ['Tela principal do PomodoroApp'],
        },
        horda: {
          description:
            'Landing page institucional responsiva para um centro de treinamento crossfit, com planos, modalidades e grade de horários.',
          links: { site: 'Ver Site' },
          mediaAlts: ['Página inicial do site Horda Crossfit'],
        },
        kashio: {
          description:
            'Sistema web completo, moderno e responsivo para controle e planejamento financeiro pessoal ou empresarial.',
          links: { repo: 'Ver Projeto' },
          mediaAlts: [
            'Página inicial do Kashio',
            'Gráficos e relatórios de fluxo de caixa',
            'Lançamento de despesas e receitas',
          ],
        },
        treinoApp: {
          badge: 'Google Play Store',
          description:
            'Aplicativo mobile publicado na Google Play Store para visualização e demonstração de exercícios físicos e criação de treinos personalizados para alunos.',
          links: { repo: 'Ver Projeto', store: 'Google Play' },
          mediaAlts: [
            'Demonstração em vídeo da execução do treino',
            'Listagem de treinos no app mobile',
          ],
        },
        treinoSite: {
          description:
            'Website institucional responsivo para academia de musculação, com informações sobre planos, horários e modalidades.',
          links: { site: 'Ver Site' },
          mediaAlts: ['Página inicial do Website Treino Pesado Academia'],
        },
      },
    },
    modal: {
      close: 'Fechar galeria',
      prev: 'Mídia anterior',
      next: 'Próxima mídia',
      empty: 'Nenhuma mídia disponível para este projeto.',
      thumbLabel: 'Ver mídia',
    },
    contact: {
      label: 'Contato',
      heading: 'Vamos construir algo juntos?',
      description:
        'Aberto a oportunidades e projetos de front-end. Preencha o formulário ou escolha um canal direto.',
      nameLabel: 'Nome',
      namePlaceholder: 'Seu nome',
      emailLabel: 'E-mail',
      emailPlaceholder: 'seu.email@exemplo.com',
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Estou interessado em iniciar um projeto com você...',
      send: 'Enviar Mensagem',
      sending: 'Enviando...',
      sent: 'Mensagem Enviada!',
      sendAria: 'Enviar mensagem',
      missingKeyError: 'Formulário indisponível no momento. Use o e-mail ou WhatsApp ao lado.',
      apiError: 'Ocorreu um erro ao enviar a mensagem. Tente novamente.',
      networkError: 'Erro de conexão com o servidor. Verifique a sua internet.',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
    },
    backToTop: {
      ariaLabel: 'Voltar ao topo',
    },
  },
  en: {
    nav: {
      links: [
        { href: '#sobre', label: 'About' },
        { href: '#experiencia', label: 'Experience' },
        { href: '#projetos', label: 'Projects' },
        { href: '#contato', label: 'Contact' },
      ],
      talkToMe: 'Get in touch',
      themeToMono: 'Switch to Monochrome Theme',
      themeToNormal: 'Switch to Default Theme',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchLocale: 'Mudar para Português',
    },
    hero: {
      location: 'São Luís, Maranhão — Brazil',
      description:
        'I build efficient, responsive, and intuitive interfaces for web, desktop, and mobile — applying clean code practices and process optimization in real-world projects.',
      viewProjects: 'View Projects',
      talkToMe: 'Get in touch',
      downloadCv: 'Download CV',
    },
    about: {
      label: 'About',
      headingStart: 'Interfaces with',
      headingAccent: 'purpose',
      p1: 'I am a front-end developer focused on web, desktop, and mobile solutions. I enjoy turning ambiguous requirements into clear, fast, and accessible interfaces — while keeping codebases maintainable for the next person.',
      p2: 'Beyond front-end, I work with IT infrastructure and automation (PowerShell/Batch, networking, servers) — a background that helps me understand systems end to end.',
      statusRole: 'IT Assistant @ FR Negócios',
      statusPeriod: ' — Feb/2026 – present',
      educationTitle: 'Education',
      education: [
        {
          title: 'B.Sc. in Computer Science',
          place: 'Centro Universitário Estácio São Luís',
          period: 'Mar/2023 — In progress',
        },
        {
          title: 'Computer Assembly & Maintenance Technician',
          place: 'IEMA',
          period: '2019',
        },
      ],
      stackGroups: {
        languages: 'Languages',
        frontend: 'Front-End',
        desktopMobile: 'Desktop & Mobile',
        backendDb: 'Back-End & DB',
        tools: 'Tools',
      },
    },
    timeline: {
      label: 'Experience',
      heading: 'Professional journey.',
      jobs: [
        {
          role: 'IT Assistant',
          company: 'FR Negócios',
          period: 'Feb/2026 — Present',
          current: true,
          bullets: [
            'Development and maintenance of responsive web interfaces for internal systems',
            'Automation scripts using PowerShell and Batch',
            'IT infrastructure support: networking, servers, and workstations',
          ],
        },
        {
          role: 'Front-End Developer',
          company: 'Computer Science Web Portal',
          period: 'May/2025 — Sep/2025',
          current: false,
          bullets: [
            'Institutional course website built with HTML5, Tailwind CSS, and JavaScript',
            'Responsive layout with well-structured content sections',
          ],
        },
        {
          role: 'Volunteer Front-End Developer',
          company: 'Gym Management App',
          period: 'Sep/2024 — Nov/2024',
          current: false,
          bullets: [
            'Front-end for an operational management application',
            'UI componentization and visual standardization across screens',
          ],
        },
      ],
    },
    projects: {
      label: 'Projects',
      heading: 'Selected works.',
      categories: {
        todos: 'All',
        web: 'Web',
        mobile: 'Mobile',
        desktop: 'Desktop',
      },
      previewAltPrefix: 'Preview of project',
      viewGallery: 'View gallery',
      viewGalleryAria: 'View project media gallery',
      items: {
        pomodoro: {
          description:
            'Desktop productivity app based on the Pomodoro technique, featuring configurable timers and a minimalist interface.',
          links: { repo: 'View Code' },
          mediaAlts: ['PomodoroApp main screen'],
        },
        horda: {
          description:
            'Responsive landing page for a CrossFit training center, showcasing plans, classes, and weekly schedule.',
          links: { site: 'Live Site' },
          mediaAlts: ['Horda Crossfit home page'],
        },
        kashio: {
          description:
            'Modern, responsive web system for personal and business financial tracking and planning.',
          links: { repo: 'View Code' },
          mediaAlts: [
            'Kashio home page',
            'Cash flow charts and reports',
            'Expense and income entry',
          ],
        },
        treinoApp: {
          badge: 'Google Play Store',
          description:
            'Mobile app published on the Google Play Store for exercise demonstration and building personalized workout plans for gym members.',
          links: { repo: 'View Code', store: 'Google Play' },
          mediaAlts: [
            'Video demonstration of workout execution',
            'Workout list in the mobile app',
          ],
        },
        treinoSite: {
          description:
            'Responsive institutional website for a strength training gym with plans, schedules, and class details.',
          links: { site: 'Live Site' },
          mediaAlts: ['Treino Pesado Academia website home page'],
        },
      },
    },
    modal: {
      close: 'Close gallery',
      prev: 'Previous media',
      next: 'Next media',
      empty: 'No media available for this project.',
      thumbLabel: 'View media',
    },
    contact: {
      label: 'Contact',
      heading: "Let's build something together?",
      description:
        'Open to front-end opportunities and freelance projects. Fill out the form or reach out directly.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'your.email@example.com',
      messageLabel: 'Message',
      messagePlaceholder: 'I am interested in starting a project with you...',
      send: 'Send Message',
      sending: 'Sending...',
      sent: 'Message Sent!',
      sendAria: 'Send message',
      missingKeyError: 'Form is currently unavailable. Please use email or WhatsApp instead.',
      apiError: 'An error occurred while sending your message. Please try again.',
      networkError: 'Connection error. Please check your internet and try again.',
    },
    footer: {
      rights: 'All rights reserved.',
    },
    backToTop: {
      ariaLabel: 'Back to top',
    },
  },
} as const

export function useLocale() {
  const setLocale = (locale: Locale) => {
    currentLocale.value = locale
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
    localStorage.setItem('portfolio-locale', locale)
  }

  const toggleLocale = () => {
    setLocale(currentLocale.value === 'pt' ? 'en' : 'pt')
  }

  onMounted(() => {
    const saved = localStorage.getItem('portfolio-locale') as Locale | null
    if (saved === 'pt' || saved === 'en') {
      setLocale(saved)
    } else {
      setLocale('pt')
    }
  })

  const t = computed(() => messages[currentLocale.value])

  return {
    currentLocale,
    setLocale,
    toggleLocale,
    t,
  }
}
