import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { Warning } from './components/Warning.tsx';
import { LeadDetail } from './pages/LeadDetail.tsx';
import { LeadForm } from './pages/LeadForm.tsx';
import { Leads } from './pages/Leads.tsx';
import { Listings } from './pages/Listings.tsx';
import { Pipeline } from './pages/Pipeline.tsx';
import { Reminders } from './pages/Reminders.tsx';
import { useRoute } from './router.ts';
import { isAgent, useWho } from './whoami.ts';

function Page({ route }: { route: string[] }) {
  const who = useWho();
  switch (route[0]) {
    case 'leads':
      if (route[1] === 'new') return <LeadForm defaultAgent={isAgent(who) ? who : 'a'} />;
      if (route[1]) return <LeadDetail id={Number(route[1])} />;
      return <Leads />;
    case 'listings':
      return <Listings />;
    case 'reminders':
      return <Reminders />;
    default:
      return <Pipeline />;
  }
}

export function App() {
  const route = useRoute();
  const section = route[0] ?? 'pipeline';

  return (
    <>
      <Header section={section} />
      <Warning />
      <main className="crm-principal">
        <div className="wais-container">
          <Page route={route} />
        </div>
      </main>
      <Footer />
    </>
  );
}
