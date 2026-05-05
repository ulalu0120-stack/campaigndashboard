/* Data — campaign workspace */

export const NAV = [
  {grp: "WORKSPACE", items: [
    {ic: "M2 4h12M2 8h12M2 12h12", n: "Overview"},
    {ic: "M2 3l6 4 6-4M2 3v10h12V3", n: "Campaigns", badge: 4, active: true},
    {ic: "M3 6a3 3 0 116 0 3 3 0 01-6 0zm10 1a2 2 0 110-4 2 2 0 010 4z", n: "Creators", badge: 24},
  ]},
  {grp: "PRODUCTION", items: [
    {ic: "M3 4h10v8H3z M6 7l3 1-3 1z", n: "AI Briefs"},
    {ic: "M3 3h10v10H3z M3 7h10", n: "Scripts"},
    {ic: "M2 4l5 4 5-4M2 4h10v8H2z", n: "QC Reports"},
    {ic: "M3 13l4-4 3 3 4-5", n: "Insights"},
  ]},
  {grp: "ACCOUNT", items: [
    {ic: "M2 8h12 M8 2v12", n: "Billing"},
    {ic: "M3 5h10v6H3z M3 5l5 4 5-4", n: "Inbox", badge: 3},
    {ic: "M8 2v12 M2 8h12", n: "Settings"},
  ]},
];

/* 6-stage workflow stepper (Brief → Scripts → Creators → Videos → Review → Final delivery) */
export const WORKFLOW = [
  {n:"Brief submitted", state:"done", meta:"Apr 22 · approved", num:1},
  {n:"Scripts generated", state:"done", meta:"Apr 23 · v3 locked", num:2},
  {n:"Creators matched", state:"done", meta:"Apr 24 · 8 of 8", num:3},
  {n:"Videos submitted", state:"active", meta:"5 in progress · 3 to go", num:4},
  {n:"Review", state:"active", meta:"2 in QC · 1 re-shoot", num:5},
  {n:"Final delivery", state:"queued", meta:"ETA May 15", num:6},
];

export const STAGES = [
  {n:"Brief", num:"01", stat:"Approved", state:"done"},
  {n:"Match", num:"02", stat:"8 of 8 matched", state:"done"},
  {n:"Filming", num:"03", stat:"5 in progress", state:"active"},
  {n:"QC + Edit", num:"04", stat:"2 in review", state:"active"},
  {n:"Delivery", num:"05", stat:"3 of 8 shipped", state:"queued"},
];

/* Brief status checklist (4 items, Phase 4) */
export const BRIEF_STATUS = [
  {nm:"Product details", sub:"Name, price, ingredients, claims", state:"ready"},
  {nm:"Acceptance criteria", sub:"Pass/fail rules for QC reviewer", state:"ready"},
  {nm:"CTA confirmed", sub:"\"Tap link in bio\" · approved Apr 22", state:"ready"},
  {nm:"Fallback null", sub:"What to show if AI script fails", state:"awaiting", action:"Add fallback"},
];

/* AI inputs used (transparency on what AI saw) */
export const AI_INPUTS = [
  {l:"Content mode", v:[{t:"UGC review",k:"a"},{t:"Skeptic-converts",k:"a"}]},
  {l:"Emotional payoff", v:[{t:"Confidence",k:"n"},{t:"Belonging",k:"n"}]},
  {l:"Top objections", v:[{t:"\"Will it irritate?\"",k:"w"},{t:"\"Worth $48?\"",k:"w"},{t:"Patch-test fear",k:"w"}]},
  {l:"Brand book", v:[{t:"Halo & Co. v3.2",k:"a"}]},
  {l:"AI decisions", v:[{t:"Hook A → seasonal",k:"n"},{t:"Hook B → 22s",k:"n"},{t:"CTA frame: 3-frame",k:"n"}]},
];

/* Full campaign brief (read-only Overview tab) */
export const CAMPAIGN_INFO = {
  product: {
    type: "DTC skincare · vitamin-C serum",
    platform: "TikTok · Instagram Reels",
    sample: "1 unit shipped to creator · arrival before filming",
    rights: "12-month paid + organic · global · no exclusivity",
    whitelisting: "Yes (Spark + Branded content tools)",
    desc: "Halo & Co. Glow Serum 24 — daily 12% vitamin-C serum with niacinamide. Targets uneven tone, dullness, post-acne marks. Patch-tested.",
  },
  selling: ["Visible glow in 14 days (clinical n=120)", "Vegan, fragrance-free, derm-tested", "Sub-$50 price point", "Travel-size bottle, no spill"],
  claims: {allowed: ["\"Brightens skin\"", "\"Visibly evens tone\"", "\"Hydrating\"", "\"Dermatologist-tested\""], doNotSay: ["\"Cures acne\"", "\"Anti-aging\"", "\"Medical grade\"", "\"FDA-approved\""]},
  audience: {primary: "Women 22–34, US/CA, skincare-curious, $40k+ HHI", secondary: "Men 24–35 starting routine"},
  objection: "\"Another vitamin-C serum that won't do anything.\" Hook must show real change in <10s.",
  tone: "Honest · curious · slightly skeptical-then-converted. Avoid hype. No sponsored-content tropes.",
  mustInclude: ["Bottle held to camera, 1+ second", "Verbal mention of \"24\" (the product name)", "CTA frame, 3-frame minimum"],
  mustAvoid: ["No before/after stitched comparisons", "No competitor mentions", "No \"transformation\" language", "No counters of days"],
};

export const SLOTS = [
  {id:"VID-001",thumb:"v1",t:"Hook A · The serum reveal",sub:"9:16 · 18s",creator:{av:"v1",nm:"Maya R."},script:{type:"approved",t:"v3 · approved"},status:{type:"delivered",t:"Delivered"},score:"96",badges:["qc","brand"]},
  {id:"VID-002",thumb:"v2",t:"Hook B · Before/after",sub:"9:16 · 22s",creator:{av:"v2",nm:"Sofia C."},script:{type:"approved",t:"v3 · approved"},status:{type:"delivered",t:"Delivered"},score:"94",badges:["qc","brand"]},
  {id:"VID-003",thumb:"v3",t:"Hook A · Texture close-up",sub:"9:16 · 16s",creator:{av:"v3",nm:"Jordan T."},script:{type:"approved",t:"v3 · approved"},status:{type:"qc",t:"QC · 11/14"},score:"—",badges:[]},
  {id:"VID-004",thumb:"v4",t:"Hook C · Routine demo",sub:"9:16 · 28s",creator:{av:"v4",nm:"Leah M."},script:{type:"approved",t:"v3 · approved"},status:{type:"editing",t:"Editing"},score:"—",badges:[]},
  {id:"VID-005",thumb:"v5",t:"Hook B · Skeptic-converts",sub:"9:16 · 20s",creator:{av:"v5",nm:"Nina P."},script:{type:"ai",t:"v2 · AI draft"},status:{type:"filming",t:"Filming · day 2"},score:"—",badges:[]},
  {id:"VID-006",thumb:"v6",t:"Hook A · Morning shelfie",sub:"9:16 · 18s",creator:{av:"v3",nm:"Chris L."},script:{type:"draft",t:"v2 · pending you"},status:{type:"flagged",t:"Re-shoot"},score:"—",badges:[]},
  {id:"VID-007",thumb:"empty",t:"Hook D · UGC review (open)",sub:"9:16 · ~20s",creator:null,script:{type:"ai",t:"v1 · AI draft"},status:{type:"matching",t:"Matching · 12 picks"},score:"—",badges:[]},
  {id:"VID-008",thumb:"empty",t:"Hook D · UGC review (open)",sub:"9:16 · ~20s",creator:null,script:{type:"ai",t:"v1 · AI draft"},status:{type:"matching",t:"Matching · 12 picks"},score:"—",badges:[]},
];

export const CREATORS = [
  {av:"v1",nm:"Maya R.",cat:"Skincare",city:"NYC",fr:"94",roster:"Lead",tags:["TikTok","Reels"]},
  {av:"v2",nm:"Sofia C.",cat:"Beauty",city:"LA",fr:"91",roster:"Roster",tags:["Reels","Shorts"]},
  {av:"v3",nm:"Jordan T.",cat:"Wellness",city:"ATL",fr:"88",roster:"New",tags:["TikTok"]},
  {av:"v4",nm:"Leah M.",cat:"Lifestyle",city:"CHI",fr:"86",roster:"Roster",tags:["TikTok","Reels"]},
  {av:"v1",nm:"Nina P.",cat:"Skincare",city:"MIA",fr:"83",roster:"New",tags:["Reels"]},
];

/* Candidates (Matching tab — full pool with strengths) */
export const CANDIDATES = [
  {av:"v1",nm:"Maya R.",meta:"Skincare · NYC · 142k followers",fr:"94",strengths:[{t:"Strong skincare niche",g:"good"},{t:"3.8% engagement",g:"good"},{t:"Verified",g:"good"}]},
  {av:"v2",nm:"Sofia C.",meta:"Beauty · LA · 89k followers",fr:"91",strengths:[{t:"Worked with 2 derm brands",g:"good"},{t:"Posts 4x/wk",g:"good"},{t:"Hispanic audience 35%",g:"warn"}]},
  {av:"v3",nm:"Jordan T.",meta:"Wellness · ATL · 56k followers",fr:"88",strengths:[{t:"High completion rate",g:"good"},{t:"Authentic POV style",g:"good"},{t:"New to ULAMAX",g:"warn"}]},
  {av:"v4",nm:"Leah M.",meta:"Lifestyle · CHI · 210k followers",fr:"86",strengths:[{t:"High reach",g:"good"},{t:"Lower niche fit",g:"warn"}]},
  {av:"v5",nm:"Nina P.",meta:"Skincare · MIA · 38k followers",fr:"83",strengths:[{t:"Bilingual (EN/ES)",g:"good"},{t:"Smaller reach",g:"warn"}]},
];

/* Matching status (per slot — invitation tracking) */
export const MATCH_STATUS = [
  {av:"v1",nm:"Maya R.",sub:"VID-001",stat:"accepted",ts:"2h ago"},
  {av:"v2",nm:"Sofia C.",sub:"VID-002",stat:"accepted",ts:"4h ago"},
  {av:"v3",nm:"Jordan T.",sub:"VID-003",stat:"accepted",ts:"5h ago"},
  {av:"v4",nm:"Leah M.",sub:"VID-004",stat:"accepted",ts:"yesterday"},
  {av:"v5",nm:"Nina P.",sub:"VID-005",stat:"viewing",ts:"12m ago"},
  {av:"v3",nm:"Casey D.",sub:"VID-007",stat:"sent",ts:"22m ago"},
  {av:"v2",nm:"Tara L.",sub:"VID-007",stat:"sent",ts:"22m ago"},
  {av:"v1",nm:"Robin O.",sub:"VID-008",stat:"declined",ts:"1h ago"},
];

export const DELIVERABLES = [
  {thumb:"v1",ratio:"9:16",nm:"VID-001 · Maya R.",meta:"Final · 18s · MP4"},
  {thumb:"v1",ratio:"1:1",nm:"VID-001 · Maya R.",meta:"Final · 18s · MP4"},
  {thumb:"v1",ratio:"4:5",nm:"VID-001 · Maya R.",meta:"Final · 18s · MP4"},
  {thumb:"v2",ratio:"9:16",nm:"VID-002 · Sofia C.",meta:"Final · 22s · MP4"},
];

/* Export history (past ZIP exports) */
export const EXPORTS = [
  {nm:"Glow24_Batch3_FullPack.zip",meta:"6 slots · brief PDF · May 4, 11:32 AM",size:"412 MB"},
  {nm:"Glow24_Batch2_FullPack.zip",meta:"4 slots · brief PDF · Apr 28, 9:14 AM",size:"288 MB"},
  {nm:"Glow24_Batch1_FullPack.zip",meta:"2 slots · brief PDF · Apr 24, 6:05 PM",size:"148 MB"},
];

/* Billing breakdown */
export const BILLING = {
  status: "paid_in_full",
  total: "$1,990.00",
  lines: [
    {nm:"Glow Serum 24 launch · Pro pack", qty:"1 × $1,592", amt:"$1,592.00"},
    {nm:"8 video slots · UGC creator pool", qty:"8 × $199", amt:"included"},
    {nm:"Whitelisting (Meta + TikTok)", qty:"1 × $149", amt:"$149.00"},
    {nm:"Extended rights (12 mo)", qty:"included", amt:"$0.00"},
    {nm:"Platform fee (15%)", qty:"on $1,592", amt:"$249.00"},
  ],
};

/* Brand tracking — attribution */
export const TRACKING = {
  promo: "GLOW24",
  bookingLink: "halo.co/r/glow24",
  bookings: "412",
  orders: "287",
  gmv: "$13,480",
  uplift: "+38%",
  events: [
    {l:"Promo `GLOW24` redemptions", v:"412", delta:"+18% vs avg"},
    {l:"Direct attributed orders", v:"287", delta:"$48 AOV"},
    {l:"Attributed GMV (28d)", v:"$13,480", delta:"+$5.6k vs control"},
    {l:"Attributable to creator UGC", v:"~74%", delta:"of orders"},
  ],
};

export const ACTIVITY = [
  {ic:"qc",t:"QC pass complete",sub:"VID-003 — 11 of 14 checks passed. Color grade in queue.",time:"4m"},
  {ic:"ai",t:"AI generated 3 hook variants",sub:"VID-007, VID-008 — Hook D drafts ready for review.",time:"22m"},
  {ic:"creator",t:"Maya R. uploaded raw footage",sub:"VID-001 — 4 takes, 1.2 GB. Routing to QC.",time:"1h"},
  {ic:"pay",t:"Escrow released",sub:"$199 paid to Sofia C. for VID-002 (delivered).",time:"3h"},
  {ic:"user",t:"You approved Script v3",sub:"VID-001 through VID-006 — locked for filming.",time:"yesterday"},
];
