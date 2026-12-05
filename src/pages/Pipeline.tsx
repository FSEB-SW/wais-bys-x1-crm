import { useData } from '../data/store.ts';
import { STAGES } from '../data/types.ts';
import { useI18n } from '../i18n.tsx';
import { agentKey, stageKey } from '../labels.ts';
import { LastContact, NoCallBack } from './Leads.tsx';

export function Pipeline() {
  const { t } = useI18n();
  const { leads } = useData();

  return (
    <section>
      <div className="crm-titulo-linha">
        <div>
          <h1 className="wais-titulo-2">{t('pipeline.title')}</h1>
          <p className="crm-subtitulo">{t('pipeline.subtitle')}</p>
        </div>
        <a className="fesb-btn wais-btn-destaque" href="#/leads/new">
          {t('leads.new')}
        </a>
      </div>

      <div className="crm-funil" data-testid="pipeline">
        {STAGES.map((stage) => {
          const items = leads
            .filter((l) => l.stage === stage)
            .sort((a, b) => (b.lastContactAt ?? b.createdAt).localeCompare(a.lastContactAt ?? a.createdAt));
          return (
            <div key={stage} className="crm-funil-coluna">
              <h2 className="crm-funil-titulo">
                <span>{t(stageKey(stage))}</span>
                <span className="fesb-selo">{items.length}</span>
              </h2>
              {items.length === 0 && <p className="crm-esmaecido">{t('pipeline.empty')}</p>}
              {items.map((lead) => (
                <a key={lead.id} className="fesb-card crm-funil-card" href={`#/leads/${lead.id}`} data-agent={lead.agentId}>
                  <strong>{lead.name}</strong>
                  <span className="crm-funil-meta">
                    {t(agentKey(lead.agentId))}
                    {lead.propertyId ? ` · ${lead.propertyId}` : ''}
                  </span>
                  <span className="crm-funil-meta">
                    {t('col.lastContact')}: <LastContact lead={lead} />
                  </span>
                  <NoCallBack lead={lead} />
                </a>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
