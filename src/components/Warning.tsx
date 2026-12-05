import { useI18n } from '../i18n.tsx';

/** Aviso fixo: esta versão não tem login nem servidor, e os dados ficam só no navegador. */
export function Warning() {
  const { t } = useI18n();
  return (
    <div className="crm-aviso" role="note" data-testid="teaching-warning">
      <div className="wais-container crm-aviso-interno">
        <span className="crm-aviso-marca" aria-hidden="true">!</span>
        <strong>{t('warning.text')}</strong>
      </div>
    </div>
  );
}
