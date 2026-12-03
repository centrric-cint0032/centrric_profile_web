import { A } from './assets';
import { HL } from './links';

export function CaseStudy() {
  return (
    <section
      id="work"
      className="wrap"
      style={{
        paddingTop: 'clamp(40px, 5vw, 64px)',
        paddingBottom: 'clamp(72px, 8vw, 112px)',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', paddingBottom: '36px' }}>
        <p
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '14px',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#4B5565',
          }}
        >
          <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#014C85' }} />
          Featured case study
        </p>
        <h2 style={{ fontSize: 'clamp(32px, 4vw, 52px)', lineHeight: 1.1, letterSpacing: '-0.035em', fontWeight: 800 }}>
          Built from the shop floor up
        </h2>
      </div>

      <div
        style={{
          borderRadius: '36px',
          overflow: 'hidden',
          background: '#F5F8FC',
          border: '1px solid #E3EAF3',
          boxShadow: '0 24px 60px rgba(15,23,42,0.1)',
        }}
      >
        <div
          style={{
            width: '100%',
            height: 'clamp(220px, 31vw, 370px)',
            overflow: 'hidden',
            background: '#EDF2F9',
            borderBottom: '1px solid #E3EAF3',
          }}
        >
          <img
            src={A.caseStudyCenPos}
            alt="Cen POS terminal, warehouse stock, and field delivery van in Saudi Arabia"
            width={1536}
            height={576}
            loading="lazy"
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 52%',
            }}
          />
        </div>

        <div className="two" style={{ gap: '24px', alignItems: 'start', padding: 'clamp(26px, 4vw, 48px)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px' }}>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: '99px',
                background: '#E0EEF9',
                color: '#014C85',
                fontSize: '14px',
                fontWeight: 700,
              }}
            >
              Saudi Arabia
            </span>
            <h3 style={{ fontSize: '32px', lineHeight: 1.18, letterSpacing: '-0.025em', fontWeight: 800 }}>
              Building the Cen POS ecosystem
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '14px' }}>
            <p style={{ color: '#4B5565' }}>
              We did not want to guess from a boardroom. Our team travelled to Saudi Arabia to study real retail operations, warehouse logistics and field van sales.
            </p>
            <p style={{ color: '#4B5565' }}>
              The result is a set of apps shaped around how retailers work, powered by ERPNext.
            </p>
            <HL
              className="lift"
              href="#contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                minHeight: '48px',
                padding: '0 26px',
                fontWeight: 600,
                textDecoration: 'none',
                boxSizing: 'border-box',
                borderRadius: '99px',
                background: '#014C85',
                color: '#FFFFFF',
              }}
            >
              {'Talk about your operation '}
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ flex: 'none' }}
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </HL>
          </div>
        </div>
      </div>
    </section>
  );
}
