import type { Bilingual } from '../i18n.tsx';

export const AGENTS = ['a', 'b', 'c', 'd', 'e'] as const;
export type AgentId = (typeof AGENTS)[number];

export const STAGES = ['new', 'contacted', 'visit', 'proposal', 'closed'] as const;
export type Stage = (typeof STAGES)[number];

export const SOURCES = ['website', 'whatsapp', 'referral', 'walkin', 'portal'] as const;
export type Source = (typeof SOURCES)[number];

export type Note = { at: string; text: string | Bilingual };

export type Lead = {
  id: number;
  name: string;
  phone: string;
  email: string;
  source: Source;
  budget: number;
  propertyId: string | null;
  agentId: AgentId;
  stage: Stage;
  createdAt: string;
  lastContactAt: string | null;
  notes: Note[];
};

export type PropertyType = 'apartment' | 'house' | 'studio' | 'commercial';
export type PropertyStatus = 'available' | 'reserved' | 'sold';

export type Property = {
  id: string;
  type: PropertyType;
  bedrooms: number;
  area: number;
  neighborhood: Bilingual;
  price: number;
  status: PropertyStatus;
};

export type ReminderKind = 'visit' | 'call';

export type Reminder = {
  id: number;
  leadId: number;
  agentId: AgentId;
  kind: ReminderKind;
  at: string;
  done: boolean;
};

export type Data = {
  leads: Lead[];
  properties: Property[];
  reminders: Reminder[];
};
