import {
  ArrowRight,
  BarChart3,
  Boxes,
  ExternalLink,
  Github,
  ReceiptText,
  Snowflake,
  Truck,
} from 'lucide-react';

const FLOW_NODES = [
  { label: 'Suppliers', icon: Truck },
  { label: 'Raw Stock', icon: Boxes },
  { label: 'Cold Room', icon: Snowflake },
  { label: 'Billing', icon: ReceiptText },
];

export function CreamStockShowcase({ onInspect }: { onInspect: () => void }) {
  return (
    <div className="creamstock-showcase hud-frame">
      <div className="cs-browser">
        <div className="cs-browser-bar">
          <div className="terminal-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <a
            href="https://creamstock.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="cs-url"
          >
            https://creamstock.vercel.app/
          </a>
          <span className="badge badge-live" style={{ padding: '0.16rem 0.5rem' }}>
            LIVE
          </span>
        </div>

        <div className="cs-canvas">
          <div className="cs-top-row">
            <div>
              <div className="cs-kicker">COLD-CHAIN FACTORY ERP</div>
              <div className="cs-brand">CreamStock</div>
            </div>
            <span className="cs-mode-chip">DEMO // LIVE SYNC</span>
          </div>

          <div className="cs-flow">
            {FLOW_NODES.map((node, idx) => {
              const Icon = node.icon;
              return (
                <div key={node.label} className="cs-flow-step">
                  <div className="cs-flow-node">
                    <Icon size={15} />
                    <span>{node.label}</span>
                  </div>
                  {idx < FLOW_NODES.length - 1 && (
                    <ArrowRight size={13} className="cs-flow-arrow" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="cs-kpi-grid">
            <div className="cs-kpi">
              <span>MODULES</span>
              <strong>11 Views</strong>
            </div>
            <div className="cs-kpi">
              <span>YIELD</span>
              <strong>Live %</strong>
            </div>
            <div className="cs-kpi">
              <span>REPORTS</span>
              <strong>CSV + Charts</strong>
            </div>
          </div>

          <div className="cs-chart-preview" aria-hidden="true">
            <div className="cs-chart-head">
              <BarChart3 size={14} />
              <span>Production &amp; Revenue Telemetry (Recharts)</span>
            </div>
            <div className="cs-bars">
              {[42, 68, 55, 84, 72, 93, 78, 88].map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="orbit-info">
        <div>
          <span className="eyebrow" style={{ fontSize: '0.7rem' }}>
            NEW-01 // FULL-STACK ERP WEB APP
          </span>
          <h3 className="spotlight-title">CreamStock</h3>
        </div>

        <p className="spotlight-copy">
          Connected ice cream factory &amp; cold-chain warehouse manager powered by a reactive{' '}
          <code>FactoryContext</code>. Completing a production batch, dispatching an order, or
          marking a GST invoice paid recalculates stock, storage utilization, alerts, and reports
          in real time.
        </p>

        <div className="tag-list">
          {['React 19', 'Vite 8', 'Tailwind CSS v4', 'React Router 7', 'Framer Motion', 'Recharts'].map(
            (t) => (
              <span key={t} className="tag">
                {t}
              </span>
            )
          )}
        </div>

        <div className="spotlight-actions">
          <a
            href="https://creamstock.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <ExternalLink size={16} />
            <span>Launch CreamStock</span>
          </a>
          <a
            href="https://github.com/cod3-assassin/creamstock"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            <Github size={16} />
            <span>Source Code</span>
          </a>
          <button type="button" className="btn" onClick={onInspect}>
            <span>Full Specs</span>
          </button>
        </div>
      </div>
    </div>
  );
}
