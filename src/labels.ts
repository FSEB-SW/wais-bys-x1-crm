import type { TextKey } from './i18n.tsx';
import type { AgentId, Lead, PropertyStatus, PropertyType, ReminderKind, Source, Stage } from './data/types.ts';

export const agentKey = (id: AgentId): TextKey => `agent.${id}` as const;
export const stageKey = (s: Stage): TextKey => `stage.${s}` as const;
export const sourceKey = (s: Source): TextKey => `source.${s}` as const;
export const typeKey = (t: PropertyType): TextKey => `type.${t}` as const;
export const statusKey = (s: PropertyStatus): TextKey => `status.${s}` as const;
export const kindKey = (k: ReminderKind): TextKey => `kind.${k}` as const;

/** Classe do selo de cada etapa (só classes do design system). */
export const STAGE_BADGE: Record<Stage, string> = {
  new: 'fesb-selo fesb-selo-acao',
  contacted: 'fesb-selo',
  visit: 'fesb-selo fesb-selo-atencao',
  proposal: 'fesb-selo fesb-selo-acao',
  closed: 'fesb-selo fesb-selo-sucesso',
};

/** Prazo para o primeiro retorno ou o seguinte: depois disso, o lead aparece em destaque. */
export const CALL_BACK_DAYS = 2;

/** Dias inteiros entre a data e hoje, pelo calendário local. */
export function daysSince(iso: string, now: Date = new Date()): number {
  const a = new Date(iso);
  const start = new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((today - start) / 86_400_000);
}

/** Dias sem retorno, se o lead passou do prazo; null se está em dia ou já fechou. */
export function daysWithoutCallBack(lead: Lead, now: Date = new Date()): number | null {
  if (lead.stage === 'closed') return null;
  const days = daysSince(lead.lastContactAt ?? lead.createdAt, now);
  return days >= CALL_BACK_DAYS ? days : null;
}
