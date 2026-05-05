import React from 'react';
import {DELIVERABLES} from './data.js';
import {Sidebar} from './components/Sidebar.jsx';
import {ProductionBody} from './components/ProductionBody.jsx';
import {
  BriefStatusCard,
  AIInputsCard,
  FullCampaignInfo,
  BillingCard,
  TrackingCard,
  ExportCard,
  MatchingStatusCard,
  CandidatesCard,
} from './components/Cards.jsx';
import {RevisionModal, UsageRightsModal} from './components/Modals.jsx';

export default function App() {
  const [tab, setTab] = React.useState(1);
  const [revisionSlot, setRevisionSlot] = React.useState(null);
  const [usageOpen, setUsageOpen] = React.useState(false);
  const tabs = ["Overview", "Production", "Matching", "Scripts", "QC", "Deliverables", "Billing"];

  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <div className="topbar">
          <div className="crumb"><a>Campaigns</a><span className="sep">/</span><a>Q2 / Skincare</a><span className="sep">/</span><span className="now">Glow Serum 24</span></div>
          <div className="search"><span>⌕</span><span>Search this campaign…</span><span className="kbd">⌘K</span></div>
          <div className="top-actions">
            <button className="btn"><span>↗</span>Share</button>
            <button className="btn"><span>✦</span>AI assistant</button>
            <button className="btn primary">+ Add video slot</button>
            <div className="icon-btn">⚙</div>
          </div>
        </div>

        <div className="camp-head">
          <div className="camp-head-row">
            <div className="camp-cover"><div className="pid">CAMP-014</div></div>
            <div className="camp-meta">
              <div className="camp-tags">
                <span className="camp-tag live"><span className="dot"></span>Live</span>
                <span className="camp-tag">Skincare</span>
                <span className="camp-tag">9:16 · Paid + Organic</span>
                <span className="camp-tag">12-mo rights</span>
                <span className="camp-tag" style={{background: 'var(--good-2)', color: '#166534', borderColor: 'transparent'}}>● Paid in full</span>
              </div>
              <h1 className="camp-title">Glow Serum 24 — Spring launch</h1>
              <div className="camp-sub">
                <span><b>Owner</b> Eli Park</span>
                <span><b>Producer</b> Anna L. (ULAMAX)</span>
                <span><b>Kicked off</b> Apr 22</span>
                <span><b>Deadline</b> May 15 · <span style={{color: 'var(--good)'}}>on track</span></span>
              </div>
            </div>
            <div className="camp-actions">
              <button className="btn">Continue campaign</button>
              <button className="btn">Files</button>
              <button className="btn primary">Approve next batch (3)</button>
            </div>
          </div>
          <div className="tabs">
            {tabs.map((t, i) => (
              <div className={`tab ${i === tab ? 'active' : ''}`} key={i} onClick={() => setTab(i)}>
                {t}
                {i === 1 && <span className="pill">8</span>}
                {i === 2 && <span className="pill">8</span>}
                {i === 4 && <span className="pill">2</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="body">
          {tab === 0 && (
            <div className="tab-body active">
              <FullCampaignInfo />
              <div className="grid" style={{gridTemplateColumns: '1fr 1fr'}}>
                <BriefStatusCard />
                <AIInputsCard />
              </div>
              <BillingCard />
            </div>
          )}
          {tab === 1 && (
            <div className="tab-body active">
              <ProductionBody setRevisionSlot={setRevisionSlot} setUsageOpen={setUsageOpen} />
            </div>
          )}
          {tab === 2 && (
            <div className="tab-body active">
              <MatchingStatusCard />
              <CandidatesCard />
            </div>
          )}
          {tab === 3 && (
            <div className="tab-body active">
              <AIInputsCard />
              <div className="card"><div className="card-head"><h3>Scripts · all slots</h3></div><div className="card-body" style={{color: 'var(--ink-3)', fontSize: 13}}>Script timeline view · per-slot v1/v2/v3 history with approve/edit per line. (See Production tab AI script panel for the active editor.)</div></div>
            </div>
          )}
          {tab === 4 && (
            <div className="tab-body active">
              <div className="card"><div className="card-head"><h3>QC reports</h3></div><div className="card-body" style={{color: 'var(--ink-3)', fontSize: 13}}>Full 14-check breakdown per video, ULAMAX QC pass logs, content reconciliation history.</div></div>
            </div>
          )}
          {tab === 5 && (
            <div className="tab-body active">
              <ExportCard />
              <div className="card">
                <div className="card-head"><h3>Final deliverables</h3></div>
                <div className="deliv-grid">
                  {DELIVERABLES.concat(DELIVERABLES).map((d, i) => (
                    <div className="deliv" key={i}>
                      <div className={`d-thumb ${d.thumb}`}><div className="ratio">{d.ratio}</div><div className="play"></div></div>
                      <div className="d-name">{d.nm}</div>
                      <div className="d-meta">{d.meta}</div>
                      <div className="d-actions"><div className="btn-mini">↓</div><div className="btn-mini primary">Use</div></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {tab === 6 && (
            <div className="tab-body active">
              <BillingCard />
              <TrackingCard />
            </div>
          )}
        </div>
      </main>

      {revisionSlot && <RevisionModal slot={revisionSlot} onClose={() => setRevisionSlot(null)} />}
      {usageOpen && <UsageRightsModal onClose={() => setUsageOpen(false)} />}
    </div>
  );
}
