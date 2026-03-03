export interface FunnelStage {
  name: string;
  value: number;
  rate?: string;
  color: string;
}

export interface Scenario {
  label: string;
  cpl: number;
  leads: number;
  agendamentos: number;
  comparecimentos: number;
  fechamentos: number;
  ticketMedio: number;
  faturamento6m: number;
  investimentoTotal: number;
  roas: number;
  clientesAcumulados6m: number;
}

// ===========================================
// PREMISSAS BASE (dados reais do Gabriel)
// ===========================================
// Investimento mensal em trafego: R$4.000
// Ticket mensal (fee Floren): R$4.000/cliente
// LTV: 6 meses = R$24.000/cliente
// Meta: ROAS 5 ao final de 6 meses
// Investimento total 6 meses: R$24.000
// Faturamento necessario: R$120.000
// ===========================================

// MODELAGEM REVERSA:
// Clientes fechados por mes (ramp up natural):
// M1: 1 | M2: 1 | M3: 2 | M4: 2 | M5: 2 | M6: 2 = 10 clientes totais
//
// Receita acumulada:
// M1: 1 ativo = R$4k         | acum: R$4k
// M2: 2 ativos = R$8k        | acum: R$12k
// M3: 4 ativos = R$16k       | acum: R$28k
// M4: 6 ativos = R$24k       | acum: R$52k
// M5: 8 ativos = R$32k       | acum: R$84k
// M6: 10 ativos = R$40k      | acum: R$124k
//
// ROAS = R$124k / R$24k = 5.17 ✓

// Funil mensal steady-state (meses 3-6, meta 2 fechamentos/mes):
// Fechamento: 2/mes (taxa 30%) ← precisa 7 comparecimentos
// Comparecimento: 7/mes (taxa 65%) ← precisa 11 agendamentos
// Agendamento: 11/mes (taxa 50%) ← precisa 22 formularios
// Formulario: 22/mes (taxa 3.2%) ← precisa 690 cliques
// Cliques: 690/mes (CPC R$5.80) ← R$4.000 budget ✓
// CPL (por formulario): R$182

export const funnelStages: FunnelStage[] = [
  { name: "Cliques (LP)", value: 690, rate: "CPC R$5,80", color: "#1e3a5f" },
  { name: "Formulario", value: 22, rate: "3.2% conv. LP", color: "#1e4d7b" },
  { name: "Agendamento", value: 11, rate: "50%", color: "#2563eb" },
  { name: "Comparecimento", value: 7, rate: "65%", color: "#3b82f6" },
  { name: "Fechamento", value: 2, rate: "30%", color: "#60a5fa" },
];

// Ramp-up mensal detalhado
export const monthlyRampUp = [
  {
    mes: 1,
    label: "Mes 1 (Setup + Inicio)",
    cliques: 690,
    formularios: 15,
    agendamentos: 6,
    comparecimentos: 4,
    fechamentos: 1,
    clientesAtivos: 1,
    receitaMes: 4000,
    receitaAcumulada: 4000,
    investAcumulado: 4000,
    roas: 1.0,
    nota: "Fase de aprendizado. Campanhas em otimizacao, copy sendo testada.",
  },
  {
    mes: 2,
    label: "Mes 2 (Otimizacao)",
    cliques: 690,
    formularios: 18,
    agendamentos: 8,
    comparecimentos: 5,
    fechamentos: 1,
    clientesAtivos: 2,
    receitaMes: 8000,
    receitaAcumulada: 12000,
    investAcumulado: 8000,
    roas: 1.5,
    nota: "Ajustes nos criativos e publicos. Conversoes melhorando.",
  },
  {
    mes: 3,
    label: "Mes 3 (Tracao)",
    cliques: 690,
    formularios: 22,
    agendamentos: 11,
    comparecimentos: 7,
    fechamentos: 2,
    clientesAtivos: 4,
    receitaMes: 16000,
    receitaAcumulada: 28000,
    investAcumulado: 12000,
    roas: 2.3,
    nota: "Funil atingindo maturidade. Taxas estabilizando.",
  },
  {
    mes: 4,
    label: "Mes 4 (Estabilizacao)",
    cliques: 690,
    formularios: 22,
    agendamentos: 11,
    comparecimentos: 7,
    fechamentos: 2,
    clientesAtivos: 6,
    receitaMes: 24000,
    receitaAcumulada: 52000,
    investAcumulado: 16000,
    roas: 3.25,
    nota: "Receita recorrente começa a pesar. Base acumulando.",
  },
  {
    mes: 5,
    label: "Mes 5 (Crescimento)",
    cliques: 690,
    formularios: 22,
    agendamentos: 11,
    comparecimentos: 7,
    fechamentos: 2,
    clientesAtivos: 8,
    receitaMes: 32000,
    receitaAcumulada: 84000,
    investAcumulado: 20000,
    roas: 4.2,
    nota: "Efeito bola de neve. Recorrencia superando novas vendas.",
  },
  {
    mes: 6,
    label: "Mes 6 (Meta ROAS 5)",
    cliques: 690,
    formularios: 22,
    agendamentos: 11,
    comparecimentos: 7,
    fechamentos: 2,
    clientesAtivos: 10,
    receitaMes: 40000,
    receitaAcumulada: 124000,
    investAcumulado: 24000,
    roas: 5.17,
    nota: "Meta atingida. 10 clientes ativos. ROAS 5.17.",
  },
];

// Cenarios: o que acontece se as taxas variam
export const scenarios: Scenario[] = [
  {
    label: "Conservador",
    cpl: 250,
    leads: 16, // formularios/mes
    agendamentos: 7,
    comparecimentos: 4,
    fechamentos: 1,
    ticketMedio: 4000,
    faturamento6m: 84000, // 1/mes flat: (1+2+3+4+5+6)*4k = 84k
    investimentoTotal: 24000,
    roas: 3.5,
    clientesAcumulados6m: 6,
  },
  {
    label: "Realista",
    cpl: 182,
    leads: 22,
    agendamentos: 11,
    comparecimentos: 7,
    fechamentos: 2,
    ticketMedio: 4000,
    faturamento6m: 124000,
    investimentoTotal: 24000,
    roas: 5.17,
    clientesAcumulados6m: 10,
  },
  {
    label: "Otimista",
    cpl: 134,
    leads: 30,
    agendamentos: 16,
    comparecimentos: 11,
    fechamentos: 3,
    ticketMedio: 4000,
    faturamento6m: 204000,
    investimentoTotal: 24000,
    roas: 8.5,
    clientesAcumulados6m: 16,
  },
];

export const projectionData = [
  { mes: "Mes 1", conservador: 4000, realista: 4000, otimista: 8000 },
  { mes: "Mes 2", conservador: 12000, realista: 12000, otimista: 28000 },
  { mes: "Mes 3", conservador: 24000, realista: 28000, otimista: 60000 },
  { mes: "Mes 4", conservador: 40000, realista: 52000, otimista: 104000 },
  { mes: "Mes 5", conservador: 60000, realista: 84000, otimista: 152000 },
  { mes: "Mes 6", conservador: 84000, realista: 124000, otimista: 204000 },
];

export const sensitivityData = [
  { variable: "CPC +50% (R$8,70)", impactoLeads: "-33%", impactoFechamentos: "-33%", impactoROAS: "ROAS 3.4", risco: "Alto" },
  { variable: "CPC -30% (R$4,00)", impactoLeads: "+43%", impactoFechamentos: "+43%", impactoROAS: "ROAS 7.4", risco: "Positivo" },
  { variable: "Conv. LP cai p/ 2%", impactoLeads: "-37%", impactoFechamentos: "-37%", impactoROAS: "ROAS 3.2", risco: "Critico" },
  { variable: "Conv. LP sobe p/ 5%", impactoLeads: "+56%", impactoFechamentos: "+56%", impactoROAS: "ROAS 8.1", risco: "Positivo" },
  { variable: "No-show sobe p/ 50%", impactoLeads: "0%", impactoFechamentos: "-29%", impactoROAS: "ROAS 3.7", risco: "Alto" },
  { variable: "Fechamento cai p/ 20%", impactoLeads: "0%", impactoFechamentos: "-33%", impactoROAS: "ROAS 3.4", risco: "Alto" },
  { variable: "Churn mes 3 (perde 2)", impactoLeads: "0%", impactoFechamentos: "0%", impactoROAS: "ROAS 3.8", risco: "Critico" },
];

export const unitEconomics = {
  receitaPorCliente: {
    feeMensal: 4000,
    ltvMeses: 6,
    ltv: 24000, // R$4.000 x 6 meses
  },
  custoPorCliente: {
    cacTrafego: 2400, // R$24.000 investidos / 10 clientes
    cacPorReuniao: 3429, // R$24.000 / 7 comparecimentos por mes... nah
    // CAC = investimento total / clientes totais = 24k / 10 = R$2.400
  },
  paybackPeriod: 0.6, // meses (R$2.400 CAC / R$4.000 ticket = 0.6 mes = 18 dias)
  ltvCacRatio: 10, // R$24.000 / R$2.400
  roasMeta: 5.17,
  investimentoMensal: 4000,
  investimentoTotal6m: 24000,
  faturamentoTotal6m: 124000,
  clientesTotal6m: 10,
};

// Bloco 2 - Posicionamento
export const positioningAnalysis = {
  usp: {
    atual: "Marketing + IA + Processo Comercial para Clinicas",
    forca: 7,
    diferenciais: [
      { item: "CRM proprio (CloudIA)", forca: 8, mercado: "Poucos concorrentes tem" },
      { item: "Agente IA no WhatsApp", forca: 9, mercado: "Diferencial forte, mercado nascente" },
      { item: "Processo comercial completo", forca: 7, mercado: "Alguns oferecem parcialmente" },
      { item: "Trafego pago especializado", forca: 5, mercado: "Muitos concorrentes" },
    ],
  },
  narrativeScore: {
    clareza: 8,
    persuasao: 7,
    provasSociais: 6,
    urgencia: 4,
    exclusividade: 6,
    emocao: 5,
  },
  lpAnalysis: {
    pontosFortesCount: 6,
    gapsCount: 5,
    pontosFortes: [
      "Headline forte e direta",
      "Metodo claro em 3 pilares",
      "Metricas de resultado visiveis",
      "CTA de aplicacao (nao venda direta)",
      "Filtro de perfil ideal vs nao-ideal",
      "Dados de atendimento 24/7",
    ],
    gaps: [
      "Falta video de depoimento de cliente",
      "Pouca prova social quantitativa (so 1 case detalhado)",
      "Sem comparacao antes/depois numerica",
      "Falta senso de urgencia/escassez",
      "Formulario de 8 perguntas pode gerar friccao",
    ],
  },
};

// Bloco 3 - Marketing
export const marketingAnalysis = {
  canaisDependencia: [
    { canal: "Meta Ads", percentual: 100, risco: "Critico" },
    { canal: "Google Ads", percentual: 0, risco: "Nao utilizado" },
    { canal: "Organico/Indicacao", percentual: 0, risco: "Nao utilizado" },
  ],
  mixAnuncios: [
    { tipo: "Dor", percentualIdeal: 40, atual: 50 },
    { tipo: "Oportunidade", percentualIdeal: 30, atual: 30 },
    { tipo: "Educativo", percentualIdeal: 20, atual: 15 },
    { tipo: "Retargeting", percentualIdeal: 10, atual: 5 },
  ],
  formularioFriccao: {
    campos: 8,
    taxaAbandonoEstimada: 55,
    camposIdeal: 5,
    taxaAbandonoIdeal: 35,
  },
  metricsTarget: {
    cpc: 5.80,
    cliques: 690,
    convLP: 3.2,
    cplFormulario: 182,
    budget: 4000,
  },
};

// Bloco 4 - Processo Comercial
export const salesProcess = {
  reuniaoStructure: [
    { etapa: "Quem e a Floren", tempo: "5min", eficacia: 7 },
    { etapa: "Problemas das clinicas", tempo: "5min", eficacia: 8 },
    { etapa: "Metodo ACR", tempo: "10min", eficacia: 8 },
    { etapa: "CRM e IA (CloudIA)", tempo: "10min", eficacia: 9 },
    { etapa: "Case Clinica Terra", tempo: "5min", eficacia: 7 },
    { etapa: "Escopo de entregas", tempo: "10min", eficacia: 7 },
    { etapa: "Fases do projeto", tempo: "5min", eficacia: 6 },
    { etapa: "Potencial de resultado", tempo: "5min", eficacia: 8 },
    { etapa: "Investimento", tempo: "5min", eficacia: 6 },
  ],
  objecoesComuns: [
    { objecao: "Ja tenho agencia de marketing", frequencia: 35, dificuldade: 8 },
    { objecao: "Esta caro", frequencia: 30, dificuldade: 6 },
    { objecao: "Preciso pensar", frequencia: 25, dificuldade: 7 },
    { objecao: "Nao tenho verba para trafego agora", frequencia: 20, dificuldade: 5 },
    { objecao: "Ja tentei marketing e nao funcionou", frequencia: 15, dificuldade: 9 },
    { objecao: "Minha secretaria da conta", frequencia: 10, dificuldade: 4 },
  ],
  noShowAnalysis: {
    taxaTarget: 35, // 35% nao comparecem = 65% comparecem
    taxaBenchmark: 25,
    estrategiasAtuais: 2,
    estrategiasRecomendadas: 6,
  },
  taxasMeta: {
    formularioParaAgendamento: 50,
    agendamentoParaComparecimento: 65,
    comparecimentoParaFechamento: 30,
  },
};

// Bloco 5 - Produto e Entrega
export const productAnalysis = {
  precificacao: {
    feeMensal: 4000,
    cloudIAImplantacao: 550,
    cloudIAMensal: 400,
    custoTotalMes1: 4550, // fee + implantacao CloudIA (CloudIA mensal vai pra Cloudia)
    custoRecorrente: 4000, // so o fee da Floren
    percepaoValor: 7,
    competitividadePreco: 8,
  },
  concorrentes: [
    { nome: "Agencia generica", fee: "2000-5000", temCRM: false, temIA: false, temProcessoComercial: false },
    { nome: "Gestor de trafego freelancer", fee: "1000-2500", temCRM: false, temIA: false, temProcessoComercial: false },
    { nome: "Consultorias de marketing medico", fee: "5000-15000", temCRM: false, temIA: false, temProcessoComercial: true },
    { nome: "Floren", fee: "4000", temCRM: true, temIA: true, temProcessoComercial: true },
  ],
  churnRisks: [
    { risco: "Resultados lentos nos primeiros 2 meses", impacto: 9, probabilidade: 7 },
    { risco: "Clinica nao seguir processo comercial", impacto: 8, probabilidade: 6 },
    { risco: "Expectativa de ROI imediato", impacto: 7, probabilidade: 8 },
    { risco: "Secretaria nao aderir ao CRM", impacto: 8, probabilidade: 5 },
    { risco: "Concorrente oferece preco menor", impacto: 5, probabilidade: 6 },
  ],
};

// Bloco 6 - Pontos Fortes
export const strengths = [
  {
    title: "Timing de Mercado Excepcional",
    description: "Saude e o setor com MENOR investimento em ads digitais. Oportunidade de first-mover em IA para clinicas.",
    impact: 10,
    category: "Mercado",
  },
  {
    title: "Stack Integrado (Marketing + CRM + IA)",
    description: "Nenhum concorrente direto oferece as 3 camadas juntas. Isso cria lock-in e barreira de saida.",
    impact: 9,
    category: "Produto",
  },
  {
    title: "Modelo de Receita Recorrente",
    description: "Fee mensal de R$4.000 x LTV 6 meses = R$24.000 por cliente. Receita previsivel com efeito bola de neve.",
    impact: 9,
    category: "Financeiro",
  },
  {
    title: "Case de Resultado Comprovado",
    description: "Clinica Terra com R$2M de faturamento e ROI 33x. Prova social poderosa.",
    impact: 8,
    category: "Vendas",
  },
  {
    title: "Agente de IA como Diferencial",
    description: "60% dos atendimentos fora do horario comercial. IA resolve uma dor real e mensuravel.",
    impact: 9,
    category: "Produto",
  },
  {
    title: "Funil de Qualificacao (nao venda direta)",
    description: "Formulario de aplicacao filtra curiosos e eleva o posicionamento. Lead ja chega pre-vendido.",
    impact: 7,
    category: "Marketing",
  },
];

// Bloco 7 - Gaps e Riscos
export const risks = [
  {
    title: "Dependencia de um unico case forte",
    description: "So a Clinica Terra tem numeros detalhados (R$2M). Falta diversidade de provas sociais em diferentes especialidades e portes de clinica.",
    severity: 9,
    probability: 8,
    category: "Vendas",
    recommendation: "Documentar resultados de pelo menos 3-5 clientes com dados especificos. Criar mini-cases segmentados por especialidade.",
  },
  {
    title: "100% de dependencia em Meta Ads",
    description: "Toda aquisicao depende de Meta. Bloqueio de conta, aumento de CPM ou mudanca de algoritmo paralisa o funil inteiro.",
    severity: 9,
    probability: 7,
    category: "Marketing",
    recommendation: "Diversificar com Google Ads (pesquisa), LinkedIn para clinicas maiores, e estrategia de conteudo organico no Instagram/YouTube.",
  },
  {
    title: "Conversao da LP precisa ser >= 3.2%",
    description: "Para bater a meta de ROAS 5, a LP precisa converter pelo menos 3.2% dos cliques em formularios. Abaixo disso, o funil nao fecha.",
    severity: 8,
    probability: 6,
    category: "Marketing",
    recommendation: "Testar variações de headline, adicionar video, reduzir formulario para 5 campos. A/B test continuo nos primeiros 60 dias.",
  },
  {
    title: "No-show precisa ficar em 35% ou menos",
    description: "A meta exige 65% de comparecimento. Sem estrategia robusta de reducao de no-show, o ROAS cai para 3.7.",
    severity: 8,
    probability: 7,
    category: "Processo",
    recommendation: "Implementar: video pre-reuniao, lembrete H-24h + H-2h + H-30min, mensagem de confirmacao ativa, conteudo de aquecimento entre agendamento e reuniao.",
  },
  {
    title: "Falta de urgencia/escassez no funil",
    description: "Nenhum elemento de urgencia na LP, no follow-up ou na reuniao. Lead nao sente pressao para decidir agora.",
    severity: 7,
    probability: 8,
    category: "Vendas",
    recommendation: "Criar vagas limitadas por mes, bonus de decisao rapida, deadline para condicao especial. Usar dados de mercado (concorrentes investindo) como urgencia natural.",
  },
  {
    title: "Churn antes do LTV de 6 meses",
    description: "Se clientes cancelam no mes 3, o ROAS cai drasticamente. Cada cliente perdido = R$12-16k de receita que nao entra.",
    severity: 9,
    probability: 6,
    category: "Produto",
    recommendation: "Criar marcos de sucesso intermediarios (quick wins): CRM configurado semana 1, primeiro lead semana 2, primeiro agendamento via IA semana 3. Comunicar progresso ativamente.",
  },
  {
    title: "Formulario com friccao alta (8 campos)",
    description: "Taxa estimada de abandono de 55%. Cada campo adicional alem de 5 reduz conversao em ~10%.",
    severity: 7,
    probability: 7,
    category: "Marketing",
    recommendation: "Reduzir para 5 campos essenciais (nome, telefone, tipo profissional, faturamento, urgencia). Coletar resto no agendamento ou pre-reuniao.",
  },
];

// Bloco 8 - Recomendacoes
export const recommendations = {
  quickWins: [
    { acao: "Reduzir formulario para 5 campos", impacto: "Alto", esforco: "Baixo", metrica: "+30% conversao LP (3.2% → 4.2%)" },
    { acao: "Adicionar video depoimento na LP", impacto: "Alto", esforco: "Medio", metrica: "+15-25% conversao LP" },
    { acao: "Implementar sequencia de 4 lembretes pre-reuniao", impacto: "Alto", esforco: "Baixo", metrica: "No-show de 35% → 20%" },
    { acao: "Criar urgencia com vagas limitadas/mes", impacto: "Medio", esforco: "Baixo", metrica: "+10% taxa fechamento" },
    { acao: "Enviar video de aquecimento apos agendamento", impacto: "Alto", esforco: "Medio", metrica: "+15% comparecimento" },
  ],
  medioPrazo: [
    { acao: "Documentar 3-5 cases com numeros", impacto: "Alto", esforco: "Medio", metrica: "+20% taxa fechamento (30% → 36%)" },
    { acao: "Diversificar para Google Ads (pesquisa)", impacto: "Alto", esforco: "Alto", metrica: "Reduzir dependencia Meta para 60%" },
    { acao: "Criar conteudo organico (YouTube/Instagram)", impacto: "Medio", esforco: "Alto", metrica: "+leads qualificados organicos" },
    { acao: "Implementar lead scoring automatico", impacto: "Medio", esforco: "Medio", metrica: "+25% qualidade reunioes" },
    { acao: "Criar programa de indicacao entre clientes", impacto: "Alto", esforco: "Medio", metrica: "CAC zero em indicacoes" },
  ],
  longoPrazo: [
    { acao: "Construir autoridade com eventos/webinars para clinicas", impacto: "Alto", esforco: "Alto", metrica: "Posicionamento de lider" },
    { acao: "Expandir CloudIA como SaaS independente", impacto: "Alto", esforco: "Alto", metrica: "Nova linha de receita" },
    { acao: "Criar comunidade de clientes Floren", impacto: "Medio", esforco: "Medio", metrica: "-30% churn" },
    { acao: "Segmentar oferta por porte de clinica", impacto: "Alto", esforco: "Medio", metrica: "+ticket medio e +conversao" },
  ],
};
