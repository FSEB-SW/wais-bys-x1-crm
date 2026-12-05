import { useState, type FormEvent } from 'react';
import { addNote, addReminder, logContact, setStage, toggleReminder, useData } from '../data/store.ts';
import { STAGES, type ReminderKind, type Stage } from '../data/types.ts';
import { useI18n } from '../i18n.tsx';
import { STAGE_BADGE, agentKey, kindKey, sourceKey, stageKey, statusKey, typeKey } from '../labels.ts';
import { LastContact } from './Leads.tsx';

export function LeadDetail({ id }: { id: number }) {
  const { t, text, money, date, time } = useI18n();
  const { leads, properties, reminders } = useData();
  const [note, setNote] = useState('');
  const [kind, setKind] = useState<ReminderKind>('visit');
  const [day, setDay] = useState('');
  const [hour, setHour] = useState('10:00');

  const lead = leads.find((l) => l.id === id);
  if (!lead) {
    return (
      <section>
        <a href="#/leads">{t('detail.back')}</a>
        <p>{t('detail.notFound')}</p>
      </section>
    );
  }

  const property = properties.find((p) => p.id === lead.propertyId);
  const leadReminders = reminders.filter((r) => r.leadId === lead.id).sort((a, b) => a.at.localeCompare(b.at));

  function submitNote(e: FormEvent) {
    e.preventDefault();
    if (!lead || !note.trim()) return;
    addNote(lead.id, note.trim());
    setNote('');
  }

  function submitReminder(e: FormEvent) {
    e.preventDefault();
    if (!lead || !day) return;
    addReminder({ leadId: lead.id, agentId: lead.agentId, kind, at: new Date(`${day}T${hour}`).toISOString() });
    setDay('');
  }

  return (
    <section data-testid="lead-detail">
      <a className="crm-voltar" href="#/leads">
        ← {t('detail.back')}
      </a>
      <div className="crm-titulo-linha">
        <div>
          <h1 className="wais-titulo-2">{lead.name}</h1>
          <p className="crm-subtitulo">
            <span className={STAGE_BADGE[lead.stage]}>{t(stageKey(lead.stage))}</span> · {t(agentKey(lead.agentId))} ·{' '}
            {t('detail.createdOn', { d: date(lead.createdAt) })}
          </p>
        </div>
      </div>

      <div className="crm-detalhe">
        <div className="crm-coluna">
          <div className="fesb-card">
            <h2 className="fesb-card-titulo">{t('detail.contact')}</h2>
            <dl className="crm-dados">
              <dt>{t('form.phone')}</dt>
              <dd>{lead.phone}</dd>
              <dt>{t('form.email')}</dt>
              <dd>{lead.email || '-'}</dd>
              <dt>{t('form.source')}</dt>
              <dd>{t(sourceKey(lead.source))}</dd>
              <dt>{t('form.budget')}</dt>
              <dd>{lead.budget ? money(lead.budget) : '-'}</dd>
              <dt>{t('col.lastContact')}</dt>
              <dd>
                <LastContact lead={lead} />
              </dd>
            </dl>
            <div className="crm-linha-acoes">
              <label className="crm-campo">
                <span className="fesb-campo-rotulo">{t('detail.stage')}</span>
                <select className="fesb-campo" value={lead.stage} onChange={(e) => setStage(lead.id, e.target.value as Stage)}>
                  {STAGES.map((s) => (
                    <option key={s} value={s}>
                      {t(stageKey(s))}
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" className="fesb-btn" onClick={() => logContact(lead.id)}>
                {t('detail.markContact')}
              </button>
            </div>
          </div>

          <div className="fesb-card">
            <h2 className="fesb-card-titulo">{t('detail.notes')}</h2>
            {lead.notes.length === 0 && <p className="crm-esmaecido">{t('detail.noNotes')}</p>}
            <ul className="crm-notas">
              {[...lead.notes].reverse().map((n, i) => (
                <li key={`${n.at}-${i}`}>
                  <span className="crm-nota-quando">
                    {date(n.at)} · {time(n.at)}
                  </span>
                  <span>{text(n.text)}</span>
                </li>
              ))}
            </ul>
            <form className="crm-nota-form" onSubmit={submitNote}>
              <textarea
                className="fesb-campo"
                rows={2}
                placeholder={t('detail.notePlaceholder')}
                aria-label={t('detail.notePlaceholder')}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <button type="submit" className="fesb-btn fesb-btn-primario">
                {t('detail.addNote')}
              </button>
            </form>
          </div>
        </div>

        <div className="crm-coluna">
          <div className="fesb-card">
            <h2 className="fesb-card-titulo">{t('detail.listing')}</h2>
            {property ? (
              <div className="crm-imovel-resumo">
                <strong>
                  {property.id} · {t(typeKey(property.type))}
                </strong>
                <span>
                  {text(property.neighborhood)} · {property.area} m²
                </span>
                <span>{money(property.price)}</span>
                <span className="fesb-selo">{t(statusKey(property.status))}</span>
              </div>
            ) : (
              <p className="crm-esmaecido">{t('detail.noListing')}</p>
            )}
          </div>

          <div className="fesb-card">
            <h2 className="fesb-card-titulo">{t('detail.reminders')}</h2>
            {leadReminders.length === 0 && <p className="crm-esmaecido">{t('detail.noReminders')}</p>}
            <ul className="crm-lembretes-lista">
              {leadReminders.map((r) => (
                <li key={r.id} className={r.done ? 'crm-feito' : undefined}>
                  <label>
                    <input type="checkbox" checked={r.done} onChange={() => toggleReminder(r.id)} />
                    <span>
                      {t(kindKey(r.kind))} · {date(r.at)} · {time(r.at)}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
            <form className="crm-lembrete-form" onSubmit={submitReminder}>
              <label className="crm-campo">
                <span className="fesb-campo-rotulo">{t('detail.reminderKind')}</span>
                <select className="fesb-campo" value={kind} onChange={(e) => setKind(e.target.value as ReminderKind)}>
                  <option value="visit">{t('kind.visit')}</option>
                  <option value="call">{t('kind.call')}</option>
                </select>
              </label>
              <label className="crm-campo">
                <span className="fesb-campo-rotulo">{t('detail.reminderDate')}</span>
                <input className="fesb-campo" type="date" value={day} onChange={(e) => setDay(e.target.value)} />
              </label>
              <label className="crm-campo">
                <span className="fesb-campo-rotulo">{t('detail.reminderTime')}</span>
                <input className="fesb-campo" type="time" value={hour} onChange={(e) => setHour(e.target.value)} />
              </label>
              <button type="submit" className="fesb-btn">
                {t('detail.newReminder')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
