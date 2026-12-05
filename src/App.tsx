import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { useI18n } from './i18n.tsx';
import { useRoute } from './router.ts';

export function App() {
  const { t } = useI18n();
  const route = useRoute();
  const section = route[0] ?? 'pipeline';

  return (
    <>
      <Header section={section} />
      <main className="crm-principal">
        <div className="wais-container">
          <h1 className="wais-titulo-2">{t('app.name')}</h1>
        </div>
      </main>
      <Footer />
    </>
  );
}
