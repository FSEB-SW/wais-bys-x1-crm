import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { Leads } from './pages/Leads.tsx';
import { useRoute } from './router.ts';

function Page({ route }: { route: string[] }) {
  switch (route[0]) {
    default:
      return <Leads />;
  }
}

export function App() {
  const route = useRoute();
  const section = route[0] ?? 'pipeline';

  return (
    <>
      <Header section={section} />
      <main className="crm-principal">
        <div className="wais-container">
          <Page route={route} />
        </div>
      </main>
      <Footer />
    </>
  );
}
