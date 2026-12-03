import { useCallback, useEffect, useRef, useState } from 'react';

const ERP: [string, string][] = [
  ['CRM', 'Leads, opportunities, quotations and follow-ups.'],
  ['Sales', 'Sales orders, price lists, discounts and point of sale.'],
  ['Purchase', 'Supplier quotes, purchase orders and approvals.'],
  ['Accounts', 'Ledgers, receivables, payables, VAT and statements.'],
  ['Inventory', 'Warehouses, transfers, batches and reorder levels.'],
  ['Manufacturing', 'Bills of materials, work orders and production planning.'],
  ['HR', 'Employee records, attendance and leave.'],
  ['Payroll', 'Salary structures, payslips and posting to accounts.'],
  ['Projects', 'Tasks, timesheets, costs and billing.'],
  ['Support', 'Tickets, service levels and customer history.'],
  ['Reports', 'Ready and custom reports from live data.'],
  ['Analytics', 'Dashboards that show trends and exceptions.'],
];

const IND: [string, string][] = [
  ['Trading', 'Connect buying, stock, sales and receivables so margins are visible.'],
  ['Service companies', 'Track enquiries, jobs, time and billing in one place.'],
  ['Logistics', 'Keep orders, deliveries, costs and invoices linked.'],
  ['Auto spare parts', 'Manage large item lists, fast counter sales and stock by location.'],
  ['Manufacturing', 'Link sales to purchasing, production, stock and costing.'],
  ['Retail', 'Point of sale, branch stock and daily reporting together.'],
  ['Wholesale', 'Orders, warehouses and van sales with one stock figure.'],
  ['Construction', 'Follow projects, purchases, progress billing and costs.'],
  ['Healthcare', 'Organise billing, purchasing, stock and accounts.'],
  ['Education', 'Manage fees, purchasing, payroll and accounts.'],
  ['E-commerce', 'Sync online orders, stock and payments with your ERP.'],
  ['Hospitality', 'Counter billing, ingredients, purchasing and branch reports.'],
];

interface HomeState {
  mod: number;
  auto: boolean;
  erp: number;
  tab: number;
  ind: number;
  story: number;
  asked: boolean;
  svc: number;
  ab: number;
}

const INITIAL: HomeState = {
  mod: 0,
  auto: true,
  erp: 3,
  tab: 0,
  ind: 5,
  story: 0,
  asked: false,
  svc: 0,
  ab: 0,
};

/** Values and handlers that the homepage sections read. Names match the design file. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type HomeVals = Record<string, any>;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useHomeState(): HomeVals {
  const [s, setS] = useState<HomeState>(INITIAL);
  const timer = useRef<number | undefined>(undefined);
  const raf = useRef(0);
  const abRef = useRef(0);

  const patch = useCallback((p: Partial<HomeState>) => setS((prev) => ({ ...prev, ...p })), []);

  // Scroll story in the About section: picks the step from how far you have scrolled.
  useEffect(() => {
    const onScroll = () => {
      if (raf.current) return;
      raf.current = requestAnimationFrame(() => {
        raf.current = 0;
        const t = document.querySelector('.abt');
        if (!t) return;
        const r = t.getBoundingClientRect();
        const span = r.height - window.innerHeight;
        if (span <= 0) return;
        const p = Math.min(0.999, Math.max(0, -r.top / span));
        const i = Math.floor(p * 5);
        if (i !== abRef.current) {
          abRef.current = i;
          patch({ ab: i });
        }
      });
    };
    document.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
    onScroll();
    if (prefersReducedMotion()) patch({ auto: false });
    return () => {
      clearInterval(timer.current);
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
      document.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    };
  }, [patch]);

  const startTour = () => {
    clearInterval(timer.current);
    timer.current = window.setInterval(() => setS((p) => ({ ...p, mod: (p.mod + 1) % 7 })), 5000);
  };

  // Opens a service card and animates the boxes into their new places.
  const openService = (i: number) => {
    const cards = () => Array.from(document.querySelectorAll<HTMLElement>('[data-svc]'));
    const before = cards().map((el) => el.getBoundingClientRect());
    patch({ svc: i });
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const now = cards();
        if (!now[i]) return;
        if (window.innerWidth <= 860) {
          window.scrollBy({ top: now[i].getBoundingClientRect().top - before[i].top, behavior: 'instant' });
        } else {
          const top = now[i].getBoundingClientRect().top;
          if (top < 90) window.scrollBy({ top: top - 96, behavior: 'instant' });
        }
        now[i].focus({ preventScroll: true });
        if (prefersReducedMotion() || window.innerWidth <= 860) return;
        now.forEach((el, n) => {
          const a = before[n];
          const b = el.getBoundingClientRect();
          if (!a || !b.width || !el.animate) return;
          el.animate(
            [
              {
                transformOrigin: '0 0',
                transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`,
              },
              { transformOrigin: '0 0', transform: 'none' },
            ],
            { duration: 550, easing: 'cubic-bezier(.2,.8,.2,1)' },
          );
        });
      }),
    );
  };

  const out: HomeVals = {
    autoLabel: s.auto ? 'Pause tour' : 'Play tour',
    toggleAuto: () => {
      if (s.auto) clearInterval(timer.current);
      else startTour();
      patch({ auto: !s.auto });
    },
    playNote: s.asked ? 'The video for this story has not been added yet.' : '',
    play: () => patch({ asked: true }),
    erpName: ERP[s.erp][0],
    erpText: ERP[s.erp][1],
    indName: IND[s.ind][0],
    indText: IND[s.ind][1],
  };

  for (let i = 0; i < 7; i++) {
    const on = i === s.mod;
    out['m' + i] = {
      on,
      ibg: on ? '#014C85' : '#F3F6FA',
      ifg: on ? '#FFFFFF' : '#3F4B5E',
      pick: () => {
        clearInterval(timer.current);
        patch({ mod: i, auto: false });
      },
    };
  }

  const sel = (key: string, n: number, current: number, field: 'erp' | 'ind', offBg: string, offFg: string) => {
    for (let i = 0; i < n; i++) {
      const on = i === current;
      out[key + i] = {
        on,
        bg: on ? '#014C85' : offBg,
        fg: on ? '#FFFFFF' : offFg,
        border: on ? '#014C85' : '#E3EAF3',
        pick: () => patch(field === 'erp' ? { erp: i } : { ind: i }),
      };
    }
  };
  sel('e', 12, s.erp, 'erp', '#FFFFFF', '#014C85');
  sel('n', 12, s.ind, 'ind', '#FFFFFF', '#1F2A3C');

  for (let i = 0; i < 6; i++) {
    const on = i === s.svc;
    out['s' + i] = { on, off: !on, cls: on ? 'big' : 'small', order: on ? -1 : 0, pick: () => openService(i) };
  }
  for (let i = 0; i < 3; i++) {
    const on = i === s.tab;
    out['t' + i] = { on, bg: on ? '#FFFFFF' : 'transparent', fg: on ? '#013A66' : '#FFFFFF', pick: () => patch({ tab: i }) };
  }
  for (let i = 0; i < 4; i++) {
    const on = i === s.story;
    out['v' + i] = {
      on,
      bg: on ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.04)',
      border: on ? '#6EE7B7' : 'rgba(255,255,255,0.14)',
      pick: () => patch({ story: i, asked: false }),
    };
  }
  out.ab = { cls: 'st' + s.ab };
  return out;
}
