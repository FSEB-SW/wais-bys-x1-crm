import { useSyncExternalStore } from 'react';
import { createSeed } from './seed.ts';
import type { Data, Lead, Reminder, Stage } from './types.ts';

/*
 * Os dados ficam só no navegador (localStorage). Cada computador tem a sua cópia,
 * e nada é enviado a servidor nenhum.
 */

const STORAGE_KEY = 'wais-x1-crm:data:v1';

function load(): Data {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw) as Data;
    } catch {
      // Dado corrompido: volta aos dados de exemplo.
    }
  }
  const seed = createSeed();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  return seed;
}

let state: Data = load();
const listeners = new Set<() => void>();

function commit(next: Data): void {
  state = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useData(): Data {
  return useSyncExternalStore(subscribe, () => state);
}

function nextId(items: { id: number }[]): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

export type NewLead = Omit<Lead, 'id' | 'createdAt' | 'lastContactAt' | 'notes'> & { note: string };

export function addLead(input: NewLead): number {
  const { note, ...rest } = input;
  const now = new Date().toISOString();
  const id = nextId(state.leads);
  const lead: Lead = { ...rest, id, createdAt: now, lastContactAt: null, notes: note.trim() ? [{ at: now, text: note.trim() }] : [] };
  commit({ ...state, leads: [...state.leads, lead] });
  return id;
}

function updateLead(id: number, change: (lead: Lead) => Lead): void {
  commit({ ...state, leads: state.leads.map((l) => (l.id === id ? change(l) : l)) });
}

export function setStage(id: number, stage: Stage): void {
  updateLead(id, (l) => ({ ...l, stage }));
}

export function addNote(id: number, text: string): void {
  const at = new Date().toISOString();
  updateLead(id, (l) => ({ ...l, lastContactAt: at, notes: [...l.notes, { at, text }] }));
}

export function logContact(id: number): void {
  updateLead(id, (l) => ({ ...l, lastContactAt: new Date().toISOString() }));
}

export function addReminder(input: Omit<Reminder, 'id' | 'done'>): void {
  commit({ ...state, reminders: [...state.reminders, { ...input, id: nextId(state.reminders), done: false }] });
}

export function toggleReminder(id: number): void {
  commit({ ...state, reminders: state.reminders.map((r) => (r.id === id ? { ...r, done: !r.done } : r)) });
}

export function resetData(): void {
  commit(createSeed());
}
