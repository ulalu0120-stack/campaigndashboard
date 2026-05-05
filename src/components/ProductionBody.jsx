import {SLOTS, CREATORS, DELIVERABLES, ACTIVITY} from '../data.js';
import {
  WorkflowStepper,
  BriefStatusCard,
  AIInputsCard,
  TrackingCard,
  ExportCard,
  ReconfirmBanner,
} from './Cards.jsx';

export function ProductionBody({setRevisionSlot, setUsageOpen}) {
  return (
    <>
      <ReconfirmBanner onPay={() => {}} />

      <div className="grid" style={{gridTemplateColumns: '1.6fr 1fr'}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          {/* progress strip */}
          <div className="progress-strip">
            <div className="ps-cell"><div className="ps-label">Campaign progress</div><div className="ps-value">62<small>%</small></div><div className="ps-bar"><div style={{width: '62%'}}></div></div><div className="ps-sub">5 of 8 videos shipping by May 15</div></div>
            <div className="ps-cell"><div className="ps-label">Videos delivered</div><div className="ps-value">3<small> / 8</small></div><div className="ps-sub"><span className="delta up">↑ 2</span>this week</div></div>
            <div className="ps-cell"><div className="ps-label">Avg QC score</div><div className="ps-value">94<small>%</small></div><div className="ps-sub" style={{color: 'var(--good)'}}>Above category avg (87%)</div></div>
            <div className="ps-cell"><div className="ps-label">Days to deadline</div><div className="ps-value">11<small> days</small></div><div className="ps-sub">Pace: 0.7 videos / day</div></div>
            <div className="ps-cell"><div className="ps-label">Spend</div><div className="ps-value">$1,592</div><div className="ps-sub">of $1,990 escrow · 80%</div></div>
          </div>

          {/* 6-stage workflow */}
          <WorkflowStepper />
        </div>
        <BriefStatusCard />
      </div>

      {/* main grid: slots + matched + AI */}
      <div className="grid">
        {/* slots */}
        <div className="card">
          <div className="card-head">
            <h3>Video slots <span className="count">8</span></h3>
            <div className="actions">
              <button className="btn">Filter: All</button>
              <button className="btn" onClick={() => setUsageOpen(true)}>Usage rights</button>
              <button className="btn primary">+ New slot</button>
            </div>
          </div>
          <div className="card-body flush">
            <table className="slots">
              <thead><tr><th>Video</th><th>Creator</th><th>Script</th><th>Status</th><th>QC / badges</th><th></th></tr></thead>
              <tbody>
                {SLOTS.map((s, i) => (
                  <tr key={i}>
                    <td>
                      <div className="slot-cell">
                        <div className={`slot-thumb ${s.thumb}`}>{s.thumb === 'empty' ? '＋' : <div className="dur">{s.sub.split('·')[1]}</div>}</div>
                        <div>
                          <div className="nm">{s.t}</div>
                          <div className="sub"><span className="slot-id">{s.id}</span> · {s.sub}</div>
                        </div>
                      </div>
                    </td>
                    <td>{s.creator ? (<div className="creator-mini"><div className={`av ${s.creator.av}`}></div><span className="nm">{s.creator.nm}</span></div>) : (<div className="creator-mini"><div className="av unassigned">＋</div><span style={{color: 'var(--ink-3)', fontSize: 12}}>Unassigned</span></div>)}</td>
                    <td><span className={`script-pill ${s.script.type}`}>{s.script.type === 'ai' ? '✦ ' : ''}{s.script.t}</span></td>
                    <td><span className={`status ${s.status.type}`}><span className="dot"></span>{s.status.t}</span></td>
                    <td>
                      <div style={{display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap'}}>
                        <span className="mono" style={{fontWeight: 600, color: s.score === '—' ? 'var(--ink-3)' : 'var(--ink)', fontSize: 11}}>{s.score === '—' ? '—' : s.score + '%'}</span>
                        {s.badges.includes('qc') && <span className="qc-badge"><span className="star">✓</span>ULAMAX QC</span>}
                        {s.badges.includes('brand') && <span className="qc-badge brand-safe">Content checked</span>}
                      </div>
                    </td>
                    <td>{s.status.type === 'delivered' && <button className="btn" style={{fontSize: 10, padding: '3px 6px'}} onClick={() => setRevisionSlot(s.id)}>Revision</button>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
          <div className="card">
            <div className="card-head"><h3>Matched creators <span className="count">5</span></h3><span className="link">View all 12 →</span></div>
            <div className="card-body flush">
              <div className="creator-list">
                {CREATORS.map((c, i) => (
                  <div className="creator-row" key={i}>
                    <div className={`av ${c.av}`}><span className="verified">✓</span></div>
                    <div>
                      <div className="nm">{c.nm}</div>
                      <div className="meta"><span>{c.cat}</span><span>{c.city}</span><span>{c.tags.join(' · ')}</span></div>
                    </div>
                    <span className={`role ${c.roster === 'Lead' ? 'lead' : ''}`}>{c.roster}</span>
                    <span className="fit">{c.fr}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-head"><h3><span style={{color: 'var(--accent)'}}>✦</span> AI script · VID-005</h3><div className="actions"><button className="btn" style={{fontSize: 11, padding: '4px 8px'}}>Regenerate</button></div></div>
            <div className="ai-panel">
              <div className="head">
                <div style={{fontSize: 12, color: 'var(--ink-2)'}}>Hook B · "Skeptic converts" · 22s</div>
                <div className="v-pills"><span className="v-pill">v1</span><span className="v-pill">v2</span><span className="v-pill active">v3</span></div>
              </div>
              <div className="script-lines">
                <div className="s-line"><div className="tc">00:00</div><div className="txt"><span className="hl">"Wait — your serum can't do this?"</span> Hook tested vs. 12 in beauty.</div></div>
                <div className="s-line"><div className="tc">00:03</div><div className="txt">Holds bottle to camera. <em>Close-up</em>, natural light, no caption.</div></div>
                <div className="s-line"><div className="tc">00:07</div><div className="txt">"I tried it for 14 days and my dermatologist literally—"</div></div>
                <div className="s-line"><div className="tc">00:11</div><div className="txt">B-roll: applying serum, slow drip, jump cut to skin texture.</div></div>
                <div className="s-line"><div className="tc">00:15</div><div className="txt"><span className="hl">"Here's where to get it →"</span> Punch-in CTA, 3-frame hold.</div></div>
              </div>
              <div className="ai-meter">
                <span>Hook arousal</span>
                <div className="bar"><div style={{width: '84%'}}></div></div>
                <span style={{fontFamily: 'JetBrains Mono, monospace', fontWeight: 600, color: 'var(--ink)'}}>0.84</span>
              </div>
              <div className="ai-foot"><button className="btn" style={{flex: 1, justifyContent: 'center'}}>Edit</button><button className="btn primary" style={{flex: 1, justifyContent: 'center'}}>Approve & send</button></div>
            </div>
          </div>
        </div>
      </div>

      {/* QC + payment + deliverables */}
      <div className="grid" style={{gridTemplateColumns: '1fr 1fr 1.2fr'}}>
        <div className="card">
          <div className="card-head"><h3>QC review queue <span className="count">2</span></h3><span className="link">Open queue →</span></div>
          <div className="card-body flush">
            <div className="qc-list">
              <div className="qc-row">
                <div className="qc-thumb v3"><div className="badge">VID-003</div></div>
                <div className="info">
                  <div className="t">Hook A · Texture close-up</div>
                  <div className="checks">
                    {Array(11).fill(0).map((_, i) => <div className="qc-check pass" key={i}>✓</div>)}
                    <div className="qc-check run">●</div><div className="qc-check queue">·</div><div className="qc-check queue">·</div>
                  </div>
                </div>
                <div className="score">11/14</div>
              </div>
              <div className="qc-row">
                <div className="qc-thumb v2"><div className="badge">VID-004</div></div>
                <div className="info">
                  <div className="t">Hook C · Routine demo</div>
                  <div className="checks">
                    {Array(6).fill(0).map((_, i) => <div className="qc-check pass" key={i}>✓</div>)}
                    <div className="qc-check run">●</div><div className="qc-check run">●</div>
                    {Array(6).fill(0).map((_, i) => <div className="qc-check queue" key={i}>·</div>)}
                  </div>
                </div>
                <div className="score">6/14</div>
              </div>
              <div className="qc-row" style={{borderTop: '1px solid var(--line)', paddingTop: 14}}>
                <div className="qc-thumb" style={{background: 'var(--bad-2)', display: 'grid', placeItems: 'center', color: 'var(--bad)', fontSize: 18}}>!</div>
                <div className="info"><div className="t">VID-006 · Re-shoot scheduled</div><div style={{fontSize: 11, color: 'var(--ink-3)', marginTop: 2}}>Hook arousal below threshold (0.41). New creator assigned, no charge.</div></div>
                <span className="status flagged"><span className="dot"></span>Re-shoot</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-head"><h3>Payment & escrow</h3><span className="link">Invoices →</span></div>
          <div className="summary-grid">
            <div className="sum-row"><div className="l">Campaign budget</div><div className="v big">$1,990.<small style={{fontSize: 13, color: 'var(--ink-3)'}}>00</small></div></div>
            <div className="escrow-bar">
              <div className="eb-head"><span>Escrow allocation</span><span>8 slots · $199 ea.</span></div>
              <div className="eb-track">
                <div className="done" style={{width: '37.5%'}}></div>
                <div style={{width: '25%'}}></div>
                <div style={{width: '12.5%'}}></div>
                <div className="pending" style={{width: '25%'}}></div>
              </div>
              <div className="eb-legend">
                <span><span className="swatch" style={{background: 'var(--good)'}}></span>Released · 3</span>
                <span><span className="swatch" style={{background: 'var(--accent)'}}></span>Held · 2</span>
                <span><span className="swatch" style={{background: 'var(--accent)', opacity: 0.5}}></span>Pending · 1</span>
                <span><span className="swatch" style={{background: 'var(--surface-3)'}}></span>Unallocated · 2</span>
              </div>
            </div>
            <div className="sum-row"><div className="l">Released to creators</div><div className="v" style={{color: 'var(--good)'}}>$597.00</div></div>
            <div className="sum-row"><div className="l">Held in escrow</div><div className="v">$995.00</div></div>
            <div className="sum-row"><div className="l">Next release</div><div className="v">VID-003 · on QC pass</div></div>
            <div className="sum-row"><div className="l">Method</div><div className="v">Visa •••• 4421 · Auto-renew</div></div>
            <button className="btn primary" style={{justifyContent: 'center'}}>Top up escrow</button>
          </div>
        </div>

        <div className="card">
          <div className="card-head"><h3>Final deliverables <span className="count">12</span></h3><div className="actions"><button className="btn" style={{fontSize: 11, padding: '4px 8px'}}>↓ Download all</button><button className="btn" style={{fontSize: 11, padding: '4px 8px'}}>Send to Meta</button></div></div>
          <div className="deliv-grid">
            {DELIVERABLES.map((d, i) => (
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

      {/* tracking + export row */}
      <div className="grid" style={{gridTemplateColumns: '1fr 1fr'}}>
        <TrackingCard />
        <ExportCard />
      </div>

      {/* AI inputs + activity */}
      <div className="grid" style={{gridTemplateColumns: '1fr 1.4fr'}}>
        <AIInputsCard />
        <div className="card">
          <div className="card-head"><h3>Activity</h3><span className="link">View all →</span></div>
          <div className="card-body flush">
            <div className="activity">
              {ACTIVITY.map((a, i) => (
                <div className="act-item" key={i}>
                  <div className={`act-icon ${a.ic}`}>{a.ic === 'ai' ? '✦' : a.ic === 'qc' ? '◉' : a.ic === 'creator' ? '★' : a.ic === 'pay' ? '$' : '@'}</div>
                  <div className="act-text"><b>{a.t}</b><div className="sub">{a.sub}</div></div>
                  <div className="act-time">{a.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
