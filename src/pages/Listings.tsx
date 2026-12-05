import { useData } from '../data/store.ts';
import type { PropertyStatus } from '../data/types.ts';
import { useI18n } from '../i18n.tsx';
import { statusKey, typeKey } from '../labels.ts';

const STATUS_BADGE: Record<PropertyStatus, string> = {
  available: 'fesb-selo fesb-selo-sucesso',
  reserved: 'fesb-selo fesb-selo-atencao',
  sold: 'fesb-selo',
};

export function Listings() {
  const { t, text, money } = useI18n();
  const { properties, leads } = useData();

  return (
    <section>
      <div className="crm-titulo-linha">
        <div>
          <h1 className="wais-titulo-2">{t('listings.title')}</h1>
          <p className="crm-subtitulo">{t('listings.subtitle', { n: properties.length })}</p>
        </div>
      </div>

      <div className="crm-imoveis" data-testid="listings">
        {properties.map((p) => {
          const interested = leads.filter((l) => l.propertyId === p.id && l.stage !== 'closed').length;
          return (
            <article key={p.id} className="fesb-card crm-imovel">
              <div className="crm-imovel-topo">
                <span className="crm-imovel-codigo">{p.id}</span>
                <span className={STATUS_BADGE[p.status]}>{t(statusKey(p.status))}</span>
              </div>
              <h2 className="fesb-card-titulo">{t(typeKey(p.type))}</h2>
              <p className="crm-imovel-bairro">{text(p.neighborhood)}</p>
              <p className="crm-imovel-preco">{money(p.price)}</p>
              <p className="crm-funil-meta">
                {p.bedrooms === 0 ? t('listings.noBedrooms') : p.bedrooms === 1 ? t('listings.bedroom') : t('listings.bedrooms', { n: p.bedrooms })} · {p.area} m²
              </p>
              <p className="crm-funil-meta">{t('listings.interested', { n: interested })}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
