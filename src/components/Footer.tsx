import { useI18n } from '../i18n.tsx';

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="wais-vitrine crm-rodape">
      <div className="wais-container crm-rodape-interno">
        <strong>{t('footer.brand')}</strong>
        <span>{t('footer.fictional')}</span>
      </div>
    </footer>
  );
}
