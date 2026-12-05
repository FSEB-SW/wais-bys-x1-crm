import { useMemo, useState } from 'react';
import { useData } from '../data/store.ts';
import { STAGES, type Lead, type Stage } from '../data/types.ts';
import { useI18n } from '../i18n.tsx';
import { STAGE_BADGE, agentKey, daysSince, daysWithoutCallBack, stageKey } from '../labels.ts';
import { useWho } from '../whoami.ts';

export function LastContact({ lead }: { lead: Lead }) {
  const { t } = useI18n();
  if (!lead.lastContactAt) return <span className="crm-esmaecido">{t('time.never')}</span>;
  const days = daysSince(lead.lastContactAt);
  if (days <= 0) return <>{t('time.today')}</>;
  if (days === 1) return <>{t('time.yesterday')}</>;
  return <>{t('time.daysAgo', { n: days })}</>;
}

export function NoCallBack({ lead }: { lead: Lead }) {
  const { t } = useI18n();
  const days = daysWithoutCallBack(lead);
  if (days === null) return null;
  return (
    <span className="fesb-selo fesb-selo-erro crm-sem-retorno" data-testid="no-call-back">
      {t('leads.noCallBack', { n: days })}
    </span>
  );
}

export function Leads() {
  const { t } = useI18n();
  const { leads } = useData();
  const who = useWho();
  const [query, setQuery] = useState('');
  const [stage, setStage] = useState<Stage | ''>('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...leads]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .filter((l) => (stage ? l.stage === stage : true))
      .filter((l) => (q ? l.name.toLowerCase().includes(q) || l.phone.includes(q) : true));
  }, [leads, query, stage]);

  return (
    <section>
      <div className="crm-titulo-linha">
        <div>
          <h1 className="wais-titulo-2">{t('leads.title')}</h1>
          <p className="crm-subtitulo">
            {t('leads.subtitle', { n: leads.length })} ·{' '}
            <strong>{t('leads.noCallBackCount', { n: leads.filter((l) => daysWithoutCallBack(l) !== null).length })}</strong>
          </p>
        </div>
        <a className="fesb-btn wais-btn-destaque" href="#/leads/new" data-testid="new-lead">
          {t('leads.new')}
        </a>
      </div>

      <div className="crm-filtros">
        <input
          className="fesb-campo"
          type="search"
          placeholder={t('leads.search')}
          aria-label={t('leads.search')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          className="fesb-campo"
          aria-label={t('col.stage')}
          value={stage}
          onChange={(e) => setStage(e.target.value as Stage | '')}
        >
          <option value="">{t('leads.allStages')}</option>
          {STAGES.map((s) => (
            <option key={s} value={s}>
              {t(stageKey(s))}
            </option>
          ))}
        </select>
      </div>

      <div className="fesb-card crm-tabela-card">
        <table className="fesb-tabela" data-testid="lead-table">
          <thead>
            <tr>
              <th>{t('col.name')}</th>
              <th>{t('col.phone')}</th>
              <th>{t('col.stage')}</th>
              <th>{t('col.agent')}</th>
              <th>{t('col.interest')}</th>
              <th>{t('col.lastContact')}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((lead) => (
              <tr key={lead.id} data-agent={lead.agentId}>
                <td>
                  <a className="crm-link-forte" href={`#/leads/${lead.id}`}>
                    {lead.name}
                  </a>
                </td>
                <td>{lead.phone}</td>
                <td>
                  <span className={STAGE_BADGE[lead.stage]}>{t(stageKey(lead.stage))}</span>
                </td>
                <td>
                  {t(agentKey(lead.agentId))}
                  {lead.agentId === who && <span className="fesb-selo fesb-selo-acao crm-voce">{t('whoami.you')}</span>}
                </td>
                <td>{lead.propertyId ?? '-'}</td>
                <td>
                  <LastContact lead={lead} />
                  <NoCallBack lead={lead} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <p className="crm-vazio">{t('leads.empty')}</p>}
      </div>
    </section>
  );
}
