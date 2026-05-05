import {NAV} from '../data.js';
import {Ico} from './Icon.jsx';

export function Sidebar() {
  return (
    <aside className="side">
      <div className="brand">
        <div className="brand-mark">U</div>
        <div className="brand-name">ulamax<span className="star">✦</span></div>
      </div>
      <div className="workspace">
        <div className="ws-logo"></div>
        <div className="ws-meta">
          <div className="ws-name">Halo & Co.</div>
          <div className="ws-sub">Brand workspace</div>
        </div>
        <span className="ws-chev">⌄</span>
      </div>
      {NAV.map((g, i) => (
        <div className="nav-group" key={i}>
          <div className="nav-label">{g.grp}</div>
          {g.items.map((it, j) => (
            <div className={`nav-item ${it.active ? 'active' : ''}`} key={j}>
              <Ico d={it.ic} />
              <span>{it.n}</span>
              {it.badge && <span className="badge">{it.badge}</span>}
            </div>
          ))}
        </div>
      ))}
      <div className="side-foot">
        <div className="avatar"></div>
        <div>
          <div className="name">Eli Park</div>
          <div className="email">eli@haloandco.com</div>
        </div>
      </div>
    </aside>
  );
}
