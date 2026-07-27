/**
 * Welcome Modal configuration and content
 * Guia do Plano de Providências do SUAS
 */

export const WELCOME_CONFIG = {
  localStorageKey: 'providencias-welcome-seen',
  showDelayMs: 600,
}

export const WELCOME_CONTENT = {
  title: 'Guia do Plano de Providências',
  subtitle: 'Sistema Único de Assistência Social — SUAS',
  description:
    'Este guia orienta gestores e equipes técnicas municipais no preenchimento do Plano Municipal de Providências do SUAS, documento de resposta à Devolutiva Técnica Estadual (Questionário v1). O material apresenta o passo a passo para cada seção do plano, com exemplos práticos e referências normativas.',
  teamLabel: 'Equipe Responsável',
  otherCadernosLabel: 'Materiais Relacionados',
  otherCadernosEmpty: 'Outros materiais serão disponibilizados em breve.',
  dontShowAgainLabel: 'Não mostrar novamente',
  ctaLabel: 'Iniciar leitura',
}

export const WELCOME_TEAM = [
  {
    unit: 'Equipe da Superintendência de Gestão do SUAS - COOVIG | COOGAS | COOEPE',
    role: 'Desenvolvimento do Guia',
    responsible: 'Junier Goulart',
    support: 'Adriana Alves, Matheus Lopes, Matheus de Freitas, Nathaly Lima Sales e Régis de Menezes Batista',
    email: 'coordvigilanciasgs@sedsdh.rj.gov.br',
  },
]

export const WELCOME_CONTACT = {
  phone: '(21) 3231-3658',
  email: 'coordvigilanciasgs@sedsdh.rj.gov.br',
  address: 'Secretaria de Estado de Desenvolvimento Social e Direitos Humanos — Rio de Janeiro/RJ',
}

export const OTHER_CADERNOS = [
  {
    href: 'https://guia-vigilancia.sedsodh.org/',
    label: 'Guia de Implementação da Vigilância Socioassistencial',
    description: '4 etapas para a formalização da Vigilância Socioassistencial nos Municípios',
    accentClass: 'bg-institucional-blue',
  },
  {
    href: 'https://caderno.gofsuasrj.org',
    label: 'Caderno de Execução Orçamentária e Financeira do SUAS',
    description: 'Orientações para gestão dos recursos do cofinanciamento estadual',
    accentClass: 'bg-institucional-green',
  },
  {
    href: 'https://guia-prontuario.sedsodh.org/',
    label: 'Guia do Prontuário Eletrônico do SUAS',
    description: 'Manual completo de uso do Prontuário Eletrônico para profissionais da rede',
    accentClass: 'bg-institucional-blue',
  },
]
