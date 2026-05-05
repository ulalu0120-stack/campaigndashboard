# ULAMAX — Campaign Workspace

Brand campaign workspace for ULAMAX, a UGC production platform. Single-page brand-operator workspace covering: brief, production, matching, scripts, QC, deliverables, and billing.

Implemented from the v2 design (see `dashboard/HANDOFF.md` in the original design bundle for the full spec).

## Stack

- **Vite** (build / dev server)
- **React 19**
- **Custom CSS** (`src/styles/dashboard.css` + `dashboard-v2.css`) — pastel-lavender token system, no Tailwind, no UI libraries
- **Inter** + **JetBrains Mono** (Google Fonts)

## Run locally

```bash
npm install
npm run dev      # dev server on http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview production build
```

## Structure

```
src/
├── main.jsx                    # entry — mounts App + imports global CSS
├── App.jsx                     # tab routing (Overview / Production / Matching / Scripts / QC / Deliverables / Billing)
├── data.js                     # mock data — slots, creators, billing, tracking, AI inputs, etc.
├── styles/
│   ├── dashboard.css           # base tokens + chrome
│   └── dashboard-v2.css        # v2 additions (workflow stepper, brief checklist, AI inputs, tracking, export, modals)
└── components/
    ├── Icon.jsx                # SVG icon primitive
    ├── Sidebar.jsx             # left rail nav + workspace switcher
    ├── ProductionBody.jsx      # main Production tab body
    ├── Cards.jsx               # reusable cards (WorkflowStepper, BriefStatusCard, AIInputsCard, etc.)
    └── Modals.jsx              # RevisionModal + UsageRightsModal
```

## Design system

- **Background:** white
- **Accent:** pastel lavender (see `--accent` token in `dashboard.css`)
- **Status colors:** `--good` (emerald), `--warn` (amber), `--bad` (rose), all desaturated
- **No shadows** — borders + tints only
- **14-px card radius** throughout
- **Type:** Inter for UI, JetBrains Mono for numbers/IDs

## Tabs

1. **Overview** — full campaign brief (read-only), checklist, AI inputs, billing summary
2. **Production** — main work surface: progress strip, 6-stage workflow, slots table, matched creators, AI script editor, QC queue, escrow, deliverables, tracking, export, activity feed, re-confirm pricing banner with 30 s TTL
3. **Matching** — invitation status (per-slot) + candidate pool with strengths
4. **Scripts** — placeholder for full per-slot script history
5. **QC** — placeholder for 14-check QC breakdown
6. **Deliverables** — full deliverables grid + ZIP export card with history
7. **Billing** — billing summary + brand tracking attribution

## Modals

- **Revision request** — reason picker (audio / clarity / lighting / other) + comments + "no charge" disclaimer
- **Usage rights** — type (paid / affiliate / both) × duration (12 / 24 / perpetual) with creator-badge preview
