import { useState, type FormEvent } from 'react';
import { addLead, useData } from '../data/store.ts';
import { AGENTS, SOURCES, type AgentId, type Source } from '../data/types.ts';
import { useI18n } from '../i18n.tsx';
import { agentKey, sourceKey, typeKey } from '../labels.ts';
import { go } from '../router.ts';

type Props = { defaultAgent?: AgentId };

export function LeadForm({ defaultAgent = 'a' }: Props) {
  const { t, money, text } = useI18n();
  const { properties } = useData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [source, setSource] = useState<Source>('website');
  const [budget, setBudget] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const [agentId, setAgentId] = useState<AgentId>(defaultAgent);
  const [note, setNote] = useState('');
  const [tried, setTried] = useState(false);

  const missingName = name.trim() === '';
  const missingPhone = phone.trim() === '';

  function submit(e: FormEvent) {
    e.preventDefault();
    setTried(true);
    if (missingName || missingPhone) return;
    const id = addLead({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      source,
      budget: Number(budget) || 0,
      propertyId: propertyId || null,
      agentId,
      stage: 'new',
      note,
    });
    go(`leads/${id}`);
  }

  return (
    <section className="crm-form-pagina">
      <h1 className="wais-titulo-2">{t('form.title')}</h1>
      <p className="crm-subtitulo">{t('form.subtitle')}</p>

      <form className="fesb-card crm-form" onSubmit={submit} noValidate data-testid="lead-form">
        <label className="crm-campo">
          <span className="fesb-campo-rotulo">{t('form.name')}</span>
          <input className="fesb-campo" name="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={tried && missingName} />
          {tried && missingName && <span className="crm-erro">{t('form.required')}</span>}
        </label>

        <label className="crm-campo">
          <span className="fesb-campo-rotulo">{t('form.phone')}</span>
          <input className="fesb-campo" name="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={tried && missingPhone} />
          {tried && missingPhone && <span className="crm-erro">{t('form.required')}</span>}
        </label>

        <label className="crm-campo">
          <span className="fesb-campo-rotulo">{t('form.email')}</span>
          <input className="fesb-campo" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>

        <label className="crm-campo">
          <span className="fesb-campo-rotulo">{t('form.source')}</span>
          <select className="fesb-campo" name="source" value={source} onChange={(e) => setSource(e.target.value as Source)}>
            {SOURCES.map((s) => (
              <option key={s} value={s}>
                {t(sourceKey(s))}
              </option>
            ))}
          </select>
        </label>

        <label className="crm-campo">
          <span className="fesb-campo-rotulo">{t('form.budget')}</span>
          <input className="fesb-campo" name="budget" inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value.replace(/\D/g, ''))} />
        </label>

        <label className="crm-campo">
          <span className="fesb-campo-rotulo">{t('form.interest')}</span>
          <select className="fesb-campo" name="property" value={propertyId} onChange={(e) => setPropertyId(e.target.value)}>
            <option value="">{t('form.interestNone')}</option>
            {properties
              .filter((p) => p.status !== 'sold')
              .map((p) => (
                <option key={p.id} value={p.id}>
                  {p.id} · {t(typeKey(p.type))} · {text(p.neighborhood)} · {money(p.price)}
                </option>
              ))}
          </select>
        </label>

        <label className="crm-campo">
          <span className="fesb-campo-rotulo">{t('form.agent')}</span>
          <select className="fesb-campo" name="agent" value={agentId} onChange={(e) => setAgentId(e.target.value as AgentId)}>
            {AGENTS.map((a) => (
              <option key={a} value={a}>
                {t(agentKey(a))}
              </option>
            ))}
          </select>
        </label>

        <label className="crm-campo crm-campo-largo">
          <span className="fesb-campo-rotulo">{t('form.notes')}</span>
          <textarea className="fesb-campo" name="notes" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
        </label>

        <div className="crm-form-acoes crm-campo-largo">
          <button type="submit" className="fesb-btn fesb-btn-primario">
            {t('form.save')}
          </button>
          <a className="fesb-btn fesb-btn-discreto" href="#/leads">
            {t('form.cancel')}
          </a>
        </div>
      </form>
    </section>
  );
}
