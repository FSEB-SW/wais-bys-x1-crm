import { useI18n, type Lang, type TextKey } from '../i18n.tsx';
import { agentKey } from '../labels.ts';
import { WHO_OPTIONS, isAgent, setWho, useWho, type Who } from '../whoami.ts';

const NAV: { path: string; key: TextKey }[] = [
  { path: 'pipeline', key: 'nav.pipeline' },
  { path: 'leads', key: 'nav.leads' },
  { path: 'listings', key: 'nav.listings' },
  { path: 'reminders', key: 'nav.reminders' },
];

export function Header({ section }: { section: string }) {
  const { t, lang, setLang } = useI18n();
  const who = useWho();
  const whoLabel = (w: Who) => (isAgent(w) ? t(agentKey(w)) : t(w === 'amanda' ? 'whoami.amanda' : 'whoami.boss'));

  return (
    <header className="wais-cabecalho">
      <div className="wais-container wais-cabecalho-interno">
        <a className="wais-cabecalho-marca" href="#/pipeline">
          {t('app.name')}
        </a>
        <nav className="wais-cabecalho-nav" aria-label={t('app.name')}>
          {NAV.map((item) => (
            <a key={item.path} href={`#/${item.path}`} aria-current={section === item.path ? 'page' : undefined}>
              {t(item.key)}
            </a>
          ))}
        </nav>
        <div className="crm-cabecalho-ferramentas">
          <label className="crm-eu-sou">
            <span>{t('whoami.label')}</span>
            <select className="fesb-campo" value={who} onChange={(e) => setWho(e.target.value as Who)} data-testid="whoami">
              {WHO_OPTIONS.map((w) => (
                <option key={w} value={w}>
                  {whoLabel(w)}
                </option>
              ))}
            </select>
          </label>
          <div className="crm-idioma" role="group" aria-label={t('lang.label')}>
            {(['en', 'pt'] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                className="fesb-btn fesb-btn-discreto"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
