export const INSTITUTIONAL_COLORS = {
  blue: '#123e6b',
  lightBlue: '#e8f0fa',
  green: '#1a7a3a',
  lightGreen: '#e8f5ec',
  dark: '#1e293b',
  gray: '#f8fafc',
}

export const BLOCK_ACCENTS = {
  estrutura: {
    border: 'border-block-gestao', light: 'bg-block-gestao-light', color: 'text-block-gestao-text',
    hex: '#123e6b', label: 'azul', badgeBg: 'bg-block-gestao-light', badgeText: 'text-block-gestao-text',
    badgeBorder: 'border-block-gestao/30', lineGradient: 'from-institucional-blue to-blue-300',
    iconBg: 'bg-institucional-blue', iconBgDark: 'dark:bg-blue-800',
  },
  rh: {
    border: 'border-block-planejamento', light: 'bg-block-planejamento-light', color: 'text-block-planejamento-text',
    hex: '#1a7a3a', label: 'verde', badgeBg: 'bg-block-planejamento-light', badgeText: 'text-block-planejamento-text',
    badgeBorder: 'border-block-planejamento/30', lineGradient: 'from-institucional-green to-green-300',
    iconBg: 'bg-institucional-green', iconBgDark: 'dark:bg-green-800',
  },
  gestao: {
    border: 'border-block-reprogramacao', light: 'bg-block-reprogramacao-light', color: 'text-block-reprogramacao-text',
    hex: '#0891b2', label: 'ciano', badgeBg: 'bg-block-reprogramacao-light', badgeText: 'text-block-reprogramacao-text',
    badgeBorder: 'border-block-reprogramacao/30', lineGradient: 'from-cyan-500 to-cyan-300',
    iconBg: 'bg-cyan-500', iconBgDark: 'dark:bg-cyan-700',
  },
  servicos: {
    border: 'border-block-controle', light: 'bg-block-controle-light', color: 'text-block-controle-text',
    hex: '#be185d', label: 'rosa', badgeBg: 'bg-block-controle-light', badgeText: 'text-block-controle-text',
    badgeBorder: 'border-block-controle/30', lineGradient: 'from-pink-500 to-pink-300',
    iconBg: 'bg-pink-500', iconBgDark: 'dark:bg-pink-700',
  },
}

export const INTRO_SECTIONS = [
  { id: 'capa', title: 'Capa' },
  { id: 'expediente', title: 'Expediente' },
  { id: 'sumario', title: 'Sumário' },
  { id: 'apresentacao', title: 'Apresentação' },
  { id: 'identificacao-governanca', title: '1. Identificação e Governança' },
  { id: 'fundamentacao-objetivo', title: '2. Fundamentação e Objetivo' },
  { id: 'providencias-por-eixo', title: '3. Providências por Eixo' },
]

export const EIXOS = [
  {
    id: 'estrutura-fisica',
    title: 'Eixo 1 — Estrutura Física',
    accent: 'estrutura',
    icon: 'Building2',
    sections: ['identificacao', 'planejamento', 'cronograma'],
  },
  {
    id: 'recursos-humanos',
    title: 'Eixo 2 — Recursos Humanos',
    accent: 'rh',
    icon: 'Users',
    sections: ['identificacao', 'planejamento', 'cronograma'],
  },
  {
    id: 'gestao-municipal',
    title: 'Eixo 3 — Gestão Municipal',
    accent: 'gestao',
    icon: 'Building',
    sections: ['identificacao', 'planejamento', 'cronograma'],
  },
  {
    id: 'servicos',
    title: 'Eixo 4 — Serviços',
    accent: 'servicos',
    icon: 'HeartHandshake',
    sections: ['identificacao', 'planejamento', 'cronograma'],
  },
]

export const FINAL_SECTIONS = [
  { id: 'aprovacao-cmas', title: '4. Aprovação e Acompanhamento pelo CMAS' },
  { id: 'envio-anexos', title: '5. Envio e Anexos' },
  { id: 'assinaturas', title: '6. Assinaturas' },
]

export const APPENDIX_SECTIONS = [
  { id: 'checklist-providencias', title: 'Checklist do Plano de Providências' },
  { id: 'base-normativa', title: 'Base Normativa' },
  { id: 'duvidas-recorrentes', title: 'Dúvidas Recorrentes' },
  { id: 'contra-capa', title: 'Contra-Capa' },
]
