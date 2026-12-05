// Base única de dados de demonstração do ND7.
// Todas as telas (Dashboard, Contatos, Funil, Financeiro, Agenda, Mensagens)
// calculam a partir daqui, para nenhum número divergir entre as telas.
// Os dados são de demonstração e mudam por empresa: a Demo v2 usa os mesmos
// registros com valores menores, para as duas empresas não mostrarem números
// exatamente iguais.

export type DemoContactStatus = "Cliente" | "Lead" | "Prospect";

export type DemoContact = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: DemoContactStatus;
  value: number;
};

export type DemoDeal = {
  id: string;
  title: string;
  company: string;
  value: number;
  stage: string;
  owner: string;
};

export type DemoConversion = {
  id: string;
  client: string;
  origin: string;
  daysAgo: number;
  value: number;
};

export type DemoAppointment = {
  id: string;
  daysFromToday: number;
  time: string;
  title: string;
  company: string;
};

export type DemoPendingPayment = {
  id: string;
  client: string;
  dueInDays: number;
  value: number;
};

export const DEMO_STAGES = [
  "Novo lead",
  "Contato inicial",
  "Diagnóstico",
  "Proposta enviada",
  "Negociação",
  "Fechado",
];

export const SHORT_MONTHS = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

const FIRST_NAMES = [
  "Mariana",
  "Carlos",
  "Fernanda",
  "João",
  "Patrícia",
  "Rafael",
  "Ana",
  "Bruno",
  "Camila",
  "Diego",
  "Larissa",
  "Thiago",
  "Beatriz",
  "Gabriel",
  "Juliana",
  "Lucas",
];

const LAST_NAMES = ["Alves", "Silva", "Lima", "Costa", "Santos", "Oliveira", "Souza", "Ferreira"];

const CONTACT_COMPANIES = [
  "Almeida & Costa",
  "Núcleo Engenharia",
  "Lumen Partners",
  "Clínica Horizonte",
  "Studio Mosaico",
  "Vértice Soluções",
  "Padaria Aroma",
  "Mercado Central",
  "Ótica Visão",
  "Academia Corpo Livre",
  "Farmácia Vida",
  "Papelaria Central",
  "Auto Peças Sul",
  "Construtora Base",
  "Escola Saber",
  "Pet Shop Amigo",
];

export const demoContactsBase: DemoContact[] = FIRST_NAMES.flatMap((first, i) =>
  LAST_NAMES.map((last, j) => {
    const index = i * LAST_NAMES.length + j;
    return {
      id: `c-${index}`,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}@empresa.com`,
      phone: `(85) 9${String(9000 + index).padStart(4, "0")}-${String(1000 + ((index * 7) % 9000)).padStart(4, "0")}`,
      company: CONTACT_COMPANIES[index % CONTACT_COMPANIES.length] ?? "Empresa",
      status: index % 4 === 0 ? "Lead" : index % 5 === 0 ? "Prospect" : "Cliente",
      value: 800 + ((index * 137) % 4200),
    } as DemoContact;
  }),
);

export const demoDealsBase: DemoDeal[] = [
  {
    id: "1",
    title: "Plano corporativo",
    company: "Almeida & Costa",
    value: 18500,
    stage: "Novo lead",
    owner: "MA",
  },
  {
    id: "2",
    title: "Consultoria comercial",
    company: "Núcleo Engenharia",
    value: 8200,
    stage: "Contato inicial",
    owner: "RN",
  },
  {
    id: "3",
    title: "Diagnóstico de operação",
    company: "Lumen Partners",
    value: 14400,
    stage: "Diagnóstico",
    owner: "LB",
  },
  {
    id: "4",
    title: "Expansão de unidades",
    company: "Clínica Horizonte",
    value: 24000,
    stage: "Proposta enviada",
    owner: "AC",
  },
  {
    id: "5",
    title: "Renovação anual",
    company: "Studio Mosaico",
    value: 12600,
    stage: "Negociação",
    owner: "PL",
  },
  {
    id: "6",
    title: "Pacote de implantação",
    company: "Vértice Soluções",
    value: 9800,
    stage: "Fechado",
    owner: "VS",
  },
];

// 12 conversões no mês, somando R$ 36.240,00 (receita confirmada).
export const demoConversionsBase: DemoConversion[] = [
  { id: "cv-1", client: "Clínica Horizonte", origin: "Indicação", daysAgo: 0, value: 8200 },
  { id: "cv-2", client: "Almeida & Costa", origin: "Inbound", daysAgo: 1, value: 12500 },
  { id: "cv-3", client: "Núcleo Engenharia", origin: "Prospecção", daysAgo: 12, value: 6800 },
  { id: "cv-4", client: "Studio Mosaico", origin: "WhatsApp", daysAgo: 3, value: 1200 },
  { id: "cv-5", client: "Vértice Soluções", origin: "Site", daysAgo: 5, value: 900 },
  { id: "cv-6", client: "Lumen Partners", origin: "Indicação", daysAgo: 8, value: 1100 },
  { id: "cv-7", client: "Padaria Aroma", origin: "Prospecção", daysAgo: 15, value: 800 },
  { id: "cv-8", client: "Mercado Central", origin: "Inbound", daysAgo: 18, value: 950 },
  { id: "cv-9", client: "Ótica Visão", origin: "WhatsApp", daysAgo: 21, value: 1050 },
  { id: "cv-10", client: "Academia Corpo Livre", origin: "Site", daysAgo: 24, value: 700 },
  { id: "cv-11", client: "Farmácia Vida", origin: "Indicação", daysAgo: 26, value: 1040 },
  { id: "cv-12", client: "Papelaria Central", origin: "Prospecção", daysAgo: 28, value: 1000 },
];

// Valores a receber, somando R$ 18.720,00.
export const demoPendingPaymentsBase: DemoPendingPayment[] = [
  { id: "pp-1", client: "Studio Mosaico", dueInDays: 4, value: 8400 },
  { id: "pp-2", client: "Vértice Soluções", dueInDays: 11, value: 6120 },
  { id: "pp-3", client: "Lumen Partners", dueInDays: 19, value: 4200 },
];

export const demoAppointmentsBase: DemoAppointment[] = [
  {
    id: "ap-1",
    daysFromToday: 0,
    time: "10:00",
    title: "Reunião de apresentação",
    company: "Almeida & Costa",
  },
  {
    id: "ap-2",
    daysFromToday: 0,
    time: "14:30",
    title: "Follow-up de proposta",
    company: "Núcleo Engenharia",
  },
  {
    id: "ap-3",
    daysFromToday: 0,
    time: "16:00",
    title: "Onboarding de cliente",
    company: "Clínica Horizonte",
  },
  {
    id: "ap-4",
    daysFromToday: 1,
    time: "09:00",
    title: "Ligação de retorno",
    company: "Studio Mosaico",
  },
  {
    id: "ap-5",
    daysFromToday: 2,
    time: "11:00",
    title: "Visita comercial",
    company: "Lumen Partners",
  },
  {
    id: "ap-6",
    daysFromToday: 3,
    time: "15:00",
    title: "Apresentação de proposta",
    company: "Vértice Soluções",
  },
];

export function formatBrl(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function sumValues(items: { value: number }[]): number {
  return items.reduce((total, item) => total + item.value, 0);
}

export function shortDateLabel(date: Date): string {
  return `${String(date.getDate()).padStart(2, "0")} ${(SHORT_MONTHS[date.getMonth()] ?? "").replace(/^\w/, (c) => c.toUpperCase())} ${date.getFullYear()}`;
}

export type DemoData = {
  contacts: DemoContact[];
  deals: DemoDeal[];
  conversions: DemoConversion[];
  appointments: DemoAppointment[];
  pendingPayments: DemoPendingPayment[];
  openDeals: DemoDeal[];
  openDealsValue: number;
  confirmedRevenue: number;
  pendingRevenue: number;
  billing: number;
  ticket: number;
  conversionRate: number;
};

export function demoDataFor(company: string): DemoData {
  // A Demo v2 usa os mesmos registros com valores menores, para não repetir
  // os números exatos da Demo v1 em nenhuma tela.
  const factor = company === "Demo v2" ? 0.78 : 1;
  const scale = (value: number) => Math.round((value * factor) / 10) * 10;
  const contacts = demoContactsBase.slice(0, Math.round(demoContactsBase.length * factor));
  const deals = demoDealsBase.map((deal) => ({ ...deal, value: scale(deal.value) }));
  const conversions = demoConversionsBase.map((item) => ({
    ...item,
    value: scale(item.value),
  }));
  const pendingPayments = demoPendingPaymentsBase.map((item) => ({
    ...item,
    value: scale(item.value),
  }));
  const appointments = demoAppointmentsBase.slice(
    0,
    Math.max(3, Math.round(demoAppointmentsBase.length * factor)),
  );
  const openDeals = deals.filter((deal) => deal.stage !== "Fechado");
  const confirmedRevenue = sumValues(conversions);
  const pendingRevenue = sumValues(pendingPayments);
  const billing = confirmedRevenue + pendingRevenue;
  const ticket = conversions.length ? Math.round(confirmedRevenue / conversions.length) : 0;
  const conversionRate = contacts.length ? (conversions.length / contacts.length) * 100 : 0;
  return {
    contacts,
    deals,
    conversions,
    appointments,
    pendingPayments,
    openDeals,
    openDealsValue: sumValues(openDeals),
    confirmedRevenue,
    pendingRevenue,
    billing,
    ticket,
    conversionRate,
  };
}

// Histórico da assinatura: o ciclo atual termina na renovação (hoje + 30 dias)
// e os dois ciclos anteriores vêm logo antes, para o histórico sempre alcançar
// a data de renovação mostrada na tela.
export function demoSubscriptionHistory(today = new Date()): {
  plan: string;
  cycle: string;
  start: string;
  end: string;
  status: string;
}[] {
  const renewal = new Date(today);
  renewal.setDate(renewal.getDate() + 30);
  const cycles: { start: Date; end: Date; status: string }[] = [];
  for (let i = 0; i < 3; i++) {
    const end = new Date(renewal);
    end.setDate(end.getDate() - 1 - i * 30);
    const start = new Date(end);
    start.setDate(start.getDate() - 29);
    cycles.push({ start, end, status: i === 0 ? "Ativa" : "Renovada" });
  }
  return cycles.map((cycle) => ({
    plan: "Profissional",
    cycle: "Mensal",
    start: shortDateLabel(cycle.start),
    end: shortDateLabel(cycle.end),
    status: cycle.status,
  }));
}
