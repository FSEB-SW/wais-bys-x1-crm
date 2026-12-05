import type { AgentId, Data, Lead, Property, Reminder, ReminderKind, Source, Stage } from './types.ts';

/*
 * Dados de exemplo. Tudo é fictício: nomes inventados, telefones da faixa 555-01xx
 * (reservada para ficção) e e-mails no domínio example.com, que não recebe mensagens.
 * As datas são relativas ao dia em que os dados são criados, para o CRM parecer em uso.
 */

const PROPERTIES: Property[] = [
  { id: 'IM-101', type: 'apartment', bedrooms: 2, area: 68, neighborhood: { en: 'Riverside', pt: 'Beira-Rio' }, price: 320000, status: 'available' },
  { id: 'IM-102', type: 'house', bedrooms: 3, area: 140, neighborhood: { en: 'Hillside', pt: 'Alto da Colina' }, price: 610000, status: 'available' },
  { id: 'IM-103', type: 'apartment', bedrooms: 3, area: 92, neighborhood: { en: 'Old Town', pt: 'Centro Histórico' }, price: 450000, status: 'reserved' },
  { id: 'IM-104', type: 'studio', bedrooms: 0, area: 34, neighborhood: { en: 'Downtown', pt: 'Centro' }, price: 185000, status: 'available' },
  { id: 'IM-105', type: 'house', bedrooms: 4, area: 210, neighborhood: { en: 'Garden Park', pt: 'Jardim Parque' }, price: 890000, status: 'available' },
  { id: 'IM-106', type: 'apartment', bedrooms: 1, area: 45, neighborhood: { en: 'Riverside', pt: 'Beira-Rio' }, price: 230000, status: 'sold' },
  { id: 'IM-107', type: 'commercial', bedrooms: 0, area: 60, neighborhood: { en: 'Downtown', pt: 'Centro' }, price: 390000, status: 'available' },
  { id: 'IM-108', type: 'apartment', bedrooms: 2, area: 74, neighborhood: { en: 'Lakeview', pt: 'Vista do Lago' }, price: 355000, status: 'available' },
  { id: 'IM-109', type: 'house', bedrooms: 3, area: 160, neighborhood: { en: 'Lakeview', pt: 'Vista do Lago' }, price: 720000, status: 'reserved' },
  { id: 'IM-110', type: 'apartment', bedrooms: 3, area: 105, neighborhood: { en: 'Hillside', pt: 'Alto da Colina' }, price: 520000, status: 'available' },
];

const NOTES = {
  saturday: { en: 'Wants to visit on Saturday morning.', pt: 'Quer visitar no sábado de manhã.' },
  fee: { en: 'Asked about the condo fee.', pt: 'Perguntou sobre o condomínio.' },
  spouse: { en: 'Will bring the spouse to the second visit.', pt: 'Vai trazer o cônjuge na segunda visita.' },
  proposal: { en: 'Proposal sent by email.', pt: 'Proposta enviada por e-mail.' },
  evening: { en: 'Prefers WhatsApp messages after 6 p.m.', pt: 'Prefere mensagem no WhatsApp depois das 18h.' },
  signed: { en: 'Signed. Keys on the 15th.', pt: 'Assinado. Chaves no dia 15.' },
} as const;

type Row = [
  name: string,
  source: Source,
  budget: number,
  propertyId: string | null,
  agentId: AgentId,
  stage: Stage,
  createdDaysAgo: number,
  lastContactDaysAgo: number | null,
  note: keyof typeof NOTES | null,
];

const LEADS: Row[] = [
  ['Vera Duarte', 'website', 330000, 'IM-101', 'a', 'visit', 6, 1, 'saturday'],
  ['Marcos Vieira', 'whatsapp', 600000, 'IM-102', 'b', 'contacted', 4, 2, 'evening'],
  ['Julia Prado', 'portal', 450000, 'IM-103', 'c', 'proposal', 12, 0, 'proposal'],
  ['Lucas Amaral', 'referral', 200000, 'IM-104', 'd', 'new', 1, null, null],
  ['Beatriz Nunes', 'walkin', 900000, 'IM-105', 'e', 'visit', 8, 3, 'spouse'],
  ['Diego Fontes', 'whatsapp', 380000, 'IM-108', 'a', 'new', 2, null, null],
  ['Camila Rocha', 'website', 520000, 'IM-110', 'b', 'contacted', 5, 4, 'fee'],
  ['Rafael Teixeira', 'portal', 400000, 'IM-107', 'c', 'new', 3, null, null],
  ['Larissa Moura', 'referral', 700000, 'IM-109', 'd', 'proposal', 15, 1, 'proposal'],
  ['Thiago Barros', 'website', 250000, 'IM-106', 'e', 'closed', 30, 6, 'signed'],
  ['Fernanda Lopes', 'whatsapp', 340000, 'IM-101', 'a', 'contacted', 7, 5, 'evening'],
  ['Bruno Siqueira', 'walkin', 620000, 'IM-102', 'b', 'new', 0, null, null],
  ['Patricia Alves', 'portal', 470000, 'IM-103', 'c', 'visit', 9, 2, 'saturday'],
  ['Gabriel Matos', 'website', 190000, 'IM-104', 'd', 'contacted', 6, 6, 'fee'],
  ['Renata Freitas', 'referral', 880000, 'IM-105', 'e', 'proposal', 18, 1, 'proposal'],
  ['Eduardo Pires', 'whatsapp', 360000, 'IM-108', 'a', 'new', 4, null, null],
  ['Isabela Campos', 'website', 540000, 'IM-110', 'b', 'visit', 10, 1, 'spouse'],
  ['Vinicius Rezende', 'portal', 410000, 'IM-107', 'c', 'contacted', 11, 7, 'fee'],
  ['Carolina Dias', 'walkin', 730000, 'IM-109', 'd', 'new', 2, null, null],
  ['Mateus Correia', 'referral', 320000, null, 'e', 'new', 1, null, null],
  ['Aline Batista', 'website', 450000, 'IM-103', 'a', 'closed', 25, 3, 'signed'],
  ['Rodrigo Farias', 'whatsapp', 600000, 'IM-102', 'b', 'contacted', 3, 3, 'evening'],
  ['Natalia Cunha', 'portal', 210000, 'IM-104', 'c', 'visit', 7, 1, 'saturday'],
  ['Felipe Moraes', 'website', 500000, null, 'd', 'new', 0, null, null],
];

type ReminderRow = [kind: ReminderKind, leadId: number, daysFromNow: number, hour: number, minute: number, done: boolean];

const REMINDERS: ReminderRow[] = [
  ['visit', 1, 0, 10, 0, false],
  ['call', 2, 0, 14, 30, false],
  ['call', 22, 0, 9, 0, true],
  ['visit', 23, 0, 17, 30, false],
  ['call', 7, -1, 11, 0, false],
  ['call', 11, -2, 17, 0, false],
  ['visit', 5, 1, 9, 30, false],
  ['visit', 13, 1, 16, 0, false],
  ['call', 15, 1, 11, 30, false],
  ['visit', 17, 2, 10, 30, false],
  ['call', 9, 3, 15, 0, false],
  ['visit', 3, -3, 10, 0, true],
];

function daysFrom(now: Date, days: number, hour = 9, minute = 0): string {
  const d = new Date(now);
  d.setDate(d.getDate() + days);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

function emailOf(name: string): string {
  const plain = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return `${plain.replace(/\s+/g, '.')}@example.com`;
}

export function createSeed(now: Date = new Date()): Data {
  const leads: Lead[] = LEADS.map(([name, source, budget, propertyId, agentId, stage, created, last, note], i) => {
    const lastContactAt = last === null ? null : daysFrom(now, -last, 10 + (i % 7), 15);
    return {
      id: i + 1,
      name,
      phone: `555-01${String(i + 1).padStart(2, '0')}`,
      email: emailOf(name),
      source,
      budget,
      propertyId,
      agentId,
      stage,
      createdAt: daysFrom(now, -created, 9 + (i % 5), 40),
      lastContactAt,
      notes: note && lastContactAt ? [{ at: lastContactAt, text: NOTES[note] }] : [],
    };
  });

  const reminders: Reminder[] = REMINDERS.map(([kind, leadId, days, hour, minute, done], i) => {
    const lead = leads[leadId - 1];
    if (!lead) throw new Error(`Lembrete aponta para lead inexistente: ${leadId}`);
    return { id: i + 1, leadId, agentId: lead.agentId, kind, at: daysFrom(now, days, hour, minute), done };
  });

  return { leads, properties: PROPERTIES.map((p) => ({ ...p })), reminders };
}
