import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'pt';

const en = {
  'app.name': "Amanda's CRM",
  'nav.pipeline': 'Pipeline',
  'nav.leads': 'Leads',
  'nav.listings': 'Listings',
  'nav.reminders': 'Reminders',
  'lang.label': 'Language',
  'footer.brand': 'Win the AI Shift™ · by FESB',
  'footer.fictional': 'All names, phone numbers and listings are fictional.',
  'footer.reset': 'Reset sample data',
  'warning.text': 'Teaching version. Do not use with real data.',
  'whoami.label': 'I am',
  'whoami.amanda': 'Amanda (sales assistant)',
  'whoami.boss': 'The boss',
  'whoami.you': 'You',
  'agent.a': 'Agent A',
  'agent.b': 'Agent B',
  'agent.c': 'Agent C',
  'agent.d': 'Agent D',
  'agent.e': 'Agent E',
  'agent.none': 'Not assigned',
  'stage.new': 'New',
  'stage.contacted': 'Contacted',
  'stage.visit': 'Visit scheduled',
  'stage.proposal': 'Proposal',
  'stage.closed': 'Closed',
  'source.website': 'Website',
  'source.whatsapp': 'WhatsApp',
  'source.referral': 'Referral',
  'source.walkin': 'Walk-in',
  'source.portal': 'Listing portal',
  'type.apartment': 'Apartment',
  'type.house': 'House',
  'type.studio': 'Studio',
  'type.commercial': 'Commercial unit',
  'status.available': 'Available',
  'status.reserved': 'Reserved',
  'status.sold': 'Sold',
  'kind.visit': 'Visit',
  'kind.call': 'Call back',
  'pipeline.title': 'Pipeline',
  'pipeline.subtitle': 'Leads by stage. Open a lead to move it forward.',
  'pipeline.empty': 'No leads here.',
  'leads.title': 'Leads',
  'leads.subtitle': '{n} leads in the office',
  'leads.noCallBackCount': '{n} waiting for a call back',
  'leads.noCallBack': 'No call back · {n} days',
  'leads.search': 'Search by name or phone',
  'leads.allStages': 'All stages',
  'leads.new': 'New lead',
  'leads.empty': 'No lead matches your search.',
  'col.name': 'Name',
  'col.phone': 'Phone',
  'col.stage': 'Stage',
  'col.agent': 'Agent',
  'col.interest': 'Interest',
  'col.lastContact': 'Last contact',
  'time.today': 'today',
  'time.yesterday': 'yesterday',
  'time.daysAgo': '{n} days ago',
  'time.never': 'never',
  'form.title': 'New lead',
  'form.subtitle': 'Fill in what you know now. You can edit it later.',
  'form.name': 'Name',
  'form.phone': 'Phone',
  'form.email': 'Email',
  'form.source': 'Source',
  'form.budget': 'Budget',
  'form.interest': 'Interested in',
  'form.interestNone': 'No listing yet',
  'form.agent': 'Agent',
  'form.notes': 'Notes',
  'form.save': 'Save lead',
  'form.cancel': 'Cancel',
  'form.required': 'Required',
  'detail.back': 'Back to leads',
  'detail.notFound': 'Lead not found.',
  'detail.contact': 'Contact',
  'detail.createdOn': 'Created on {d}',
  'detail.stage': 'Stage',
  'detail.markContact': 'Log a contact today',
  'detail.notes': 'Notes',
  'detail.notePlaceholder': 'What happened in this contact?',
  'detail.addNote': 'Add note',
  'detail.noNotes': 'No notes yet.',
  'detail.listing': 'Listing',
  'detail.noListing': 'No listing linked yet.',
  'detail.reminders': 'Reminders',
  'detail.noReminders': 'No reminders for this lead.',
  'detail.newReminder': 'Add reminder',
  'detail.reminderKind': 'Type',
  'detail.reminderDate': 'Date',
  'detail.reminderTime': 'Time',
  'listings.title': 'Listings',
  'listings.subtitle': '{n} listings on the books',
  'listings.bedroom': '1 bedroom',
  'listings.bedrooms': '{n} bedrooms',
  'listings.noBedrooms': 'Open plan',
  'listings.interested': '{n} interested leads',
  'reminders.title': 'Reminders',
  'reminders.subtitle': 'Every visit and every call back, in one place.',
  'reminders.overdue': 'Overdue',
  'reminders.today': 'Today',
  'reminders.next': 'Next days',
  'reminders.done': 'Done',
  'reminders.markDone': 'Done',
  'reminders.empty': 'Nothing here.',
} as const;

type Key = keyof typeof en;

const pt: Record<Key, string> = {
  'app.name': 'CRM da Amanda',
  'nav.pipeline': 'Funil',
  'nav.leads': 'Leads',
  'nav.listings': 'Imóveis',
  'nav.reminders': 'Lembretes',
  'lang.label': 'Idioma',
  'footer.brand': 'Win the AI Shift™ · by FESB',
  'footer.fictional': 'Todos os nomes, telefones e imóveis são fictícios.',
  'footer.reset': 'Restaurar dados de exemplo',
  'warning.text': 'Versão didática. Não use com dado real.',
  'whoami.label': 'Eu sou',
  'whoami.amanda': 'Amanda (assistente comercial)',
  'whoami.boss': 'O chefe',
  'whoami.you': 'Você',
  'agent.a': 'Corretora A',
  'agent.b': 'Corretora B',
  'agent.c': 'Corretora C',
  'agent.d': 'Corretora D',
  'agent.e': 'Corretora E',
  'agent.none': 'Sem corretora',
  'stage.new': 'Novo',
  'stage.contacted': 'Contatado',
  'stage.visit': 'Visita marcada',
  'stage.proposal': 'Proposta',
  'stage.closed': 'Fechado',
  'source.website': 'Site',
  'source.whatsapp': 'WhatsApp',
  'source.referral': 'Indicação',
  'source.walkin': 'Plantão',
  'source.portal': 'Portal de imóveis',
  'type.apartment': 'Apartamento',
  'type.house': 'Casa',
  'type.studio': 'Studio',
  'type.commercial': 'Sala comercial',
  'status.available': 'Disponível',
  'status.reserved': 'Reservado',
  'status.sold': 'Vendido',
  'kind.visit': 'Visita',
  'kind.call': 'Retorno',
  'pipeline.title': 'Funil',
  'pipeline.subtitle': 'Leads por etapa. Abra um lead para avançar a etapa.',
  'pipeline.empty': 'Nenhum lead aqui.',
  'leads.title': 'Leads',
  'leads.subtitle': '{n} leads na imobiliária',
  'leads.noCallBackCount': '{n} esperando retorno',
  'leads.noCallBack': 'Sem retorno · {n} dias',
  'leads.search': 'Buscar por nome ou telefone',
  'leads.allStages': 'Todas as etapas',
  'leads.new': 'Novo lead',
  'leads.empty': 'Nenhum lead encontrado.',
  'col.name': 'Nome',
  'col.phone': 'Telefone',
  'col.stage': 'Etapa',
  'col.agent': 'Corretora',
  'col.interest': 'Interesse',
  'col.lastContact': 'Último contato',
  'time.today': 'hoje',
  'time.yesterday': 'ontem',
  'time.daysAgo': 'há {n} dias',
  'time.never': 'nunca',
  'form.title': 'Novo lead',
  'form.subtitle': 'Preencha o que você já sabe. Dá para editar depois.',
  'form.name': 'Nome',
  'form.phone': 'Telefone',
  'form.email': 'E-mail',
  'form.source': 'Origem',
  'form.budget': 'Orçamento',
  'form.interest': 'Imóvel de interesse',
  'form.interestNone': 'Nenhum imóvel ainda',
  'form.agent': 'Corretora',
  'form.notes': 'Anotações',
  'form.save': 'Salvar lead',
  'form.cancel': 'Cancelar',
  'form.required': 'Obrigatório',
  'detail.back': 'Voltar para os leads',
  'detail.notFound': 'Lead não encontrado.',
  'detail.contact': 'Contato',
  'detail.createdOn': 'Criado em {d}',
  'detail.stage': 'Etapa',
  'detail.markContact': 'Registrar contato hoje',
  'detail.notes': 'Anotações',
  'detail.notePlaceholder': 'O que aconteceu neste contato?',
  'detail.addNote': 'Adicionar anotação',
  'detail.noNotes': 'Nenhuma anotação ainda.',
  'detail.listing': 'Imóvel',
  'detail.noListing': 'Nenhum imóvel ligado ainda.',
  'detail.reminders': 'Lembretes',
  'detail.noReminders': 'Nenhum lembrete para este lead.',
  'detail.newReminder': 'Adicionar lembrete',
  'detail.reminderKind': 'Tipo',
  'detail.reminderDate': 'Data',
  'detail.reminderTime': 'Hora',
  'listings.title': 'Imóveis',
  'listings.subtitle': '{n} imóveis na carteira',
  'listings.bedroom': '1 quarto',
  'listings.bedrooms': '{n} quartos',
  'listings.noBedrooms': 'Planta livre',
  'listings.interested': '{n} leads interessados',
  'reminders.title': 'Lembretes',
  'reminders.subtitle': 'Cada visita e cada retorno, num lugar só.',
  'reminders.overdue': 'Atrasados',
  'reminders.today': 'Hoje',
  'reminders.next': 'Próximos dias',
  'reminders.done': 'Feitos',
  'reminders.markDone': 'Feito',
  'reminders.empty': 'Nada por aqui.',
};

const dictionaries: Record<Lang, Record<Key, string>> = { en, pt };

/** Texto que vem em duas línguas nos dados de exemplo. */
export type Bilingual = { en: string; pt: string };

type I18n = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: Key, vars?: Record<string, string | number>) => string;
  text: (value: string | Bilingual) => string;
  money: (value: number) => string;
  date: (iso: string) => string;
  time: (iso: string) => string;
};

const I18nContext = createContext<I18n | null>(null);
const STORAGE_KEY = 'wais-x1-crm:lang';

function initialLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'en' || saved === 'pt') return saved;
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = dictionaries[lang]['app.name'];
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    localStorage.setItem(STORAGE_KEY, next);
    setLangState(next);
  }, []);

  const value = useMemo<I18n>(() => {
    const locale = lang === 'pt' ? 'pt-BR' : 'en-US';
    const currency = lang === 'pt' ? 'BRL' : 'USD';
    return {
      lang,
      setLang,
      t: (key, vars) => {
        let s: string = dictionaries[lang][key];
        if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
        return s;
      },
      text: (v) => (typeof v === 'string' ? v : v[lang]),
      money: (v) => new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(v),
      date: (iso) => new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short' }).format(new Date(iso)),
      time: (iso) => new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(new Date(iso)),
    };
  }, [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n fora do I18nProvider');
  return ctx;
}

export type { Key as TextKey };
