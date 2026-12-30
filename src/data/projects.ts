export const projectKinds = {
  academicos: 'Acadêmico',
  comerciais: 'Comercial',
} as const

export type CaseSection = { title: string; text?: string; items?: string[] }
export type Project = {
  slug: string
  name: string
  listingTitle?: string
  featured?: boolean
  group: keyof typeof projectKinds
  category: string
  summary: string
  status: string
  technologies: string[]
  cardTechnologies?: string[]
  image?: string
  imageAlt?: string
  imageSource?: string
  live?: string
  repository?: string
  introduction: string
  sections: CaseSection[]
}

const duoRpSummary = 'Plataforma de gestão desenvolvida para uma agência de marketing, centralizando o gerenciamento de clientes, planejamento de publicações, aprovação de conteúdos e comunicação entre agência e clientes.'
const duoRpContribution = 'Atuei como desenvolvedor backend, responsável pela arquitetura do servidor, autenticação, banco de dados, regras de negócio, segurança e controle de acesso.'

export const projects: Project[] = [
  {
    slug: 'algorix',
    name: 'ALGORIX',
    group: 'academicos',
    category: 'Plataforma educacional interativa',
    summary: 'Visualização interativa de algoritmos.',
    status: 'Aplicação publicada',
    technologies: ['React', 'TypeScript', 'Vite'],
    image: '/images/algorix-home.webp',
    imageAlt: 'Captura real da página inicial do ALGORIX, com apresentação da plataforma e visualização de ordenação.',
    imageSource: 'https://github.com/Henri-7/ALGORIX/blob/main/docs/identidade-evidencias/home-desktop.jpg',
    live: 'https://algorix-visualizer.vercel.app/',
    repository: 'https://github.com/Henri-7/ALGORIX',
    introduction: 'Laboratório interativo de algoritmos de ordenação, busca, árvores e grafos.',
    sections: [
      { title: 'Contexto', text: 'Facilitar o acompanhamento das mudanças nos dados, conectando cada operação à lógica do algoritmo.' },
      { title: 'Funcionalidades', items: ['Algoritmos de ordenação e busca.', 'Estruturas de árvores e grafos.', 'Controles de execução passo a passo.', 'Explicações e informações de complexidade.'] },
      { title: 'Implementação', text: 'Os algoritmos geram etapas independentes, permitindo avançar e retroceder sem reexecutar as operações. Interface em React e TypeScript, com Vite no desenvolvimento e build.' },
    ],
  },
  {
    slug: 'barbearia-elite',
    name: 'Barbearia Elite',
    group: 'comerciais',
    category: 'Site e sistema de agendamento',
    summary: 'Site com agendamento integrado ao WhatsApp.',
    status: 'Site publicado',
    technologies: ['React', 'TypeScript', 'Node.js', 'Supabase'],
    image: '/images/barbearia-elite-home.webp',
    imageAlt: 'Captura real da página inicial da Barbearia Elite, com apresentação, fotografia e acesso ao agendamento.',
    imageSource: 'https://site-barbeiro-eight.vercel.app/',
    live: 'https://site-barbeiro-eight.vercel.app/',
    repository: 'https://github.com/Henri-7/site-barbeiro',
    introduction: 'Site de apresentação e agendamento, com serviços, galeria e integração com WhatsApp.',
    sections: [
      { title: 'Contexto', text: 'Organizar a escolha de serviço, data e horário antes do envio da solicitação.' },
      { title: 'Funcionalidades', items: ['Apresentação de serviços e galeria de imagens.', 'Agendamento por etapas, com revisão dos dados e integração com WhatsApp.', 'Calendário e horários com regras de disponibilidade.'] },
      { title: 'Implementação', text: 'O agendamento valida os dados em etapas e revalida a disponibilidade no servidor antes de salvar. Frontend em React e TypeScript, API em Node.js e Express e dados em Supabase/PostgreSQL.' },
    ],
  },
  {
    slug: 'neurolab-digital',
    name: 'NeuroLab Digital',
    group: 'academicos',
    category: 'Laboratório virtual educativo',
    summary: 'Simulações educativas sobre hábitos digitais.',
    status: 'Projeto acadêmico publicado',
    technologies: ['React', 'TypeScript', 'Vite'],
    image: '/images/neurolab-digital-home.webp',
    imageAlt: 'Captura real da página inicial do NeuroLab Digital, com apresentação do laboratório educativo e acesso à simulação.',
    imageSource: 'https://neurolab-digital.vercel.app/',
    live: 'https://neurolab-digital.vercel.app/',
    repository: 'https://github.com/Henri-7/Front',
    introduction: 'Laboratório virtual educativo que permite explorar cenários de uso de tecnologias digitais e refletir sobre hábitos e contextos de uso.',
    sections: [
      { title: 'Contexto', text: 'Apoiar a reflexão sobre rotinas digitais, relacionando cenários de uso a conceitos científicos com limites explícitos de interpretação.' },
      { title: 'Funcionalidades', items: ['Escolha de até duas tecnologias e respostas sobre um cenário de sete dias.', 'Fluxo em três etapas: escolha, respostas e resultado educativo.', 'Exploração de hábitos digitais e consulta de referências científicas.'] },
      { title: 'Implementação', text: 'Interface em React e TypeScript, com Vite no desenvolvimento e build. O fluxo organiza a escolha de tecnologias, o preenchimento das respostas e a apresentação dos resultados educativos.' },
      { title: 'Escopo educativo', text: 'Projeto acadêmico publicado. As simulações não medem dopamina ou atividade cerebral e não produzem diagnósticos.' },
    ],
  },
  {
    slug: 'duo-rp',
    name: 'Duo RP',
    group: 'comerciais',
    category: 'Plataforma de gestão',
    summary: 'Plataforma de gestão para agência de marketing.',
    status: 'Plataforma publicada',
    technologies: ['Node.js', 'Express', 'TypeScript', 'tRPC', 'Drizzle ORM', 'MySQL'],
    cardTechnologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'PHP', 'MySQL'],
    image: '/images/duo-rp-home.webp',
    imageAlt: 'Página inicial da Duo RP com o logotipo e a apresentação da agência.',
    imageSource: 'https://duorp.com.br/',
    live: 'https://duorp.com.br/',
    introduction: duoRpSummary,
    sections: [
      { title: 'Minha atuação', text: duoRpContribution },
      { title: 'Funcionalidades', items: ['Gestão de clientes.', 'Planejamento de publicações e aprovação de conteúdos.', 'Comunicação entre a agência e seus clientes.'] },
    ],
  },
  {
    slug: 'portfolio-professor-renato',
    name: 'Portfólio Professor Dr. Renato Gonçalves Rocha',
    listingTitle: 'Portfólio acadêmico — Renato Rocha',
    featured: true,
    group: 'comerciais',
    category: 'Site de portfólio profissional',
    summary: 'Trajetória docente, pesquisa e projetos.',
    status: 'Site publicado',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    image: '/images/renato-rocha-home.webp',
    imageAlt: 'Página inicial do portfólio do professor Renato, com a capa científica e o início da síntese acadêmica.',
    live: 'https://portfolio-professor-renato.vercel.app/',
    introduction: 'Portfólio acadêmico e profissional do professor Renato Gonçalves Rocha, com espaço para apresentar sua atuação no ensino, na pesquisa e no desenvolvimento de projetos.',
    sections: [
      { title: 'Contexto', text: 'Reunir a trajetória profissional e a produção acadêmica do professor em um site de consulta para estudantes, pesquisadores e demais interessados.' },
      { title: 'Funcionalidades', items: ['Seções dedicadas à trajetória docente, à pesquisa e às premiações.', 'Registros de publicações, eventos acadêmicos e trabalhos orientados.', 'Galeria de atividades e acesso a perfis acadêmicos e canais de contato.'] },
      { title: 'Implementação', text: 'O site foi desenvolvido em React e TypeScript, com Vite e Tailwind CSS. A navegação por seções se adapta ao tamanho da tela.' },
    ],
  },
]
