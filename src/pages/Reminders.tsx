import { toggleReminder, useData } from '../data/store.ts';
import type { Reminder } from '../data/types.ts';
import { useI18n, type TextKey } from '../i18n.tsx';
import { agentKey, daysSince, kindKey } from '../labels.ts';

type Group = { key: TextKey; items: Reminder[] };

export function Reminders() {
  const { t, date, time } = useI18n();
  const { reminders, leads } = useData();

  const sorted = [...reminders].sort((a, b) => a.at.localeCompare(b.at));
  const open = sorted.filter((r) => !r.done);
  const groups: Group[] = [
    { key: 'reminders.overdue', items: open.filter((r) => daysSince(r.at) > 0) },
    { key: 'reminders.today', items: open.filter((r) => daysSince(r.at) === 0) },
    { key: 'reminders.next', items: open.filter((r) => daysSince(r.at) < 0) },
    { key: 'reminders.done', items: sorted.filter((r) => r.done) },
  ];

  return (
    <section>
      <div className="crm-titulo-linha">
        <div>
          <h1 className="wais-titulo-2">{t('reminders.title')}</h1>
          <p className="crm-subtitulo">{t('reminders.subtitle')}</p>
        </div>
      </div>

      <div className="crm-lembretes" data-testid="reminders">
        {groups.map((g) => (
          <div key={g.key} className="fesb-card">
            <h2 className="crm-funil-titulo">
              <span>{t(g.key)}</span>
              <span className="fesb-selo">{g.items.length}</span>
            </h2>
            {g.items.length === 0 && <p className="crm-esmaecido">{t('reminders.empty')}</p>}
            <ul className="crm-lembretes-lista">
              {g.items.map((r) => {
                const lead = leads.find((l) => l.id === r.leadId);
                return (
                  <li key={r.id} className={`crm-lembrete${r.done ? ' crm-feito' : ''}`}>
                    <input
                      type="checkbox"
                      checked={r.done}
                      aria-label={t('reminders.markDone')}
                      onChange={() => toggleReminder(r.id)}
                    />
                    <span className="crm-lembrete-quando">
                      {date(r.at)} · {time(r.at)}
                    </span>
                    <span className={r.kind === 'visit' ? 'fesb-selo fesb-selo-atencao' : 'fesb-selo fesb-selo-acao'}>
                      {t(kindKey(r.kind))}
                    </span>
                    {lead ? (
                      <a className="crm-link-forte" href={`#/leads/${lead.id}`}>
                        {lead.name}
                      </a>
                    ) : (
                      <span>-</span>
                    )}
                    <span className="crm-funil-meta">{t(agentKey(r.agentId))}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
