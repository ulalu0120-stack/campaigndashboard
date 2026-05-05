import React from 'react';

export function RevisionModal({slot, onClose}) {
  const [reason, setReason] = React.useState("audio");
  const reasons = [
    {k: "audio", l: "Audio quality", s: "Background noise, mic levels, mumbling"},
    {k: "clarity", l: "Clarity / pacing", s: "Hook unclear, too fast, off-script"},
    {k: "lighting", l: "Lighting / framing", s: "Underexposed, off-center, wrong format"},
    {k: "other", l: "Other", s: "Tag in comment for QC reviewer"},
  ];
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head"><h3>Request revision · {slot}</h3><div className="x" onClick={onClose}>×</div></div>
        <div className="modal-body">
          <div className="field"><label>Reason</label>
            <div className="radio-grid">
              {reasons.map(r => (
                <div className={`radio-tile ${reason === r.k ? 'selected' : ''}`} key={r.k} onClick={() => setReason(r.k)}>
                  <div className="dot"></div>
                  <div><div className="l">{r.l}</div><div className="s">{r.s}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div className="field"><label>Comments to creator</label>
            <textarea className="textarea" placeholder="Be specific — timecodes, what to redo, anything to keep."></textarea>
          </div>
          <div style={{fontSize: 11, color: 'var(--ink-3)', background: 'var(--surface-2)', padding: '10px 12px', borderRadius: 8}}>
            <b style={{color: 'var(--ink-2)'}}>No charge.</b> Revisions are included for 7 days post-delivery. Creator gets 48h to re-shoot.
          </div>
        </div>
        <div className="modal-foot">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn primary">Send revision request</button>
        </div>
      </div>
    </div>
  );
}

export function UsageRightsModal({onClose}) {
  const [type, setType] = React.useState("both");
  const [duration, setDuration] = React.useState("12mo");
  const types = [
    {k: "paid", l: "Paid ads only", s: "Run as Meta/TikTok ad creative", price: "+$0"},
    {k: "affiliate", l: "Affiliate / organic", s: "Creator's own feed + your reposts", price: "+$0"},
    {k: "both", l: "Paid + affiliate", s: "Full multi-channel rights", price: "+$0"},
  ];
  const durations = [
    {k: "12mo", l: "12 months", p: ""},
    {k: "24mo", l: "24 months", p: "+$199"},
    {k: "perpetual", l: "Perpetual", p: "+$499"},
  ];
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head"><h3>Usage rights</h3><div className="x" onClick={onClose}>×</div></div>
        <div className="modal-body">
          <div className="field"><label>Rights type</label>
            {types.map(t => (
              <div className={`rights-tile ${type === t.k ? 'selected' : ''}`} key={t.k} onClick={() => setType(t.k)}>
                <div className="icon">{t.k === 'paid' ? '$' : t.k === 'affiliate' ? '↗' : '⊕'}</div>
                <div className="body">
                  <div className="t">{t.l}<span className="price">{t.price}</span></div>
                  <div className="s">{t.s}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="field"><label>Duration</label>
            <div className="seg-control">
              {durations.map(d => (
                <div className={`seg ${duration === d.k ? 'active' : ''}`} key={d.k} onClick={() => setDuration(d.k)}>
                  {d.l} {d.p && <span style={{fontFamily: 'JetBrains Mono, monospace', fontSize: 10, opacity: 0.6, marginLeft: 4}}>{d.p}</span>}
                </div>
              ))}
            </div>
          </div>
          <div style={{fontSize: 11, background: 'var(--accent-3)', padding: '10px 12px', borderRadius: 8, color: 'var(--accent)'}}>
            <b>Creator badge:</b> Selected creators see "{type === 'both' ? 'Paid + Affiliate' : type === 'paid' ? 'Paid' : 'Affiliate'} · {duration === 'perpetual' ? 'Perpetual' : duration === '24mo' ? '24 mo' : '12 mo'}" on their invitation.
          </div>
        </div>
        <div className="modal-foot">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn primary">Apply to all slots</button>
        </div>
      </div>
    </div>
  );
}
