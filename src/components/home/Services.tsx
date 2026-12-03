import { A } from './assets';
import { useHome } from './HomeContext';
import { HL } from './links';

const FeatureIcon = ({ size = 16, light = false }: { size?: number; light?: boolean }) => (
  <span
    aria-hidden="true"
    style={{
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: '5px',
      background: light ? 'rgba(255,255,255,0.13)' : '#EBF3FA',
      color: light ? '#93C5FD' : '#014C85',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none',
      marginTop: '1px',
    }}
  >
    <svg width={Math.round(size * 0.65)} height={Math.round(size * 0.65)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 6l6 6-6 6" />
    </svg>
  </span>
);

const ExpandIcon = () => (
  <span className="expand" aria-hidden="true">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  </span>
);

const ArrowIcon = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const ERP_TABS = [
  {
    key: 't0',
    caption: 'Discovery to go-live',
    bars: ['#6EE7B7', 'rgba(255,255,255,0.2)', 'rgba(255,255,255,0.2)'],
    items: [
      'ERPNext implementation',
      'Odoo Community & Enterprise',
      'Migration from Tally, SAP, QuickBooks & Excel',
      'Training & change management',
    ],
  },
  {
    key: 't1',
    caption: 'Fits your process',
    bars: ['#6EE7B7', '#6EE7B7', 'rgba(255,255,255,0.2)'],
    items: [
      'Custom Frappe apps & Odoo modules',
      'Bank, payment, shipping & tax integrations',
      'ZATCA & UAE e-invoicing',
      'Workflows & approvals for your teams',
    ],
  },
  {
    key: 't2',
    caption: 'Runs reliably',
    bars: ['#6EE7B7', '#6EE7B7', '#6EE7B7'],
    items: [
      'ERP hosting & DevOps',
      'AMC & SLA-backed support',
      'System health check & rescue',
      'Ongoing improvements after go-live',
    ],
  },
];

const SECONDARY_SERVICES = [
  {
    id: 1,
    key: 's1',
    title: 'Web & mobile apps',
    description: 'Android, iOS and web apps that put your business in your pocket.',
    bg: '#EEF0FF',
    image: A.svcApps,
    alt: 'Web and mobile applications showcase',
    items: [
      'Android & iOS apps',
      'Web apps & dashboards',
      'Apps connected to your ERP',
      'Business reports on mobile',
    ],
  },
  {
    id: 2,
    key: 's2',
    title: 'AI services',
    description: 'We help you adopt AI and build tools that save time and grow revenue.',
    bg: '#F3EEFF',
    image: A.svcAi,
    alt: 'AI services and analytics integration',
    items: [
      'AI strategy & implementation',
      'AI-powered ERP integrations',
      'Custom chatbots & AI agents',
      'Process automation with AI',
    ],
  },
  {
    id: 3,
    key: 's3',
    title: 'Accounting & bookkeeping',
    description: 'Accurate books and calmer compliance, handled by qualified accountants.',
    bg: '#FFF5E4',
    image: A.svcAccounting,
    alt: 'Accounting, bookkeeping and financial reporting',
    items: [
      'Bookkeeping & monthly accounts',
      'VAT registration & filing',
      'Audit assistance',
      'Payroll management',
    ],
  },
  {
    id: 4,
    key: 's4',
    title: 'E-commerce development',
    description: 'Online stores that sell, with Shopify expertise and ERP sync.',
    bg: '#FFEEF5',
    image: A.svcEcommerce,
    alt: 'E-commerce store and online shopping development',
    items: [
      'Shopify store setup',
      'Custom e-commerce sites',
      'Inventory & order sync with ERP',
      'Payment gateway integration',
    ],
  },
  {
    id: 5,
    key: 's5',
    title: 'WhatsApp automation',
    description: 'Reach customers where they already are, automatically.',
    bg: '#E8F8EF',
    image: A.svcWhatsapp,
    alt: 'WhatsApp automation and chatbot workflows',
    items: [
      'Invoice & payment reminders',
      'Order and delivery updates',
      'WhatsApp chatbots',
      'Daily reports to owners',
    ],
  },
];

const PROJECT_STEPS = ['Discover', 'Configure', 'Migrate', 'Train', 'Go live', 'Support'];

export function Services() {
  const v = useHome();

  return (
    <section id="services" style={{ background: '#F5F8FC' }}>
      <div
        className="wrap"
        style={{
          paddingTop: 'clamp(48px, 5.5vw, 76px)',
          paddingBottom: 'clamp(48px, 5.5vw, 76px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '26px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#4B5565',
            }}
          >
            <span style={{ width: '9px', height: '9px', borderRadius: '3px', background: '#014C85' }} />
            What we do
          </p>
          <h2
            style={{
              fontSize: 'clamp(28px, 3.4vw, 42px)',
              lineHeight: 1.1,
              letterSpacing: '-0.035em',
              fontWeight: 800,
              maxWidth: '16em',
            }}
          >
            Everything your business needs to run smarter
          </h2>
          <p style={{ fontSize: '16px', color: '#4B5565', maxWidth: '40em' }}>
            From ERP to apps, AI and accounting, we deliver end to end, so you deal with one partner instead of five vendors.
          </p>
          <p style={{ fontSize: '14px', fontWeight: 600, color: '#014C85' }}>
            Select any service to open it up.
          </p>
        </div>

        <div className="bento">
          {/* Card 0: ERP implementation & customisation */}
          <article
            data-svc="0"
            tabIndex={-1}
            className={`svccard ${v.s0.cls}`}
            style={{ order: v.s0.order }}
          >
            {v.s0.on && (
              <div className="in bigbody">
                <div
                  className="stagebox"
                  style={{
                    position: 'relative',
                    flex: 'none',
                    height: 'clamp(175px, 18vw, 215px)',
                    borderRadius: '16px',
                    background: '#E6F1FB',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={A.svcErp}
                    alt="ERPNext, Frappe and Odoo ERP implementation"
                    className="svcimg"
                    loading="lazy"
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '10px',
                  }}
                >
                  <h3 style={{ fontSize: 'clamp(21px, 2.1vw, 26px)', lineHeight: 1.2, letterSpacing: '-0.025em', fontWeight: 800 }}>
                    ERP implementation &amp; customisation
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    <span style={{ padding: '4px 10px', borderRadius: '99px', background: 'rgba(255,255,255,0.14)', fontSize: '12px', fontWeight: 700 }}>ERPNext</span>
                    <span style={{ padding: '4px 10px', borderRadius: '99px', background: 'rgba(255,255,255,0.14)', fontSize: '12px', fontWeight: 700 }}>Odoo</span>
                    <span style={{ padding: '4px 10px', borderRadius: '99px', background: 'rgba(255,255,255,0.14)', fontSize: '12px', fontWeight: 700 }}>Frappe Cloud</span>
                  </div>
                </div>
                <p style={{ color: '#E8F2FC', fontSize: '14.5px', lineHeight: 1.5 }}>
                  Our flagship practice: ERPNext and Odoo rollouts shaped to fit your process, instead of forcing you into the default.
                </p>

                <div
                  role="group"
                  aria-label="ERP service stages"
                  style={{ display: 'flex', gap: '5px', padding: '4px', borderRadius: '99px', background: 'rgba(255,255,255,0.1)' }}
                >
                  <button
                    onClick={v.t0.pick}
                    aria-pressed={v.t0.on}
                    style={{ minHeight: '36px', flex: 1, padding: '0 10px', border: 0, borderRadius: '99px', background: v.t0.bg, color: v.t0.fg, fontWeight: 700, fontSize: '13.5px' }}
                  >
                    Implement
                  </button>
                  <button
                    onClick={v.t1.pick}
                    aria-pressed={v.t1.on}
                    style={{ minHeight: '36px', flex: 1, padding: '0 10px', border: 0, borderRadius: '99px', background: v.t1.bg, color: v.t1.fg, fontWeight: 700, fontSize: '13.5px' }}
                  >
                    Customise
                  </button>
                  <button
                    onClick={v.t2.pick}
                    aria-pressed={v.t2.on}
                    style={{ minHeight: '36px', flex: 1, padding: '0 10px', border: 0, borderRadius: '99px', background: v.t2.bg, color: v.t2.fg, fontWeight: 700, fontSize: '13.5px' }}
                  >
                    Support
                  </button>
                </div>

                {ERP_TABS.map(
                  (tab) =>
                    v[tab.key].on && (
                      <div key={tab.key} className="in" style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
                        <ul className="bigchecks">
                          {tab.items.map((item) => (
                            <li key={item} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', fontSize: '14px', lineHeight: 1.4, color: '#FFFFFF', fontWeight: 500 }}>
                              <FeatureIcon size={17} light />
                              {item}
                            </li>
                          ))}
                        </ul>

                        <div style={{ marginTop: 'auto', paddingTop: '4px' }}>
                          <div style={{ display: 'flex', gap: '6px' }}>
                            {tab.bars.map((color, idx) => (
                              <span key={idx} style={{ flex: 1, height: '5px', borderRadius: '9px', background: color }} />
                            ))}
                          </div>
                          <p style={{ fontSize: '12.5px', color: '#E8F2FC', paddingTop: '6px' }}>{tab.caption}</p>
                        </div>
                      </div>
                    ),
                )}
              </div>
            )}

            {v.s0.off && (
              <>
                <button
                  onClick={v.s0.pick}
                  className="cover"
                  aria-label="Show ERP implementation & customisation in detail"
                />
                <ExpandIcon />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div
                    style={{
                      position: 'relative',
                      borderRadius: '14px',
                      background: '#E6F1FB',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={A.svcErp}
                      alt="ERPNext, Frappe and Odoo ERP implementation"
                      className="svcimg"
                      loading="lazy"
                    />
                  </div>
                  <h3 style={{ fontSize: '18px', lineHeight: 1.25, letterSpacing: '-0.015em', fontWeight: 800 }}>
                    ERP implementation &amp; customisation
                  </h3>
                </div>
              </>
            )}
          </article>

          {/* Cards 1..5 */}
          {SECONDARY_SERVICES.map((svc) => {
            const state = v[svc.key];
            return (
              <article
                key={svc.id}
                data-svc={svc.id}
                tabIndex={-1}
                className={`svccard ${state.cls}`}
                style={{ order: state.order }}
              >
                {state.on && (
                  <div className="in bigbody">
                    <div
                      className="stagebox"
                      style={{
                        position: 'relative',
                        flex: 'none',
                        height: 'clamp(210px, 24vw, 310px)',
                        borderRadius: '16px',
                        background: svc.bg,
                        overflow: 'hidden',
                      }}
                    >
                      <img src={svc.image} alt={svc.alt} className="svcimg" loading="lazy" />
                    </div>
                    <h3 style={{ fontSize: 'clamp(22px, 2.2vw, 28px)', lineHeight: 1.18, letterSpacing: '-0.025em', fontWeight: 800 }}>
                      {svc.title}
                    </h3>
                    <p style={{ fontSize: '15px', lineHeight: 1.45, color: '#E8F2FC' }}>{svc.description}</p>
                    <ul className="bigchecks">
                      {svc.items.map((item) => (
                        <li key={item} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', fontSize: '14px', lineHeight: 1.35, color: '#FFFFFF', fontWeight: 500 }}>
                          <FeatureIcon size={18} light />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <HL
                      className="lift"
                      href="#contact"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        minHeight: '40px',
                        padding: '0 20px',
                        fontSize: '14px',
                        fontWeight: 600,
                        textDecoration: 'none',
                        boxSizing: 'border-box',
                        alignSelf: 'flex-start',
                        borderRadius: '99px',
                        background: '#FFFFFF',
                        color: '#013A66',
                      }}
                    >
                      {'Talk to us about this '}
                      <ArrowIcon />
                    </HL>
                  </div>
                )}

                {state.off && (
                  <>
                    <button
                      onClick={state.pick}
                      className="cover"
                      aria-label={`Show ${svc.title} in detail`}
                    />
                    <ExpandIcon />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div
                        style={{
                          position: 'relative',
                          borderRadius: '14px',
                          background: svc.bg,
                          overflow: 'hidden',
                        }}
                      >
                        <img src={svc.image} alt={svc.alt} className="svcimg" loading="lazy" />
                      </div>
                      <h3 style={{ fontSize: '18px', lineHeight: 1.25, letterSpacing: '-0.015em', fontWeight: 800 }}>
                        {svc.title}
                      </h3>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>

        <div style={{ borderRadius: '20px', background: '#FFFFFF', border: '1px solid #E3EAF3', padding: '16px 20px' }}>
          <p style={{ fontSize: '13px', color: '#5B6678', paddingBottom: '10px' }}>How a project moves</p>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {PROJECT_STEPS.map((step, idx) => (
              <li key={step} style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 130px' }}>
                <span
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '99px',
                    background: '#E4F0FA',
                    color: '#014C85',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '13px',
                    flex: 'none',
                  }}
                >
                  {idx + 1}
                </span>
                <strong style={{ fontSize: '14px' }}>{step}</strong>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
