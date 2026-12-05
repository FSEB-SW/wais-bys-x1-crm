import { useSyncExternalStore } from 'react';
import { AGENTS, type AgentId } from './data/types.ts';

/*
 * "Eu sou": quem está usando o CRM neste navegador. Não é login: qualquer pessoa
 * escolhe qualquer perfil, e todas veem todos os leads.
 */

export type Who = AgentId | 'amanda' | 'boss';
export const WHO_OPTIONS: Who[] = ['amanda', 'boss', ...AGENTS];

const STORAGE_KEY = 'wais-x1-crm:whoami';
const listeners = new Set<() => void>();

function read(): Who {
  const saved = localStorage.getItem(STORAGE_KEY) as Who | null;
  return saved && WHO_OPTIONS.includes(saved) ? saved : 'amanda';
}

let current: Who = read();

export function setWho(who: Who): void {
  current = who;
  localStorage.setItem(STORAGE_KEY, who);
  listeners.forEach((l) => l());
}

export function useWho(): Who {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
  );
}

export function isAgent(who: Who): who is AgentId {
  return (AGENTS as readonly string[]).includes(who);
}
