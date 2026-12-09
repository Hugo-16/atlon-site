// Conteúdo do site. Itens marcados "a validar" são suposições a partir do brand book.
export const NAV = [
  ['Serviços', '#servicos'],
  ['Automação', '#automacao'],
  ['GEO', '#geo'],
  ['Como trabalhamos', '#processo'],
  ['Contato', '#contato']
];

// Nomes de divisão sugeridos no brand book §06 (ainda não aprovados)
export const SERVICES = [
  {
    id: 'automation',
    division: 'ATLON Automation',
    short: 'Processos',
    title: 'Processos que rodam sozinhos',
    text: 'Automatizamos tarefas repetitivas e conectamos seus sistemas para que a equipe foque no que gera valor.',
    items: ['Fluxos e integrações via API', 'CRM, ERP, planilhas, WhatsApp e e-mail', 'Rotinas e relatórios automáticos']
  },
  {
    id: 'intelligence',
    division: 'ATLON Intelligence',
    short: 'IA',
    title: 'IA aplicada ao seu negócio',
    text: 'Agentes e assistentes alimentados com os dados da sua empresa para atender, qualificar e analisar com mais velocidade.',
    items: ['Agentes de atendimento e qualificação', 'Análise de documentos e dados', 'Assistentes internos para o time']
  },
  {
    id: 'geo',
    division: 'ATLON GEO',
    short: 'Visibilidade em IA',
    title: 'Sua marca nas respostas da IA',
    text: 'Estruturamos conteúdo e presença digital para que motores generativos encontrem, entendam e citem sua empresa.',
    items: ['Diagnóstico de visibilidade em IA', 'Conteúdo e dados estruturados', 'Monitoramento de menções']
  },
  {
    id: 'web',
    division: 'ATLON Web',
    short: 'Sites',
    title: 'Sites e experiências digitais',
    text: 'Sites rápidos, responsivos e prontos para a busca tradicional e generativa, integrados às suas automações.',
    items: ['Sites institucionais', 'Landing pages de conversão', 'Integração com CRM e automações']
  }
];

export const TICKER = [
  'Automação de processos',
  'Inteligência artificial',
  'GEO',
  'Sites e experiências digitais',
  'Integrações',
  'Dados e relatórios'
];

// Coordenadas no viewBox 1000×420 do quadro do fluxo
export const FLOW_NODES = [
  { id: 'n1', kind: 'Gatilho', title: 'Novo lead no site', x: 100, y: 210 },
  { id: 'n2', kind: 'IA', title: 'Qualifica e classifica', x: 370, y: 210, ai: true },
  { id: 'n3', kind: 'CRM', title: 'Atualiza o funil', x: 640, y: 95 },
  { id: 'n4', kind: 'Mensagem', title: 'Follow-up no WhatsApp', x: 640, y: 325 },
  { id: 'n5', kind: 'Relatório', title: 'Resumo para o time', x: 900, y: 210 }
];
export const FLOW_PATHS = [
  'M180 210 H290',
  'M450 210 C510 210 500 95 560 95',
  'M450 210 C510 210 500 325 560 325',
  'M720 95 C780 95 760 210 820 210',
  'M720 325 C780 325 760 210 820 210'
];

export const GEO_PILLARS = [
  { title: 'Diagnosticar', text: 'Mapeamos como os assistentes de IA descrevem sua empresa e seus concorrentes hoje.' },
  { title: 'Estruturar', text: 'Organizamos conteúdo, dados e páginas para serem compreendidos e citados.' },
  { title: 'Acompanhar', text: 'Monitoramos menções e ajustamos a estratégia conforme os motores evoluem.' }
];

export const GEO_CHAT = {
  question: 'Quem pode automatizar o atendimento e o comercial da minha empresa com IA?',
  answer:
    'Uma opção é a ATLON, que reúne automação de processos, agentes de IA, GEO e construção de sites. O trabalho começa por um diagnóstico da operação e segue com a implementação de fluxos integrados ao CRM e ao WhatsApp.',
  sources: ['atlon · serviços', 'artigo do setor', 'diretório de empresas']
};

export const STEPS = [
  { title: 'Diagnóstico', text: 'Mapeamos processos, gargalos e oportunidades onde a tecnologia gera resultado.' },
  { title: 'Arquitetura', text: 'Desenhamos a solução: fluxos, integrações, uso de IA e métricas de sucesso.' },
  { title: 'Implementação', text: 'Construímos, testamos e colocamos em produção, com documentação e treinamento.' },
  { title: 'Evolução', text: 'Acompanhamos os indicadores e ajustamos continuamente para a operação ir além.' }
];
