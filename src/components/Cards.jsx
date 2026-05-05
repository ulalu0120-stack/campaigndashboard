import React from 'react';
import {
  WORKFLOW,
  BRIEF_STATUS,
  AI_INPUTS,
  CAMPAIGN_INFO,
  BILLING,
  TRACKING,
  EXPORTS,
  MATCH_STATUS,
  CANDIDATES,
} from '../data.js';

export function WorkflowStepper() {
  return (
    <div className="workflow-stepper">
      {WORKFLOW.map((s, i) => (
        <div className={`ws-step ${s.state}`} key={i}>
          <div className="ws-num">{s.state === 'done' ? '✓' : s.num}</div>
          <div className="ws-name">{s.n}</div>
          <div className="ws-meta">{s.meta}</div>
        </div>
      ))}
    </div>
  );
}

export function BriefStatusCard() {
  return (
    <div className="card">
      <div className="card-head">
        <h3>Brief checklist <span className="count">3 / 4</span></h3>
        <span className="link">Open brief →</span>
      </div>
      <div className="brief-status">
        {BRIEF_STATUS.map((b, i) => (
          <div className="bs-row" key={i}>
            <div className={`bs-check ${b.state}`}>{b.state === 'ready' ? '✓' : b.state === 'awaiting' ? '!' : '×'}</div>
            <div className="bs-info">
              <div className="nm">{b.nm}</div>
              <div className="sub">{b.sub}</div>
            </div>
            {b.action ? <button className="bs-action primary">{b.action}</button> : <span className="bs-action">View</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AIInputsCard() {
  return (
    <div className="card">
      <div className="card-head">
        <h3><span style={{color: 'var(--accent)'}}>✦</span> AI inputs used</h3>
        <span className="link">How AI decided →</span>
      </div>
      <div className="ai-inputs">
        {AI_INPUTS.map((r, i) => (
          <div className="ai-inp-row" key={i}>
            <div className="ai-inp-l">{r.l}</div>
            <div className="ai-inp-v">
              {r.v.map((c, j) => (
                <span className={`ai-inp-chip ${c.k === 'n' ? 'neutral' : c.k === 'w' ? 'warn' : ''}`} key={j}>{c.t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FullCampaignInfo() {
  const i = CAMPAIGN_INFO;
  return (
    <div className="info-section">
      <div className="head"><h3>Campaign brief — full details</h3><button className="btn">Edit brief</button></div>
      <div className="info-grid">
        <div className="info-cell"><div className="l">Product / type</div><div className="v">{i.product.type}</div></div>
        <div className="info-cell"><div className="l">Platform</div><div className="v">{i.product.platform}</div></div>
        <div className="info-cell"><div className="l">Sample logistics</div><div className="v">{i.product.sample}</div></div>
        <div className="info-cell"><div className="l">Usage rights</div><div className="v">{i.product.rights}</div></div>
        <div className="info-cell full"><div className="l">Product description</div><div className="v">{i.product.desc}</div></div>
        <div className="info-cell"><div className="l">Whitelisting</div><div className="v">{i.product.whitelisting}</div></div>
        <div className="info-cell"><div className="l">Primary audience</div><div className="v">{i.audience.primary}</div></div>
        <div className="info-cell full"><div className="l">Key selling points</div><div className="v"><ul>{i.selling.map((s, j) => <li key={j}>{s}</li>)}</ul></div></div>
        <div className="info-cell"><div className="l">Allowed claims</div><div className="v">{i.claims.allowed.map((c, j) => <span className="chip good" key={j}>{c}</span>)}</div></div>
        <div className="info-cell danger"><div className="l">Do-not-say</div><div className="v">{i.claims.doNotSay.map((c, j) => <span className="chip bad" key={j}>{c}</span>)}</div></div>
        <div className="info-cell full"><div className="l">Primary objection to defuse</div><div className="v">{i.objection}</div></div>
        <div className="info-cell"><div className="l">Tone of voice</div><div className="v">{i.tone}</div></div>
        <div className="info-cell"><div className="l">Secondary audience</div><div className="v">{i.audience.secondary}</div></div>
        <div className="info-cell"><div className="l">Must include</div><div className="v"><ul>{i.mustInclude.map((s, j) => <li key={j}>{s}</li>)}</ul></div></div>
        <div className="info-cell"><div className="l">Must avoid</div><div className="v"><ul>{i.mustAvoid.map((s, j) => <li key={j}>{s}</li>)}</ul></div></div>
      </div>
    </div>
  );
}

export function BillingCard() {
  return (
    <div className="card">
      <div className="card-head">
        <h3>Billing summary</h3>
        <span className="link">Invoices & receipts →</span>
      </div>
      <div className="billing">
        <div className="billing-head">
          <div>
            <div className="t">Total paid</div>
            <div className="v">{BILLING.total}</div>
          </div>
          <span className="pay-badge"><span className="dot"></span>Paid in full</span>
        </div>
        {BILLING.lines.map((l, i) => (
          <div className="bill-line" key={i}>
            <span>{l.nm}</span>
            <span className="qty">{l.qty}</span>
            <span className="amt">{l.amt}</span>
          </div>
        ))}
        <div className="bill-line total">
          <span>Total charged</span><span></span><span className="amt">{BILLING.total}</span>
        </div>
      </div>
    </div>
  );
}

export function TrackingCard() {
  return (
    <div className="card">
      <div className="card-head">
        <h3>Brand tracking <span className="count">28d</span></h3>
        <span className="link">Attribution settings →</span>
      </div>
      <div className="tracking-panel">
        <div className="tk-grid">
          <div className="tk-stat">
            <div className="l">Attributed bookings</div>
            <div className="v">{TRACKING.bookings}</div>
            <div className="delta">{TRACKING.uplift} vs control</div>
          </div>
          <div className="tk-stat">
            <div className="l">Attributed GMV</div>
            <div className="v">{TRACKING.gmv}</div>
            <div className="delta">{TRACKING.orders} orders · $48 AOV</div>
          </div>
        </div>
        <div className="tk-row"><span className="l">Promo code</span><span className="v mono">{TRACKING.promo}</span><span className="copy">Copy</span></div>
        <div className="tk-row"><span className="l">Booking link</span><span className="v mono">{TRACKING.bookingLink}</span><span className="copy">Copy</span></div>
        <div className="tk-row"><span className="l">Mode</span><span className="v">Service · v=product</span><span></span></div>
        <div className="tk-row"><span className="l">Window</span><span className="v">28-day post-click</span><span></span></div>
      </div>
    </div>
  );
}

export function ExportCard() {
  return (
    <div className="card">
      <div className="card-head">
        <h3>Deliverables export</h3>
        <span className="link">Export history →</span>
      </div>
      <div className="export-card">
        <div className="export-cta">
          <div className="icon">↓</div>
          <div className="text">
            <div className="t">Download full pack (ZIP)</div>
            <div className="sub">All approved cuts · brief PDF · QC reports · usage docs</div>
          </div>
          <button>Download</button>
        </div>
        <div className="export-list">
          {EXPORTS.map((e, i) => (
            <div className="export-row" key={i}>
              <div className="ic">↓</div>
              <div className="info">
                <div className="nm">{e.nm}</div>
                <div className="meta">{e.meta}</div>
              </div>
              <div className="size">{e.size}</div>
              <div className="dl">↓</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MatchingStatusCard() {
  return (
    <div className="card">
      <div className="card-head">
        <h3>Matching status <span className="count">8</span></h3>
        <button className="btn" style={{fontSize: 11, padding: '4px 8px'}}>Continue to matching →</button>
      </div>
      <div className="matching-stat">
        <div className="match-banner">
          <div className="icon">✦</div>
          <div style={{flex: 1}}>
            <div className="t">Auto-assign: 3 unfilled slots</div>
            <div className="sub">ULAMAX will auto-assign top-fit creators in 24h if no manual pick.</div>
          </div>
          <button>Auto-assign now</button>
        </div>
        {MATCH_STATUS.map((m, i) => (
          <div className="match-row" key={i}>
            <div className={`av ${m.av}`}></div>
            <div className="info"><div className="nm">{m.nm}</div><div className="sub">{m.sub}</div></div>
            <span className={`invite-stat ${m.stat}`}>{m.stat}</span>
            <span className="ts">{m.ts}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CandidatesCard() {
  return (
    <div className="card">
      <div className="card-head">
        <h3>Candidates <span className="count">{CANDIDATES.length}</span></h3>
        <div className="actions">
          <button className="btn">Filter</button>
          <button className="btn primary">Auto-assign top 3</button>
        </div>
      </div>
      <div>
        {CANDIDATES.map((c, i) => (
          <div className="cand-row" key={i}>
            <div className={`av ${c.av}`}></div>
            <div>
              <div className="nm">{c.nm}</div>
              <div className="meta">{c.meta}</div>
            </div>
            <div className="strengths">
              {c.strengths.map((s, j) => (<div className={`strength-row ${s.g}`} key={j}>{s.t}</div>))}
            </div>
            <span className="fit">{c.fr}%</span>
            <button className="invite-btn">Invite</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReconfirmBanner({onPay}) {
  const [t, setT] = React.useState(28);
  React.useEffect(() => {
    const id = setInterval(() => setT(x => Math.max(0, x - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="banner-reconfirm">
      <div className="icon">⚡</div>
      <div className="text">
        <div className="t">Re-confirm pricing to start matching</div>
        <div className="sub">Stage 1 → 2 transition · pricing locked for {t}s. Pay now to release brief to creators.</div>
      </div>
      <div className="timer">0:{String(t).padStart(2, '0')}</div>
      <button className="secondary">Edit pricing</button>
      <button onClick={onPay}>Pay now · $1,990</button>
    </div>
  );
}
