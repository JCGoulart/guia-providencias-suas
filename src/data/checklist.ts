import type { ChecklistItem } from '@/types'

/**
 * Checklist de verificação do Plano Municipal de Providências do SUAS.
 * Itens a serem conferidos antes do envio à SUBGSUAS/SEDSODH.
 */
export const checklistProvidencias: ChecklistItem[] = [
  { id: 'pp1', text: 'Seção 1 — Identificação e Governança preenchida (Município, órgão gestor, gestor, responsável técnico, áreas, SEI, período, data)' },
  { id: 'pp2', text: 'Seção 2 — Fundamentação e Objetivo conferidos (base legal e objetivo geral)' },
  { id: 'pp3', text: 'Eixo 1 — Estrutura Física: fragilidades identificadas, planejamento e cronograma preenchidos' },
  { id: 'pp4', text: 'Eixo 2 — Recursos Humanos: fragilidades identificadas, planejamento e cronograma preenchidos' },
  { id: 'pp5', text: 'Eixo 3 — Gestão Municipal: fragilidades identificadas, planejamento e cronograma preenchidos' },
  { id: 'pp6', text: 'Eixo 4 — Serviços: fragilidades identificadas, planejamento e cronograma preenchidos' },
  { id: 'pp7', text: 'Metas verificáveis com indicadores definidos para cada ação' },
  { id: 'pp8', text: 'Cronograma realista, com ações distribuídas entre 2026 e 2027' },
  { id: 'pp9', text: 'Plano submetido ao CMAS para apreciação' },
  { id: 'pp10', text: 'Ata da reunião do CMAS com aprovação registrada' },
  { id: 'pp11', text: 'Resolução do CMAS emitida e assinada' },
  { id: 'pp12', text: 'Resolução do CMAS publicada em meio oficial' },
  { id: 'pp13', text: 'Plano assinado pelo Gestor Municipal, Presidente do CMAS e Responsável Técnico' },
  { id: 'pp14', text: 'Anexos organizados: Plano assinado, Ata, Resolução, Publicação' },
  { id: 'pp15', text: 'E-mail de envio para coordfinancsgs@sedsdh.rj.gov.br com assunto correto e número do SEI' },
]
