import { useState, useEffect, useRef, useCallback, createContext, useContext } from "react";
import { ResponsiveContainer, ComposedChart, Area, Line, BarChart as RBarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, LabelList } from "recharts";

/* ═══════════════════════════════════════════════════════════════════════════
   GINJA AI · UX SANDBOX v2
   Multi-tenant Health Insurance OS · System Map modules
   ─────────────────────────────────────────────────────────────────────────
   Format: REGISTRY of portals → flows → states × variants
   Design system: Ginja.Ai v2 (Geist · Green primary · Warm canvas)
   ═══════════════════════════════════════════════════════════════════════ */

/* ── v2 CSS injection ── */
const GinjaV2Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;1,400&display=swap');

    *, *::before, *::after { box-sizing: border-box; }

    .sb-root {
      /* ── Brand ramps ── */
      --green-50:#E0F6EA; --green-100:#B2E7CA; --green-200:#80D8A8; --green-300:#4CC884;
      --green-400:#29BD6C; --green-500:#00B050; --green-600:#009E48; --green-700:#00893E;
      --green-800:#007836; --green-900:#005D2A;
      --orange-50:#FEEBE3; --orange-100:#FCCEBA; --orange-200:#FAAC8C; --orange-300:#F78C5D;
      --orange-400:#F6743D; --orange-500:#F45A18; --orange-600:#DC5116; --orange-700:#BE4613;
      --teal-50:#E0F6FA; --teal-100:#B1E9F1; --teal-200:#7EDBE8; --teal-300:#4BCCDE;
      --teal-400:#24C1D6; --teal-500:#00B6CF; --teal-600:#00A7BD; --teal-700:#0092A3;
      --teal-800:#007E8B; --teal-900:#005B60;
      --neutral-50:#F4F5F5; --neutral-100:#E5E6E6; --neutral-200:#CACBCB; --neutral-300:#ACADAD;
      --neutral-400:#909293; --neutral-500:#6E7071; --neutral-600:#4F5152; --neutral-700:#313233;
      --neutral-800:#222324; --neutral-900:#171819;
      --aqua-50:#E7F0F4; --aqua-100:#C9D9DE; --aqua-200:#AABFC6; --aqua-300:#89A6AF;
      --aqua-400:#70929C; --aqua-500:#577F8B; --aqua-600:#4C707A; --aqua-700:#3D5B64;
      --aqua-800:#304850; --aqua-900:#203339;
      --accent-50:#E2F2FF; --accent-700:#276EF1;
      --destructive-700:#CC1D33; --destructive-50:#FDEAEE;
      --warning-700:#B45309; --warning-50:#FFFBEB;

      /* ── EC semantic layer (v2 — Green primary) ── */
      --ec-primary:#00B050; --ec-primary-hover:#009E48; --ec-primary-press:#00893E;
      --ec-primary-foreground:#FFFFFF;
      --ec-secondary:#E0F6FA; --ec-secondary-foreground:#161513;
      --ec-link:#00893E;
      --ec-accent:#F45A18; --ec-accent-hover:#DC5116; --ec-accent-foreground:#FFFFFF;
      --ec-destructive:#CC1D33; --ec-destructive-foreground:#FFFFFF;
      --ec-muted:#F2F0EB; --ec-border:#E5E2DA;

      /* ── Semantic surface / content / border ── */
      --bg-page:#FAF9F6; --bg-surface:#FFFFFF; --bg-sunken:#F2F0EB; --bg-inverse:#171819; --shell-bg:#FDFDFD; --shell-border:#E5E6E6; --content-bg:#FDFDFD;
      --content-strong:#203339; --content-base:#304850; --content-muted:#4C707A;
      --content-faint:#70929C; --content-onInverse:#FFFFFF;
      --border-subtle:#E5E2DA; --border-base:#CACBCB; --border-focus:#00B050;

      /* ── Status badge palette (v2) ── */
      --ec-status-success-bg:#D1F4DE; --ec-status-success-fg:#1F7344;
      --ec-status-warning-bg:#FFE9D6; --ec-status-warning-fg:#A65A11;
      --ec-status-info-bg:#DBEAFE;    --ec-status-info-fg:#1E40AF;
      --ec-status-progress-bg:#FBDDE8; --ec-status-progress-fg:#B83A78;
      --ec-status-neutral-bg:#F3F4F6; --ec-status-neutral-fg:#374151;
      --ec-status-open-bg:#E0F6FA;    --ec-status-open-fg:#005B60;

      /* ── Typography ── */
      /* Geist is the product-UI typeface for ALL portal modules (body + headings). */
      --font-body:'Geist',-apple-system,BlinkMacSystemFont,sans-serif;
      /* Instrument Serif is reserved for marketing / public-facing sites ONLY — not used in portal modules. */
      --font-display:'Instrument Serif','Times New Roman',serif;
      --font-mono:'JetBrains Mono','SF Mono',ui-monospace,monospace;

      /* ── Spacing / Radius / Elevation / Motion ── */
      --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px;
      --space-5:20px; --space-6:24px; --space-8:32px;
      --radius-sm:3px; --radius-md:6px; --radius-lg:10px; --radius-xl:14px; --radius-full:999px;
      --elev-1:0 1px 2px rgba(0,0,0,0.06),0 1px 1px rgba(0,0,0,0.04);
      --elev-2:0 2px 6px rgba(0,0,0,0.08),0 1px 2px rgba(0,0,0,0.05);
      --elev-3:0 6px 16px rgba(0,0,0,0.10),0 2px 4px rgba(0,0,0,0.06);
      --motion-fast:120ms; --motion-base:200ms;
      --ease-standard:cubic-bezier(0.2,0,0,1); --ease-decelerate:cubic-bezier(0,0,0.2,1);

      font-family:var(--font-body);
      background:var(--bg-page);
      color:var(--content-base);
      font-size:14px;
      line-height:1.5;
      -webkit-font-smoothing:antialiased;
      min-height:100vh;
    }

    /* Dark mode */
    .sb-root[data-theme="dark"] {
      --bg-page:#0D1A0F; --bg-surface:#122016; --bg-sunken:#0A150C; --shell-bg:#0A150C; --shell-border:#1F3A28; --content-bg:#122016;
      --bg-inverse:#E0F6EA;
      --content-strong:#E0F6EA; --content-base:#B2E7CA; --content-muted:#4CC884;
      --content-faint:#00893E; --content-onInverse:#122016;
      --border-subtle:#1A3020; --border-base:#1F3A28; --border-focus:#00B050;
      --ec-primary:#00B050; --ec-primary-foreground:#FFFFFF;
      --ec-muted:#1A3020; --ec-border:#1F3A28; --ec-secondary:#0D2A18;
      --ec-card:#122016; --bg-surface:#122016;
      --ec-status-success-bg:#052e16; --ec-status-success-fg:#4CC884;
      --ec-status-warning-bg:#451a03; --ec-status-warning-fg:#FBBF24;
      --ec-status-info-bg:#1e3a5f; --ec-status-info-fg:#60a5fa;
      --ec-status-progress-bg:#3b0764; --ec-status-progress-fg:#e879f9;
      --ec-status-neutral-bg:#1f2937; --ec-status-neutral-fg:#9ca3af;
    }

    @keyframes spin { to { transform:rotate(360deg); } }
    @keyframes fadeIn { from { opacity:0; transform:translateY(3px); } to { opacity:1; transform:translateY(0); } }
    @keyframes slideInRight { from { transform:translateX(100%); } to { transform:translateX(0); } }

    .sb-root *:focus-visible { outline:2px solid var(--border-focus); outline-offset:2px; }
    .sb-root ::-webkit-scrollbar { width:6px; height:6px; }
    .sb-root ::-webkit-scrollbar-thumb { background:var(--border-base); border-radius:99px; }

    /* Nav-item — exact from Ginja.Ai Studio product sidebar (DS navigation) */
    .nav-item {
      display:flex; align-items:center; gap:10px; padding:8px 12px; position:relative;
      border-radius:var(--radius-md); font-size:14px; color:#111827;
      cursor:pointer; transition:background var(--motion-fast) var(--ease-standard), color var(--motion-fast) var(--ease-standard);
      border:none; width:100%; text-align:left; background:transparent;
      font-family:inherit; font-weight:500; letter-spacing:-0.01em; white-space:nowrap;
    }
    .nav-item:hover { background:#F3F4F6; }
    .nav-item.active { background:var(--green-50); color:var(--green-900); font-weight:600; }
    .nav-section-label {
      font-family:var(--font-body); font-size:11.5px; font-weight:600;
      letter-spacing:0.04em; color:#71717A; text-transform:uppercase;
      padding:16px 12px 6px; user-select:none;
    }
    /* DS Sidebar · dark tone (neutral-900 surface, white-alpha items, translucent active) */
    .app-sidebar.is-dark .nav-item { color:rgba(255,255,255,0.85); }
    .app-sidebar.is-dark .nav-item:hover { background:rgba(255,255,255,0.05); color:#fff; }
    .app-sidebar.is-dark .nav-item.active { background:rgba(255,255,255,0.10); color:#fff; }
    .app-sidebar.is-dark .nav-section-label { color:rgba(255,255,255,0.35); }
    .sb-ws { transition:background var(--motion-fast) var(--ease-standard); }
    .sb-ws:hover { background:var(--neutral-50); }
    .app-sidebar.is-dark .sb-ws:hover { background:rgba(255,255,255,0.05); }
    .nav-tip {
      position:absolute; left:calc(100% + 10px); top:50%; transform:translateY(-50%);
      background:var(--neutral-900); color:#fff; font-size:12px; font-weight:500;
      padding:5px 9px; border-radius:var(--radius-sm); white-space:nowrap;
      box-shadow:var(--elev-2); opacity:0; pointer-events:none; transition:opacity 100ms var(--ease-standard); z-index:100;
    }
    .nav-item:hover > .nav-tip { opacity:1; }

    /* Card */
    .sb-card {
      background:var(--bg-surface); border:1px solid var(--border-subtle);
      border-radius:var(--radius-lg); padding:20px; box-shadow:var(--elev-1);
    }
    .sb-card.is-outlined { box-shadow:none; }
    .sb-card.is-flat { box-shadow:none; border-color:transparent; background:var(--ec-muted); }
    .sb-card.is-interactive { cursor:pointer; transition:box-shadow var(--motion-fast) var(--ease-standard), border-color var(--motion-fast) var(--ease-standard); }
    .sb-card.is-interactive:hover { box-shadow:var(--elev-2); border-color:var(--ec-border); }
    .sb-card.is-interactive:focus-visible { outline:none; box-shadow:0 0 0 3px var(--ec-secondary); border-color:var(--ec-primary); }

    /* Table — DS .ginja-table: aqua-50 header, sentence-case 13px/500, 1px borders */
    .sb-table { border-collapse:separate; border-spacing:0; width:100%; background:var(--bg-surface); font-family:var(--font-body); }
    .sb-table th {
      padding:12px 16px; text-align:left; font-size:11px; font-weight:600;
      letter-spacing:0.07em; text-transform:uppercase; color:var(--content-muted);
      background:var(--neutral-50); border-bottom:1px solid var(--border-subtle); white-space:nowrap;
    }
    .sb-table th.is-sorted { color:var(--content-strong); }
    .sb-table th.is-sortable { cursor:pointer; user-select:none; }
    .sb-table td { padding:12px 16px; font-size:13.5px; color:var(--content-strong); border-bottom:1px solid var(--border-subtle); vertical-align:middle; }
    .sb-table tr:hover td { background:var(--neutral-50); }
    .sb-table tr:last-child td { border-bottom:none; }
    [data-theme="dark"] .sb-table th { background:var(--ec-muted); }

    /* Input — DS field: 36px, 0 12px, primary focus border + ec-secondary ring */
    .sb-input {
      width:100%; height:36px; padding:0 12px; border:1px solid var(--ec-border);
      border-radius:var(--radius-md); font-family:var(--font-body); font-size:13px;
      color:var(--content-strong); background:var(--bg-surface); box-sizing:border-box;
      transition:border-color 120ms, box-shadow 120ms; outline:none;
    }
    textarea.sb-input { height:auto; padding:9px 12px; }
    .sb-input:focus { border-color:var(--ec-primary); box-shadow:0 0 0 3px var(--ec-secondary); }
    .sb-select {
      width:100%; height:36px; padding:0 34px 0 12px; border:1px solid var(--ec-border);
      border-radius:var(--radius-md); font-family:var(--font-body); font-size:13px;
      color:var(--content-strong); background:var(--bg-surface); box-sizing:border-box;
      appearance:none; -webkit-appearance:none; cursor:pointer; outline:none;
      transition:border-color 120ms, box-shadow 120ms;
    }
    .sb-select.sm { height:32px; font-size:12.5px; padding:0 30px 0 10px; }
    .sb-select:focus { border-color:var(--ec-primary); box-shadow:0 0 0 3px var(--ec-secondary); }
    .sb-check:focus-visible, .sb-radio:focus-visible { outline:none; box-shadow:0 0 0 3px var(--ec-secondary); }
    .ginja-focus:focus-visible { outline:none; box-shadow:0 0 0 3px var(--ec-secondary); }
    .sb-input::placeholder { color:var(--content-faint); }
    .sb-label { font-size:13px; font-weight:500; color:var(--content-base); margin-bottom:5px; display:block; font-family:var(--font-body); }
  `}</style>
);

/* ═══════════════════════════════════════════════════════════════════════════
   ICON SET — lucide paths extracted verbatim from the Ginja.Ai DS bundle
   ═══════════════════════════════════════════════════════════════════════ */
/* Module sidebar tone (DS Sidebar): "dark" (neutral-900 chrome) | "light" */
const SIDEBAR_TONE = "light";

const ICON_PATHS = {
  ArrowUpRight: `<line x1="7" y1="7" x2="17" y2="17"/><polyline points="7 17 17 17 17 7"/>`,
  ChevronUp: `<path d="m18 15-6-6-6 6"/>`,
  ChevronsUpDown: `<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>`,
  PanelLeft: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>`,
  PanelLeftClose: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>`,
  PanelLeftOpen: `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>`,
  ArrowDownLeft: `<line x1="17" y1="7" x2="7" y2="17"/><polyline points="17 17 7 17 7 7"/>`,
  Play: `<polygon points="5 3 19 12 5 21 5 3"/>`,
  RefreshCw: `<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>`,
  Calculator: `<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>`,
  BookOpen: `<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>`,
  Umbrella: `<path d="M22 12a10.06 10.06 0 0 0-20 0Z"/><path d="M12 12v8a2 2 0 0 0 4 0"/><path d="M12 2v1"/>`,
  ShieldCheck: `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>`,
  LayoutDashboard: `<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>`,
  FileText: `<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/>`,
  FileCheck: `<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/>`,
  ClipboardList: `<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>`,
  Activity: `<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>`,
  Wallet: `<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>`,
  Receipt: `<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v1.25m0-10V10"/>`,
  Shield: `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>`,
  Bell: `<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>`,
  User: `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
  Users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
  Search: `<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>`,
  Plus: `<path d="M12 5v14"/><path d="M5 12h14"/>`,
  Check: `<polyline points="20 6 9 17 4 12"/>`,
  CheckCircle: `<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>`,
  AlertCircle: `<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>`,
  Upload: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>`,
  Download: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>`,
  CreditCard: `<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>`,
  TrendingUp: `<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>`,
  TrendingDown: `<polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/>`,
  Home: `<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`,
  ChevronRight: `<polyline points="9 18 15 12 9 6"/>`,
  ChevronDown: `<polyline points="6 9 12 15 18 9"/>`,
  Calendar: `<rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>`,
  Clock: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
  BarChart3: `<path d="M3 3v18h18"/><path d="M7 16V8"/><path d="M11 16V13"/><path d="M15 16V10"/><path d="M19 16V8"/>`,
  DollarSign: `<line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>`,
  Coins: `<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>`,
  Inbox: `<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>`,
  Settings: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>`,
  SlidersHorizontal: `<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>`,
  UserPlus: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>`,
  UserCheck: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>`,
  Package: `<path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>`,
  Layers: `<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>`,
  Share2: `<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>`,
  MessageSquare: `<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`,
  Megaphone: `<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>`,
  PiggyBank: `<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/>`,
  Banknote: `<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>`,
  X: `<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`,
  ArrowLeft: `<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>`,
  Stethoscope: `<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>`,
  Briefcase: `<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>`,
};

function Icon({ name, size=16, color="currentColor", strokeWidth=1.8 }) {
  const path = ICON_PATHS[name];
  if (!path) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink:0, display:"block" }}
      dangerouslySetInnerHTML={{ __html: path }} />
  );
}

/* Authentic Ginja.Ai wordmark (extracted verbatim from the DS · viewBox 0 0 413 108) */
const GINJA_LOGO_PATHS = [
  { d:"M364 14.736C364 13.2049 364.533 11.9068 365.598 10.8418C366.729 9.77668 368.027 9.24414 369.492 9.24414C371.023 9.24414 372.321 9.77668 373.386 10.8418C374.451 11.9068 374.984 13.2049 374.984 14.736C374.984 16.2005 374.451 17.4985 373.386 18.6302C372.321 19.6953 371.023 20.2278 369.492 20.2278C368.027 20.2278 366.729 19.6953 365.598 18.6302C364.533 17.4985 364 16.2005 364 14.736ZM365.498 33.7077H373.486V79.6393H365.498V33.7077Z", fill:"#00B050" },
  { d:"M315.896 58.4219C315.212 58.4219 314.73 57.7498 314.949 57.1015L316.975 51.1134C317.112 50.7072 317.493 50.4338 317.922 50.4338H332.115C332.546 50.4338 332.929 50.7105 333.064 51.1202L335.042 57.1083C335.256 57.7554 334.774 58.4219 334.093 58.4219H315.896ZM325.029 25.2713L313.246 53.03L312.447 54.8273L302.321 78.7801C302.164 79.1502 301.802 79.3907 301.4 79.3907H294.047C293.341 79.3907 292.84 78.7248 293.101 78.069C297.03 68.169 321.834 6 325.029 6C328.224 6 353.027 68.169 356.957 78.069C357.217 78.7248 356.716 79.3907 356.01 79.3907H348.656C348.255 79.3907 347.893 79.151 347.736 78.7819L337.81 55.4264L337.011 53.4294L325.029 25.2713Z", fill:"#00B050" },
  { d:"M225.153 65.2112C225.153 66.942 225.552 68.4397 226.351 69.7045C227.216 70.9693 228.381 71.9345 229.846 72.6002C231.377 73.1993 233.107 73.4989 235.038 73.4989C237.501 73.4989 239.698 72.9996 241.628 72.0011C243.625 71.0026 245.189 69.6047 246.321 67.8073C247.519 65.9434 248.118 63.8133 248.118 61.4169L249.716 67.4079C249.716 70.3369 248.817 72.7666 247.02 74.6971C245.289 76.6275 243.126 78.0587 240.53 78.9907C238 79.9226 235.471 80.3886 232.941 80.3886C230.145 80.3886 227.516 79.8228 225.053 78.6911C222.656 77.4929 220.726 75.7954 219.261 73.5987C217.797 71.402 217.065 68.7393 217.065 65.6106C217.065 61.1506 218.629 57.5892 221.758 54.9265C224.953 52.1972 229.38 50.8326 235.038 50.8326C238.366 50.8326 241.129 51.232 243.326 52.0308C245.589 52.7631 247.386 53.6284 248.718 54.627C250.049 55.5589 250.948 56.3244 251.414 56.9235V61.6166C249.084 60.0189 246.687 58.8873 244.224 58.2216C241.761 57.4894 239.132 57.1232 236.336 57.1232C233.74 57.1232 231.61 57.4561 229.946 58.1218C228.348 58.7874 227.15 59.7194 226.351 60.9176C225.552 62.1158 225.153 63.547 225.153 65.2112ZM223.954 44.0427L220.06 38.1515C221.791 36.8867 224.154 35.6219 227.15 34.3571C230.212 33.0924 233.873 32.46 238.133 32.46C241.728 32.46 244.857 33.0258 247.519 34.1574C250.249 35.2225 252.346 36.7869 253.81 38.8505C255.341 40.914 256.107 43.4436 256.107 46.4392V79.3901H248.118V47.5375C248.118 45.9399 247.852 44.6418 247.32 43.6433C246.787 42.5782 246.022 41.7461 245.023 41.147C244.091 40.5479 242.993 40.1152 241.728 39.849C240.463 39.5827 239.132 39.4496 237.734 39.4496C235.471 39.4496 233.407 39.7158 231.543 40.2484C229.746 40.7809 228.215 41.4133 226.95 42.1455C225.685 42.8778 224.687 43.5102 223.954 44.0427Z", fill:"#00B050" },
  { d:"M273.613 56.4247C273.613 55.0431 274.082 53.8813 275.021 52.9393C276.019 51.9345 277.104 51.4321 278.278 51.4321C279.334 51.4321 280.331 51.9345 281.27 52.9393C282.267 53.8813 282.766 55.0431 282.766 56.4247C282.766 57.9319 282.267 59.1565 281.27 60.0985C280.331 60.9777 279.334 61.4173 278.278 61.4173C277.104 61.4173 276.019 60.9777 275.021 60.0985C274.082 59.1565 273.613 57.9319 273.613 56.4247Z", fill:"#909293" },
  { d:"M195.297 14.4882C195.297 12.9571 195.829 11.6923 196.894 10.6938C197.96 9.62873 199.224 9.09619 200.689 9.09619C202.22 9.09619 203.485 9.62873 204.483 10.6938C205.548 11.6923 206.081 12.9571 206.081 14.4882C206.081 15.9527 205.548 17.2174 204.483 18.2825C203.485 19.3476 202.22 19.8801 200.689 19.8801C199.224 19.8801 197.96 19.3476 196.894 18.2825C195.829 17.2174 195.297 15.9527 195.297 14.4882ZM187.409 90.7746C187.941 91.5734 188.607 92.2058 189.406 92.6718C190.271 93.1377 191.236 93.3707 192.301 93.3707C193.433 93.3707 194.332 93.0712 194.997 92.4721C195.73 91.873 196.262 90.9077 196.595 89.5764C196.928 88.245 197.094 86.5143 197.094 84.3841V33.4599H205.082V85.3826C205.082 88.711 204.55 91.5734 203.485 93.9698C202.486 96.3663 200.988 98.1969 198.991 99.4617C196.994 100.726 194.598 101.359 191.802 101.359C190.471 101.359 189.272 101.192 188.207 100.86C187.142 100.593 186.177 100.161 185.312 99.5615C184.446 98.9624 183.681 98.2302 183.015 97.3648L187.409 90.7746Z", fill:"#00B050" },
  { d:"M173.59 51.4317C173.59 47.6374 172.758 44.775 171.093 42.8445C169.429 40.914 167 39.9488 163.804 39.9488C161.474 39.9488 159.411 40.4481 157.613 41.4466C155.883 42.3785 154.518 43.7099 153.52 45.4406C152.588 47.1714 152.122 49.1684 152.122 51.4317V79.3901H144.134V33.4585H152.122V40.6478C153.653 37.8519 155.55 35.7883 157.813 34.457C160.143 33.1256 162.806 32.46 165.801 32.46C170.661 32.46 174.488 34.0909 177.284 37.3527C180.147 40.5479 181.578 44.9081 181.578 50.4332V79.3901H173.59V51.4317Z", fill:"#00B050" },
  { d:"M118.196 14.4884C118.196 12.9574 118.728 11.6593 119.793 10.5942C120.925 9.52912 122.223 8.99658 123.687 8.99658C125.218 8.99658 126.517 9.52912 127.582 10.5942C128.647 11.6593 129.179 12.9574 129.179 14.4884C129.179 15.9529 128.647 17.251 127.582 18.3826C126.517 19.4477 125.218 19.9802 123.687 19.9802C122.223 19.9802 120.925 19.4477 119.793 18.3826C118.728 17.251 118.196 15.9529 118.196 14.4884ZM119.693 33.4602H127.681V79.3918H119.693V33.4602Z", fill:"#00B050" },
  { d:"M84.6072 51.9319V43.9438H106.175C106.175 48.8032 105.443 53.4297 103.978 57.8231C102.514 62.15 100.35 66.011 97.4881 69.4059C94.6257 72.8008 91.0976 75.4968 86.9038 77.4939C82.7766 79.4243 78.0503 80.3895 72.7249 80.3895C67.6658 80.3895 62.9728 79.5242 58.6459 77.7934C54.319 75.9961 50.5579 73.4998 47.3627 70.3046C44.1675 67.0427 41.6712 63.2151 39.8738 58.8217C38.1431 54.4282 37.2777 49.6353 37.2777 44.4431C37.2777 39.2508 38.1431 34.4579 39.8738 30.0645C41.6712 25.671 44.1675 21.8767 47.3627 18.6814C50.5579 15.4196 54.319 12.9233 58.6459 11.1926C62.9728 9.39525 67.6658 8.49658 72.7249 8.49658C77.0518 8.49658 81.0126 9.06241 84.6072 10.1941C88.2685 11.3257 91.5303 12.9899 94.3927 15.1866C97.3216 17.3834 99.7846 20.1126 101.782 23.3744L95.7906 28.8663C93.5939 25.1385 90.5318 22.2428 86.6043 20.1792C82.6768 18.049 78.0503 16.9839 72.7249 16.9839C67.7989 16.9839 63.3389 18.1489 59.3449 20.4787C55.3508 22.8086 52.1556 26.0371 49.7591 30.1643C47.4293 34.2249 46.2643 38.9845 46.2643 44.4431C46.2643 49.835 47.4293 54.5946 49.7591 58.7218C52.1556 62.849 55.3508 66.0775 59.3449 68.4074C63.3389 70.7372 67.7989 71.9022 72.7249 71.9022C76.1864 71.9022 79.2818 71.4029 82.0111 70.4044C84.8069 69.3393 87.2034 67.8748 89.2004 66.011C91.1974 64.1471 92.8283 62.0169 94.0931 59.6205C95.4245 57.224 96.3897 54.6612 96.9888 51.9319H84.6072Z", fill:"#00B050" },
];
function GinjaLogo({ height=20, title=true }) {
  const w = Math.round(height * (297/108));
  return (
    <svg width={w} height={height} viewBox="80 0 297 108" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ginja.Ai">
      {GINJA_LOGO_PATHS.map((p,i)=><path key={i} d={p.d} fill={p.fill} />)}
    </svg>
  );
}

/* Authentic Ginja.Ai icon mark (from ginja_icon.svg · viewBox 0 0 277 250) */
function GinjaIcon({ size=22 }) {
  const w = Math.round(size * (277/250));
  const gid = "ginja-dot-grad";
  return (
    <svg width={w} height={size} viewBox="0 0 277 250" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ginja.Ai" style={{ flexShrink:0, display:"block" }}>
      <path d="M0 0H58V24.0066H27.3269V225.993H58V250H0V0Z" fill="#F45A18"/>
      <path d="M167.52 142.329V123.845H217.428C217.428 135.089 215.733 145.795 212.344 155.961C208.956 165.974 203.949 174.908 197.326 182.764C190.702 190.619 182.538 196.858 172.834 201.479C163.284 205.946 152.347 208.18 140.024 208.18C128.318 208.18 117.458 206.177 107.446 202.172C97.4333 198.013 88.7303 192.237 81.3365 184.843C73.9428 177.295 68.1664 168.438 64.0074 158.272C60.0025 148.105 58 137.015 58 125C58 112.985 60.0025 101.894 64.0074 91.7281C68.1664 81.5617 73.9428 72.7816 81.3365 65.3879C88.7303 57.8401 97.4333 52.0637 107.446 48.0588C117.458 43.8998 128.318 41.8203 140.024 41.8203C150.037 41.8203 159.202 43.1296 167.52 45.7482C175.992 48.3669 183.54 52.2178 190.163 57.301C196.941 62.3842 202.64 68.6997 207.261 76.2474L193.398 88.9554C188.315 80.3294 181.229 73.6288 172.141 68.8537C163.053 63.9245 152.347 61.46 140.024 61.46C128.626 61.46 118.305 64.1556 109.063 69.5469C99.8209 74.9381 92.4271 82.4089 86.8818 91.9591C81.4905 101.355 78.7949 112.369 78.7949 125C78.7949 137.477 81.4905 148.49 86.8818 158.041C92.4271 167.591 99.8209 175.062 109.063 180.453C118.305 185.844 128.626 188.54 140.024 188.54C148.034 188.54 155.197 187.385 161.512 185.074C167.982 182.61 173.527 179.221 178.148 174.908C182.769 170.595 186.543 165.666 189.47 160.12C192.551 154.575 194.784 148.645 196.171 142.329H167.52Z" fill="#00B050"/>
      <path d="M144.984 133.64C144.984 131.011 145.856 128.8 147.599 127.008C149.452 125.096 151.468 124.14 153.647 124.14C155.609 124.14 157.461 125.096 159.205 127.008C161.058 128.8 161.984 131.011 161.984 133.64C161.984 136.508 161.058 138.838 159.205 140.63C157.461 142.303 155.609 143.14 153.647 143.14C151.468 143.14 149.452 142.303 147.599 140.63C145.856 138.838 144.984 136.508 144.984 133.64Z" fill={`url(#${gid})`}/>
      <path d="M276.428 250H217.428V225.993H248.78V23.7307H217.428V0H276.428V250Z" fill="#F45A18"/>
      <defs>
        <linearGradient id={gid} x1="144.984" y1="133.64" x2="161.984" y2="133.64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B5B5B5"/>
          <stop offset="1" stopColor="#E5E5E5"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   DESIGN SYSTEM PRIMITIVES
   ═══════════════════════════════════════════════════════════════════════ */

const BADGE_TOKENS = {
  neutral:  { soft:["var(--ec-status-neutral-bg)","var(--ec-status-neutral-fg)"],   solid:["var(--ec-status-neutral-fg)","#fff"] },
  success:  { soft:["var(--ec-status-success-bg)","var(--ec-status-success-fg)"],   solid:["var(--ec-status-success-fg)","#fff"] },
  warning:  { soft:["var(--ec-status-warning-bg)","var(--ec-status-warning-fg)"],   solid:["var(--ec-status-warning-fg)","#fff"] },
  danger:   { soft:["var(--destructive-50)","var(--ec-destructive)"],   solid:["var(--ec-destructive)","#fff"] },
  info:     { soft:["var(--ec-status-info-bg)","var(--ec-status-info-fg)"],         solid:["var(--ec-status-info-fg)","#fff"] },
  progress: { soft:["var(--ec-status-progress-bg)","var(--ec-status-progress-fg)"], solid:["var(--ec-status-progress-fg)","#fff"] },
  accent:   { soft:["var(--ec-status-open-bg)","var(--ec-status-open-fg)"],         solid:["var(--ec-primary)","#fff"] },
};
const BADGE_SIZES = { xs:{font:10.5,py:1,px:6}, sm:{font:11.5,py:2,px:8}, md:{font:12,py:3,px:10} };

function Badge({ tone="neutral", variant="soft", size="sm", leadingDot, children }) {
  const t = BADGE_TOKENS[tone] || BADGE_TOKENS.neutral;
  const [bg, color] = t[variant] || t.soft;
  const sz = BADGE_SIZES[size] || BADGE_SIZES.sm;
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:4, padding:`${sz.py}px ${sz.px}px`,
      background:bg, color, border:variant==="outline"?`1px solid ${color}`:"1px solid transparent",
      fontSize:sz.font, fontWeight:500, borderRadius:"var(--radius-full)", whiteSpace:"nowrap", lineHeight:1.5, flexShrink:0 }}>
      {leadingDot && <span style={{ width:5, height:5, borderRadius:"50%", background:color, flexShrink:0 }} />}
      {children}
    </span>
  );
}

const BUTTON_TOKENS = {
  primary:  { neutral:{ bg:"var(--ec-primary)", color:"var(--ec-primary-foreground)", border:"var(--ec-primary)", hoverBg:"var(--ec-primary-hover)" } },
  secondary:{ neutral:{ bg:"var(--bg-surface)", color:"var(--content-strong)", border:"var(--ec-border)", hoverBg:"var(--ec-muted)" },
               accent:{ bg:"var(--ec-secondary)", color:"var(--ec-primary)", border:"rgba(0,176,80,0.2)", hoverBg:"#D0F0E0" } },
  outline:  { neutral:{ bg:"transparent", color:"var(--content-strong)", border:"var(--border-base)", hoverBg:"var(--ec-muted)" },
               accent:{ bg:"transparent", color:"var(--ec-primary)", border:"var(--ec-primary)", hoverBg:"var(--ec-secondary)" } },
  tertiary: { neutral:{ bg:"transparent", color:"var(--content-strong)", border:"transparent", hoverBg:"var(--ec-muted)" },
               accent:{ bg:"transparent", color:"var(--ec-link)", border:"transparent", hoverBg:"var(--ec-secondary)" } },
  destructive: { neutral:{ bg:"var(--ec-destructive)", color:"#fff", border:"var(--ec-destructive)", hoverBg:"#BF152C" } },
};
const BTN_SIZES = { xs:{px:8,font:12,h:26}, sm:{px:12,font:13,h:30}, md:{px:16,font:14,h:36}, lg:{px:20,font:15,h:44} };

function Button({ variant="primary", tone="neutral", size="md", disabled, loading, fullWidth, leadingIcon, trailingIcon, children, onClick, style:xs }) {
  const v = variant === "ghost" ? "tertiary" : variant;
  const t = (BUTTON_TOKENS[v]||BUTTON_TOKENS.primary)[tone] || (BUTTON_TOKENS[v]||BUTTON_TOKENS.primary).neutral;
  const sz = BTN_SIZES[size] || BTN_SIZES.md;
  const [hov, setHov] = useState(false);
  const dis = disabled || loading;
  return (
    <button disabled={dis} onClick={onClick}
      onMouseEnter={()=>!dis&&setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", gap:6,
        height:sz.h, padding:`0 ${sz.px}px`, fontSize:sz.font, fontFamily:"var(--font-body)",
        fontWeight:500, letterSpacing:"-0.005em", borderRadius:"var(--radius-md)",
        border:`1px solid ${t.border}`, background:hov&&!dis?t.hoverBg:t.bg, color:t.color,
        cursor:dis?"not-allowed":"pointer", opacity:dis?0.45:1, whiteSpace:"nowrap",
        width:fullWidth?"100%":"auto", transition:"background 120ms, color 120ms",
        ...xs }}>
      {loading&&<svg width={sz.font} height={sz.font} viewBox="0 0 24 24" style={{ animation:"spin 0.8s linear infinite", flexShrink:0 }}><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="40" strokeDashoffset="20"/></svg>}
      {!loading&&leadingIcon}{children}{!loading&&trailingIcon}
    </button>
  );
}

const AVATAR_COLORS = [
  {bg:"var(--ec-secondary)",fg:"var(--ec-primary)"}, {bg:"var(--ec-status-success-bg)",fg:"var(--ec-status-success-fg)"},
  {bg:"var(--ec-status-warning-bg)",fg:"var(--ec-status-warning-fg)"}, {bg:"var(--ec-status-info-bg)",fg:"var(--ec-status-info-fg)"},
  {bg:"#FBDDE8",fg:"#B83A78"}, {bg:"#E4DEFF",fg:"#3B2A78"}, {bg:"#D9EAF2",fg:"#1F4659"},
];
const AVATAR_PX = { xs:24, sm:32, md:40, lg:48, xl:64 };

function Avatar({ name, src, size="md", status }) {
  const px = AVATAR_PX[size]||40;
  const fs = px<32?10:px<48?13:16;
  const initials = name ? name.split(" ").slice(0,2).map(w=>w[0]).join("").toUpperCase() : "?";
  const c = name ? AVATAR_COLORS[name.charCodeAt(0)%AVATAR_COLORS.length] : AVATAR_COLORS[0];
  const statusC = { online:"var(--ec-status-success-fg)", away:"var(--ec-status-warning-fg)", busy:"var(--ec-destructive)" }[status];
  return (
    <span style={{ position:"relative", display:"inline-block", width:px, height:px, lineHeight:0, flexShrink:0 }}>
      <div style={{ width:px, height:px, borderRadius:"50%", background:src?`url(${src}) center/cover`:c.bg,
        display:"flex", alignItems:"center", justifyContent:"center", color:c.fg, fontSize:fs, fontWeight:600, fontFamily:"var(--font-body)" }}>
        {!src&&initials}
      </div>
      {statusC&&<span style={{ position:"absolute", bottom:0, right:0, width:Math.max(px*.28,8), height:Math.max(px*.28,8), borderRadius:"50%", background:statusC, border:"2px solid var(--bg-surface)" }}/>}
    </span>
  );
}

function AvatarLabel({ name, sub, size="sm" }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      <Avatar size={size} name={name} />
      <div style={{ minWidth:0 }}>
        <div style={{ fontSize:13.5, fontWeight:500, color:"var(--content-strong)", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{name}</div>
        {sub&&<div style={{ fontSize:12, color:"var(--content-muted)", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{sub}</div>}
      </div>
    </div>
  );
}

/* DS Card · variant 'elevated'(default) | 'outlined' | 'flat', optional interactive.
   Compose with Card.Header (title/subtitle/action), Card.Body, Card.Footer. */
function Card({ variant="elevated", interactive=false, padding, onClick, className="", style, children, ...rest }) {
  const cls = "sb-card"
    + (variant==="outlined" ? " is-outlined" : variant==="flat" ? " is-flat" : "")
    + (interactive ? " is-interactive" : "")
    + (className ? " "+className : "");
  return (
    <div className={cls} onClick={onClick}
      role={interactive?"button":undefined} tabIndex={interactive?0:undefined}
      onKeyDown={interactive?(e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); onClick&&onClick(e); } }):undefined}
      style={{ ...(padding!==undefined?{padding}:null), ...style }} {...rest}>
      {children}
    </div>
  );
}
Card.Header = function CardHeader({ title, subtitle, action, children, style }) {
  return (
    <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:12, marginBottom:14, ...style }}>
      <div style={{ minWidth:0 }}>
        {title && <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)" }}>{title}</div>}
        {subtitle && <div style={{ fontSize:12, color:"var(--content-muted)", marginTop:2 }}>{subtitle}</div>}
        {children}
      </div>
      {action && <div style={{ flexShrink:0 }}>{action}</div>}
    </div>
  );
};
Card.Body = function CardBody({ children, style }) { return <div style={style}>{children}</div>; };
Card.Footer = function CardFooter({ children, style }) {
  return <div style={{ display:"flex", gap:8, justifyContent:"flex-end", alignItems:"center", marginTop:14, paddingTop:14, borderTop:"1px solid var(--border-subtle)", ...style }}>{children}</div>;
};

function StatCard({ label, value, prefix, trend, sub }) {
  const trendColor = trend==="up"?"var(--ec-status-success-fg)":trend==="dn"?"var(--ec-destructive)":"var(--content-muted)";
  return (
    <div className="sb-card" style={{ flex:1, minWidth:110 }}>
      <div style={{ fontSize:12, color:"var(--content-muted)", fontWeight:500, marginBottom:5 }}>{label}</div>
      <div style={{ fontSize:24, fontWeight:700, color:"var(--content-strong)", lineHeight:1.1, fontVariantNumeric:"tabular-nums" }}>
        {prefix&&<span style={{ fontSize:12, color:"var(--content-muted)", marginRight:2 }}>{prefix}</span>}{value}
      </div>
      {sub&&<div style={{ fontSize:11.5, marginTop:4, color:trendColor, fontWeight:trend?500:400, display:"flex", alignItems:"center", gap:3 }}>
        {trend==="up"&&<Icon name="TrendingUp" size={12} color={trendColor} strokeWidth={2.2} />}
        {trend==="dn"&&<Icon name="TrendingDown" size={12} color={trendColor} strokeWidth={2.2} />}
        {sub}
      </div>}
    </div>
  );
}

function Progress({ value=0, tone="primary", h=6 }) {
  const colors = { primary:"var(--ec-primary)", success:"var(--ec-status-success-fg)", warning:"var(--ec-status-warning-fg)", danger:"var(--ec-destructive)", info:"var(--ec-status-info-fg)" };
  return (
    <div style={{ background:"var(--border-base)", borderRadius:99, height:h, overflow:"hidden" }}>
      <div style={{ width:`${Math.min(100,Math.max(0,value))}%`, height:"100%", background:colors[tone]||colors.primary, borderRadius:99, transition:"width 400ms var(--ease-decelerate)" }}/>
    </div>
  );
}

/* DS Pagination — total/pageSize/current/onChange */
function Pagination({ total, pageSize=10, current=1, onChange, footLabel }) {
  const pages = Math.max(1, Math.ceil((total||0)/pageSize));
  const go = (p)=> onChange && onChange(Math.min(pages, Math.max(1, p)));
  const btn = (content, dis, onClk, activeP=false) => (
    <button disabled={dis} onClick={onClk} className="ginja-focus" style={{ minWidth:28, height:28, padding:"0 7px", borderRadius:"var(--radius-md)", border:`1px solid ${activeP?"var(--ec-primary)":"var(--border-base)"}`, background:activeP?"var(--ec-primary)":"var(--bg-surface)", color:activeP?"var(--ec-primary-foreground)":dis?"var(--content-faint)":"var(--content-base)", cursor:dis?"not-allowed":"pointer", fontSize:11.5, fontFamily:"var(--font-body)", display:"inline-flex", alignItems:"center", justifyContent:"center", transition:"all 120ms var(--ease-standard)" }}>{content}</button>
  );
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      <span style={{ fontSize:11.5, color:"var(--content-faint)" }}>{current} of {pages}</span>
      <div style={{ display:"flex", gap:4 }}>
        {btn(<span style={{ display:"flex", transform:"scaleX(-1)" }}><Icon name="ChevronRight" size={13} color="currentColor" /></span>, current===1, ()=>go(current-1))}
        {Array.from({length:pages}).map((_,i)=>btn(i+1, false, ()=>go(i+1), current===i+1))}
        {btn(<Icon name="ChevronRight" size={13} color="currentColor" />, current===pages, ()=>go(current+1))}
      </div>
    </div>
  );
}

/* DS Filter chip — soft + leading dot when unselected, solid tone when selected */
function Chip({ label, selected, onClick }) {
  return (
    <button onClick={onClick} className="ginja-focus" style={{ display:"inline-flex", alignItems:"center", gap:6, padding:"5px 12px", borderRadius:"var(--radius-full)", fontSize:12, fontWeight:500, fontFamily:"var(--font-body)", cursor:"pointer", border:"none", transition:"all 120ms var(--ease-standard)",
      background: selected ? "var(--ec-primary)" : "var(--ec-muted)",
      color: selected ? "var(--ec-primary-foreground)" : "var(--content-muted)" }}>
      {!selected && <span style={{ width:6, height:6, borderRadius:"50%", background:"var(--content-faint)", flexShrink:0 }} />}
      {label}
    </button>
  );
}

function InlineNotif({ tone="info", title, children, onDismiss }) {
  const TOKENS = {
    info:   { bg:"var(--ec-status-info-bg)", fg:"var(--ec-status-info-fg)" },
    success:{ bg:"var(--ec-status-success-bg)", fg:"var(--ec-status-success-fg)" },
    warning:{ bg:"var(--ec-status-warning-bg)", fg:"var(--ec-status-warning-fg)" },
    danger: { bg:"var(--destructive-50)", fg:"var(--ec-destructive)" },
  };
  const t = TOKENS[tone]||TOKENS.info;
  return (
    <div style={{ display:"flex", gap:10, padding:"11px 14px", background:t.bg, borderRadius:"var(--radius-md)", border:`1px solid ${t.fg}22`, color:t.fg }}>
      <div style={{ flex:1 }}>
        {title&&<div style={{ fontWeight:600, fontSize:13, marginBottom:children?2:0 }}>{title}</div>}
        {children&&<div style={{ fontSize:12.5, lineHeight:1.55, opacity:0.9 }}>{children}</div>}
      </div>
      {onDismiss&&<button onClick={onDismiss} style={{ background:"none", border:"none", cursor:"pointer", color:t.fg, fontSize:16, lineHeight:1, padding:0 }}>×</button>}
    </div>
  );
}

function Stepper({ steps=[], current=0 }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
      {steps.map((s,i)=>{
        const done=i<current, active=i===current;
        return (
          <div key={i} style={{ display:"flex", gap:12 }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", flexShrink:0 }}>
              <div style={{ width:26, height:26, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, zIndex:1,
                background:done?"var(--ec-status-success-fg)":active?"var(--ec-primary)":"var(--border-base)",
                color:done||active?"white":"var(--content-muted)", fontSize:11, fontWeight:700,
                boxShadow:active?"0 0 0 3px var(--ec-secondary)":"none" }}>
                {done?<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>:i+1}
              </div>
              {i<steps.length-1&&<div style={{ width:2, flex:1, minHeight:16, background:done?"var(--ec-status-success-fg)":"var(--border-subtle)", margin:"2px 0" }}/>}
            </div>
            <div style={{ paddingTop:3, paddingBottom:i<steps.length-1?14:0 }}>
              <div style={{ fontSize:13, fontWeight:active?600:500, color:active?"var(--ec-primary)":done?"var(--content-base)":"var(--content-muted)" }}>{s.label}</div>
              {s.desc&&<div style={{ fontSize:11.5, color:"var(--content-muted)", marginTop:2 }}>{s.desc}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Input({ label, hint, error, type="text", placeholder, value, onChange, readOnly }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
      {label&&<label className="sb-label">{label}</label>}
      {type==="date"
        ? <DateField value={value} onChange={onChange} placeholder={placeholder||"Select date"} error={error} />
        : <input className="sb-input" type={type} placeholder={placeholder} value={value} onChange={onChange} readOnly={readOnly}
            style={{ borderColor:error?"var(--ec-destructive)":undefined }} />}
      {(hint||error)&&<div style={{ fontSize:11.5, color:error?"var(--ec-destructive)":"var(--content-muted)" }}>{error||hint}</div>}
    </div>
  );
}

/* DS Select — styled trigger + chevron. options: string[] or {value,label}[]. onChange forwards the native event. */
function Select({ value, onChange, options=[], placeholder, size="md", invalid, disabled, width, style, children }) {
  return (
    <div style={{ position:"relative", display:"block", width:width||"100%", ...style }}>
      <select value={value} onChange={onChange} disabled={disabled}
        className={`sb-select${size==="sm"?" sm":""}`}
        style={invalid?{ borderColor:"var(--ec-destructive)" }:undefined}>
        {placeholder!==undefined && <option value="" disabled>{placeholder}</option>}
        {children || options.map(o => typeof o==="object"
          ? <option key={o.value} value={o.value}>{o.label}</option>
          : <option key={o} value={o}>{o}</option>)}
      </select>
      <span style={{ position:"absolute", right:size==="sm"?9:11, top:"50%", transform:"translateY(-50%)", pointerEvents:"none", display:"flex" }}>
        <Icon name="ChevronDown" size={size==="sm"?14:15} color="var(--content-muted)" />
      </span>
    </div>
  );
}

/* DS Checkbox */
function Checkbox({ checked, onChange, disabled, "aria-label":ariaLabel }) {
  return (
    <button type="button" role="checkbox" aria-checked={!!checked} aria-label={ariaLabel} disabled={disabled}
      onClick={()=>onChange&&onChange(!checked)} className="sb-check"
      style={{ width:16, height:16, borderRadius:"var(--radius-sm)", flexShrink:0, cursor:disabled?"default":"pointer", display:"flex", alignItems:"center", justifyContent:"center", padding:0,
        border:`1.5px solid ${checked?"var(--ec-primary)":"var(--ec-border)"}`, background:checked?"var(--ec-primary)":"var(--bg-surface)", transition:"background 120ms, border-color 120ms" }}>
      {checked && <Icon name="Check" size={11} color="#fff" strokeWidth={3} />}
    </button>
  );
}

/* DS Radio */
function Radio({ checked, onChange, size=16, disabled }) {
  const d = Math.round(size*0.44);
  return (
    <button type="button" role="radio" aria-checked={!!checked} disabled={disabled}
      onClick={()=>onChange&&onChange(true)} className="sb-radio"
      style={{ width:size, height:size, borderRadius:"50%", flexShrink:0, cursor:disabled?"default":"pointer", display:"flex", alignItems:"center", justifyContent:"center", padding:0, background:"var(--bg-surface)",
        border:`2px solid ${checked?"var(--ec-primary)":"var(--ec-border)"}`, transition:"border-color 120ms" }}>
      {checked && <span style={{ width:d, height:d, borderRadius:"50%", background:"var(--ec-primary)" }} />}
    </button>
  );
}

/* DS Textarea */
function Textarea({ value, onChange, placeholder, rows=3, onKeyDown, style }) {
  return <textarea className="sb-input" value={value} onChange={onChange} placeholder={placeholder} rows={rows} onKeyDown={onKeyDown} style={{ resize:"vertical", lineHeight:1.5, ...style }} />;
}

function EmptyState({ icon="Inbox", title, desc, action }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"48px 24px", gap:14, textAlign:"center" }}>
      <div style={{ width:56, height:56, borderRadius:"var(--radius-xl)", background:"var(--ec-secondary)", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <Icon name={icon} size={26} color="var(--ec-primary)" strokeWidth={1.6} />
      </div>
      <div style={{ fontWeight:700, fontSize:15, color:"var(--content-strong)" }}>{title}</div>
      {desc&&<div style={{ fontSize:13, color:"var(--content-muted)", maxWidth:320, lineHeight:1.6 }}>{desc}</div>}
      {action&&<div style={{ marginTop:4 }}>{action}</div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   TEAM MEMBERS (for comment system)
   ═══════════════════════════════════════════════════════════════════════ */
const TEAM = [
  { id:"peter",  name:"Peter Ndung'u",       role:"Design Lead",         color:"#00B050" },
  { id:"jane",   name:"Jane Achieng",         role:"Product Manager",     color:"#F45A18" },
  { id:"james",  name:"James Kinyanjui",      role:"Engineering Lead",    color:"#7C3AED" },
  { id:"grace",  name:"Grace Wanjiku",        role:"UX Researcher",       color:"#DC2626" },
  { id:"samuel", name:"Dr. Samuel Odhiambo", role:"Clinical Lead",       color:"#0092A3" },
  { id:"aisha",  name:"Aisha Mwangi",         role:"Sales Director",      color:"#0891B2" },
  { id:"john",   name:"John Korich",          role:"Finance Lead",        color:"#4C707A" },
  { id:"sarah",  name:"Sarah Otieno",         role:"Provider Relations",  color:"#BE185D" },
];

/* ═══════════════════════════════════════════════════════════════════════════
   GENERIC SCREEN BUILDERS — data-driven, reused across all portals
   ═══════════════════════════════════════════════════════════════════════ */

function StatRow({ stats=[] }) {
  if (!stats.length) return null;
  return <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>{stats.map((s,i)=><StatCard key={i} {...s} />)}</div>;
}

// Queue / table screen with empty state, optional tabs, optional bulk variant
function QueueScreen({ stats, tabs, columns, rows, emptyIcon="Inbox", emptyTitle, emptyDesc, emptyAction, primaryAction, bulk, footer }) {
  const [tab, setTab] = useState(tabs?.[0]?.id);
  const [sel, setSel] = useState(new Set());
  if (!rows || rows.length === 0) {
    return <div className="sb-card"><EmptyState icon={emptyIcon} title={emptyTitle||"Nothing here yet"} desc={emptyDesc} action={emptyAction} /></div>;
  }
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <StatRow stats={stats} />
      {bulk && sel.size>0 && (
        <div style={{ background:"var(--ec-primary)", borderRadius:"var(--radius-md)", padding:"10px 16px", display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:13, fontWeight:600, color:"white" }}>{sel.size} selected</span>
          <div style={{ display:"flex", gap:8, marginLeft:"auto" }}>
            {bulk.map(a=><button key={a} style={{ padding:"5px 12px", background:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.3)", borderRadius:"var(--radius-sm)", color:"white", cursor:"pointer", fontSize:12, fontFamily:"var(--font-body)", fontWeight:600 }}>{a}</button>)}
          </div>
        </div>
      )}
      <div className="sb-card" style={{ padding:0, overflow:"hidden" }}>
        {(tabs||primaryAction) && (
          <div style={{ padding:"12px 16px", borderBottom:"1px solid var(--border-subtle)", display:"flex", gap:8, alignItems:"center" }}>
            {tabs && (
              <div style={{ display:"flex", gap:3, background:"var(--bg-sunken)", padding:3, borderRadius:"var(--radius-md)" }}>
                {tabs.map(t=>(
                  <button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:"4px 10px", borderRadius:"var(--radius-sm)", border:"none", cursor:"pointer", fontSize:12, fontFamily:"var(--font-body)", background:tab===t.id?"var(--bg-surface)":"transparent", fontWeight:tab===t.id?600:400, color:tab===t.id?"var(--content-strong)":"var(--content-muted)", boxShadow:tab===t.id?"var(--elev-1)":"none" }}>{t.label}</button>
                ))}
              </div>
            )}
            {primaryAction && <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>{primaryAction}</div>}
          </div>
        )}
        <table className="sb-table">
          <thead><tr>
            {bulk && <th style={{ width:36 }}><Checkbox checked={sel.size===rows.length} onChange={()=>setSel(s=>s.size===rows.length?new Set():new Set(rows.map((_,i)=>i)))} aria-label="Select all" /></th>}
            {columns.map((c,i)=><th key={i}>{c}</th>)}
          </tr></thead>
          <tbody>{rows.map((r,ri)=>(
            <tr key={ri}>
              {bulk && <td><Checkbox checked={sel.has(ri)} onChange={()=>setSel(s=>{const n=new Set(s); n.has(ri)?n.delete(ri):n.add(ri); return n;})} aria-label="Select row" /></td>}
              {r.map((cell,ci)=><td key={ci}>{cell}</td>)}
            </tr>
          ))}</tbody>
        </table>
        {footer && <div style={{ padding:"10px 16px", borderTop:"1px solid var(--border-subtle)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>{footer}</div>}
      </div>
    </div>
  );
}

// Dashboard with stats + a bar section + a list section
function DashboardScreen({ stats, banner, bars, barsTitle, list, listTitle }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      {banner}
      <StatRow stats={stats} />
      {(bars||list) && (
        <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
          {bars && <div className="sb-card" style={{ flex:2, minWidth:240 }}>
            <div style={{ fontWeight:600, fontSize:13, marginBottom:14 }}>{barsTitle}</div>
            {bars.map(([label,val,pct,tone])=>(
              <div key={label} style={{ marginBottom:10 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                  <span style={{ fontSize:12.5, color:"var(--content-base)" }}>{label}</span>
                  <span style={{ fontSize:11.5, color:"var(--content-muted)" }}>{val}</span>
                </div>
                <Progress value={pct} tone={tone||"primary"} h={5} />
              </div>
            ))}
          </div>}
          {list && <div className="sb-card" style={{ flex:1, minWidth:180 }}>
            <div style={{ fontWeight:600, fontSize:13, marginBottom:12 }}>{listTitle}</div>
            {list.map(([label,val,tone])=>(
              <div key={label} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:"1px solid var(--border-subtle)" }}>
                <span style={{ fontSize:12.5, color:"var(--content-base)" }}>{label}</span>
                <Badge tone={tone||"accent"} size="sm">{val}</Badge>
              </div>
            ))}
          </div>}
        </div>
      )}
    </div>
  );
}

// Multi-step wizard with per-step content
function WizardScreen({ title, subtitle, steps, content, maxWidth=560, onFinish, finishLabel="Finish" }) {
  const [step, setStep] = useState(0);
  return (
    <div style={{ maxWidth, margin:"0 auto" }}>
      <div className="sb-card">
        {title && <div style={{ fontSize:14, fontWeight:700, marginBottom:subtitle?4:16 }}>{title}</div>}
        {subtitle && <div style={{ fontSize:12, color:"var(--content-muted)", marginBottom:16 }}>{subtitle}</div>}
        <Stepper current={step} steps={steps} />
        <hr style={{ border:"none", borderTop:"1px solid var(--border-subtle)", margin:"16px 0" }} />
        <div style={{ minHeight:80 }}>{content?.(step) }</div>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:8, marginTop:16 }}>
          {step>0 && <Button variant="tertiary" onClick={()=>setStep(s=>s-1)}>Back</Button>}
          <Button variant="primary" onClick={()=>{ if(step<steps.length-1){ setStep(s=>s+1); } else if(onFinish){ onFinish(); } else { setStep(0); } }}>{step===steps.length-1?(onFinish?finishLabel:"Finish"):"Continue"}</Button>
        </div>
      </div>
    </div>
  );
}

// Detail screen: header + field grid + optional side panel
function DetailScreen({ eyebrow, recordRef:refId, badges, actions, notice, fields, fieldCols=2, sidePanel }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <div className="sb-card" style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
        <div>
          {eyebrow && <div style={{ fontSize:10.5, color:"var(--content-faint)", fontWeight:700, letterSpacing:"0.08em", marginBottom:4 }}>{eyebrow}</div>}
          {refId && <div style={{ fontSize:20, fontWeight:700, fontFamily:"var(--font-mono)" }}>{refId}</div>}
          {badges && <div style={{ marginTop:6, display:"flex", gap:6, flexWrap:"wrap" }}>{badges}</div>}
        </div>
        {actions && <div style={{ display:"flex", gap:8, alignItems:"flex-start" }}>{actions}</div>}
      </div>
      {notice}
      <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
        <div className="sb-card" style={{ flex:2, minWidth:260 }}>
          <div style={{ display:"grid", gridTemplateColumns:`repeat(${fieldCols},1fr)`, gap:"12px 20px" }}>
            {fields.map(([l,v])=><div key={l}><div className="sb-label">{l}</div><div style={{ fontSize:13, color:"var(--content-strong)" }}>{v}</div></div>)}
          </div>
        </div>
        {sidePanel && <div style={{ flex:1, minWidth:180, display:"flex", flexDirection:"column", gap:12 }}>{sidePanel}</div>}
      </div>
    </div>
  );
}

// Card grid
function GridScreen({ headerAction, cards }) {
  return (
    <div>
      {headerAction && <div style={{ display:"flex", justifyContent:"flex-end", marginBottom:12 }}>{headerAction}</div>}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px,1fr))", gap:12 }}>
        {cards.map((c,i)=>(
          <div key={i} className="sb-card">
            {c.top && <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>{c.top}</div>}
            {c.icon && <div style={{ width:40, height:40, borderRadius:"var(--radius-md)", background:"var(--ec-secondary)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:10 }}><Icon name={c.icon} size={20} color="var(--ec-primary)" strokeWidth={1.8} /></div>}
            <div style={{ fontWeight:600, fontSize:13.5, color:"var(--content-strong)", marginBottom:3 }}>{c.title}</div>
            {c.desc && <div style={{ fontSize:12, color:"var(--content-muted)", lineHeight:1.5, marginBottom:c.footer?10:0 }}>{c.desc}</div>}
            {c.footer}
          </div>
        ))}
      </div>
    </div>
  );
}

// Settings screen — grouped rows
function SettingsScreen({ sections }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14, maxWidth:680 }}>
      {sections.map((sec,si)=>(
        <div key={si} className="sb-card" style={{ padding:0, overflow:"hidden" }}>
          <div style={{ padding:"12px 16px", borderBottom:"1px solid var(--border-subtle)", fontWeight:600, fontSize:13 }}>{sec.title}</div>
          {sec.rows.map((r,ri)=>(
            <div key={ri} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 16px", borderBottom:ri<sec.rows.length-1?"1px solid var(--border-subtle)":"none" }}>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:500, color:"var(--content-strong)" }}>{r.label}</div>
                {r.desc && <div style={{ fontSize:11.5, color:"var(--content-muted)", marginTop:1 }}>{r.desc}</div>}
              </div>
              {r.control}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Toggle({ on, onChange }) {
  const [internal, setInternal] = useState(on);
  const v = onChange ? on : internal;
  const toggle = () => { if (onChange) onChange(!v); else setInternal(x=>!x); };
  return (
    <div onClick={toggle} style={{ width:38, height:21, borderRadius:99, background:v?"var(--ec-primary)":"var(--border-base)", position:"relative", flexShrink:0, cursor:"pointer", transition:"background 200ms" }}>
      <div style={{ position:"absolute", top:2.5, left:v?19:2.5, width:16, height:16, borderRadius:"50%", background:"white", boxShadow:"var(--elev-1)", transition:"left 200ms var(--ease-standard)" }} />
    </div>
  );
}

// Benefit/product builder (live premium)
function BuilderScreen({ title, subtitle, items, cta }) {
  const [on, setOn] = useState(Object.fromEntries(items.map(i=>[i.key, i.default])));
  const total = items.reduce((s,i)=>s+(on[i.key]?i.cost:0),0);
  return (
    <div style={{ maxWidth:560, margin:"0 auto" }}>
      <div className="sb-card">
        <div style={{ fontSize:14, fontWeight:700, marginBottom:4 }}>{title}</div>
        <div style={{ fontSize:12, color:"var(--content-muted)", marginBottom:18 }}>{subtitle}</div>
        <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:18 }}>
          {items.map(b=>(
            <div key={b.key} onClick={()=>setOn(p=>({...p,[b.key]:!p[b.key]}))} style={{ display:"flex", gap:12, alignItems:"center", padding:"12px 14px", borderRadius:"var(--radius-md)", cursor:"pointer", border:`1.5px solid ${on[b.key]?"var(--ec-primary)":"var(--border-base)"}`, background:on[b.key]?"var(--ec-secondary)":"var(--bg-surface)", transition:"all 120ms var(--ease-standard)" }}>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:600, color:on[b.key]?"var(--ec-primary)":"var(--content-base)" }}>{b.label}</div>
                {b.desc && <div style={{ fontSize:11.5, color:"var(--content-muted)", marginTop:1 }}>{b.desc}</div>}
                <div style={{ fontSize:11, color:"var(--content-muted)", marginTop:2 }}>+KES {b.cost.toLocaleString()}/member/month</div>
              </div>
              <div style={{ width:36, height:20, borderRadius:99, background:on[b.key]?"var(--ec-primary)":"var(--border-base)", position:"relative", flexShrink:0, transition:"background 200ms" }}>
                <div style={{ position:"absolute", top:2.5, left:on[b.key]?18:2.5, width:15, height:15, borderRadius:"50%", background:"white", boxShadow:"var(--elev-1)", transition:"left 200ms var(--ease-standard)" }} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ background:"var(--bg-sunken)", borderRadius:"var(--radius-md)", padding:"14px 16px", display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <div>
            <div style={{ fontSize:10.5, color:"var(--content-muted)", fontWeight:700, marginBottom:2 }}>ESTIMATED PREMIUM</div>
            <div style={{ fontSize:22, fontWeight:700, color:"var(--content-strong)", fontVariantNumeric:"tabular-nums" }}>KES {total.toLocaleString()}<span style={{ fontSize:12, fontWeight:400, color:"var(--content-muted)" }}>/member/month</span></div>
          </div>
          <Badge tone={total>8000?"warning":"success"} size="lg">{Object.values(on).filter(Boolean).length} active</Badge>
        </div>
        <Button variant="primary" fullWidth>{cta}</Button>
      </div>
    </div>
  );
}

/* ── Small reusable cell renderers ── */
/* ── Page header (DS: page-header) ── */
function PageHeader({ title, subtitle, actions }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:10 }}>
      <div>
        <h2 style={{ fontFamily:"var(--font-body)", fontSize:22, fontWeight:600, color:"var(--content-strong)", margin:0, lineHeight:1.15, letterSpacing:"-0.01em" }}>{title}</h2>
        {subtitle && <p style={{ fontSize:13, color:"var(--content-muted)", margin:"3px 0 0" }}>{subtitle}</p>}
      </div>
      {actions && <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>{actions}</div>}
    </div>
  );
}

/* ── Tabs / segmented control (DS: tabs) ── */
/* ── Search input (DS: search) ── */
function SearchInput({ value, onChange, placeholder="Search…", size="md", width, minWidth=220 }) {
  const [foc, setFoc] = useState(false);
  const h = size==="sm" ? 32 : 36;
  const fs = size==="sm" ? 12.5 : 13;
  const ic = size==="sm" ? 13 : 14;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:7, height:h, padding:"0 10px", width:width||undefined, minWidth:width?undefined:minWidth, boxSizing:"border-box",
      border:`1px solid ${foc?"var(--ec-primary)":"var(--ec-border)"}`, borderRadius:"var(--radius-md)", background:"var(--bg-surface)",
      boxShadow:foc?"0 0 0 3px var(--ec-secondary)":"none", transition:"border-color 120ms, box-shadow 120ms" }}>
      <Icon name="Search" size={ic} color="var(--content-faint)" />
      <input value={value} onChange={onChange} placeholder={placeholder} onFocus={()=>setFoc(true)} onBlur={()=>setFoc(false)}
        style={{ flex:1, border:"none", outline:"none", background:"transparent", fontSize:fs, fontFamily:"var(--font-body)", color:"var(--content-strong)", minWidth:0 }} />
      {value && <button onClick={()=>onChange({ target:{ value:"" } })} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", padding:0 }}><Icon name="X" size={ic} color="var(--content-faint)" /></button>}
    </div>
  );
}

function Tabs({ tabs, value, onChange, size="md", variant="pill" }) {
  const SZ = { sm:{ padX:10, padY:5, font:12.5, gap:6 }, md:{ padX:14, padY:8, font:13.5, gap:8 } };
  const d = SZ[size] || SZ.md;
  const norm = (t)=>({ id:t.id??t, label:t.label??t });
  if (variant==="pill" || variant==="solid") {
    const solid = variant==="solid";
    return (
      <div role="tablist" aria-orientation="horizontal" style={{ display:"inline-flex", gap:solid?0:4, padding:solid?3:4, background:"var(--ec-muted)", border:solid?"none":"1px solid var(--border-subtle)", borderRadius:"var(--radius-md)", flexWrap:"wrap" }}>
        {tabs.map(t=>{ const {id,label}=norm(t); const on=value===id;
          return <button key={id} role="tab" aria-selected={on} tabIndex={on?0:-1} onClick={()=>onChange(id)} className="ginja-focus" style={{ display:"inline-flex", alignItems:"center", gap:d.gap, padding:`${d.padY}px ${d.padX}px`, fontSize:d.font, fontFamily:"var(--font-body)", fontWeight:on?600:500, cursor:"pointer", border:"none", borderRadius:"var(--radius-sm)", transition:"all 120ms var(--ease-standard)", whiteSpace:"nowrap",
            background:on?(solid?"var(--ec-primary)":"var(--bg-surface)"):"transparent",
            color:on?(solid?"var(--ec-primary-foreground)":"var(--ec-primary)"):"var(--content-muted)",
            boxShadow:on&&!solid?"var(--elev-1)":"none" }}>{label}</button>;
        })}
      </div>
    );
  }
  const fs = d.font;
  // underline (DS default)
  return (
    <div role="tablist" style={{ display:"flex", gap:4, borderBottom:"1px solid var(--border-subtle)", flexWrap:"wrap" }}>
      {tabs.map(t=>{ const {id,label}=norm(t); const on=value===id;
        return <button key={id} role="tab" aria-selected={on} onClick={()=>onChange(id)} style={{ padding:size==="sm"?"7px 12px":"8px 14px", fontSize:fs, fontFamily:"var(--font-body)", fontWeight:on?600:500, cursor:"pointer", background:"transparent", border:"none", borderBottom:`2px solid ${on?"var(--ec-primary)":"transparent"}`, color:on?"var(--ec-primary)":"var(--content-muted)", marginBottom:-1, transition:"color 120ms, border-color 120ms" }}>{label}</button>;
      })}
    </div>
  );
}

/* ── Grouped vertical bar chart (DS: chart) ── */
function BarChart({ data, series, height=150 }) {
  const max = Math.max(...data.flatMap(d=>d.values), 1);
  return (
    <div>
      <div style={{ display:"flex", alignItems:"flex-end", gap:8, height }}>
        {data.map(d=>(
          <div key={d.label} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
            <div style={{ display:"flex", gap:3, alignItems:"flex-end", height:height-28, width:"100%", justifyContent:"center" }}>
              {d.values.map((v,i)=><div key={i} title={`${series[i].label}: ${v}`} style={{ width:`${64/d.values.length}%`, height:`${Math.max((v/max)*100,2)}%`, background:series[i].color, borderRadius:"3px 3px 0 0", transition:"height 240ms var(--ease-decelerate)" }} />)}
            </div>
            <span style={{ fontSize:10.5, color:"var(--content-faint)", fontFamily:"var(--font-mono)" }}>{d.label}</span>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:14, marginTop:10, fontSize:11.5, color:"var(--content-muted)" }}>
        {series.map(s=><span key={s.label} style={{ display:"flex", alignItems:"center", gap:5 }}><span style={{ width:9, height:9, borderRadius:2, background:s.color }} />{s.label}</span>)}
      </div>
    </div>
  );
}

const mono = (t) => <span style={{ fontFamily:"var(--font-mono)", fontSize:11.5, color:"var(--ec-link)" }}>{t}</span>;
const num  = (t) => <span style={{ fontVariantNumeric:"tabular-nums" }}>{t}</span>;
const bdg  = (tone,label) => <Badge tone={tone} leadingDot size="sm">{label}</Badge>;

/* ═══════════════════════════════════════════════════════════════════════════
   REINSURANCE — fully interactive module with a shared session store
   Routes mirrored: treaty · add-treaty · treaty-details · facultative ·
   brokers · reinsurers · compliance · reports
   ═══════════════════════════════════════════════════════════════════════ */

const RX_STATUS_TONE = { Approved:"success", Pending:"warning", Declined:"danger", "Pending Placement":"info", Placed:"success", "Pending Renewal":"warning", Expired:"neutral", Active:"success", "Info Requested":"info" };

let RX_ID = 1;
const rxId = () => `rx${RX_ID++}`;

const RX_TREATIES_SEED = [
  { id:rxId(), num:"1100177", name:"Medical Quota Share Treaty 2026 Test 2", type:"Treaty-Based", sub:"Quota Share", effective:"2026-01-01", expiry:"2026-12-31", status:"Approved", product:"Jumbo Health Corporate", year:"2026", epi:"400,000,000", retention:"20%", sumInsured:"50,000,000", commission:"21%", profitCommission:"NA", frequency:"Quarterly", participants:[["ZEP-RE PTA Reinsurance Company","95%"],["Kenya Reinsurance Corporation Limited","5%"]], rules:[{ rid:"RR-10010037", name:"Large Group Referral", category:"Underwriting & Pricing", trigger:"Covered Lives", condition:"Is Over", parameter:"500", action:"Auto-Reject", status:"Active" }] },
  { id:rxId(), num:"1100176", name:"Medical Quota Share Treaty 2026 Test", type:"Treaty-Based", sub:"Quota Share", effective:"2026-01-01", expiry:"2026-12-31", status:"Approved", product:"Jumbo Health Corporate", year:"2026", epi:"350,000,000", retention:"25%", sumInsured:"45,000,000", commission:"20%", profitCommission:"NA", frequency:"Quarterly", participants:[["Swiss Re Ltd","60%"],["Munich Re Ltd","40%"]], rules:[] },
  { id:rxId(), num:"1100175", name:"Treaty ABC", type:"Treaty-Based", sub:"Quota Share", effective:"2026-04-08", expiry:"2026-04-25", status:"Pending", product:"Corporate Health", year:"2026", epi:"120,000,000", retention:"30%", sumInsured:"20,000,000", commission:"18%", profitCommission:"NA", frequency:"Annually", participants:[["Continental Reinsurance Limited","100%"]], rules:[] },
  { id:rxId(), num:"1100173", name:"Treaty ABC", type:"Treaty-Based", sub:"Excess Of Loss", effective:"2026-04-20", expiry:"2026-04-25", status:"Pending", product:"Corporate Health", year:"2026", epi:"80,000,000", retention:"KES 2M", sumInsured:"25,000,000", commission:"15%", profitCommission:"NA", frequency:"Annually", participants:[["Africa Reinsurance Corporation Limited","100%"]], rules:[] },
  { id:rxId(), num:"1100151", name:"Medical Expenses XOL Treaty 2026", type:"Treaty-Based", sub:"Excess Of Loss", effective:"2026-01-01", expiry:"2026-12-31", status:"Approved", product:"Jumbo Health Corporate", year:"2026", epi:"200,000,000", retention:"KES 5M", sumInsured:"40,000,000", commission:"17%", profitCommission:"5%", frequency:"Quarterly", participants:[["Munich Re Ltd","50%"],["Swiss Re Ltd","50%"]], rules:[] },
  { id:rxId(), num:"1100150", name:"Medical QS Treaty 2026", type:"Treaty-Based", sub:"Quota Share", effective:"2026-01-01", expiry:"2026-12-31", status:"Approved", product:"Jumbo Health Corporate", year:"2026", epi:"300,000,000", retention:"22%", sumInsured:"48,000,000", commission:"21%", profitCommission:"NA", frequency:"Quarterly", participants:[["Kenya Reinsurance Corporation Limited","70%"],["ZEP-RE PTA Reinsurance Company","30%"]], rules:[] },
  { id:rxId(), num:"1100152", name:"Reinsurance Treaty 2026", type:"Treaty-Based", sub:"Excess Of Loss", effective:"2026-04-01", expiry:"2026-12-31", status:"Pending", product:"Corporate Health", year:"2026", epi:"150,000,000", retention:"KES 3M", sumInsured:"35,000,000", commission:"16%", profitCommission:"NA", frequency:"Quarterly", participants:[["Continental Reinsurance Limited","60%"],["Africa Reinsurance Corporation Limited","40%"]], rules:[] },
];

const RX_TREATY_EXCLUSIONS = ["Terrorism exclusion","Computer Loss General Exclusion","Political risks exclusion","War and civil war exclusion","Passive War","Occupational diseases","Nuclear energy risks exclusion","Ex-Gratia payments","Pandemic and Epidemic Exclusions","Life Assurance","Policies issued for periods longer than 12 months"];
const RX_TREATY_BENEFITS = ["Inpatient","Outpatient","Dental","End of Life","Optical"];

const RX_BROKERS_SEED = [
  { id:rxId(), name:"Harshad", code:"BR0232", added:"2026-04-23", email:"anna@edencaremedical.com", phone:"+25043434343", license:"234232323", expiry:"2026-04-30", status:"Pending" },
  { id:rxId(), name:"Reinsurance Broker", code:"BR97645", added:"2026-03-06", email:"mary@rb.com", phone:"+25074567890", license:"IRA/06R/009/2025", expiry:"2026-08-14", status:"Declined" },
  { id:rxId(), name:"Eden Care Insurance Brokers", code:"BR97645", added:"2026-03-02", email:"soludo@edencaremedical.com", phone:"+25074567890", license:"IRA/06R/009/2023", expiry:"2026-12-30", status:"Approved" },
  { id:rxId(), name:"Global Reinsurance Brokers Limited", code:"BR0147", added:"2025-06-10", email:"jmutuku@globalre.co.ke", phone:"+254701456789", license:"IRA/06R/012/2025", expiry:"2025-12-31", status:"Approved" },
];

const RX_REINSURERS_SEED = [
  { id:rxId(), name:"Continental Reinsurance Limited", code:"CRL12045", contact:"Anne Wanjiku", email:"ann@cr.com", phone:"+25472038944", license:"IRA/05R/101/2024", expiry:"2026-09-09", status:"Pending" },
  { id:rxId(), name:"Continental Reinsurance Limited", code:"CRL12045", contact:"Mary Wanjiku", email:"mary@cr.com", phone:"+25472038944", license:"IRA/06R/040/2024", expiry:"2026-11-24", status:"Pending" },
  { id:rxId(), name:"Kenya Reinsurance Corporation Limited", code:"KRC31005", contact:"Beatrice Wambui", email:"bwambui@kenyare.co.ke", phone:"+25472038944", license:"IRA/08R/112/2024", expiry:"2025-12-31", status:"Approved" },
  { id:rxId(), name:"Munich Re Ltd", code:"MRC10034", contact:"Markus Schmidt", email:"markus.schmidt@munichre.com", phone:"+254728389110", license:"IRA/13R/135/2025", expiry:"2025-12-31", status:"Pending" },
  { id:rxId(), name:"Swiss Re Ltd", code:"SWR10012", contact:"Anna Keller", email:"anna.keller@swissre.com", phone:"+254758285123", license:"IRA/12R/130/2025", expiry:"2025-12-31", status:"Approved" },
  { id:rxId(), name:"ZEP-RE PTA Reinsurance Company", code:"ZEP98077", contact:"Fatima Hassan", email:"fhassan@zep-re.com", phone:"+254726998877", license:"IRA/10R/120/2024", expiry:"2025-12-31", status:"Approved" },
  { id:rxId(), name:"Africa Reinsurance Corporation Limited", code:"ARC70032", contact:"Charles Ochieng", email:"cochieng@africare.com", phone:"+254722678123", license:"IRA/11R/123/2024", expiry:"2025-12-31", status:"Approved" },
];

const RX_FAC_SEED = [
  { id:rxId(), ref:"10003005", insured:"Kenya", sumInsured:"20,000", start:"2026-04-12", days:23, status:"Pending Placement", reinsurer:null },
];

/* ── Shared store (context survives flow navigation) ── */
const ReinsuranceCtx = createContext(null);
const useRx = () => useContext(ReinsuranceCtx);

function ReinsuranceProvider({ children }) {
  const [treaties, setTreaties] = useState(RX_TREATIES_SEED);
  const [brokers, setBrokers] = useState(RX_BROKERS_SEED);
  const [reinsurers, setReinsurers] = useState(RX_REINSURERS_SEED);
  const [facultative, setFacultative] = useState(RX_FAC_SEED);
  const [toast, setToast] = useState(null);
  const notify = useCallback((msg, tone="success") => {
    const t = { msg, tone, id: Date.now() };
    setToast(t);
    setTimeout(() => setToast(cur => (cur && cur.id === t.id ? null : cur)), 2800);
  }, []);

  const nextTreatyNum = () => String(Math.max(...treaties.map(t=>parseInt(t.num)||1100000)) + 1);

  const api = {
    treaties, brokers, reinsurers, facultative, notify,
    addTreaty: (data) => { const t = { id:rxId(), num:nextTreatyNum(), type:"Treaty-Based", status:"Pending", product:data.product||"Corporate Health", participants:data.participants||[], rules:[], profitCommission:"NA", retention:data.retention||"—", sumInsured:data.sumInsured||"—", commission:data.commission||"—", ...data }; setTreaties(l=>[t,...l]); notify(`Treaty ${t.num} created — sent to Compliance`); return t; },
    addBroker: (data) => { setBrokers(l=>[{ id:rxId(), added:new Date().toISOString().slice(0,10), status:"Pending", ...data }, ...l]); notify("Broker saved — sent to Compliance"); },
    addReinsurer: (data) => { setReinsurers(l=>[{ id:rxId(), status:"Pending", ...data }, ...l]); notify("Reinsurer saved — sent to Compliance"); },
    setTreatyStatus: (id, status) => { setTreaties(l=>l.map(t=>t.id===id?{...t,status}:t)); notify(`Treaty ${status.toLowerCase()}`); },
    setBrokerStatus: (id, status) => { setBrokers(l=>l.map(b=>b.id===id?{...b,status}:b)); notify(`Broker ${status.toLowerCase()}`); },
    setReinsurerStatus: (id, status) => { setReinsurers(l=>l.map(r=>r.id===id?{...r,status}:r)); notify(`Reinsurer ${status.toLowerCase()}`); },
    addRule: (treatyId, rule) => { setTreaties(l=>l.map(t=>t.id===treatyId?{...t, rules:[...(t.rules||[]), { rid:`RR-${Math.floor(10000000+Math.random()*89999999)}`, status:"Active", ...rule }]}:t)); notify("Rule added to treaty"); },
    allocate: (facId, reinsurer) => { setFacultative(l=>l.map(f=>f.id===facId?{...f, status:"Placed", reinsurer}:f)); notify(`Allocated to ${reinsurer}`); },
  };
  return (
    <ReinsuranceCtx.Provider value={api}>
      {children}
      {toast && (
        <div style={{ position:"fixed", bottom:20, left:"50%", transform:"translateX(-50%)", zIndex:9999, display:"flex", alignItems:"center", gap:9, padding:"11px 16px", borderRadius:"var(--radius-md)", background:"var(--content-strong)", color:"var(--content-onInverse)", boxShadow:"var(--elev-3)", fontSize:13, fontFamily:"var(--font-body)", animation:"fadeIn 200ms var(--ease-decelerate)" }}>
          <span style={{ width:18, height:18, borderRadius:"50%", background:toast.tone==="danger"?"var(--ec-destructive)":"var(--ec-primary)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <Icon name={toast.tone==="danger"?"X":"Check"} size={11} color="#fff" strokeWidth={3} />
          </span>
          {toast.msg}
        </div>
      )}
    </ReinsuranceCtx.Provider>
  );
}

/* ── Reinsurance status pill ── */
function RxStatus({ value }) { return <Badge tone={RX_STATUS_TONE[value]||"neutral"} leadingDot size="sm">{value}</Badge>; }

/* ── Modal overlay ── */
function RxModal({ title, subtitle, onClose, children, footer, width=520 }) {
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, zIndex:9000, background:"rgba(23,24,25,0.45)", display:"flex", alignItems:"center", justifyContent:"center", padding:20, animation:"fadeIn 150ms var(--ease-decelerate)" }}>
      <div onClick={e=>e.stopPropagation()} style={{ width, maxWidth:"100%", maxHeight:"90vh", overflow:"auto", background:"var(--bg-surface)", borderRadius:"var(--radius-lg)", boxShadow:"var(--elev-4)", display:"flex", flexDirection:"column" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", padding:"16px 18px", borderBottom:"1px solid var(--border-subtle)" }}>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"var(--content-strong)" }}>{title}</div>
            {subtitle&&<div style={{ fontSize:12, color:"var(--content-muted)", marginTop:2 }}>{subtitle}</div>}
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", padding:4 }}><Icon name="X" size={18} color="var(--content-muted)" /></button>
        </div>
        <div style={{ padding:18, flex:1 }}>{children}</div>
        {footer&&<div style={{ padding:"12px 18px", borderTop:"1px solid var(--border-subtle)", display:"flex", justifyContent:"flex-end", gap:8 }}>{footer}</div>}
      </div>
    </div>
  );
}

/* ── Toolbar chip dropdown (status filter) ── */
/* ── Flexible date parser (DD-MM-YYYY, YYYY-MM-DD, "15 Apr 2025") ── */
function rxParseDate(s) {
  if (s==null) return null;
  s = String(s).trim();
  if (!s || s==="—" || /just now/i.test(s)) return null;
  let m = s.match(/^(\d{2})-(\d{2})-(\d{4})/); if (m) return new Date(+m[3], +m[2]-1, +m[1]).getTime();
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return new Date(+m[1], +m[2]-1, +m[3]).getTime();
  const t = Date.parse(s); return isNaN(t) ? null : t;
}

/* ── Working date-range filter (DS: date-range-picker) ── */
/* ── DS calendar (date-range-picker / calendar) ── */
const SX_DOW = ["Su","Mo","Tu","We","Th","Fr","Sa"];
const SX_MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const ymd = (d) => d ? `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}` : "";

function DSCalendar({ from, to, onPick }) {
  const init = from ? new Date(from) : new Date(2026, 3, 1);
  const [view, setView] = useState({ y:init.getFullYear(), m:init.getMonth() });
  const fromT = from ? new Date(from).setHours(0,0,0,0) : null;
  const toT = to ? new Date(to).setHours(0,0,0,0) : null;
  const startDow = new Date(view.y, view.m, 1).getDay();
  const dim = new Date(view.y, view.m+1, 0).getDate();
  const cells = [...Array(startDow).fill(null), ...Array.from({length:dim},(_,i)=>i+1)];
  const move = (delta) => setView(v => { const d = new Date(v.y, v.m+delta, 1); return { y:d.getFullYear(), m:d.getMonth() }; });
  const chev = { width:26, height:26, borderRadius:"var(--radius-sm)", border:"1px solid var(--border-base)", background:"var(--bg-surface)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" };
  return (
    <div style={{ width:7*34 }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
        <button onClick={()=>move(-1)} style={chev}><span style={{ display:"flex", transform:"scaleX(-1)" }}><Icon name="ChevronRight" size={13} color="var(--content-muted)" /></span></button>
        <div style={{ fontSize:12.5, fontWeight:600, color:"var(--content-strong)" }}>{SX_MONTHS[view.m]} {view.y}</div>
        <button onClick={()=>move(1)} style={chev}><Icon name="ChevronRight" size={13} color="var(--content-muted)" /></button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(7,34px)", marginBottom:2 }}>
        {SX_DOW.map(d=><div key={d} style={{ textAlign:"center", fontSize:11, fontWeight:600, color:"var(--content-muted)", height:24, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--font-mono)" }}>{d}</div>)}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(7,34px)" }}>
        {cells.map((day,k)=>{
          if (!day) return <div key={`e${k}`} style={{ width:34, height:32 }} />;
          const t = new Date(view.y, view.m, day).setHours(0,0,0,0);
          const sel = fromT===t || toT===t;
          const inRange = fromT && toT && t>fromT && t<toT;
          return (
            <button key={k} onClick={()=>onPick(new Date(view.y, view.m, day))} style={{ width:34, height:32, border:"none", cursor:"pointer", fontSize:12, fontFamily:"var(--font-body)", borderRadius:"var(--radius-sm)",
              background: sel?"var(--ec-primary)":inRange?"var(--ec-secondary)":"transparent",
              color: sel?"#fff":"var(--content-base)", fontWeight:sel?600:400 }}>{day}</button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Single date field (DS: date-picker) — replaces native date inputs ── */
function DateField({ value, onChange, placeholder="Select date", error }) {
  const [open, setOpen] = useState(false);
  const fmt = (s) => s ? new Date(s).toLocaleDateString("en-GB",{ day:"2-digit", month:"short", year:"numeric" }) : "";
  return (
    <div style={{ position:"relative" }}>
      <button type="button" onClick={()=>setOpen(o=>!o)} className="sb-input" style={{ display:"flex", alignItems:"center", justifyContent:"space-between", textAlign:"left", cursor:"pointer", borderColor:error?"var(--ec-destructive)":undefined, color:value?"var(--content-strong)":"var(--content-faint)" }}>
        {value ? fmt(value) : placeholder}
        <Icon name="Calendar" size={14} color="var(--content-faint)" />
      </button>
      {open && <>
        <div onClick={()=>setOpen(false)} style={{ position:"fixed", inset:0, zIndex:10 }} />
        <div style={{ position:"absolute", top:40, left:0, zIndex:11, background:"var(--bg-surface)", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-md)", boxShadow:"var(--elev-2)", padding:14 }}>
          <DSCalendar from={value} to={value} onPick={(d)=>{ onChange && onChange({ target:{ value:ymd(d) } }); setOpen(false); }} />
        </div>
      </>}
    </div>
  );
}

/* ── Working date-range filter (DS: date-range-picker) ── */
function RxDateRange({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const active = value.from || value.to;
  const fmt = (s) => s ? new Date(s).toLocaleDateString("en-GB",{ day:"2-digit", month:"short", year:"numeric" }) : "…";
  const label = active ? `${fmt(value.from)} → ${fmt(value.to)}` : "Pick a date range";
  const pick = (date) => {
    const ds = ymd(date);
    if (!value.from || (value.from && value.to)) onChange({ from:ds, to:"" });
    else if (new Date(ds) < new Date(value.from)) onChange({ from:ds, to:value.from });
    else onChange({ from:value.from, to:ds });
  };
  return (
    <div style={{ position:"relative" }}>
      <button onClick={()=>setOpen(o=>!o)} style={{ display:"flex", alignItems:"center", gap:5, padding:"0 10px", height:36, border:`1px solid ${active?"var(--ec-primary)":"var(--ec-border)"}`, borderRadius:"var(--radius-md)", background:active?"var(--ec-secondary)":"var(--bg-surface)", fontSize:12.5, color:active?"var(--ec-primary)":"var(--content-muted)", cursor:"pointer", fontFamily:"var(--font-body)" }}>
        <Icon name="Calendar" size={13} color={active?"var(--ec-primary)":"var(--content-faint)"} />{label}
        {active && <span onClick={(e)=>{ e.stopPropagation(); onChange({from:"",to:""}); }} style={{ display:"flex", marginLeft:2 }}><Icon name="X" size={12} color="var(--ec-primary)" /></span>}
      </button>
      {open && <>
        <div onClick={()=>setOpen(false)} style={{ position:"fixed", inset:0, zIndex:10 }} />
        <div style={{ position:"absolute", top:40, left:0, zIndex:11, background:"var(--bg-surface)", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-md)", boxShadow:"var(--elev-2)", padding:14 }}>
          <div style={{ fontSize:11, color:"var(--content-muted)", marginBottom:10 }}>{value.from ? (value.to ? "Range selected" : "Select end date") : "Select start date"}</div>
          <DSCalendar from={value.from} to={value.to} onPick={pick} />
          <div style={{ display:"flex", justifyContent:"space-between", gap:8, marginTop:12, borderTop:"1px solid var(--border-subtle)", paddingTop:10 }}>
            <Button variant="tertiary" size="xs" onClick={()=>onChange({from:"",to:""})}>Clear</Button>
            <Button variant="primary" size="xs" onClick={()=>setOpen(false)}>Done</Button>
          </div>
        </div>
      </>}
    </div>
  );
}

function RxFilterMenu({ label, value, options, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position:"relative" }}>
      <button onClick={()=>setOpen(o=>!o)} style={{ display:"flex", alignItems:"center", gap:5, padding:"0 12px", height:36, border:"1px solid var(--ec-border)", borderRadius:"var(--radius-md)", background:"var(--bg-surface)", fontSize:12.5, color:"var(--content-base)", cursor:"pointer", fontFamily:"var(--font-body)" }}>
        {value==="All"?label:value}<Icon name="ChevronDown" size={12} color="var(--content-faint)" />
      </button>
      {open && <>
        <div onClick={()=>setOpen(false)} style={{ position:"fixed", inset:0, zIndex:10 }} />
        <div style={{ position:"absolute", top:34, left:0, zIndex:11, background:"var(--bg-surface)", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-md)", boxShadow:"var(--elev-2)", padding:4, minWidth:150 }}>
          {options.map(o=>(
            <button key={o} onClick={()=>{ onChange(o); setOpen(false); }} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", width:"100%", padding:"7px 10px", border:"none", background:o===value?"var(--ec-secondary)":"transparent", borderRadius:"var(--radius-sm)", fontSize:12.5, color:o===value?"var(--ec-primary)":"var(--content-base)", cursor:"pointer", fontFamily:"var(--font-body)", textAlign:"left", fontWeight:o===value?600:400 }}>
              {o}{o===value && <Icon name="Check" size={13} color="var(--ec-primary)" />}
            </button>
          ))}
        </div>
      </>}
    </div>
  );
}

/* ── Columns visibility toggle ── */
function RxColumns({ columns, hidden, onToggle }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position:"relative" }}>
      <button onClick={()=>setOpen(o=>!o)} style={{ display:"flex", alignItems:"center", gap:5, padding:"0 12px", height:36, border:"1px solid var(--ec-border)", borderRadius:"var(--radius-md)", background:"var(--bg-surface)", fontSize:12.5, color:"var(--content-base)", cursor:"pointer", fontFamily:"var(--font-body)" }}>
        <Icon name="SlidersHorizontal" size={12} color="var(--content-faint)" />Columns
      </button>
      {open && <>
        <div onClick={()=>setOpen(false)} style={{ position:"fixed", inset:0, zIndex:10 }} />
        <div style={{ position:"absolute", top:34, right:0, zIndex:11, background:"var(--bg-surface)", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-md)", boxShadow:"var(--elev-2)", padding:6, minWidth:180, maxHeight:260, overflow:"auto" }}>
          {columns.map(c=>(
            <button key={c.key} onClick={()=>onToggle(c.key)} style={{ display:"flex", alignItems:"center", gap:8, width:"100%", padding:"6px 8px", border:"none", background:"transparent", borderRadius:"var(--radius-sm)", fontSize:12.5, color:"var(--content-base)", cursor:"pointer", fontFamily:"var(--font-body)", textAlign:"left" }}>
              <span style={{ width:15, height:15, borderRadius:3, border:`1.5px solid ${hidden.has(c.key)?"var(--border-base)":"var(--ec-primary)"}`, background:hidden.has(c.key)?"transparent":"var(--ec-primary)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                {!hidden.has(c.key) && <Icon name="Check" size={10} color="#fff" strokeWidth={3} />}
              </span>
              {c.label}
            </button>
          ))}
        </div>
      </>}
    </div>
  );
}

/* ── Interactive list: search + filter + columns + pagination + row click ── */
/* DS Table — columns:{key,header|label,align,numeric,render,sortable,width}; rows; rowKey; onRowClick; sortBy:{key,dir}; onSortChange. */
function Table({ columns, rows, rowKey, onRowClick, sortBy, onSortChange }) {
  const alignOf = (col) => col.align || (col.numeric ? "right" : "left");
  return (
    <div style={{ overflowX:"auto" }}>
      <table className="sb-table">
        <thead>
          <tr>
            {columns.map(col => {
              const sorted = sortBy && sortBy.key===col.key;
              const cls = (col.sortable?"is-sortable":"") + (sorted?" is-sorted":"");
              return (
                <th key={col.key} className={cls||undefined} style={{ textAlign:alignOf(col), width:col.width }}
                  onClick={col.sortable&&onSortChange ? ()=>onSortChange({ key:col.key, dir: sorted&&sortBy.dir==="asc"?"desc":"asc" }) : undefined}>
                  <span style={{ display:"inline-flex", alignItems:"center", gap:4, justifyContent:alignOf(col)==="right"?"flex-end":"flex-start" }}>
                    {col.header||col.label}
                    {col.sortable && <Icon name={sorted?(sortBy.dir==="asc"?"ChevronUp":"ChevronDown"):"ChevronsUpDown"} size={12} color={sorted?"var(--content-strong)":"var(--content-faint)"} />}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={rowKey?row[rowKey]:ri} onClick={onRowClick?()=>onRowClick(row):undefined} style={{ cursor:onRowClick?"pointer":"default" }}>
              {columns.map(col => (
                <td key={col.key} style={{ textAlign:alignOf(col) }}>{col.render ? col.render(row[col.key], row) : row[col.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RxList({ stats, columns, rows, statusKey="status", statuses, search, dateKey, addLabel, onAdd, onRowClick, perPage=10, footLabel="results" }) {
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");
  const [range, setRange] = useState({ from:"", to:"" });
  const [hidden, setHidden] = useState(new Set());
  const [page, setPage] = useState(1);
  const toggleCol = (k) => setHidden(h => { const n=new Set(h); n.has(k)?n.delete(k):n.add(k); return n; });
  let filtered = status==="All" ? rows : rows.filter(r => r[statusKey]===status);
  if (search && query.trim()) {
    const q = query.toLowerCase();
    filtered = filtered.filter(r => search.some(k => String(r[k]??"").toLowerCase().includes(q)));
  }
  if (dateKey && (range.from || range.to)) {
    const from = range.from ? new Date(range.from).getTime() : -Infinity;
    const to = range.to ? new Date(range.to).getTime()+86400000 : Infinity;
    filtered = filtered.filter(r => { const t = rxParseDate(r[dateKey]); return t!=null && t>=from && t<=to; });
  }
  const pages = Math.max(1, Math.ceil(filtered.length/perPage));
  const cur = Math.min(page, pages);
  const pageRows = filtered.slice((cur-1)*perPage, cur*perPage);
  const visCols = columns.filter(c => !hidden.has(c.key));
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      {stats && <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>{stats.map((s,i)=><StatCard key={i} {...s} />)}</div>}
      <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
        {search && (
          <SearchInput value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}} placeholder="Search…" />
        )}
        {statuses && <RxFilterMenu label="All" value={status} options={["All",...statuses]} onChange={(v)=>{setStatus(v);setPage(1);}} />}
        {dateKey && <RxDateRange value={range} onChange={(v)=>{setRange(v);setPage(1);}} />}
        <RxColumns columns={columns} hidden={hidden} onToggle={toggleCol} />
        {addLabel && <div style={{ marginLeft:"auto" }}><Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={13} />} onClick={onAdd}>{addLabel}</Button></div>}
      </div>
      <div className="sb-card" style={{ padding:0, overflow:"hidden" }}>
        {filtered.length===0
          ? <EmptyState icon="Inbox" title="No results" desc={query?`No records match “${query}”.`:status!=="All"?`No records with status “${status}”.`:"No records to display."} />
          : <Table
              columns={visCols.map(c=>({ key:c.key, header:c.label, align:c.align, numeric:c.numeric, render:(_v,row)=>c.render?c.render(row):row[c.key] }))}
              rows={pageRows}
              onRowClick={onRowClick}
            />}
        <div style={{ padding:"10px 16px", borderTop:"1px solid var(--border-subtle)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontSize:12, color:"var(--content-muted)" }}>Total {footLabel}: {filtered.length}</span>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <Pagination total={filtered.length} pageSize={perPage} current={cur} onChange={setPage} />
            <span style={{ fontSize:11.5, color:"var(--content-faint)" }}>{perPage} / page</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Breadcrumb + back ── */
function RxCrumb({ trail, onBack }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
      <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 10px", border:"1px solid var(--border-base)", borderRadius:"var(--radius-md)", background:"var(--bg-surface)", fontSize:12.5, color:"var(--content-base)", cursor:"pointer", fontFamily:"var(--font-body)" }}>
        <Icon name="ArrowLeft" size={13} color="var(--content-muted)" />Back
      </button>
      <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:12.5, color:"var(--content-muted)" }}>
        {trail.map((t,i)=>(<span key={i} style={{ display:"flex", alignItems:"center", gap:6 }}>{i>0 && <Icon name="ChevronRight" size={12} color="var(--content-faint)" />}<span style={{ color:i===trail.length-1?"var(--content-strong)":"var(--content-muted)", fontWeight:i===trail.length-1?600:400 }}>{t}</span></span>))}
      </div>
    </div>
  );
}

/* ── Add Treaty form (functional, validates, persists) ── */
function RxAddTreaty({ onCancel }) {
  const rx = useRx();
  const [f, setF] = useState({ name:"", year:"2026", epi:"", product:"", basis:"", sub:"", frequency:"", effective:"", expiry:"" });
  const [benefits, setBenefits] = useState(["Inpatient","Outpatient","Dental","End of Life","Optical"]);
  const [touched, setTouched] = useState(false);
  const set = (k,v) => setF(s=>({...s,[k]:v}));
  const required = ["name","year","epi","sub","frequency","effective","expiry"];
  const missing = required.filter(k=>!f[k]);
  const dateError = f.effective && f.expiry && f.effective >= f.expiry;
  const valid = missing.length===0 && !dateError;
  const submit = () => { setTouched(true); if (!valid) return; rx.addTreaty({ name:f.name, year:f.year, epi:f.epi, product:f.product||"Corporate Health", sub:f.sub, frequency:f.frequency, effective:f.effective, expiry:f.expiry }); onCancel(); };
  const field = (label, el) => <div style={{ display:"flex", flexDirection:"column", gap:4 }}><label className="sb-label">{label}</label>{el}</div>;
  const sel = (k, ph, opts) => <Select value={f[k]} onChange={e=>set(k,e.target.value)} placeholder={ph} options={opts} invalid={touched&&!f[k]&&required.includes(k)} />;
  const inp = (k, props={}) => <input className="sb-input" value={f[k]} onChange={e=>set(k,e.target.value)} {...props} style={{ borderColor:touched&&!f[k]&&required.includes(k)?"var(--ec-destructive)":undefined }} />;
  return (
    <div>
      <RxCrumb trail={["Reinsurance","Treaties","Add Treaty"]} onBack={onCancel} />
      <div className="sb-card" style={{ maxWidth:760, margin:"0 auto" }}>
        <div style={{ fontSize:17, fontWeight:700, color:"var(--content-strong)", fontFamily:"var(--font-body)" }}>Create New Treaty</div>
        <div style={{ fontSize:12.5, color:"var(--content-muted)", marginTop:2, marginBottom:20 }}>Fill in the treaty details and create the treaty</div>
        {touched && !valid && <div style={{ marginBottom:14 }}><InlineNotif tone="danger" title="Please complete the required fields">{dateError?"Effective date must be before expiry date.":`${missing.length} required field${missing.length>1?"s":""} still empty.`}</InlineNotif></div>}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          {field("Treaty Name *", inp("name",{placeholder:"e.g. Medical Quota Share Treaty 2026"}))}
          {field("Treaty Year *", inp("year",{placeholder:"2026"}))}
          {field("Estimated Premium Income *", inp("epi",{type:"number",placeholder:"400000000"}))}
          {field("Products", sel("product","Select products",["Jumbo Health Corporate","Corporate Health","SME Health"]))}
          {field("Treaty Basis *", sel("basis","Select Treaty Basis",["Portfolio Basis","Underwriting Year Basis"]))}
          {field("Treaty Sub-type *", sel("sub","Select Sub-type",["Quota Share","Excess Of Loss"]))}
          {field("Payment Frequency *", sel("frequency","Select Frequency",["Monthly","Quarterly","Annually"]))}
          {field("Reinsurers Participants *", sel("participant","Select Participants",rx.reinsurers.map(r=>r.name)))}
          {field("Effective Date *", inp("effective",{type:"date"}))}
          {field("Expiry Date *", inp("expiry",{type:"date"}))}
        </div>
        <div style={{ marginTop:14 }}>
          <label className="sb-label">Linked Benefits *</label>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap", alignItems:"center" }}>
            {benefits.map(b=>(
              <span key={b} style={{ display:"inline-flex", alignItems:"center", gap:5, padding:"4px 8px 4px 10px", background:"var(--ec-secondary)", color:"var(--ec-primary)", borderRadius:"var(--radius-full)", fontSize:12, fontWeight:500 }}>
                {b}<button onClick={()=>setBenefits(x=>x.filter(y=>y!==b))} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", padding:0 }}><Icon name="X" size={12} color="var(--ec-primary)" /></button>
              </span>
            ))}
            {RX_TREATY_BENEFITS.filter(b=>!benefits.includes(b)).map(b=>(
              <button key={b} onClick={()=>setBenefits(x=>[...x,b])} style={{ display:"flex", alignItems:"center", gap:4, padding:"4px 10px", border:"1px dashed var(--border-base)", borderRadius:"var(--radius-full)", background:"transparent", fontSize:12, color:"var(--content-muted)", cursor:"pointer", fontFamily:"var(--font-body)" }}><Icon name="Plus" size={12} color="var(--content-muted)" />{b}</button>
            ))}
          </div>
        </div>
        <div style={{ marginTop:14 }}>
          <label className="sb-label">Upload Supporting Documents *</label>
          <div style={{ padding:"22px", borderRadius:"var(--radius-md)", border:"2px dashed var(--border-base)", background:"var(--bg-sunken)", textAlign:"center", display:"flex", flexDirection:"column", alignItems:"center", gap:6, cursor:"pointer" }}>
            <Icon name="Upload" size={20} color="var(--content-muted)" />
            <span style={{ fontSize:13, color:"var(--content-base)", fontWeight:500 }}>Click to upload or drag and drop</span>
            <span style={{ fontSize:11, color:"var(--content-faint)" }}>PDF, Excel (.xls, .xlsx), CSV, Word (.doc, .docx) — max. 5MB</span>
          </div>
        </div>
        <div style={{ display:"flex", gap:8, marginTop:20 }}>
          <Button variant="primary" onClick={submit}>Create Treaty</Button>
          <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        </div>
      </div>
    </div>
  );
}

/* ── Add Rule modal ── */
function RxAddRule({ treatyId, onClose }) {
  const rx = useRx();
  const [r, setR] = useState({ name:"", category:"Underwriting & Pricing", trigger:"Covered Lives", condition:"Is Over", parameter:"", action:"Auto-Reject" });
  const set = (k,v)=>setR(s=>({...s,[k]:v}));
  const valid = r.name && r.parameter;
  const field = (label, el) => <div style={{ display:"flex", flexDirection:"column", gap:4 }}><label className="sb-label">{label}</label>{el}</div>;
  const sel = (k, opts) => <Select value={r[k]} onChange={e=>set(k,e.target.value)} options={opts} />;
  return (
    <RxModal title="Add Rule" subtitle="Define an automated underwriting rule for this treaty" onClose={onClose} width={560}
      footer={<><Button variant="secondary" size="sm" onClick={onClose}>Cancel</Button><Button variant="primary" size="sm" disabled={!valid} onClick={()=>{ rx.addRule(treatyId, r); onClose(); }}>Add Rule</Button></>}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        {field("Rule Name *", <Input value={r.name} onChange={e=>set("name",e.target.value)} placeholder="e.g. Large Group Referral" />)}
        {field("Category", sel("category",["Underwriting & Pricing","Claims","Compliance","Capacity"]))}
        {field("Trigger Criteria", sel("trigger",["Covered Lives","Sum Insured","Claim Amount","Loss Ratio"]))}
        {field("Condition", sel("condition",["Is Over","Is Under","Equals","Between"]))}
        {field("Parameter *", <Input value={r.parameter} onChange={e=>set("parameter",e.target.value)} placeholder="e.g. 500" />)}
        {field("System Action", sel("action",["Auto-Reject","Auto-Refer","Flag for Review","Auto-Approve"]))}
      </div>
    </RxModal>
  );
}

/* ── Bordereaux modal ── */
function RxBordereaux({ treaty, onClose }) {
  const [tab, setTab] = useState("premium");
  return (
    <RxModal title="Premium & Claims Bordereaux" subtitle={`${treaty.name} · ${treaty.num}`} onClose={onClose} width={720}
      footer={<><Button variant="secondary" size="sm" leadingIcon={<Icon name="Download" size={13} />} onClick={onClose}>Export CSV</Button><Button variant="primary" size="sm" onClick={onClose}>Done</Button></>}>
      <div style={{ display:"flex", gap:3, background:"var(--bg-sunken)", padding:3, borderRadius:"var(--radius-md)", width:"fit-content", marginBottom:14 }}>
        {[["premium","Premium Bordereaux"],["claims","Claims Bordereaux"]].map(([id,label])=>(
          <button key={id} onClick={()=>setTab(id)} style={{ padding:"5px 14px", borderRadius:"var(--radius-sm)", border:"none", cursor:"pointer", fontSize:12.5, fontFamily:"var(--font-body)", background:tab===id?"var(--bg-surface)":"transparent", fontWeight:tab===id?600:400, color:tab===id?"var(--content-strong)":"var(--content-muted)", boxShadow:tab===id?"var(--elev-1)":"none" }}>{label}</button>
        ))}
      </div>
      <div style={{ overflowX:"auto" }}>
        {tab==="premium"
          ? <table className="sb-table"><thead><tr><th>Period</th><th>Gross Prem.</th><th>Retention</th><th>Ceded</th><th>Commission</th><th>Tax</th><th>Net Prem.</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>Q1 2026</td><td>{num("6.2M")}</td><td>{num("0.6M")}</td><td>{num("5.6M")}</td><td>{num("0.56M")}</td><td>{num("0.11M")}</td><td>{num("4.93M")}</td><td>{bdg("success","Paid")}</td></tr>
                <tr><td>Q2 2026</td><td>{num("3.0M")}</td><td>{num("0.9M")}</td><td>{num("2.1M")}</td><td>{num("0.21M")}</td><td>{num("0.04M")}</td><td>{num("1.85M")}</td><td>{bdg("warning","Due")}</td></tr>
              </tbody></table>
          : <table className="sb-table"><thead><tr><th>Claim Ref.</th><th>Period</th><th>Claims Paid</th><th>Ceded Claims</th><th>Recovered</th><th>Outstanding</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>{mono("CLM-0885")}</td><td>Q1 2026</td><td>{num("280K")}</td><td>{num("224K")}</td><td>{num("224K")}</td><td>{num("0")}</td><td>{bdg("success","Recovered")}</td></tr>
                <tr><td>{mono("CLM-0710")}</td><td>Q1 2026</td><td>{num("960K")}</td><td>{num("864K")}</td><td>{num("0")}</td><td>{num("864K")}</td><td>{bdg("warning","Pending")}</td></tr>
              </tbody></table>}
      </div>
    </RxModal>
  );
}

/* ── Treaty detail (live from store; Add Rule + Bordereaux functional) ── */
function RxTreatyDetail({ treatyId, onBack }) {
  const rx = useRx();
  const t = rx.treaties.find(x=>x.id===treatyId);
  const [modal, setModal] = useState(null);  // 'rule' | 'bordereaux'
  if (!t) return <div><RxCrumb trail={["Reinsurance","Treaties"]} onBack={onBack} /><div className="sb-card"><EmptyState icon="FileText" title="Treaty not found" /></div></div>;
  const Section = ({ title, children, action }) => (
    <div className="sb-card"><div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}><div style={{ fontWeight:700, fontSize:13.5, color:"var(--content-strong)" }}>{title}</div>{action}</div>{children}</div>
  );
  const Field = ({ label, value }) => <div><div className="sb-label">{label}</div><div style={{ fontSize:13, color:"var(--content-strong)" }}>{value}</div></div>;
  return (
    <div>
      <RxCrumb trail={["Reinsurance", t.name]} onBack={onBack} />
      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        <div className="sb-card" style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12, alignItems:"flex-start" }}>
          <div>
            <div style={{ fontSize:18, fontWeight:700, color:"var(--content-strong)", fontFamily:"var(--font-body)" }}>{t.name}</div>
            <div style={{ fontSize:12.5, color:"var(--content-muted)", marginTop:3 }}>Product: {t.product} · {t.num}</div>
            <div style={{ marginTop:8 }}><RxStatus value={t.status} /></div>
          </div>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {t.status==="Pending" && <><Button variant="secondary" size="sm" style={{ color:"var(--ec-destructive)", borderColor:"var(--ec-destructive)" }} onClick={()=>{ rx.setTreatyStatus(t.id,"Declined"); }}>Decline</Button><Button variant="primary" size="sm" onClick={()=>{ rx.setTreatyStatus(t.id,"Approved"); }}>Approve</Button></>}
            <Button variant="secondary" size="sm" leadingIcon={<Icon name="Receipt" size={14} />} onClick={()=>setModal("bordereaux")}>Premium &amp; Claims Bordereaux</Button>
            <Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={14} />} onClick={()=>setModal("rule")}>Add Rule</Button>
          </div>
        </div>
        <Section title="Treaty details">
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"14px 20px" }}>
            <Field label="Treaty Type" value={t.type} /><Field label="Product" value={t.product} /><Field label="Treaty Sub-Type" value={t.sub} />
            <Field label="Treaty Name" value={t.name} /><Field label="Treaty Year" value={t.year} /><Field label="Payment Frequency" value={t.frequency} />
            <Field label="Effective Date" value={t.effective} /><Field label="Expiry Date" value={t.expiry} /><Field label="Estimated Gross Net Premium Income" value={`Ksh ${t.epi}`} />
            <Field label="Retention Limit" value={t.retention} /><Field label="Sum Insured" value={`Ksh ${t.sumInsured}`} /><Field label="Commission Rate" value={t.commission} />
            <Field label="Profit Commission" value={t.profitCommission} />
          </div>
          {t.participants&&t.participants.length>0&&<div style={{ marginTop:16 }}>
            <div className="sb-label">Participants &amp; Participant Share Allocation (%)</div>
            <div style={{ display:"flex", flexDirection:"column", gap:6, marginTop:4 }}>
              {t.participants.map(([n,p])=>(
                <div key={n} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 12px", background:"var(--bg-sunken)", borderRadius:"var(--radius-md)" }}>
                  <Icon name="Share2" size={15} color="var(--content-muted)" /><span style={{ flex:1, fontSize:13, color:"var(--content-strong)" }}>{n}</span>
                  <div style={{ display:"flex", alignItems:"center", gap:8, minWidth:120 }}><Progress value={parseInt(p)} h={5} /><span style={{ fontFamily:"var(--font-mono)", fontSize:12, minWidth:34 }}>{p}</span></div>
                </div>
              ))}
            </div>
          </div>}
        </Section>
        <Section title="Linked Benefits"><div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>{RX_TREATY_BENEFITS.map(b=><Badge key={b} tone="accent" size="sm">{b}</Badge>)}</div></Section>
        <Section title="Exclusions"><div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>{RX_TREATY_EXCLUSIONS.map(e=><span key={e} style={{ fontSize:11.5, padding:"3px 9px", background:"var(--bg-sunken)", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-full)", color:"var(--content-base)" }}>{e}</span>)}</div></Section>
        <Section title={`Rules (${(t.rules||[]).length})`} action={<Button variant="tertiary" tone="accent" size="xs" leadingIcon={<Icon name="Plus" size={12} />} onClick={()=>setModal("rule")}>Add Rule</Button>}>
          {(t.rules||[]).length===0
            ? <div style={{ fontSize:12.5, color:"var(--content-muted)", padding:"4px 0" }}>No rules yet. Add one to automate underwriting decisions.</div>
            : <div style={{ overflowX:"auto" }}><table className="sb-table">
                <thead><tr><th>Rule ID</th><th>Rule Name</th><th>Category</th><th>Trigger Criteria</th><th>Condition</th><th>Parameter</th><th>System Action</th><th>Status</th></tr></thead>
                <tbody>{t.rules.map(r=>(<tr key={r.rid}><td>{mono(r.rid)}</td><td>{r.name}</td><td>{r.category}</td><td>{r.trigger}</td><td>{r.condition}</td><td>{r.parameter}</td><td><Badge tone="danger" size="xs">{r.action}</Badge></td><td><RxStatus value={r.status} /></td></tr>))}</tbody>
              </table></div>}
        </Section>
        <Section title="Documents">
          <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", background:"var(--bg-sunken)", borderRadius:"var(--radius-md)" }}>
            <div style={{ width:30, height:30, borderRadius:"var(--radius-sm)", background:"var(--ec-secondary)", display:"flex", alignItems:"center", justifyContent:"center" }}><Icon name="FileText" size={15} color="var(--ec-primary)" /></div>
            <div style={{ flex:1 }}><div style={{ fontSize:13, fontWeight:500, color:"var(--content-strong)" }}>{t.name.toUpperCase()} AGREEMENT.pdf</div><div style={{ fontSize:11, color:"var(--content-muted)" }}>4/24/2026, 7:26:21 AM</div></div>
            <Button variant="tertiary" tone="accent" size="xs" leadingIcon={<Icon name="Download" size={12} />}>Download</Button>
          </div>
        </Section>
        <Section title="Timeline">
          {[["Treaty has been created and is awaiting further action.","04/24/2026, 10:26 AM",""], ...(t.status==="Approved"?[["The treaty has been Approved and is now active.","04/24/2026, 10:28 AM","by Steffany Oludo"]]:t.status==="Declined"?[["The treaty has been Declined.","04/24/2026, 10:30 AM","by Compliance"]]:[])].map((row,i,arr)=>(
            <div key={i} style={{ display:"flex", gap:12 }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                <div style={{ width:22, height:22, borderRadius:"50%", background:i===arr.length-1&&t.status!=="Pending"?(t.status==="Declined"?"var(--ec-destructive)":"var(--ec-status-success-fg)"):"var(--ec-primary)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:1 }}><Icon name={i===arr.length-1&&t.status==="Approved"?"Check":i===arr.length-1&&t.status==="Declined"?"X":"Plus"} size={12} color="#fff" strokeWidth={3} /></div>
                {i<arr.length-1 && <div style={{ width:2, flex:1, minHeight:22, background:"var(--border-subtle)" }} />}
              </div>
              <div style={{ paddingBottom:i<arr.length-1?16:0 }}><div style={{ fontSize:13, color:"var(--content-strong)" }}>{row[0]}</div><div style={{ fontSize:11.5, color:"var(--content-muted)", marginTop:2 }}>{row[1]}{row[2]?` · ${row[2]}`:""}</div></div>
            </div>
          ))}
        </Section>
      </div>
      {modal==="rule" && <RxAddRule treatyId={t.id} onClose={()=>setModal(null)} />}
      {modal==="bordereaux" && <RxBordereaux treaty={t} onClose={()=>setModal(null)} />}
    </div>
  );
}

/* ── Add partner form (brokers / reinsurers) — functional ── */
function RxAddPartner({ kind, onCancel }) {
  const rx = useRx();
  const isRe = kind==="Reinsurer";
  const [f, setF] = useState({ name:"", code:"", contact:"", email:"", phone:"", rating:"", commission:"", license:"", expiry:"" });
  const [touched, setTouched] = useState(false);
  const set = (k,v)=>setF(s=>({...s,[k]:v}));
  const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email);
  const missing = ["name","code","email"].filter(k=>!f[k]);
  const valid = missing.length===0 && emailOk;
  const submit = () => { setTouched(true); if (!valid) return; const rec = { name:f.name, code:f.code, contact:f.contact, email:f.email, phone:f.phone, license:f.license, expiry:f.expiry }; isRe ? rx.addReinsurer(rec) : rx.addBroker(rec); onCancel(); };
  const field = (label, el) => <div style={{ display:"flex", flexDirection:"column", gap:4 }}><label className="sb-label">{label}</label>{el}</div>;
  const err = (k) => touched && !f[k] && ["name","code","email"].includes(k);
  return (
    <div>
      <RxCrumb trail={["Reinsurance", isRe?"Reinsurers":"Brokers", `Add ${kind}`]} onBack={onCancel} />
      <div className="sb-card" style={{ maxWidth:680, margin:"0 auto" }}>
        <div style={{ fontSize:16, fontWeight:700, fontFamily:"var(--font-body)" }}>Add {kind}</div>
        <div style={{ fontSize:12, color:"var(--content-muted)", marginTop:2, marginBottom:18 }}>Saved as Pending until verified by a Compliance Manager.</div>
        {touched && !valid && <div style={{ marginBottom:14 }}><InlineNotif tone="danger" title="Please complete the required fields">{!emailOk&&f.email?"Enter a valid email address.":`${missing.length} required field${missing.length>1?"s":""} still empty.`}</InlineNotif></div>}
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:14 }}>
          {field(`${kind} Name *`, <Input value={f.name} onChange={e=>set("name",e.target.value)} error={err("name")?"Required":undefined} />)}
          {field(`${isRe?"Company":"Broker"} Code *`, <Input value={f.code} onChange={e=>set("code",e.target.value)} error={err("code")?"Required":undefined} />)}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginTop:14 }}>
          {field("Contact Person", <Input value={f.contact} onChange={e=>set("contact",e.target.value)} />)}
          {field("Email *", <Input type="email" value={f.email} onChange={e=>set("email",e.target.value)} error={touched&&f.email&&!emailOk?"Invalid email":err("email")?"Required":undefined} hint="Must be a valid email" />)}
          {field("Phone Number", <Input value={f.phone} onChange={e=>set("phone",e.target.value)} />)}
          {isRe ? field("Reinsurer Rating", <Input value={f.rating} onChange={e=>set("rating",e.target.value)} placeholder="AAA / AA / A" />) : field("Commission Agreement (%)", <Input type="number" value={f.commission} onChange={e=>set("commission",e.target.value)} />)}
          {field("License Number", <Input value={f.license} onChange={e=>set("license",e.target.value)} />)}
          {field("License Expiry Date", <Input type="date" value={f.expiry} onChange={e=>set("expiry",e.target.value)} />)}
        </div>
        <div style={{ marginTop:14 }}><div className="sb-label">{isRe?"AML Compliance Certificate + supporting documents":"Supporting documents"}</div>
          <div style={{ padding:"18px", borderRadius:"var(--radius-md)", border:"2px dashed var(--border-base)", background:"var(--bg-sunken)", textAlign:"center", display:"flex", flexDirection:"column", alignItems:"center", gap:6, cursor:"pointer" }}><Icon name="Upload" size={18} color="var(--content-muted)" /><span style={{ fontSize:12.5, color:"var(--content-base)", fontWeight:500 }}>Click to upload or drag and drop</span></div>
        </div>
        <div style={{ display:"flex", gap:8, marginTop:20 }}>
          <Button variant="primary" onClick={submit}>Save &amp; Send to Compliance</Button>
          <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        </div>
      </div>
    </div>
  );
}

/* ── Allocate reinsurer modal (facultative) ── */
function RxAllocate({ fac, onClose }) {
  const rx = useRx();
  const approved = rx.reinsurers.filter(r=>r.status==="Approved");
  const [pick, setPick] = useState("");
  return (
    <RxModal title="Allocate Reinsurer" subtitle={`Placement ${fac.ref} · ${fac.insured}`} onClose={onClose} width={440}
      footer={<><Button variant="secondary" size="sm" onClick={onClose}>Cancel</Button><Button variant="primary" size="sm" disabled={!pick} onClick={()=>{ rx.allocate(fac.id, pick); onClose(); }}>Allocate</Button></>}>
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        <label className="sb-label">Select an approved reinsurer</label>
        {approved.map(r=>(
          <button key={r.id} onClick={()=>setPick(r.name)} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:"var(--radius-md)", border:`1.5px solid ${pick===r.name?"var(--ec-primary)":"var(--border-base)"}`, background:pick===r.name?"var(--ec-secondary)":"var(--bg-surface)", cursor:"pointer", textAlign:"left", fontFamily:"var(--font-body)" }}>
            <Icon name="Share2" size={15} color={pick===r.name?"var(--ec-primary)":"var(--content-muted)"} />
            <span style={{ flex:1, fontSize:13, fontWeight:pick===r.name?600:500, color:pick===r.name?"var(--ec-primary)":"var(--content-strong)" }}>{r.name}</span>
            {pick===r.name && <Icon name="Check" size={15} color="var(--ec-primary)" />}
          </button>
        ))}
      </div>
    </RxModal>
  );
}

/* ── Report viewer modal ── */
function RxReportView({ report, onClose }) {
  return (
    <RxModal title={report.title} subtitle="Generated from the reinsurance ledger" onClose={onClose} width={680}
      footer={<><Button variant="secondary" size="sm" leadingIcon={<Icon name="Download" size={13} />} onClick={onClose}>Export</Button><Button variant="primary" size="sm" onClick={onClose}>Done</Button></>}>
      <InlineNotif tone="info" title={report.title}>{report.desc}</InlineNotif>
      <div style={{ overflowX:"auto", marginTop:14 }}>
        <table className="sb-table">
          <thead><tr>{report.cols.map(c=><th key={c}>{c}</th>)}</tr></thead>
          <tbody>{report.rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </RxModal>
  );
}

/* ── Flow controllers ── */
function RxTreaty() {
  const rx = useRx();
  const [view, setView] = useState("list");
  const [selId, setSelId] = useState(null);
  if (view==="add") return <RxAddTreaty onCancel={()=>setView("list")} />;
  if (view==="detail" && selId) return <RxTreatyDetail treatyId={selId} onBack={()=>setView("list")} />;
  return <RxList
    stats={[
      {label:"Total Treaties",value:String(rx.treaties.length)},
      {label:"Active Treaties",value:String(rx.treaties.filter(t=>t.status==="Approved").length),trend:"up",sub:"in force"},
      {label:"Loss Ratio (%)",value:"80%",trend:"dn",sub:"claims / ceded"},
      {label:"Outstanding Recoveries (KES)",value:"13,785,584",sub:"open"},
    ]}
    search={["num","name","sub","status"]} statuses={["Approved","Pending","Declined"]}
    addLabel="Add Treaty" onAdd={()=>setView("add")}
    onRowClick={(r)=>{ setSelId(r.id); setView("detail"); }}
    columns={[
      {key:"num",label:"Treaty Number",render:r=>mono(r.num)},
      {key:"name",label:"Treaty Name",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.name}</span>},
      {key:"type",label:"Type"},{key:"sub",label:"Sub-Type"},
      {key:"effective",label:"Effective Date"},{key:"expiry",label:"Expiry Date"},
      {key:"status",label:"Status",render:r=><RxStatus value={r.status} />},
    ]}
    rows={rx.treaties}
  />;
}

function RxFacultative() {
  const rx = useRx();
  const [selId, setSelId] = useState(null);
  const [allocating, setAllocating] = useState(null);
  const sel = rx.facultative.find(f=>f.id===selId);
  if (sel) return (
    <div>
      <RxCrumb trail={["Reinsurance","Facultative",sel.ref]} onBack={()=>setSelId(null)} />
      <DetailScreen eyebrow="FACULTATIVE PLACEMENT" recordRef={sel.ref}
        badges={<><RxStatus value={sel.status} />{sel.reinsurer?<Badge tone="neutral">{sel.reinsurer}</Badge>:<Badge tone="neutral">{sel.days} days until effective</Badge>}</>}
        actions={sel.status==="Pending Placement"?<Button variant="primary" size="sm" onClick={()=>setAllocating(sel)}>Allocate Reinsurer</Button>:<Badge tone="success" leadingDot>Placed with {sel.reinsurer}</Badge>}
        fields={[["Insured Name",sel.insured],["Sum Insured",`KES ${sel.sumInsured}`],["Policy Start Date",sel.start],["Days Until Effective",String(sel.days)],["Cover Type","Facultative"],["Status",sel.status]]}
      />
      {allocating && <RxAllocate fac={allocating} onClose={()=>setAllocating(null)} />}
    </div>
  );
  return (
    <>
      <RxList
        stats={[{label:"Open Placements",value:String(rx.facultative.filter(f=>f.status==="Pending Placement").length),sub:"pending allocation"},{label:"Placed",value:String(rx.facultative.filter(f=>f.status==="Placed").length),sub:"allocated"},{label:"Sum Insured",prefix:"KES",value:"20K",sub:"exposure"}]}
        onRowClick={(r)=>setSelId(r.id)}
        columns={[
          {key:"ref",label:"Reference No.",render:r=>mono(r.ref)},
          {key:"insured",label:"Insured Name",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.insured}</span>},
          {key:"sumInsured",label:"Sum Insured",render:r=>num(r.sumInsured)},
          {key:"start",label:"Policy Start Date"},{key:"days",label:"Days Until Effective"},
          {key:"status",label:"Status",render:r=><RxStatus value={r.status} />},
        ]}
        rows={rx.facultative}
      />
    </>
  );
}

function RxBrokers() {
  const rx = useRx();
  const [view, setView] = useState("list");
  if (view==="add") return <RxAddPartner kind="Broker" onCancel={()=>setView("list")} />;
  return <RxList
    stats={[{label:"Total Brokers",value:String(rx.brokers.length)},{label:"Approved",value:String(rx.brokers.filter(b=>b.status==="Approved").length),trend:"up"},{label:"Pending",value:String(rx.brokers.filter(b=>b.status==="Pending").length)},{label:"Declined",value:String(rx.brokers.filter(b=>b.status==="Declined").length)}]}
    search={["name","code","email","status"]} statuses={["Approved","Pending","Declined"]}
    addLabel="Add Broker" onAdd={()=>setView("add")}
    columns={[
      {key:"name",label:"Broker Name",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.name}</span>},
      {key:"code",label:"Code",render:r=>mono(r.code)},{key:"added",label:"Date Added"},
      {key:"email",label:"Email",render:r=><span style={{fontFamily:"var(--font-mono)",fontSize:11}}>{r.email}</span>},
      {key:"license",label:"License No."},{key:"expiry",label:"License Expiry"},
      {key:"status",label:"Status",render:r=><RxStatus value={r.status} />},
    ]}
    rows={rx.brokers}
  />;
}

function RxReinsurers() {
  const rx = useRx();
  const [view, setView] = useState("list");
  if (view==="add") return <RxAddPartner kind="Reinsurer" onCancel={()=>setView("list")} />;
  return <RxList
    stats={[{label:"Total Reinsurers",value:String(rx.reinsurers.length)},{label:"Approved",value:String(rx.reinsurers.filter(r=>r.status==="Approved").length),trend:"up"},{label:"Pending",value:String(rx.reinsurers.filter(r=>r.status==="Pending").length)}]}
    search={["name","code","contact","email","status"]} statuses={["Approved","Pending","Declined"]}
    addLabel="Add Reinsurer" onAdd={()=>setView("add")}
    columns={[
      {key:"name",label:"Reinsurer Name",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.name}</span>},
      {key:"code",label:"Company Code",render:r=>mono(r.code)},{key:"contact",label:"Contact Person"},
      {key:"email",label:"Email",render:r=><span style={{fontFamily:"var(--font-mono)",fontSize:11}}>{r.email}</span>},
      {key:"expiry",label:"License Expiry"},
      {key:"status",label:"Status",render:r=><RxStatus value={r.status} />},
    ]}
    rows={rx.reinsurers}
  />;
}

function RxCompliance() {
  const rx = useRx();
  const [tab, setTab] = useState("treaties");
  const subTabs = (
    <div style={{ display:"flex", gap:3, background:"var(--bg-sunken)", padding:3, borderRadius:"var(--radius-md)", marginBottom:14, width:"fit-content" }}>
      {[["treaties","Treaties"],["brokers","Brokers"],["reinsurers","Reinsurers"]].map(([id,label])=>(
        <button key={id} onClick={()=>setTab(id)} style={{ padding:"5px 14px", borderRadius:"var(--radius-sm)", border:"none", cursor:"pointer", fontSize:12.5, fontFamily:"var(--font-body)", background:tab===id?"var(--bg-surface)":"transparent", fontWeight:tab===id?600:400, color:tab===id?"var(--content-strong)":"var(--content-muted)", boxShadow:tab===id?"var(--elev-1)":"none" }}>{label}</button>
      ))}
    </div>
  );
  const actions = (onApprove, onDecline) => (
    <div style={{ display:"flex", gap:6 }} onClick={e=>e.stopPropagation()}>
      <Button variant="primary" size="xs" onClick={onApprove}>Approve</Button>
      <Button variant="tertiary" size="xs" onClick={onDecline}>Decline</Button>
    </div>
  );
  let body;
  if (tab==="treaties") body = <RxList footLabel="results" search={["num","name","sub"]}
    stats={[{label:"Pending Checks",value:String(rx.treaties.filter(t=>t.status==="Pending").length),sub:"treaties"},{label:"Approved",value:String(rx.treaties.filter(t=>t.status==="Approved").length),trend:"up"},{label:"Declined",value:String(rx.treaties.filter(t=>t.status==="Declined").length)}]}
    columns={[
      {key:"num",label:"Treaty Number",render:r=>mono(r.num)},
      {key:"name",label:"Treaty Name",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.name}</span>},
      {key:"sub",label:"Sub-Type"},{key:"effective",label:"Date Added"},
      {key:"status",label:"Compliance Status",render:r=><RxStatus value={r.status} />},
      {key:"act",label:"Action",render:r=>actions(()=>rx.setTreatyStatus(r.id,"Approved"), ()=>rx.setTreatyStatus(r.id,"Declined"))},
    ]}
    rows={rx.treaties.filter(t=>t.status==="Pending")} />;
  else if (tab==="brokers") body = <RxList footLabel="results" search={["name","code","email"]}
    stats={[{label:"Pending Checks",value:String(rx.brokers.filter(b=>b.status==="Pending").length),sub:"brokers"},{label:"Approved",value:String(rx.brokers.filter(b=>b.status==="Approved").length),trend:"up"},{label:"Declined",value:String(rx.brokers.filter(b=>b.status==="Declined").length)}]}
    columns={[
      {key:"name",label:"Broker Name",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.name}</span>},
      {key:"code",label:"Broker Code",render:r=>mono(r.code)},{key:"added",label:"Date Added"},
      {key:"email",label:"Email",render:r=><span style={{fontFamily:"var(--font-mono)",fontSize:11}}>{r.email}</span>},
      {key:"status",label:"Compliance Status",render:r=><RxStatus value={r.status} />},
      {key:"act",label:"Action",render:r=>actions(()=>rx.setBrokerStatus(r.id,"Approved"), ()=>rx.setBrokerStatus(r.id,"Declined"))},
    ]}
    rows={rx.brokers.filter(b=>b.status==="Pending")} />;
  else body = <RxList footLabel="results" search={["name","code","contact"]}
    stats={[{label:"Pending Checks",value:String(rx.reinsurers.filter(r=>r.status==="Pending").length),sub:"reinsurers"},{label:"Approved",value:String(rx.reinsurers.filter(r=>r.status==="Approved").length),trend:"up"},{label:"Declined",value:String(rx.reinsurers.filter(r=>r.status==="Declined").length)}]}
    columns={[
      {key:"name",label:"Reinsurer Name",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.name}</span>},
      {key:"code",label:"Company Code",render:r=>mono(r.code)},{key:"contact",label:"Contact Person"},
      {key:"status",label:"Compliance Status",render:r=><RxStatus value={r.status} />},
      {key:"act",label:"Action",render:r=>actions(()=>rx.setReinsurerStatus(r.id,"Approved"), ()=>rx.setReinsurerStatus(r.id,"Declined"))},
    ]}
    rows={rx.reinsurers.filter(r=>r.status==="Pending")} />;
  return <div>{subTabs}{body}</div>;
}

const RX_REPORTS = [
  { icon:"Receipt", title:"Premium Bordereaux", desc:"Gross, retention, ceded, commission, tax and net premium per treaty and period.", cols:["Treaty","Period","Gross","Ceded","Net","Status"], rows:[["1100177","Q1 2026","6.2M","5.6M","4.93M","Paid"],["1100151","Q1 2026","3.0M","2.1M","1.85M","Due"]] },
  { icon:"FileText", title:"Claims Bordereaux", desc:"Claims paid, ceded claims, recoveries received and outstanding recoveries.", cols:["Treaty","Claims Paid","Ceded","Recovered","Outstanding"], rows:[["1100177","280K","224K","224K","0"],["1100151","960K","864K","0","864K"]] },
  { icon:"TrendingUp", title:"Loss Ratio Analysis", desc:"Loss ratio by treaty, sub-type and reporting period.", cols:["Treaty","Sub-Type","Earned","Incurred","Loss Ratio"], rows:[["1100177","Quota Share","5.6M","4.5M","80%"],["1100151","XOL","2.1M","1.3M","62%"]] },
  { icon:"Coins", title:"Outstanding Recoveries", desc:"Open recoveries due from reinsurers with ageing.", cols:["Claim","Reinsurer","Amount","Ageing"], rows:[["CLM-0710","Kenya Re","864K","30d"],["CLM-0885","Swiss Re","224K","12d"]] },
  { icon:"Share2", title:"Cession Summary", desc:"Premium ceded vs retained across all active treaties.", cols:["Treaty","Retained","Ceded","Cession %"], rows:[["1100177","0.6M","5.6M","90%"],["1100150","1.2M","2.8M","70%"]] },
  { icon:"Shield", title:"Compliance Audit", desc:"Approval and revocation history for treaties, brokers and reinsurers.", cols:["Entity","Type","Decision","Officer"], rows:[["Munich Re","Reinsurer","Approved","G. Wanjiku"],["Treaty ABC","Treaty","Pending","—"]] },
];

function RxReports() {
  const [open, setOpen] = useState(null);
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <InlineNotif tone="info" title="Reinsurance reports">Bordereaux, cession and recovery reports are generated from the reinsurance ledger and exportable to Excel, CSV and PDF.</InlineNotif>
      <GridScreen cards={RX_REPORTS.map(r=>({ icon:r.icon, title:r.title, desc:r.desc, footer:<Button variant="secondary" size="xs" trailingIcon={<Icon name="ChevronRight" size={12} />} onClick={()=>setOpen(r)}>Open report</Button> }))} />
      {open && <RxReportView report={open} onClose={()=>setOpen(null)} />}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SALES DISTRIBUTION — fully interactive module (mirrors sales.sandbox.ginja.ai)
   Sidebar: Dashboard · Prospects · Quotes · Policies · Commissions ·
   Debt Management · (Tools) U-Care · Sales Performance
   Reuses generic primitives: RxList, RxModal, RxFilterMenu, RxCrumb
   ═══════════════════════════════════════════════════════════════════════ */

const SX_QUOTE_TONE = { Drafted:"neutral", Amended:"info", Approved:"success", Accepted:"success", Rejected:"danger", "Interim policy":"info", "Policy issued":"success", "No response":"neutral", Sent:"info" };
const SX_GEN_TONE = { Active:"success", Suspended:"warning", Inactive:"neutral", "Partially paid":"warning", Pending:"neutral", Paid:"success", Overdue:"danger" };
// Live app uses SCREAMING_CASE; DS voice = sentence case
const SX_STATUS_LABEL = { DRAFTED:"Drafted", AMENDED:"Amended", APPROVED:"Approved", ACCEPTED:"Accepted", REJECTED:"Rejected", INTERIM_POLICY_CREATED:"Interim policy", "POLICY ISSUED":"Policy issued", "NO RESPONSE":"No response" };

let SX_ID = 1; const sxId = () => `sx${SX_ID++}`;

const SX_PROSPECTS_SEED = [
  { id:sxId(), name:"BONUS INDUSTRIES LTD", deal:"Health", contact:"tkbishosi@edencaremedical.com", value:"RWF 456,200,000", prob:"10%", source:"Direct", age:"4 months ago" },
  { id:sxId(), name:"Test Deal", deal:"Health", contact:"soludo@edencaremedical.com", value:"RWF 1,000,000", prob:"30%", source:"Direct", age:"4 months ago" },
  { id:sxId(), name:"TUYIZERE OSWALD'S FAMILY", deal:"Health", contact:"tkbishosi@edencaremedical.com", value:"RWF 2,935,000", prob:"40%", source:"Direct", age:"4 months ago" },
  { id:sxId(), name:"FALCON INSURANCE AGENTS LTD", deal:"Health", contact:"tkbishosi@edencaremedical.com", value:"RWF 7,809,974", prob:"40%", source:"Direct", age:"4 months ago" },
  { id:sxId(), name:"UMWIZA RWANDA PROJECT", deal:"Health", contact:"tkbishosi@edencaremedical.com", value:"RWF 12,400,000", prob:"55%", source:"Referral", age:"3 months ago" },
];

const SX_QUOTES_SEED = [
  { id:sxId(), client:"chandisaaz", cover:"Insurance", basic:"358,153", tl:"17,907", total:"377,712", discounted:"377,712", discount:"0%", staff:5, deps:0, modified:"29-01-2026 05:16", type:"New", status:"Drafted", category:"Manual" },
  { id:sxId(), client:"Prime Builders Co.", cover:"Insurance", basic:"355,764", tl:"17,788", total:"375,194", discounted:"352,684", discount:"6%", staff:5, deps:0, modified:"11-06-2025 07:01", type:"New", status:"Drafted", category:"Manual" },
  { id:sxId(), client:"RocketBooks", cover:"Insurance", basic:"332,059", tl:"17,603", total:"349,662", discounted:"349,662", discount:"0%", staff:5, deps:2, modified:"10-03-2026 09:20", type:"New", status:"Rejected", category:"Smart" },
  { id:sxId(), client:"Tajiri Ltd", cover:"Insurance", basic:"855,628", tl:"44,781", total:"900,409", discounted:"900,409", discount:"0%", staff:12, deps:6, modified:"05-03-2026 14:02", type:"Interim", status:"Interim policy", category:"Smart" },
  { id:sxId(), client:"Kenya Cricket Association", cover:"Insurance", basic:"630,931", tl:"32,838", total:"663,769", discounted:"663,769", discount:"0%", staff:6, deps:1, modified:"02-03-2026 11:48", type:"New", status:"Accepted", category:"Smart" },
  { id:sxId(), client:"Tera Finance Ltd", cover:"Insurance", basic:"586,303", tl:"30,474", total:"616,777", discounted:"616,777", discount:"0%", staff:12, deps:4, modified:"27-01-2026 08:33", type:"Renewal", status:"Policy issued", category:"Renewal" },
];

const SX_POLICIES_SEED = [
  { id:sxId(), account:"100010001353", name:"KO Adventures Ltd", policy:"POL-3392AAC8", start:"—", renewal:"—", premium:"35,901,273", status:"Active" },
  { id:sxId(), account:"100010001352", name:"Wayanad Garments Ltd", policy:"POL/2026/04/201245", start:"—", renewal:"—", premium:"2,473,546", status:"Active" },
  { id:sxId(), account:"100010001351", name:"Kentra Group Ltd", policy:"POL-KUTFHAHG25", start:"15 Apr 2025", renewal:"14 Apr 2026", premium:"12,477,020", status:"Active" },
  { id:sxId(), account:"100010001350", name:"Kentra Group Ltd", policy:"POL-KUTFHAHG25", start:"14 Apr 2026", renewal:"13 Apr 2027", premium:"12,477,020", status:"Active" },
  { id:sxId(), account:"100010001348", name:"Manjaro Ltd", policy:"POL-SIRAQPOBZ9", start:"27 Mar 2026", renewal:"26 Mar 2027", premium:"6,603,248", status:"Active" },
  { id:sxId(), account:"100010001347", name:"Narobi Trade LTD", policy:"20260320-06-01-5064", start:"20 Mar 2026", renewal:"19 Sep 2026", premium:"373,693", status:"Active" },
  { id:sxId(), account:"100010001346", name:"Cybertron", policy:"POL-LCFVBZF8TN", start:"11 Mar 2026", renewal:"10 Mar 2027", premium:"17,349,595", status:"Active" },
  { id:sxId(), account:"100010001340", name:"Sunrise Holdings", policy:"POL-9920ZK", start:"01 Feb 2026", renewal:"31 Jan 2027", premium:"4,210,880", status:"Suspended" },
];

const SX_COMMISSIONS_SEED = [
  { id:sxId(), date:"2026-04-24", txn:"35722093", business:"KO Adventures Ltd", basic:"19,133,331", expected:"1,913,333.10", paid:"1,147,999.86", outstanding:"765,333.24", status:"Partially paid" },
  { id:sxId(), date:"2026-04-21", txn:"91258493", business:"Wayanad Garments Ltd", basic:"1,997,058", expected:"199,705.80", paid:"119,823.48", outstanding:"79,882.32", status:"Partially paid" },
  { id:sxId(), date:"2026-04-15", txn:"57537818", business:"Narobi Trade LTD", basic:"0", expected:"0", paid:"0", outstanding:"0", status:"Pending" },
  { id:sxId(), date:"2026-03-27", txn:"15488786", business:"Manjaro Ltd", basic:"6,900,252", expected:"690,025.20", paid:"414,015.12", outstanding:"276,010.08", status:"Partially paid" },
  { id:sxId(), date:"2026-03-18", txn:"45519127", business:"Narobi Trade LTD", basic:"426,917.88", expected:"42,691.79", paid:"25,615.07", outstanding:"17,076.72", status:"Partially paid" },
  { id:sxId(), date:"2026-03-17", txn:"80569968", business:"Eden Care Kenya", basic:"1,856", expected:"185.60", paid:"0", outstanding:"185.60", status:"Pending" },
];

const SX_RECEIVABLES_SEED = [
  { id:sxId(), client:"KO Adventures Ltd", policy:"POL-3392AAC8", invoice:"INV-20416", amount:"35,901,273", balance:"765,333", type:"Annual", age:"24 days", status:"Partially paid" },
  { id:sxId(), client:"Manjaro Ltd", policy:"POL-SIRAQPOBZ9", invoice:"INV-20388", amount:"6,603,248", balance:"276,010", type:"Annual", age:"48 days", status:"Overdue" },
  { id:sxId(), client:"Narobi Trade LTD", policy:"20260320-06-01-5064", invoice:"INV-20371", amount:"373,693", balance:"17,076", type:"Semi-annual", age:"72 days", status:"Overdue" },
];

/* ── Sales store ── */
const SalesCtx = createContext(null);
const useSales = () => useContext(SalesCtx);

function SalesProvider({ children, onNavigate }) {
  const [prospects, setProspects] = useState(SX_PROSPECTS_SEED);
  const [quotes, setQuotes] = useState(SX_QUOTES_SEED);
  const [policies] = useState(SX_POLICIES_SEED);
  const [commissions, setCommissions] = useState(SX_COMMISSIONS_SEED);
  const [receivables, setReceivables] = useState(SX_RECEIVABLES_SEED);
  const [toast, setToast] = useState(null);
  const notify = useCallback((msg, tone="success") => { const t={msg,tone,id:Date.now()}; setToast(t); setTimeout(()=>setToast(c=>c&&c.id===t.id?null:c),2800); }, []);

  const api = {
    prospects, quotes, policies, commissions, receivables, notify,
    go: (flowId) => onNavigate && onNavigate(flowId),
    addLead: (d) => { setProspects(l=>[{ id:sxId(), deal:"Health", source:"Direct", age:"just now", prob:"10%", ...d }, ...l]); notify("Lead created"); },
    addQuote: (d) => { const q={ id:sxId(), cover:"Insurance", type:"New", status:"Drafted", category:"Manual", tl:"0", discount:"0%", deps:0, modified:new Date().toLocaleDateString("en-GB").replace(/\//g,"-")+" "+new Date().toTimeString().slice(0,5), ...d }; setQuotes(l=>[q,...l]); notify(`Quote drafted for ${d.client}`); return q; },
    generateQuote: (prospect, kind) => { const q={ id:sxId(), client:prospect.name, cover:"Insurance", basic:"—", tl:"—", total:"—", discounted:"—", discount:"0%", staff:0, deps:0, modified:"just now", type:"New", status:"Drafted", category:kind }; setQuotes(l=>[q,...l]); notify(`${kind} quote generated for ${prospect.name}`); },
    setQuoteStatus: (id, status) => { setQuotes(l=>l.map(q=>q.id===id?{...q,status}:q)); notify(`Quote ${status.toLowerCase()}`); },
    recordCommission: (id) => { setCommissions(l=>l.map(c=>c.id===id?{...c, paid:c.expected, outstanding:"0", status:"Paid"}:c)); notify("Commission marked as paid"); },
    recordReceivable: (id) => { setReceivables(l=>l.filter(r=>r.id!==id)); notify("Payment recorded — receivable cleared"); },
    remindReceivable: (id) => { const r=receivables.find(x=>x.id===id); notify(`Reminder sent to ${r?r.client:"client"}`); },
  };
  return (
    <SalesCtx.Provider value={api}>
      {children}
      {toast && (
        <div style={{ position:"fixed", bottom:20, left:"50%", transform:"translateX(-50%)", zIndex:9999, display:"flex", alignItems:"center", gap:9, padding:"11px 16px", borderRadius:"var(--radius-md)", background:"var(--content-strong)", color:"var(--content-onInverse)", boxShadow:"var(--elev-3)", fontSize:13, fontFamily:"var(--font-body)", animation:"fadeIn 200ms var(--ease-decelerate)" }}>
          <span style={{ width:18, height:18, borderRadius:"50%", background:toast.tone==="danger"?"var(--ec-destructive)":"var(--ec-primary)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><Icon name={toast.tone==="danger"?"X":"Check"} size={11} color="#fff" strokeWidth={3} /></span>
          {toast.msg}
        </div>
      )}
    </SalesCtx.Provider>
  );
}

function SxQuoteStatus({ value }) { return <Badge tone={SX_QUOTE_TONE[value]||"neutral"} leadingDot size="sm">{value}</Badge>; }
function SxGenStatus({ value }) { return <Badge tone={SX_GEN_TONE[value]||"neutral"} leadingDot size="sm">{value}</Badge>; }

/* ── Dashboard ── */
function SxDashboard() {
  const sx = useSales();
  const [creating, setCreating] = useState(false);
  const go = (flow) => sx.go(flow);
  if (creating) return <SxCreateQuote onCancel={()=>setCreating(false)} />;
  const recent = sx.quotes.slice(0,5);
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
      <PageHeader title="Dashboard" subtitle="Your pipeline, quotes and revenue at a glance."
        actions={<><Button variant="secondary" size="sm" leadingIcon={<Icon name="FileText" size={14} />} onClick={()=>go("quotes")}>Request for quote</Button><Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={14} />} onClick={()=>setCreating(true)}>Create new quote</Button></>} />
      <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
        <StatCard label="Total potential revenue" prefix="KES" value="18M" trend="up" sub="open pipeline" />
        <StatCard label="Total clients" value="20" sub="active accounts" />
        <StatCard label="Quotations approved" value="3" sub="this month" />
        <StatCard label="Quotations accepted" value="5" trend="up" sub="this month" />
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        <div className="sb-card">
          <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)", marginBottom:4 }}>Approved vs accepted</div>
          <div style={{ fontSize:12, color:"var(--content-muted)", marginBottom:16 }}>Quotation outcomes this month</div>
          <StatRow stats={[{label:"Approved",value:"3",sub:"awaiting client"},{label:"Accepted",value:"5",trend:"up",sub:"converted"}]} />
          <div style={{ marginTop:14, display:"flex", flexDirection:"column", gap:10 }}>
            <div><div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}><span style={{ color:"var(--content-muted)" }}>Approved</span><span style={{ fontFamily:"var(--font-mono)" }}>3</span></div><Progress value={37} h={6} /></div>
            <div><div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}><span style={{ color:"var(--content-muted)" }}>Accepted</span><span style={{ fontFamily:"var(--font-mono)" }}>5</span></div><Progress value={62} h={6} /></div>
          </div>
        </div>
        <div className="sb-card">
          <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)", marginBottom:4 }}>Monthly premium trend</div>
          <div style={{ fontSize:12, color:"var(--content-muted)", marginBottom:16 }}>Manual vs auto-underwriting premium by month</div>
          <BarChart
            series={[{label:"Auto underwriting",color:"var(--ec-primary)"},{label:"Manual",color:"var(--ec-accent)"}]}
            data={[{label:"Jan",values:[40,28]},{label:"Feb",values:[55,35]},{label:"Mar",values:[48,52]},{label:"Apr",values:[70,44]},{label:"May",values:[62,68]}]}
          />
        </div>
      </div>
      <div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
          <div style={{ fontSize:14, fontWeight:700, color:"var(--content-strong)" }}>Recent quotes</div>
          <Button variant="tertiary" tone="accent" size="xs" trailingIcon={<Icon name="ChevronRight" size={12} />} onClick={()=>go("quotes")}>View all</Button>
        </div>
        <div className="sb-card" style={{ padding:0, overflow:"hidden" }}>
          <table className="sb-table">
            <thead><tr><th>Client name</th><th>Premium</th><th>Staff</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>{recent.map(q=>(
              <tr key={q.id}>
                <td style={{ fontWeight:500, color:"var(--content-strong)" }}>{q.client}</td>
                <td>{num(`Kes ${q.total}`)}</td><td>{q.staff}</td><td>{q.modified.split(" ")[0]}</td>
                <td><SxQuoteStatus value={q.status} /></td>
                <td><Button variant="tertiary" tone="accent" size="xs" onClick={()=>go("quotes")}>View</Button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── Create Lead modal ── */
function SxCreateLead({ onClose }) {
  const sx = useSales();
  const [f, setF] = useState({ name:"", contact:"", value:"", prob:"10%", source:"Direct" });
  const [touched, setTouched] = useState(false);
  const set=(k,v)=>setF(s=>({...s,[k]:v}));
  const valid = f.name && f.contact;
  const field=(l,el)=><div style={{ display:"flex", flexDirection:"column", gap:4 }}><label className="sb-label">{l}</label>{el}</div>;
  return (
    <RxModal title="Create lead" subtitle="Add a prospect to your pipeline" onClose={onClose} width={520}
      footer={<><Button variant="secondary" size="sm" onClick={onClose}>Cancel</Button><Button variant="primary" size="sm" onClick={()=>{ setTouched(true); if(!valid) return; sx.addLead({ name:f.name, contact:f.contact, value:f.value||"RWF 0", prob:f.prob, source:f.source }); onClose(); }}>Create lead</Button></>}>
      {touched&&!valid&&<div style={{ marginBottom:12 }}><InlineNotif tone="danger" title="Business name and contact are required" /></div>}
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {field("Business name *", <Input value={f.name} onChange={e=>set("name",e.target.value)} placeholder="e.g. Acme Holdings Ltd" />)}
        {field("Contact email *", <Input type="email" value={f.contact} onChange={e=>set("contact",e.target.value)} placeholder="name@company.com" />)}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          {field("Deal value", <Input value={f.value} onChange={e=>set("value",e.target.value)} placeholder="RWF 0" />)}
          {field("Win probability", <Select value={f.prob} onChange={e=>set("prob",e.target.value)} options={["10%","20%","30%","40%","55%","70%"]} />)}
        </div>
        {field("Lead source", <Select value={f.source} onChange={e=>set("source",e.target.value)} options={["Direct","Referral","Broker","Campaign"]} />)}
      </div>
    </RxModal>
  );
}

/* ── Prospect detail ── */
function SxProspectDetail({ prospect, onBack }) {
  const sx = useSales();
  const p = prospect;
  return (
    <div>
      <RxCrumb trail={["Sales","Prospects",p.name]} onBack={onBack} />
      <DetailScreen eyebrow="PROSPECT · LEAD" recordRef={p.name}
        badges={<><Badge tone="neutral" leadingDot>{p.source}</Badge><Badge tone="info">{p.prob} win probability</Badge></>}
        actions={<div style={{ display:"flex", gap:8 }}><Button variant="secondary" size="sm" onClick={()=>{ sx.generateQuote(p,"Smart"); onBack(); }}>Auto quote</Button><Button variant="primary" size="sm" onClick={()=>{ sx.generateQuote(p,"Manual"); onBack(); }}>Manual quote</Button></div>}
        fields={[["Business name",p.name],["Nature of business",p.deal],["Contact",p.contact],["Deal value",p.value],["Win probability",p.prob],["Lead source",p.source],["Created",p.age]]}
        fieldCols={3}
      />
    </div>
  );
}

/* ── Prospects ── */
function SxProspects() {
  const sx = useSales();
  const [adding, setAdding] = useState(false);
  const [sel, setSel] = useState(null);
  if (sel) { const p = sx.prospects.find(x=>x.id===sel); if (p) return <SxProspectDetail prospect={p} onBack={()=>setSel(null)} />; }
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Prospects" subtitle="Leads in your pipeline, ready to quote."
        actions={<Button variant="primary" size="sm" leadingIcon={<Icon name="UserPlus" size={14} />} onClick={()=>setAdding(true)}>Create lead</Button>} />
      <RxList
        footLabel="leads" search={["name","contact","source"]}
        onRowClick={(r)=>setSel(r.id)}
        columns={[
          {key:"name",label:"Business name",render:r=><div style={{display:"flex",alignItems:"center",gap:9}}><Avatar size="xs" name={r.name} /><div><div style={{fontWeight:500,color:"var(--content-strong)"}}>{r.name}</div><div style={{fontSize:11,color:"var(--content-faint)"}}>Created {r.age}</div></div></div>},
          {key:"deal",label:"Nature of business"},
          {key:"contact",label:"Contact",render:r=><span style={{fontFamily:"var(--font-mono)",fontSize:11}}>{r.contact}</span>},
          {key:"value",label:"Deal information",render:r=><div><div style={{fontWeight:500}}>{r.value}</div><div style={{fontSize:11,color:"var(--content-faint)"}}>{r.prob} prob</div></div>},
          {key:"source",label:"Lead source",render:r=><Badge tone="neutral" size="sm">{r.source}</Badge>},
          {key:"gen",label:"Generate quote",render:r=><div style={{display:"flex",gap:6}} onClick={e=>e.stopPropagation()}><Button variant="secondary" size="xs" onClick={()=>sx.generateQuote(r,"Smart")}>Auto quote</Button><Button variant="tertiary" tone="accent" size="xs" onClick={()=>sx.generateQuote(r,"Manual")}>Manual</Button></div>},
        ]}
        rows={sx.prospects}
      />
      {adding && <SxCreateLead onClose={()=>setAdding(false)} />}
    </div>
  );
}

/* ── Create Quote wizard (6 steps, mirrors /create-quote/health-insurance) ── */
function SxCreateQuote({ onCancel }) {
  const sx = useSales();
  const [f, setF] = useState({ name:"", email:"", reg:"", pin:"", nature:"", location:"", size:"" });
  const [touched, setTouched] = useState(false);
  const set=(k,v)=>setF(s=>({...s,[k]:v}));
  const step1Valid = f.name && f.email;
  const field=(l,el)=><div style={{ display:"flex", flexDirection:"column", gap:4 }}><label className="sb-label">{l}</label>{el}</div>;
  const sel=(k,ph,opts)=><Select value={f[k]} onChange={e=>set(k,e.target.value)} placeholder={ph} options={opts} />;
  return (
    <div>
      <RxCrumb trail={["Sales","Quotes","Create a quote"]} onBack={onCancel} />
      <div style={{ maxWidth:640, margin:"0 auto" }}>
        <div style={{ marginBottom:6, fontSize:11, fontFamily:"var(--font-mono)", letterSpacing:"0.08em", textTransform:"uppercase", color:"var(--content-faint)" }}>Health insurance</div>
        <WizardScreen
          title="Create a quote" subtitle="Step 1: customer information" maxWidth={640}
          steps={[{label:"Customer"},{label:"Plan"},{label:"Members"},{label:"Benefits"},{label:"Premium"},{label:"Review"}]}
          content={(step)=>[
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                {field("Business name *", <Input value={f.name} onChange={e=>set("name",e.target.value)} error={touched&&!f.name?"Required":undefined} />)}
                {field("Business email *", <Input type="email" value={f.email} onChange={e=>set("email",e.target.value)} error={touched&&!f.email?"Required":undefined} />)}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                {field("Business registration number", <Input value={f.reg} onChange={e=>set("reg",e.target.value)} />)}
                {field("PIN number", <Input value={f.pin} onChange={e=>set("pin",e.target.value)} />)}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                {field("Nature of business", sel("nature","Select nature of business",["Health","Manufacturing","Retail","Finance","Technology","Agriculture"]))}
                {field("Location of business", sel("location","Select location",["Nairobi","Mombasa","Kisumu","Kigali","Kampala"]))}
              </div>
              {field("Size of company", <Input type="number" value={f.size} onChange={e=>set("size",e.target.value)} placeholder="Number of staff" />)}
            </div>,
            <InlineNotif tone="info" title="Select a plan">Choose a base plan (Bronze, Silver, Gold, Platinum) and cover type for this client.</InlineNotif>,
            <InlineNotif tone="info" title="Add members">Upload a census or add principal members and dependents manually.</InlineNotif>,
            <InlineNotif tone="info" title="Configure benefits">Set inpatient, outpatient, maternity, dental and optical limits.</InlineNotif>,
            <InlineNotif tone="info" title="Premium & discount">Review the computed premium, taxes and levies, and request a discount if needed.</InlineNotif>,
            <InlineNotif tone="success" title="Review & save as draft">The quote will be saved as Drafted and appear in your Quotes list, ready to send for approval.</InlineNotif>,
          ][step]}
          onFinish={()=>{ setTouched(true); if(!step1Valid){ return; } sx.addQuote({ client:f.name||"New client", total:"0", basic:"0", discounted:"0", staff:Number(f.size)||0 }); onCancel(); }}
          finishLabel="Save draft"
        />
      </div>
    </div>
  );
}

/* ── Quote detail ── */
function SxQuoteDetail({ quote, onBack }) {
  const sx = useSales();
  const q = quote;
  return (
    <div>
      <RxCrumb trail={["Sales","Quotes",q.client]} onBack={onBack} />
      <DetailScreen eyebrow="QUOTE" recordRef={q.client}
        badges={<><SxQuoteStatus value={q.status} /><Badge tone="neutral">{q.type}</Badge><Badge tone="neutral">{q.category}</Badge></>}
        actions={<div style={{ display:"flex", gap:8 }}>
          {q.status==="Drafted" && <Button variant="primary" size="sm" onClick={()=>{ sx.setQuoteStatus(q.id,"Approved"); onBack(); }}>Send for approval</Button>}
          {q.status==="Approved" && <Button variant="primary" size="sm" onClick={()=>{ sx.setQuoteStatus(q.id,"Accepted"); onBack(); }}>Mark accepted</Button>}
          <Button variant="secondary" size="sm" leadingIcon={<Icon name="Download" size={14} />}>Download</Button>
        </div>}
        fields={[
          ["Client name",q.client],["Cover type",q.cover],["Type",q.type],
          ["Basic premium",`Kes ${q.basic}`],["Taxes & levies",`Kes ${q.tl}`],["Total premium",`Kes ${q.total}`],
          ["Discounted premium",`Kes ${q.discounted}`],["Discount",q.discount==="0%"?"None":`${q.discount} applied`],["Channel",q.category],
          ["Staff",String(q.staff)],["Dependents",String(q.deps)],["Last modified",q.modified],
        ]}
        fieldCols={3}
        sidePanel={<div>
          <div style={{ fontSize:12, fontWeight:700, color:"var(--content-strong)", marginBottom:10 }}>Premium breakdown</div>
          {[["Basic premium",q.basic],["Taxes & levies",q.tl],["Total premium",q.total],["Discounted",q.discounted]].map(([l,v])=>(
            <div key={l} style={{ display:"flex", justifyContent:"space-between", fontSize:12, padding:"6px 0", borderBottom:"1px solid var(--border-subtle)" }}><span style={{ color:"var(--content-muted)" }}>{l}</span><span style={{ fontFamily:"var(--font-mono)", color:"var(--content-strong)" }}>Kes {v}</span></div>
          ))}
        </div>}
      />
    </div>
  );
}

/* ── Quotes ── */
function SxQuotes({ initialView }) {
  const sx = useSales();
  const [view, setView] = useState(initialView==="create"?"create":"list");
  const [cat, setCat] = useState("All");
  const [selId, setSelId] = useState(null);
  if (view==="create") return <SxCreateQuote onCancel={()=>setView("list")} />;
  if (selId) { const q = sx.quotes.find(x=>x.id===selId); if (q) return <SxQuoteDetail quote={q} onBack={()=>setSelId(null)} />; }
  const cats = [{id:"All",label:"All quotes"},{id:"Smart",label:"Smart"},{id:"Manual",label:"Manual"},{id:"Interim",label:"Interim"},{id:"Renewal",label:"Renewal"}];
  const rows = cat==="All" ? sx.quotes : sx.quotes.filter(q=>q.category===cat);
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Quotes" subtitle="Quotations across all channels and stages."
        actions={<><Button variant="secondary" size="sm" leadingIcon={<Icon name="FileText" size={14} />}>Request for quote</Button><Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={14} />} onClick={()=>setView("create")}>Create new quote</Button></>} />
      <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
        <StatCard label="Active quotes" value={String(sx.quotes.filter(q=>["Drafted","Amended","Approved","Sent"].includes(q.status)).length)} sub="in progress" />
        <StatCard label="Accepted quotes" value={String(sx.quotes.filter(q=>q.status==="Accepted").length)} trend="up" />
        <StatCard label="Rejected quotes" value={String(sx.quotes.filter(q=>q.status==="Rejected").length)} />
        <StatCard label="No response" value="0" />
      </div>
      <Tabs tabs={cats} value={cat} onChange={setCat} />
      <RxList
        footLabel="quotes" search={["client","cover","type"]} dateKey="modified"
        statuses={["Drafted","Amended","Approved","Accepted","Rejected","Interim policy","Policy issued"]}
        onRowClick={(r)=>setSelId(r.id)}
        columns={[
          {key:"client",label:"Client name",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.client}</span>},
          {key:"cover",label:"Cover type"},
          {key:"basic",label:"Basic premium",render:r=>num(`Kes ${r.basic}`)},
          {key:"total",label:"Total premium",render:r=>num(`Kes ${r.total}`)},
          {key:"discount",label:"Discount",render:r=>r.discount==="0%"?<span style={{color:"var(--content-faint)"}}>None</span>:<Badge tone="info" size="xs">{r.discount} applied</Badge>},
          {key:"staff",label:"Staff"},
          {key:"modified",label:"Last modified",render:r=><span style={{fontSize:11.5}}>{r.modified}</span>},
          {key:"type",label:"Type",render:r=><Badge tone="neutral" size="xs">{r.type}</Badge>},
          {key:"status",label:"Status",render:r=><SxQuoteStatus value={r.status} />},
          {key:"act",label:"Actions",render:r=><div style={{display:"flex",gap:6}} onClick={e=>e.stopPropagation()}>{r.status==="Drafted"&&<Button variant="primary" size="xs" onClick={()=>sx.setQuoteStatus(r.id,"Approved")}>Send</Button>}{r.status==="Approved"&&<Button variant="primary" size="xs" onClick={()=>sx.setQuoteStatus(r.id,"Accepted")}>Accept</Button>}<Button variant="tertiary" tone="accent" size="xs" onClick={()=>setSelId(r.id)}>View</Button></div>},
        ]}
        rows={rows}
      />
    </div>
  );
}

/* ── Policy detail ── */
function SxPolicyDetail({ policy, onBack }) {
  const p = policy;
  return (
    <div>
      <RxCrumb trail={["Sales","Policies",p.name]} onBack={onBack} />
      <DetailScreen eyebrow="POLICY" recordRef={p.policy}
        badges={<SxGenStatus value={p.status} />}
        actions={<Button variant="secondary" size="sm" leadingIcon={<Icon name="Download" size={14} />}>Download schedule</Button>}
        fields={[["Account ID",p.account],["Client name",p.name],["Policy number",p.policy],["Start date",p.start],["Renewal date",p.renewal],["Annual premium",`KES ${p.premium}`],["Client status",p.status]]}
        fieldCols={3}
      />
    </div>
  );
}

/* ── Policies ── */
function SxPolicies() {
  const sx = useSales();
  const [selId, setSelId] = useState(null);
  if (selId) { const p = sx.policies.find(x=>x.id===selId); if (p) return <SxPolicyDetail policy={p} onBack={()=>setSelId(null)} />; }
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Policies" subtitle="Issued policies and their renewal status." />
      <RxList
        footLabel="policies" search={["account","name","policy"]} dateKey="start" statuses={["Active","Suspended","Inactive"]}
        onRowClick={(r)=>setSelId(r.id)}
        stats={[
          {label:"Total policies",value:String(sx.policies.length)},
          {label:"Active",value:String(sx.policies.filter(p=>p.status==="Active").length),trend:"up"},
          {label:"Inactive",value:String(sx.policies.filter(p=>p.status==="Inactive").length)},
          {label:"Suspended",value:String(sx.policies.filter(p=>p.status==="Suspended").length)},
        ]}
        columns={[
          {key:"account",label:"Account ID",render:r=>mono(r.account)},
          {key:"name",label:"Name",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.name}</span>},
          {key:"policy",label:"Policy number",render:r=>mono(r.policy)},
          {key:"start",label:"Start date"},
          {key:"renewal",label:"Renewal date"},
          {key:"premium",label:"Annual premium",render:r=>num(`KES ${r.premium}`)},
          {key:"status",label:"Client status",render:r=><SxGenStatus value={r.status} />},
        ]}
        rows={sx.policies}
      />
    </div>
  );
}

/* ── Commission detail ── */
function SxCommissionDetail({ comm, onBack }) {
  const sx = useSales();
  const c = comm;
  return (
    <div>
      <RxCrumb trail={["Sales","Commissions",c.txn]} onBack={onBack} />
      <DetailScreen eyebrow="COMMISSION" recordRef={c.txn}
        badges={<SxGenStatus value={c.status} />}
        actions={c.status!=="Paid" && Number(c.expected.replace(/[^0-9.]/g,""))>0 ? <Button variant="primary" size="sm" onClick={()=>{ sx.recordCommission(c.id); onBack(); }}>Mark as paid</Button> : undefined}
        fields={[["Process date",c.date],["Transaction ID",c.txn],["Business name",c.business],["Basic premium",`KES ${c.basic}`],["Expected commission",`KES ${c.expected}`],["Commission paid",`KES ${c.paid}`],["Outstanding",`KES ${c.outstanding}`],["Status",c.status]]}
        fieldCols={3}
      />
    </div>
  );
}

/* ── Commissions ── */
function SxCommissions() {
  const sx = useSales();
  const [selId, setSelId] = useState(null);
  if (selId) { const c = sx.commissions.find(x=>x.id===selId); if (c) return <SxCommissionDetail comm={c} onBack={()=>setSelId(null)} />; }
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Commissions" subtitle="Earned commission and outstanding balances by transaction." />
      <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
        <StatCard label="Total premium" prefix="KES" value="278,536,957" sub="all transactions" />
        <StatCard label="Total commission earned" prefix="KES" value="27,853,695" trend="up" sub="10% avg rate" />
      </div>
      <RxList
        footLabel="transactions" search={["business","txn"]} dateKey="date" statuses={["Paid","Partially paid","Pending"]}
        onRowClick={(r)=>setSelId(r.id)}
        columns={[
          {key:"date",label:"Process date"},
          {key:"txn",label:"Transaction ID",render:r=>mono(r.txn)},
          {key:"business",label:"Business name",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.business}</span>},
          {key:"basic",label:"Basic premium",render:r=>num(`KES ${r.basic}`)},
          {key:"expected",label:"Expected commission",render:r=>num(`KES ${r.expected}`)},
          {key:"paid",label:"Commission paid",render:r=>num(`KES ${r.paid}`)},
          {key:"outstanding",label:"Outstanding",render:r=>num(`KES ${r.outstanding}`)},
          {key:"status",label:"Status",render:r=><SxGenStatus value={r.status} />},
          {key:"act",label:"Actions",render:r=><div onClick={e=>e.stopPropagation()}>{r.status!=="Paid"&&Number(r.expected.replace(/[^0-9.]/g,""))>0?<Button variant="tertiary" tone="accent" size="xs" onClick={()=>sx.recordCommission(r.id)}>Mark paid</Button>:<span style={{fontSize:11,color:"var(--content-faint)"}}>—</span>}</div>},
        ]}
        rows={sx.commissions}
      />
    </div>
  );
}

/* ── Debt Management ── */
function SxDebt() {
  const sx = useSales();
  const [selId, setSelId] = useState(null);
  if (selId) { const r = sx.receivables.find(x=>x.id===selId); if (r) return (
    <div>
      <RxCrumb trail={["Sales","Debt management",r.invoice]} onBack={()=>setSelId(null)} />
      <DetailScreen eyebrow="PREMIUM RECEIVABLE" recordRef={r.invoice}
        badges={<><SxGenStatus value={r.status} /><Badge tone="neutral">{r.age}</Badge></>}
        actions={<div style={{ display:"flex", gap:8 }}><Button variant="secondary" size="sm" onClick={()=>{ sx.remindReceivable(r.id); }}>Send reminder</Button><Button variant="primary" size="sm" onClick={()=>{ sx.recordReceivable(r.id); setSelId(null); }}>Record payment</Button></div>}
        fields={[["Client",r.client],["Policy ID",r.policy],["Invoice",r.invoice],["Premium amount",`KES ${r.amount}`],["Balance due",`KES ${r.balance}`],["Type",r.type],["Age",r.age],["Status",r.status]]}
        fieldCols={3}
      />
    </div>
  ); }
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Debt management" subtitle="Premium receivables, ageing and recovery actions." />
      <RxList
        footLabel="receivables" search={["client","policy","invoice"]} statuses={["Partially paid","Overdue","Pending"]}
        onRowClick={(r)=>setSelId(r.id)}
        stats={[
          {label:"Open receivables",value:String(sx.receivables.length),sub:"awaiting collection"},
          {label:"Balance due",prefix:"KES",value:"1.05M",sub:"total outstanding"},
          {label:"Overdue",value:String(sx.receivables.filter(r=>r.status==="Overdue").length),trend:"dn",sub:"past due date"},
        ]}
        columns={[
          {key:"client",label:"Client",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.client}</span>},
          {key:"policy",label:"Policy ID",render:r=>mono(r.policy)},
          {key:"invoice",label:"Invoice",render:r=>mono(r.invoice)},
          {key:"balance",label:"Balance due",render:r=>num(`KES ${r.balance}`)},
          {key:"type",label:"Type"},
          {key:"age",label:"Age"},
          {key:"status",label:"Status",render:r=><SxGenStatus value={r.status} />},
          {key:"act",label:"Actions",render:r=><div style={{display:"flex",gap:6}} onClick={e=>e.stopPropagation()}><Button variant="secondary" size="xs" onClick={()=>sx.remindReceivable(r.id)}>Remind</Button><Button variant="tertiary" tone="accent" size="xs" onClick={()=>sx.recordReceivable(r.id)}>Record payment</Button></div>},
        ]}
        rows={sx.receivables}
      />
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        <div className="sb-card">
          <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)", marginBottom:14 }}>Receivables by age</div>
          {[["0–30 days",60,"primary"],["31–60 days",25,"primary"],["61–90 days",10,"warning"],["90+ days",5,"danger"]].map(([l,v,tone])=>(
            <div key={l} style={{ marginBottom:10 }}><div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}><span style={{ color:"var(--content-muted)" }}>{l}</span><span style={{ fontFamily:"var(--font-mono)" }}>{v}%</span></div><Progress value={v} tone={tone} h={6} /></div>
          ))}
        </div>
        <div className="sb-card">
          <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)", marginBottom:6 }}>Recovery actions</div>
          <div style={{ fontSize:12, color:"var(--content-muted)", marginBottom:14 }}>Suggested next steps to recover outstanding premium.</div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {[["Send reminder","Email clients with balances under 30 days","Bell"],["Schedule call","Follow up on 31–60 day receivables","Clock"],["Escalate","Refer 90+ day debts to recovery","AlertCircle"]].map(([t,d,ic])=>(
              <div key={t} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", background:"var(--bg-sunken)", borderRadius:"var(--radius-md)" }}>
                <div style={{ width:30, height:30, borderRadius:"var(--radius-sm)", background:"var(--ec-secondary)", display:"flex", alignItems:"center", justifyContent:"center" }}><Icon name={ic} size={15} color="var(--ec-primary)" /></div>
                <div style={{ flex:1 }}><div style={{ fontSize:12.5, fontWeight:600, color:"var(--content-strong)" }}>{t}</div><div style={{ fontSize:11, color:"var(--content-muted)" }}>{d}</div></div>
                <Button variant="tertiary" tone="accent" size="xs" onClick={()=>sx.notify(`${t} triggered`)}>Run</Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Sales Performance ── */
const SXP = { teal:"#005B60", green:"#00B050", orange:"#F59E0B", accent:"#F45A18", blue:"#276EF1", purple:"#7C3AED", pink:"#EC4899", grid:"#E5E2DA", axis:"#8C8A82" };

/* Quiet, uniform secondary KPI tile (no rainbow — keeps hierarchy calm) */
function SxStatTile({ icon, label, value, delta, deltaTone }) {
  return (
    <div style={{ flex:"1 1 170px", minWidth:170, background:"var(--bg-surface)", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-lg)", padding:"14px 16px" }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:9 }}>
        <div style={{ width:26, height:26, borderRadius:"var(--radius-sm)", background:"var(--ec-secondary)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><Icon name={icon} size={14} color="var(--ec-primary)" /></div>
        <div style={{ fontSize:11.5, color:"var(--content-muted)" }}>{label}</div>
      </div>
      <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
        <div style={{ fontSize:22, fontWeight:700, color:"var(--content-strong)" }}>{value}</div>
        {delta && <span style={{ fontSize:11.5, fontWeight:600, color:deltaTone==="dn"?"var(--ec-destructive)":"var(--ec-primary)" }}>{delta}</span>}
      </div>
    </div>
  );
}

function SxChartCard({ title, subtitle, children, height=280, action }) {
  return (
    <div className="sb-card">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:10 }}>
        <div>
          <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)" }}>{title}</div>
          <div style={{ fontSize:12, color:"var(--content-muted)", marginBottom:12 }}>{subtitle}</div>
        </div>
        {action}
      </div>
      <div style={{ height }}>{children}</div>
    </div>
  );
}

const sxLegend = (items) => (
  <div style={{ display:"flex", gap:16, flexWrap:"wrap", justifyContent:"center", marginTop:10, fontSize:11.5, color:"var(--content-muted)" }}>
    {items.map(([c,l,v])=><span key={l} style={{ display:"flex", alignItems:"center", gap:6 }}><span style={{ width:9, height:9, borderRadius:"50%", background:c }} />{l}{v&&<strong style={{ color:"var(--content-strong)", fontFamily:"var(--font-mono)" }}>{v}</strong>}</span>)}
  </div>
);

function SxPerformance() {
  const [tab, setTab] = useState("growth");
  const [scheme, setScheme] = useState("");
  const [chip, setChip] = useState(null);

  const trend = [
    { m:"Apr 25", manual:2, auto:0 },{ m:"May 25", manual:6, auto:1 },{ m:"Jun 25", manual:110, auto:2 },
    { m:"Jul 25", manual:14, auto:1 },{ m:"Aug 25", manual:8, auto:1 },{ m:"Sep 25", manual:40, auto:2 },
    { m:"Oct 25", manual:10, auto:1 },{ m:"Jan 26", manual:6, auto:1 },{ m:"Feb 26", manual:9, auto:2 },
    { m:"Mar 26", manual:215, auto:3 },{ m:"Apr 26", manual:145, auto:2 },
  ];
  const retention = [{ name:"Net Premium", value:12.73, c:SXP.teal },{ name:"Cession", value:803.24, c:SXP.pink }];
  const polMembers = [
    { m:"Apr 25", pol:5, mem:120 },{ m:"May 25", pol:8, mem:60 },{ m:"Jun 25", pol:18, mem:1050 },
    { m:"Jul 25", pol:6, mem:80 },{ m:"Aug 25", pol:9, mem:430 },{ m:"Sep 25", pol:12, mem:560 },
    { m:"Oct 25", pol:7, mem:120 },{ m:"Jan 26", pol:10, mem:240 },{ m:"Feb 26", pol:6, mem:90 },
    { m:"Mar 26", pol:22, mem:5900 },{ m:"Apr 26", pol:14, mem:1400 },
  ];
  const polStatus = [{ name:"Active", value:52, c:SXP.green },{ name:"Pending", value:43, c:SXP.orange }];
  const byProduct = [
    { name:"Jumbo Health Corporate", value:430, c:SXP.teal },{ name:"U-CARE Premium Plus", value:205, c:SXP.orange },
    { name:"U-CARE Premier Plus", value:120, c:SXP.blue },{ name:"Happy Customer", value:42, c:SXP.pink },
    { name:"Health Insurance", value:19, c:SXP.purple },
  ];
  const byRegion = [
    { r:"Mombasa", v:240, c:SXP.teal },{ r:"Nairobi City", v:235, c:SXP.teal },{ r:"Kilifi", v:45, c:SXP.blue },
    { r:"Taita Taveta", v:12, c:SXP.purple },{ r:"Tana River", v:10, c:SXP.pink },{ r:"Lamu", v:8, c:SXP.orange },
    { r:"Kwale", v:5, c:SXP.green },{ r:"Thika", v:3, c:SXP.teal },{ r:"Kiambu", v:2, c:SXP.blue },
    { r:"Nairobi", v:2, c:SXP.purple },{ r:"Busia", v:1, c:SXP.pink },{ r:"Wajir", v:1, c:SXP.orange },
  ];
  const schemesByMembers = [
    { s:"BONUS INDUSTRIES LTD", v:720 },{ s:"Rembesha Ltd", v:510 },{ s:"ABC logistics", v:505 },
    { s:"OptiPharm Ltd Deal", v:200 },{ s:"Quencha Adventures", v:195 },{ s:"Kenya Sandbox Corp", v:40 },
    { s:"Impact Africa", v:30 },{ s:"Arizona Club Hotel", v:24 },{ s:"Mombasa Traders", v:20 },
    { s:"OldTales Creatives", v:16 },{ s:"UKWISHAKA FRED'S HEA", v:12 },{ s:"Eva Trans Hub", v:10 },
  ];
  const ratios = [
    ["%", SXP.green, "#E6F6EC", "Net Retention Rate", "1.6%"],
    ["P", SXP.blue, "#DBEAFE", "Avg. Premium / Member", "KES 112.8K"],
    ["G", SXP.orange, "#FFF1DC", "Gross Premium / Scheme", "KES 15.69M"],
    ["N", SXP.purple, "#EDE9FE", "Net Premium / Member", "KES 1.8K"],
    ["M", SXP.pink, "#FBDDE8", "Members / Scheme", "139"],
  ];
  const productTypes = [
    { name:"Jumbo Health Corporate", count:34, grad:"linear-gradient(135deg,#0C8A86,#005B60)", schemes:["Kenya Tech Corp","Kenya Trans Logistic","Narobi Sports Club","ABC logistics","Mombasa Construction Company","Kenya Traders","Impact Africa"] },
    { name:"U-CARE Premier Plus", count:20, grad:"linear-gradient(135deg,#5B9BF5,#276EF1)", schemes:["Amea InfoTech","Kenya Retails","Kenya Logistics Corp","Kenya Machineries","Kenya Wholesales","Amea InfoTech II"] },
    { name:"Health Insurance", count:18, grad:"linear-gradient(135deg,#9B6DF0,#7C3AED)", schemes:["Kenya Cricket Association","Aspire Tech LLC","Kentra Group Ltd","Kifaru Logistics","Stellah Test Jan 2026"] },
    { name:"U-CARE Premium Plus", count:10, grad:"linear-gradient(135deg,#FBBF24,#F59E0B)", schemes:["Sarakasi Ent","Rembesha Ltd","Simba Tech","Dora Logistics Hubs","Majani Co"] },
  ];
  const chips = ["Happy Customer","Health Insurance","Jumbo Health Corporate","SME Health Insurance","U-CARE Premier Plus","U-CARE Premium Plus"];
  const visibleProducts = productTypes.filter(p => {
    if (chip && p.name!==chip) return false;
    if (scheme.trim()) return p.schemes.some(s=>s.toLowerCase().includes(scheme.toLowerCase())) || p.name.toLowerCase().includes(scheme.toLowerCase());
    return true;
  });

  const tip = { contentStyle:{ fontFamily:"var(--font-body)", fontSize:12, borderRadius:8, border:"1px solid var(--border-subtle)", boxShadow:"var(--elev-2)" } };
  const axisStyle = { fontSize:11, fontFamily:"var(--font-mono)", fill:SXP.axis };

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
      <PageHeader title="Sales performance" subtitle="How the portfolio is performing — premium, growth and mix." />

      {/* LEVEL 1: headline metric */}
      <div style={{ background:`linear-gradient(110deg, ${SXP.teal} 0%, #0C7A78 60%, #149089 100%)`, borderRadius:"var(--radius-lg)", padding:"22px 26px", color:"#fff", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:20, boxShadow:"var(--elev-1)" }}>
        <div>
          <div style={{ fontSize:11.5, opacity:0.85, textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:6 }}>Gross Written Premium</div>
          <div style={{ fontSize:32, fontWeight:700, letterSpacing:"-0.015em", lineHeight:1 }}>KES 815,961,011</div>
          <div style={{ fontSize:12, opacity:0.85, marginTop:8 }}>Portfolio overview · 12 months to Apr 2026</div>
        </div>
        <div style={{ display:"flex", gap:28, flexWrap:"wrap" }}>
          {[["Net Premium","KES 12.73M",null],["Retention Rate","1.6%",null],["Premium Growth","-33.3%","dn"]].map(([l,v,tone])=>(
            <div key={l}>
              <div style={{ fontSize:10.5, opacity:0.8, textTransform:"uppercase", letterSpacing:"0.04em" }}>{l}</div>
              <div style={{ fontSize:17, fontWeight:700, marginTop:4, color:tone==="dn"?"#FFD9D0":"#fff" }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* LEVEL 2: distinct secondary KPIs (uniform, quiet) */}
      <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
        <SxStatTile icon="FileCheck" label="Total policies issued" value="52" />
        <SxStatTile icon="Users" label="Total members covered" value="7,231" />
        <SxStatTile icon="Briefcase" label="Active schemes" value="52" />
        <SxStatTile icon="Coins" label="Avg. premium / member" value="KES 112.8K" />
      </div>

      {/* LEVEL 3: primary visualisation — premium trajectory + retention */}
      <div style={{ display:"grid", gridTemplateColumns:"1.7fr 1fr", gap:14 }}>
        <SxChartCard title="Monthly premium trend" subtitle="Manual quote vs auto-underwriting sales over time" height={300}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={trend} margin={{ top:10, right:10, left:0, bottom:0 }}>
              <defs><linearGradient id="manualFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={SXP.orange} stopOpacity={0.32} /><stop offset="100%" stopColor={SXP.orange} stopOpacity={0.02} /></linearGradient></defs>
              <CartesianGrid stroke={SXP.grid} vertical={false} />
              <XAxis dataKey="m" tick={axisStyle} tickLine={false} axisLine={{ stroke:SXP.grid }} />
              <YAxis tick={axisStyle} tickLine={false} axisLine={false} tickFormatter={v=>`${v}M`} width={42} />
              <Tooltip {...tip} formatter={(v,n)=>[`${v}M`, n==="manual"?"Manual quote sales":"Auto underwriting sales"]} />
              <Area type="monotone" dataKey="manual" stroke={SXP.orange} strokeWidth={2.5} fill="url(#manualFill)" />
              <Line type="monotone" dataKey="auto" stroke={SXP.teal} strokeWidth={2.5} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
          {sxLegend([[SXP.orange,"Manual quote sales"],[SXP.teal,"Auto underwriting sales"]])}
        </SxChartCard>
        <SxChartCard title="Retention" subtitle="Net retention & premium split" height={300}>
          <div style={{ position:"relative", height:"100%" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={retention} dataKey="value" innerRadius="64%" outerRadius="86%" paddingAngle={2} startAngle={90} endAngle={-270}>{retention.map((d,i)=><Cell key={i} fill={d.c} />)}</Pie>
                <Tooltip {...tip} formatter={(v,n)=>[`KES ${v}M`, n]} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", pointerEvents:"none" }}>
              <div style={{ fontSize:24, fontWeight:700, color:SXP.teal }}>1.6%</div>
              <div style={{ fontSize:11, color:"var(--content-muted)" }}>Net retention</div>
            </div>
          </div>
          {sxLegend([[SXP.teal,"Net premium","12.73M"],[SXP.pink,"Cession","803.24M"]])}
        </SxChartCard>
      </div>

      {/* LEVEL 4: deep-dive, progressive via tabs */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10, marginTop:2 }}>
        <div style={{ fontSize:15, fontWeight:700, color:"var(--content-strong)" }}>Detailed analysis</div>
        <Tabs value={tab} onChange={setTab} size="sm" tabs={[{id:"growth",label:"Growth"},{id:"mix",label:"Products & regions"},{id:"schemes",label:"Schemes"}]} />
      </div>

      {tab==="growth" && (
        <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr", gap:14 }}>
          <SxChartCard title="Monthly policies & members" subtitle="New policies issued and members onboarded each month" height={300}>
            <ResponsiveContainer width="100%" height="100%">
              <RBarChart data={polMembers} margin={{ top:10, right:10, left:0, bottom:0 }}>
                <CartesianGrid stroke={SXP.grid} vertical={false} />
                <XAxis dataKey="m" tick={axisStyle} tickLine={false} axisLine={{ stroke:SXP.grid }} />
                <YAxis tick={axisStyle} tickLine={false} axisLine={false} width={42} />
                <Tooltip {...tip} formatter={(v,n)=>[v, n==="pol"?"Policies issued":"Members added"]} />
                <Bar dataKey="pol" fill={SXP.green} radius={[2,2,0,0]} maxBarSize={14} />
                <Bar dataKey="mem" fill={SXP.blue} radius={[2,2,0,0]} maxBarSize={14} />
              </RBarChart>
            </ResponsiveContainer>
            {sxLegend([[SXP.green,"Policies issued"],[SXP.blue,"Members added"]])}
          </SxChartCard>
          <SxChartCard title="Policies by status" subtitle="Active vs pending vs expired" height={300}>
            <div style={{ position:"relative", height:"100%" }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={polStatus} dataKey="value" innerRadius="64%" outerRadius="86%" paddingAngle={2}>{polStatus.map((d,i)=><Cell key={i} fill={d.c} />)}</Pie>
                  <Tooltip {...tip} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", pointerEvents:"none" }}>
                <div style={{ fontSize:24, fontWeight:700, color:"var(--content-strong)" }}>95</div>
                <div style={{ fontSize:11, color:"var(--content-muted)" }}>Total policies</div>
              </div>
            </div>
            {sxLegend([[SXP.green,"Active"],[SXP.orange,"Pending"]])}
          </SxChartCard>
        </div>
      )}

      {tab==="mix" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <SxChartCard title="Premium by product" subtitle="Revenue distribution across product lines" height={300}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byProduct} dataKey="value" nameKey="name" innerRadius="56%" outerRadius="84%" paddingAngle={2}>{byProduct.map((d,i)=><Cell key={i} fill={d.c} />)}</Pie>
                <Tooltip {...tip} formatter={(v,n)=>[`KES ${v}M`, n]} />
              </PieChart>
            </ResponsiveContainer>
            {sxLegend(byProduct.map(d=>[d.c,d.name]))}
          </SxChartCard>
          <SxChartCard title="Premium by region" subtitle="Regions by gross premium" height={300}>
            <ResponsiveContainer width="100%" height="100%">
              <RBarChart data={byRegion} layout="vertical" margin={{ top:4, right:16, left:10, bottom:0 }}>
                <CartesianGrid stroke={SXP.grid} horizontal={false} />
                <XAxis type="number" tick={axisStyle} tickLine={false} axisLine={{ stroke:SXP.grid }} tickFormatter={v=>`${v}M`} />
                <YAxis type="category" dataKey="r" tick={{ fontSize:11, fill:"var(--content-muted)" }} tickLine={false} axisLine={false} width={78} />
                <Tooltip {...tip} formatter={v=>[`KES ${v}M`,"Premium"]} />
                <Bar dataKey="v" radius={[0,3,3,0]} maxBarSize={13}>{byRegion.map((d,i)=><Cell key={i} fill={d.c} />)}</Bar>
              </RBarChart>
            </ResponsiveContainer>
          </SxChartCard>
        </div>
      )}

      {tab==="schemes" && (
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr", gap:14 }}>
            <SxChartCard title="Schemes by members" subtitle="Top schemes ranked by member count" height={330}>
              <ResponsiveContainer width="100%" height="100%">
                <RBarChart data={schemesByMembers} layout="vertical" margin={{ top:4, right:16, left:10, bottom:0 }}>
                  <CartesianGrid stroke={SXP.grid} horizontal={false} />
                  <XAxis type="number" tick={axisStyle} tickLine={false} axisLine={{ stroke:SXP.grid }} domain={[0,800]} />
                  <YAxis type="category" dataKey="s" tick={{ fontSize:10.5, fill:"var(--content-muted)" }} tickLine={false} axisLine={false} width={132} />
                  <Tooltip {...tip} formatter={v=>[v,"Members"]} />
                  <Bar dataKey="v" fill={SXP.purple} radius={[0,3,3,0]} maxBarSize={13} />
                </RBarChart>
              </ResponsiveContainer>
            </SxChartCard>
            <div className="sb-card">
              <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)" }}>Key performance ratios</div>
              <div style={{ fontSize:12, color:"var(--content-muted)", marginBottom:14 }}>Derived portfolio indicators</div>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {ratios.map(([b,fg,bg,l,v])=>(
                  <div key={l} style={{ display:"flex", alignItems:"center", gap:11, padding:"10px 12px", background:bg, borderRadius:"var(--radius-md)" }}>
                    <div style={{ width:28, height:28, borderRadius:"var(--radius-sm)", background:"var(--bg-surface)", color:fg, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13 }}>{b}</div>
                    <div style={{ flex:1 }}><div style={{ fontSize:11, color:"var(--content-muted)" }}>{l}</div><div style={{ fontSize:15, fontWeight:700, color:"var(--content-strong)" }}>{v}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sb-card">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10, marginBottom:14 }}>
              <div>
                <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)" }}>Schemes by product type</div>
                <div style={{ fontSize:12, color:"var(--content-muted)" }}>Search or filter the portfolio by product line</div>
              </div>
              <SearchInput value={scheme} onChange={e=>setScheme(e.target.value)} placeholder="Search schemes…" />
            </div>
            <div style={{ display:"flex", gap:7, flexWrap:"wrap", marginBottom:16 }}>
              {chips.map(c=><Chip key={c} label={c} selected={chip===c} onClick={()=>setChip(chip===c?null:c)} />)}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:14 }}>
              {visibleProducts.map(p=>(
                <div key={p.name} style={{ border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-md)", overflow:"hidden" }}>
                  <div style={{ background:p.grad, color:"#fff", padding:"14px 16px" }}>
                    <div style={{ fontSize:13, fontWeight:700 }}>{p.name}</div>
                    <div style={{ fontSize:26, fontWeight:800, lineHeight:1.1, marginTop:3 }}>{p.count}<span style={{ fontSize:11, fontWeight:500, opacity:0.85 }}> schemes</span></div>
                  </div>
                  <div style={{ padding:12, display:"flex", flexWrap:"wrap", gap:6 }}>
                    {p.schemes.slice(0,6).map(s=><span key={s} style={{ fontSize:11.5, padding:"4px 9px", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-sm)", color:"var(--content-base)", background:"var(--bg-surface)" }}>{s}</span>)}
                  </div>
                </div>
              ))}
              {visibleProducts.length===0 && <EmptyState icon="Search" title="No schemes match" desc={`Nothing found for “${scheme||chip}”.`} />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   INTELLIDESK — interactive Claims module (mirrors intellidesk.sandbox.ginja.ai)
   Sidebar: Lead Board · Pre-Authorization · Rules · Policies · Provider Accreditation
   Reuses DS primitives: PageHeader, Tabs, SearchInput, RxList, RxModal, RxCrumb,
   Badge, Button, StatCard, Input, Icon. Adds DS Accordion + Timeline.
   ═══════════════════════════════════════════════════════════════════════ */

const ID_STATUS_TONE = {
  "Human review needed":"warning", "Approved":"success", "Auto approved":"success",
  "Rejected":"danger", "Partially approved":"info", "Received":"neutral", "Pending":"neutral", "None":"neutral",
};
function IdStatus({ value, size="sm" }) { return <Badge tone={ID_STATUS_TONE[value]||"neutral"} leadingDot size={size}>{value}</Badge>; }

/* ── DS Accordion (collapsible section card) ── */
function Accordion({ icon, title, subtitle, defaultOpen=false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="sb-card" style={{ padding:0, overflow:"hidden" }}>
      <button onClick={()=>setOpen(o=>!o)} style={{ width:"100%", display:"flex", alignItems:"center", justifyContent:"space-between", gap:12, padding:"16px 18px", background:"transparent", border:"none", cursor:"pointer", textAlign:"left", fontFamily:"var(--font-body)" }}>
        <div style={{ display:"flex", alignItems:"flex-start", gap:10 }}>
          {icon && <Icon name={icon} size={17} color="var(--content-muted)" strokeWidth={1.8} />}
          <div>
            <div style={{ fontSize:14, fontWeight:700, color:"var(--content-strong)" }}>{title}</div>
            {subtitle && <div style={{ fontSize:12, color:"var(--content-muted)", marginTop:2 }}>{subtitle}</div>}
          </div>
        </div>
        <span style={{ display:"flex", alignItems:"center", gap:5, color:"var(--ec-link)", fontSize:12.5, fontWeight:500, flexShrink:0 }}>
          {open?"Hide details":"Show details"}<span style={{ display:"flex", transform:open?"rotate(180deg)":"none", transition:"transform 160ms" }}><Icon name="ChevronDown" size={14} color="var(--ec-link)" /></span>
        </span>
      </button>
      {open && <div style={{ padding:"0 18px 18px", borderTop:"1px solid var(--border-subtle)" }}><div style={{ paddingTop:16 }}>{children}</div></div>}
    </div>
  );
}

/* ── DS Timeline (vertical) ── */
function Timeline({ items }) {
  return (
    <div style={{ display:"flex", flexDirection:"column" }}>
      {items.map((it,i)=>(
        <div key={i} style={{ display:"flex", gap:12 }}>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
            <span style={{ width:13, height:13, borderRadius:"50%", border:`2px solid ${i===0?"var(--ec-primary)":"var(--border-base)"}`, background:"var(--bg-surface)", flexShrink:0, marginTop:2 }} />
            {i<items.length-1 && <span style={{ width:2, flex:1, background:"var(--border-subtle)", minHeight:24 }} />}
          </div>
          <div style={{ paddingBottom:i<items.length-1?16:0 }}>
            {it.status && <IdStatus value={it.status} size="xs" />}
            <div style={{ fontSize:11, color:"var(--content-faint)", margin:"5px 0 2px", fontFamily:"var(--font-mono)" }}>{it.time}</div>
            <div style={{ fontSize:13, color:"var(--content-strong)" }}>{it.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* field grid helper for accordions */
function IdFields({ rows, cols=3 }) {
  return (
    <div style={{ display:"grid", gridTemplateColumns:`repeat(${cols},1fr)`, gap:"16px 20px" }}>
      {rows.map(([l,v])=><div key={l}><div className="sb-label" style={{ marginBottom:3 }}>{l}</div><div style={{ fontSize:13, color:"var(--content-strong)" }}>{v||"—"}</div></div>)}
    </div>
  );
}

let ID_SEQ = 1; const idId = () => `id${ID_SEQ++}`;

const ID_PREAUTHS_SEED = [
  { id:idId(), code:"OTP-83CC0913-AD21-4C9B-B9B4-A1ACEB522E1A", member:"Kevin Njoroge", memberNo:"1523903", provider:"Eden Medical Centre", visit:"Outpatient", visitId:"#10844", estimated:3000, approved:0, status:"Human review needed", submitted:"May 26, 2026 03:00 AM",
    payer:"Eden Care Medical Kenya", payerCode:"EDCK", payerId:"aefd3ff0-bf77-4450-9ead-0fc1c25b15e9", effective:"May 26, 2026 03:32 PM", expiry:"N/A",
    icd:"N63", icd11:"GB2Y", duration:"0 days", admission:"May 26, 2026 03:25 PM", discharge:"N/A",
    items:[{ name:"CT PULMONARY ANGIOGRAM", code:"ST381", type:"Diagnostic", negotiated:0, price:3000 }],
    timeline:[ { status:"Received", time:"May 26, 2026, 3:32 PM", desc:"Preauth request received" }, { status:"Human review needed", time:"May 26, 2026, 3:32 PM", desc:"Auto flagged for human review" } ] },
  { id:idId(), code:"OTP-7A41B2C0-1188-4E2A-9C3D-55AA2231DD90", member:"Faith Njoroge", memberNo:"1523902", provider:"Mamy EyeWear", visit:"Outpatient", visitId:"#10852", estimated:8500, approved:8500, status:"Auto approved", submitted:"May 29, 2026 09:14 AM",
    payer:"Eden Care Medical Kenya", payerCode:"EDCK", payerId:"aefd3ff0-bf77-4450-9ead-0fc1c25b15e9", effective:"May 29, 2026 09:14 AM", expiry:"N/A",
    icd:"H52.1", icd11:"9D00.1", duration:"2 days", admission:"N/A", discharge:"N/A",
    items:[{ name:"OPTICAL LENSES (PAIR)", code:"OPT22", type:"Optical", negotiated:8500, price:9000 }],
    timeline:[ { status:"Received", time:"May 29, 2026, 9:14 AM", desc:"Preauth request received" }, { status:"Auto approved", time:"May 29, 2026, 9:14 AM", desc:"Auto-adjudicated within benefit limit" } ] },
  { id:idId(), code:"INP-3320FA19-77B5-4D81-A0E2-90CC1A77B210", member:"Silas Njoroge", memberNo:"1523900", provider:"Eden Medical Centre", visit:"Inpatient", visitId:"#10856", estimated:142000, approved:0, status:"Human review needed", submitted:"May 31, 2026 07:48 AM",
    payer:"Eden Care Medical Kenya", payerCode:"EDCK", payerId:"aefd3ff0-bf77-4450-9ead-0fc1c25b15e9", effective:"May 31, 2026 07:48 AM", expiry:"N/A",
    icd:"I10", icd11:"BA00", duration:"5 days", admission:"May 31, 2026 08:00 AM", discharge:"N/A",
    items:[{ name:"INPATIENT BED (PER DAY)", code:"BED01", type:"Accommodation", negotiated:0, price:12000 },{ name:"CARDIAC MONITORING", code:"CAR07", type:"Procedure", negotiated:0, price:130000 }],
    timeline:[ { status:"Received", time:"May 31, 2026, 7:48 AM", desc:"Preauth request received" }, { status:"Human review needed", time:"May 31, 2026, 7:48 AM", desc:"Amount exceeds auto-approval threshold" } ] },
  { id:idId(), code:"OTP-9911CD34-22A0-41FB-88E1-7733BB0099AA", member:"Stellah Njeru", memberNo:"1524100", provider:"Eden Medical Centre", visit:"Outpatient", visitId:"#10854", estimated:4200, approved:0, status:"Rejected", submitted:"May 31, 2026 06:10 AM",
    payer:"Eden Care Medical Kenya", payerCode:"EDCK", payerId:"aefd3ff0-bf77-4450-9ead-0fc1c25b15e9", effective:"May 31, 2026 06:10 AM", expiry:"N/A",
    icd:"J06.9", icd11:"CA07", duration:"1 days", admission:"N/A", discharge:"N/A",
    items:[{ name:"CONSULTATION", code:"CON01", type:"Consultation", negotiated:0, price:4200 }],
    timeline:[ { status:"Received", time:"May 31, 2026, 6:10 AM", desc:"Preauth request received" }, { status:"Rejected", time:"May 31, 2026, 8:05 AM", desc:"Benefit exhausted for this period" } ] },
];

const ID_CLAIMS_SEED = [
  { id:idId(), claim:"10858", memberNo:"1523901", patient:"Emily Njoroge", provider:"Eden Medical Centre", visit:"Outpatient", amount:0, date:"31/05/2026", decision:"None", channel:"Ongoing" },
  { id:idId(), claim:"10857", memberNo:"1524000", patient:"Dick Mayaka", provider:"Eden Medical Centre", visit:"Outpatient", amount:0, date:"31/05/2026", decision:"None", channel:"Ongoing" },
  { id:idId(), claim:"10856", memberNo:"1523900", patient:"Silas Njoroge", provider:"Eden Medical Centre", visit:"Outpatient", amount:0, date:"31/05/2026", decision:"None", channel:"Ongoing" },
  { id:idId(), claim:"10855", memberNo:"1524200", patient:"Kevin Baraza", provider:"Eden Medical Centre", visit:"Outpatient", amount:0, date:"31/05/2026", decision:"None", channel:"Ongoing" },
  { id:idId(), claim:"10854", memberNo:"1524100", patient:"Stellah Njeru", provider:"Eden Medical Centre", visit:"Outpatient", amount:0, date:"31/05/2026", decision:"None", channel:"Ongoing" },
  { id:idId(), claim:"10852", memberNo:"1523902", patient:"Faith Njoroge", provider:"Mamy EyeWear", visit:"Outpatient", amount:8500, date:"29/05/2026", decision:"Approved", channel:"Auto" },
  { id:idId(), claim:"10851", memberNo:"1523900", patient:"Silas Njoroge", provider:"Eden Medical Centre", visit:"Outpatient", amount:0, date:"29/05/2026", decision:"None", channel:"Eclaim" },
  { id:idId(), claim:"10848", memberNo:"1524300", patient:"Grace Atieno", provider:"Aga Khan Hospital", visit:"Inpatient", amount:142000, date:"28/05/2026", decision:"Pending", channel:"Manual" },
];

const ID_RULES_SEED = [
  { id:idId(), name:"Auto-approve outpatient under Ksh 5,000", scope:"Outpatient", action:"Auto approve", priority:"High", enabled:true },
  { id:idId(), name:"Flag inpatient over Ksh 100,000 for human review", scope:"Inpatient", action:"Human review", priority:"High", enabled:true },
  { id:idId(), name:"Reject if benefit exhausted", scope:"All", action:"Reject", priority:"Medium", enabled:true },
  { id:idId(), name:"Require pre-auth for diagnostics over Ksh 10,000", scope:"Diagnostic", action:"Require pre-auth", priority:"Medium", enabled:false },
  { id:idId(), name:"Partial approve when negotiated price differs", scope:"All", action:"Partial approve", priority:"Low", enabled:true },
];

const ID_POLICIES_SEED = [
  { id:idId(), number:"POL-EDCK-1001", scheme:"Eden Care — Gold", member:"Kevin Njoroge", memberNo:"1523903", status:"Active", limit:"500,000", used:"3,000" },
  { id:idId(), number:"POL-EDCK-1002", scheme:"Eden Care — Silver", member:"Faith Njoroge", memberNo:"1523902", status:"Active", limit:"250,000", used:"8,500" },
  { id:idId(), number:"POL-EDCK-1003", scheme:"Eden Care — Gold", member:"Silas Njoroge", memberNo:"1523900", status:"Active", limit:"500,000", used:"142,000" },
  { id:idId(), number:"POL-EDCK-1004", scheme:"Eden Care — Bronze", member:"Stellah Njeru", memberNo:"1524100", status:"Suspended", limit:"100,000", used:"96,000" },
];

const ID_PROVIDERS_SEED = [
  { id:idId(), name:"Eden Medical Centre", type:"Hospital", location:"Nairobi", tier:"Tier 1", status:"Accredited", expiry:"31 Dec 2026" },
  { id:idId(), name:"Mamy EyeWear", type:"Optical", location:"Mombasa", tier:"Tier 3", status:"Accredited", expiry:"30 Jun 2026" },
  { id:idId(), name:"Aga Khan Hospital", type:"Hospital", location:"Nairobi", tier:"Tier 1", status:"Accredited", expiry:"31 Dec 2026" },
  { id:idId(), name:"Mediheal General", type:"Hospital", location:"Eldoret", tier:"Tier 2", status:"Pending", expiry:"—" },
];

/* ── store ── */
const IdCtx = createContext(null);
const useId = () => useContext(IdCtx);

function nowStamp() {
  const d = new Date();
  return d.toLocaleDateString("en-US",{ month:"short", day:"numeric", year:"numeric" }) + ", " + d.toLocaleTimeString("en-US",{ hour:"2-digit", minute:"2-digit" });
}

function IdProvider({ children, onNavigate }) {
  const [preauths, setPreauths] = useState(ID_PREAUTHS_SEED);
  const [claims, setClaims] = useState(ID_CLAIMS_SEED);
  const [rules, setRules] = useState(ID_RULES_SEED);
  const [policies] = useState(ID_POLICIES_SEED);
  const [providers] = useState(ID_PROVIDERS_SEED);
  const [toast, setToast] = useState(null);
  const notify = useCallback((msg, tone="success") => { const t={msg,tone,id:Date.now()}; setToast(t); setTimeout(()=>setToast(c=>c&&c.id===t.id?null:c),2800); }, []);

  const decide = (id, decision, amount) => {
    setPreauths(list => list.map(p => {
      if (p.id!==id) return p;
      const status = decision;
      const approved = decision==="Approved" ? p.estimated : decision==="Partially approved" ? (amount||0) : 0;
      const desc = decision==="Approved" ? `Approved · Ksh ${p.estimated.toLocaleString()}` : decision==="Partially approved" ? `Partially approved · Ksh ${(amount||0).toLocaleString()}` : "Rejected by reviewer";
      return { ...p, status, approved, timeline:[...p.timeline, { status, time:nowStamp(), desc }] };
    }));
    notify(`Pre-authorization ${decision.toLowerCase()}`);
  };
  const addComment = (id, text) => {
    setPreauths(list => list.map(p => p.id===id ? { ...p, timeline:[...p.timeline, { status:null, time:nowStamp(), desc:text }] } : p));
    notify("Comment added");
  };
  const setClaimDecision = (id, decision) => { setClaims(list=>list.map(c=>c.id===id?{...c,decision}:c)); notify(`Claim ${decision.toLowerCase()}`); };
  const toggleRule = (id) => { setRules(list=>list.map(r=>r.id===id?{...r,enabled:!r.enabled}:r)); };

  const api = { preauths, claims, rules, policies, providers, notify, decide, addComment, setClaimDecision, toggleRule, go:(f)=>onNavigate&&onNavigate(f) };
  return (
    <IdCtx.Provider value={api}>
      {children}
      {toast && (
        <div style={{ position:"fixed", bottom:20, left:"50%", transform:"translateX(-50%)", zIndex:9999, display:"flex", alignItems:"center", gap:9, padding:"11px 16px", borderRadius:"var(--radius-md)", background:"var(--content-strong)", color:"var(--content-onInverse)", boxShadow:"var(--elev-3)", fontSize:13, fontFamily:"var(--font-body)" }}>
          <span style={{ width:18, height:18, borderRadius:"50%", background:toast.tone==="danger"?"var(--ec-destructive)":"var(--ec-primary)", display:"flex", alignItems:"center", justifyContent:"center" }}><Icon name={toast.tone==="danger"?"X":"Check"} size={11} color="#fff" strokeWidth={3} /></span>
          {toast.msg}
        </div>
      )}
    </IdCtx.Provider>
  );
}

const ksh = (n) => `Ksh ${Number(n).toLocaleString()}`;

/* ── Lead Board ── */
function IdLeadBoard() {
  const id = useId();
  const [tab, setTab] = useState("Ongoing");
  const tabs = [{id:"Ongoing",label:"Ongoing visits"},{id:"Auto",label:"Auto adjudicated"},{id:"Eclaim",label:"E-claims"},{id:"Manual",label:"Manual claims"}];
  const rows = id.claims.filter(c=>c.channel===tab);
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Lead board" subtitle="Monitor and manage claims at all stages." />
      <Tabs tabs={tabs} value={tab} onChange={setTab} />
      <RxList
        footLabel="visits" search={["claim","patient","provider","memberNo"]} dateKey="date"
        statuses={["None","Pending","Approved","Rejected"]} statusKey="decision"
        onRowClick={(r)=>id.notify(`Opening claim ${r.claim}`)}
        columns={[
          {key:"claim",label:"Claim code",render:r=>mono(r.claim)},
          {key:"memberNo",label:"Member no",render:r=>mono(r.memberNo)},
          {key:"patient",label:"Patient name",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.patient}</span>},
          {key:"provider",label:"Provider name"},
          {key:"visit",label:"Visit type",render:r=><Badge tone="neutral" size="xs">{r.visit}</Badge>},
          {key:"amount",label:"Claim amount",render:r=>num(`KES ${r.amount.toLocaleString()}`)},
          {key:"date",label:"Claim date"},
          {key:"decision",label:"Decision",render:r=><IdStatus value={r.decision} />},
          {key:"act",label:"",render:r=><div onClick={e=>e.stopPropagation()} style={{display:"flex",gap:6}}>{r.decision==="None"||r.decision==="Pending"?<><Button variant="primary" size="xs" onClick={()=>id.setClaimDecision(r.id,"Approved")}>Approve</Button><Button variant="secondary" size="xs" onClick={()=>id.setClaimDecision(r.id,"Rejected")}>Reject</Button></>:<span style={{fontSize:11,color:"var(--content-faint)"}}>—</span>}</div>},
        ]}
        rows={rows}
      />
    </div>
  );
}

/* ── Pre-Authorization list ── */
function IdPreAuthList() {
  const id = useId();
  const [sel, setSel] = useState(null);
  if (sel) { const p = id.preauths.find(x=>x.id===sel); if (p) return <IdPreAuthDetail preauth={p} onBack={()=>setSel(null)} />; }
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Pre-authorization" subtitle="Review and adjudicate pre-authorization requests." />
      <RxList
        footLabel="requests" search={["code","member","provider","memberNo"]} dateKey="submitted"
        statuses={["Human review needed","Auto approved","Approved","Partially approved","Rejected"]}
        onRowClick={(r)=>setSel(r.id)}
        stats={[
          {label:"Awaiting review",value:String(id.preauths.filter(p=>p.status==="Human review needed").length),sub:"need a decision"},
          {label:"Auto approved",value:String(id.preauths.filter(p=>p.status==="Auto approved").length),trend:"up"},
          {label:"Approved",value:String(id.preauths.filter(p=>["Approved","Partially approved"].includes(p.status)).length)},
          {label:"Rejected",value:String(id.preauths.filter(p=>p.status==="Rejected").length)},
        ]}
        columns={[
          {key:"code",label:"PreAuth ID",render:r=>mono(r.code.slice(0,18)+"…")},
          {key:"member",label:"Member",render:r=><div style={{display:"flex",alignItems:"center",gap:9}}><Avatar size="xs" name={r.member} /><div><div style={{fontWeight:500,color:"var(--content-strong)"}}>{r.member}</div><div style={{fontSize:11,color:"var(--content-faint)",fontFamily:"var(--font-mono)"}}>{r.memberNo}</div></div></div>},
          {key:"provider",label:"Provider"},
          {key:"visit",label:"Visit type",render:r=><Badge tone="neutral" size="xs">{r.visit}</Badge>},
          {key:"estimated",label:"Estimated cost",render:r=>num(ksh(r.estimated))},
          {key:"status",label:"Status",render:r=><IdStatus value={r.status} />},
          {key:"submitted",label:"Submitted",render:r=><span style={{fontSize:11.5}}>{r.submitted}</span>},
        ]}
        rows={id.preauths}
      />
    </div>
  );
}

/* ── Pre-Authorization detail (rich adjudication view) ── */
function IdPreAuthDetail({ preauth, onBack }) {
  const id = useId();
  const p = preauth;
  const [partial, setPartial] = useState(false);
  const [reject, setReject] = useState(false);
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [comment, setComment] = useState("");
  const decided = p.status!=="Human review needed";
  return (
    <div>
      <RxCrumb trail={["Claims","Pre-authorization", p.code.slice(0,14)+"…"]} onBack={onBack} backLabel="Back to Pre-Authorizations" />
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12, marginBottom:16 }}>
        <div style={{ fontSize:20, fontWeight:700, color:"var(--content-strong)", fontFamily:"var(--font-mono)", wordBreak:"break-all" }}>{p.code}</div>
        {!decided && (
          <div style={{ display:"flex", gap:8 }}>
            <Button variant="outline" size="sm" onClick={()=>setReject(true)} style={{ color:"var(--ec-destructive)", borderColor:"var(--ec-destructive)" }}>Reject</Button>
            <Button variant="outline" tone="accent" size="sm" onClick={()=>{ setAmount(String(p.estimated)); setPartial(true); }}>Partially approve</Button>
            <Button variant="primary" size="sm" onClick={()=>{ id.decide(p.id,"Approved"); onBack(); }}>Approve</Button>
          </div>
        )}
        {decided && <IdStatus value={p.status} size="md" />}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1.9fr 1fr", gap:16, alignItems:"start" }}>
        {/* left column */}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <Accordion icon="FileText" title="PreAuth details" defaultOpen>
            <IdFields rows={[
              ["PreAuth ID", <span style={{fontFamily:"var(--font-mono)",fontSize:11.5}}>{p.code}</span>],
              ["Status", <IdStatus value={p.status} />],
              ["Visit ID", p.visitId],
              ["Submitted date & time", p.submitted],
              ["Visit type", p.visit],
              ["Estimated cost", ksh(p.estimated)],
              ["Approved amount", ksh(p.approved)],
              ["Provider name", p.provider],
            ]} />
          </Accordion>
          <Accordion icon="Shield" title="Policy details">
            <IdFields rows={[
              ["Payer name", p.payer],["Payer code", p.payerCode],["Payer ID", <span style={{fontFamily:"var(--font-mono)",fontSize:11}}>{p.payerId}</span>],
              ["Effective date", p.effective],["Expiry date", p.expiry],
            ]} />
          </Accordion>
          <Accordion icon="Activity" title="Clinical & requested items">
            <IdFields cols={4} rows={[
              ["ICD code", p.icd],["ICD-11 code", p.icd11],["Duration of illness", p.duration],["Elective summary","-"],
              ["Planned admission date", p.admission],["Tentative discharge date", p.discharge],["Details of investigation","-"],
            ]} />
            <div style={{ marginTop:16 }}>
              <div className="sb-label" style={{ marginBottom:8 }}>Requested items</div>
              <div className="sb-card" style={{ padding:0, overflow:"hidden" }}>
                <table className="sb-table"><thead><tr><th>Item</th><th>Code</th><th>Type</th><th>Negotiated price</th><th>Price</th></tr></thead>
                  <tbody>{p.items.map((it,i)=>(<tr key={i}><td style={{fontWeight:500,color:"var(--content-strong)"}}>{it.name}</td><td>{mono(it.code)}</td><td><Badge tone="neutral" size="xs">{it.type}</Badge></td><td>{num(ksh(it.negotiated))}</td><td>{num(ksh(it.price))}</td></tr>))}</tbody>
                </table>
              </div>
            </div>
          </Accordion>
          <Accordion icon="Clock" title="Adjudication logs" subtitle="Chronological timeline of service points during care adjudication">
            <Timeline items={[{ status:"Received", time:p.submitted, desc:`Pre-auth request received · ${p.items.length} item(s)` }, ...p.timeline.slice(1)]} />
          </Accordion>
          <Accordion icon="FileText" title="Timeline & comments" subtitle="Chronological record of status changes and comments">
            <Timeline items={p.timeline} />
            <div style={{ display:"flex", gap:8, marginTop:14 }}>
              <div style={{ flex:1 }}><SearchInput value={comment} onChange={e=>setComment(e.target.value)} placeholder="Add a comment…" /></div>
              <Button variant="secondary" size="sm" disabled={!comment.trim()} onClick={()=>{ id.addComment(p.id, comment.trim()); setComment(""); }}>Add</Button>
            </div>
          </Accordion>
          <Accordion icon="Inbox" title="Communication & documentation">
            <EmptyState icon="Inbox" title="No documents yet" desc="Uploaded documents and member communication will appear here." />
          </Accordion>
        </div>

        {/* right column */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div className="sb-card">
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}><Icon name="User" size={16} color="var(--content-muted)" /><span style={{ fontSize:14, fontWeight:700, color:"var(--content-strong)" }}>Member details</span></div>
            <div style={{ display:"flex", alignItems:"center", gap:11, marginBottom:14 }}><Avatar name={p.member} /><div><div style={{ fontWeight:600, color:"var(--content-strong)" }}>{p.member}</div><div style={{ fontSize:12, color:"var(--content-muted)", fontFamily:"var(--font-mono)" }}>{p.memberNo}</div></div></div>
            <IdFields cols={1} rows={[["Member name", p.member],["Member number", p.memberNo]]} />
          </div>
          <div className="sb-card">
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}><Icon name="Clock" size={15} color="var(--content-muted)" /><span style={{ fontSize:11, fontWeight:700, color:"var(--content-muted)", letterSpacing:"0.06em", textTransform:"uppercase" }}>Approval timeline</span></div>
            <Timeline items={[...p.timeline].reverse()} />
          </div>
        </div>
      </div>

      {partial && (
        <RxModal title="Partially approve" subtitle="Enter the approved amount for this request" onClose={()=>setPartial(false)} width={460}
          footer={<><Button variant="secondary" size="sm" onClick={()=>setPartial(false)}>Cancel</Button><Button variant="primary" size="sm" onClick={()=>{ id.decide(p.id,"Partially approved", Number(amount)||0); setPartial(false); onBack(); }}>Confirm</Button></>}>
          <Input label="Approved amount (Ksh)" type="number" value={amount} onChange={e=>setAmount(e.target.value)} hint={`Estimated cost: ${ksh(p.estimated)}`} />
        </RxModal>
      )}
      {reject && (
        <RxModal title="Reject pre-authorization" subtitle="This will decline the request" onClose={()=>setReject(false)} width={460}
          footer={<><Button variant="secondary" size="sm" onClick={()=>setReject(false)}>Cancel</Button><Button variant="destructive" size="sm" onClick={()=>{ id.decide(p.id,"Rejected"); setReject(false); onBack(); }}>Reject request</Button></>}>
          <Input label="Reason (optional)" value={reason} onChange={e=>setReason(e.target.value)} placeholder="e.g. Benefit exhausted" />
        </RxModal>
      )}
    </div>
  );
}

/* ── Rules ── */
function IdRules() {
  const id = useId();
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Rules" subtitle="Adjudication rules applied to incoming claims and pre-authorizations." />
      <RxList
        footLabel="rules" search={["name","scope","action"]} statuses={["High","Medium","Low"]} statusKey="priority"
        columns={[
          {key:"name",label:"Rule",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.name}</span>},
          {key:"scope",label:"Scope",render:r=><Badge tone="neutral" size="xs">{r.scope}</Badge>},
          {key:"action",label:"Action",render:r=><Badge tone={r.action==="Reject"?"danger":r.action==="Auto approve"?"success":"info"} size="sm">{r.action}</Badge>},
          {key:"priority",label:"Priority"},
          {key:"enabled",label:"Enabled",render:r=><div onClick={e=>e.stopPropagation()}><Toggle on={r.enabled} onChange={()=>id.toggleRule(r.id)} /></div>},
        ]}
        rows={id.rules}
      />
    </div>
  );
}

/* ── Policies ── */
function IdPolicies() {
  const id = useId();
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Policies" subtitle="Member policies, schemes and benefit utilisation." />
      <RxList
        footLabel="policies" search={["number","scheme","member","memberNo"]} statuses={["Active","Suspended"]}
        columns={[
          {key:"number",label:"Policy number",render:r=>mono(r.number)},
          {key:"scheme",label:"Scheme",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.scheme}</span>},
          {key:"member",label:"Member",render:r=><div><div>{r.member}</div><div style={{fontSize:11,color:"var(--content-faint)",fontFamily:"var(--font-mono)"}}>{r.memberNo}</div></div>},
          {key:"limit",label:"Annual limit",render:r=>num(`KES ${r.limit}`)},
          {key:"used",label:"Used",render:r=>num(`KES ${r.used}`)},
          {key:"status",label:"Status",render:r=><IdStatus value={r.status==="Active"?"Approved":"Pending"} />},
        ]}
        rows={id.policies}
      />
    </div>
  );
}

/* ── Provider Accreditation ── */
function IdProviders() {
  const id = useId();
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Provider accreditation" subtitle="Accredited facilities in the provider network." />
      <RxList
        footLabel="providers" search={["name","type","location"]} statuses={["Accredited","Pending"]}
        columns={[
          {key:"name",label:"Provider",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.name}</span>},
          {key:"type",label:"Type",render:r=><Badge tone="neutral" size="xs">{r.type}</Badge>},
          {key:"location",label:"Location"},
          {key:"tier",label:"Tier"},
          {key:"status",label:"Status",render:r=><IdStatus value={r.status==="Accredited"?"Approved":"Pending"} />},
          {key:"expiry",label:"Accreditation expiry"},
        ]}
        rows={id.providers}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   FINANCE — interactive module (mirrors finance.sandbox.ginja.ai)
   Sidebar groups: Overview · Finance · Compliance · Reports · System
   Strictly DS components: PageHeader, Tabs, SearchInput, RxList, RxModal,
   StatCard, Badge, Button, InlineNotif, Input, Icon + recharts.
   ═══════════════════════════════════════════════════════════════════════ */

const FIN_TONE = {
  "Validated":"info", "Received":"neutral", "Paid":"success", "Confirmed":"success",
  "Reconciled":"success", "Pending":"warning", "Partially Paid":"warning",
  "Overdue":"danger", "Cancelled":"neutral", "Generated":"success", "Draft":"neutral",
  "Approved":"success", "Rejected":"danger",
};
function FinStatus({ value, size="sm" }) { return <Badge tone={FIN_TONE[value]||"neutral"} leadingDot size={size}>{value}</Badge>; }

/* ── Detail Drawer (DS drawer · right slide-over) ── */
function FinDrawer({ title, subtitle, onClose, children, footer }) {
  return (
    <div style={{ position:"fixed", inset:0, zIndex:9000 }}>
      <div onClick={onClose} style={{ position:"absolute", inset:0, background:"rgba(23,24,25,0.35)", animation:"fadeIn 150ms var(--ease-decelerate)" }} />
      <div style={{ position:"absolute", top:0, right:0, height:"100%", width:420, maxWidth:"92vw", background:"var(--bg-surface)", borderLeft:"1px solid var(--border-base)", boxShadow:"var(--elev-3)", display:"flex", flexDirection:"column", animation:"slideInRight 220ms var(--ease-decelerate)" }}>
        <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:12, padding:"18px 20px", borderBottom:"1px solid var(--border-subtle)", flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"flex-start", gap:10 }}>
            <Icon name="ArrowDownLeft" size={18} color="var(--content-muted)" strokeWidth={1.8} />
            <div><div style={{ fontSize:15, fontWeight:700, color:"var(--content-strong)" }}>{title}</div>{subtitle && <div style={{ fontSize:12, color:"var(--content-muted)", fontFamily:"var(--font-mono)", marginTop:2 }}>{subtitle}</div>}</div>
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", padding:4 }}><Icon name="X" size={18} color="var(--content-muted)" /></button>
        </div>
        <div style={{ flex:1, overflowY:"auto", padding:"18px 20px" }}>{children}</div>
        {footer && <div style={{ padding:"14px 20px", borderTop:"1px solid var(--border-subtle)", display:"flex", gap:8, justifyContent:"flex-end", flexShrink:0 }}>{footer}</div>}
      </div>
    </div>
  );
}

/* drawer field row + section helpers */
function FinRow({ label, value }) {
  return <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:12, padding:"7px 0" }}><span style={{ fontSize:12.5, color:"var(--content-muted)" }}>{label}</span><span style={{ fontSize:13, fontWeight:500, color:"var(--content-strong)", textAlign:"right" }}>{value}</span></div>;
}
function FinSection({ label, children }) {
  return <div style={{ marginTop:18 }}><div className="sb-label" style={{ marginBottom:6, letterSpacing:"0.08em" }}>{label}</div><div style={{ borderTop:"1px solid var(--border-subtle)" }}>{children}</div></div>;
}

let FIN_SEQ = 1; const finId = () => `fin${FIN_SEQ++}`;

const FIN_PAYABLES_SEED = [
  { id:finId(), code:"CLM-D98B37", claim:"HLT-U-CARE-240326-10638", provider:"Metropolitan Hospital", scheme:"Kentra Group Ltd", approval:"14 Apr 2026", category:"Standard 30d", member:"1524100", type:"Outpatient", gross:21300, wht:0, net:21300, status:"Validated", aging:47 },
  { id:finId(), code:"CRN-ED2AA7", claim:"EC/INV/20260413-1000196", provider:"Cybertron", scheme:"Cybertron", approval:"—", category:"Standard 30d", member:"1668401", type:"Credit Note", gross:121366.53, wht:6068.33, net:115298.20, status:"Received", aging:48 },
  { id:finId(), code:"CLM-705707", claim:"HLT-U-CARE-180326-10627", provider:"Metropolitan Hospital", scheme:"Kentra Group Ltd", approval:"30 Mar 2026", category:"Standard 30d", member:"1523900", type:"Outpatient", gross:2300, wht:0, net:2300, status:"Paid", aging:62 },
  { id:finId(), code:"CLM-887746", claim:"HLT-U-CARE-180326-10621", provider:"Metropolitan Hospital", scheme:"Kentra Group Ltd", approval:"30 Mar 2026", category:"Standard 30d", member:"1524200", type:"Outpatient", gross:2300, wht:0, net:2300, status:"Paid", aging:62 },
  { id:finId(), code:"CLM-AD75C5", claim:"HLT-U-CARE-180326-10635", provider:"Metropolitan Hospital", scheme:"Kentra Group Ltd", approval:"18 Mar 2026", category:"Standard 30d", member:"1544900", type:"Outpatient", gross:21300, wht:0, net:21300, status:"Validated", aging:62 },
  { id:finId(), code:"CLM-2DDDEC", claim:"HLT-U-CARE-180326-10626", provider:"Metropolitan Hospital", scheme:"Kentra Group Ltd", approval:"18 Mar 2026", category:"Standard 30d", member:"1524000", type:"Outpatient", gross:21300, wht:0, net:21300, status:"Validated", aging:62 },
  { id:finId(), code:"CLM-AC79BF", claim:"HLT-U-CARE-170326-10582", provider:"Metropolitan Hospital", scheme:"Retail", approval:"17 Mar 2026", category:"Standard 30d", member:"1544909", type:"Inpatient", gross:2080, wht:0, net:2080, status:"Received", aging:63 },
  { id:finId(), code:"CLM-9A6C80", claim:"HLT-U-CARE-170326-10580", provider:"Metropolitan Hospital", scheme:"Kentra Group Ltd", approval:"17 Mar 2026", category:"Standard 30d", member:"1524202", type:"Inpatient", gross:7000, wht:0, net:7000, status:"Received", aging:63 },
  { id:finId(), code:"CLM-5521AA", claim:"HLT-U-CARE-150326-10560", provider:"SecureLife Brokers", scheme:"Cybertron", approval:"15 Mar 2026", category:"Standard 30d", member:"1599001", type:"Commission", gross:48000, wht:2400, net:45600, status:"Received", aging:66 },
  { id:finId(), code:"CLM-71F0C2", claim:"HLT-U-CARE-120326-10501", provider:"Aga Khan Hospital", scheme:"Kasper Kenya", approval:"12 Mar 2026", category:"Standard 30d", member:"1601200", type:"Inpatient", gross:142000, wht:0, net:142000, status:"Pending", aging:69 },
];

const FIN_RECEIVABLES_SEED = [
  { id:finId(), code:"RCV-PRM-1591AF", client:"Stellah Njeru", type:"Premium", expected:84000, received:84000, outstanding:0, status:"Paid", due:"6 May 2026" },
  { id:finId(), code:"RCV-PRM-4383BA", client:"Kasper Kenya", type:"Premium", expected:32134969.60, received:0, outstanding:32134969.60, status:"Overdue", due:"24 Apr 2026" },
  { id:finId(), code:"RCV-PRM-4E4D2F", client:"chandisaaz", type:"Premium", expected:120000, received:120000, outstanding:0, status:"Paid", due:"24 Apr 2026" },
  { id:finId(), code:"RCV-PRM-5F12B3", client:"Black Garmnts", type:"Premium", expected:453343.73, received:0, outstanding:453343.73, status:"Overdue", due:"24 Apr 2026" },
  { id:finId(), code:"RCV-DBN-7710CD", client:"Kentra Group Ltd", type:"Debit Note", expected:1250000, received:600000, outstanding:650000, status:"Partially Paid", due:"30 Apr 2026" },
  { id:finId(), code:"RCV-PRM-9923EF", client:"Cybertron", type:"Premium", expected:980000, received:0, outstanding:980000, status:"Pending", due:"12 Jun 2026" },
  { id:finId(), code:"RCV-DBN-1182BA", client:"Retail Scheme", type:"Debit Note", expected:340000, received:340000, outstanding:0, status:"Reconciled", due:"2 Apr 2026" },
];

const FIN_BATCHES_SEED = [
  { id:finId(), code:"PMT-20260330-0001", provider:"Metropolitan Hospital", amount:7125, claims:3, stage:"Completed", risk:0, date:"30 Mar 2026" },
  { id:finId(), code:"PMT-20260318-0005", provider:"Metropolitan Hospital", amount:43020.75, claims:6, stage:"Completed", risk:15, date:"18 Mar 2026" },
  { id:finId(), code:"PMT-20260318-0004", provider:"Metropolitan Hospital", amount:950, claims:1, stage:"Completed", risk:0, date:"18 Mar 2026" },
  { id:finId(), code:"PMT-20260318-0003", provider:"Metropolitan Hospital", amount:13870, claims:4, stage:"Completed", risk:0, date:"18 Mar 2026" },
  { id:finId(), code:"PMT-20260318-0002", provider:"Metropolitan Hospital", amount:35625, claims:3, stage:"Completed", risk:15, date:"18 Mar 2026" },
  { id:finId(), code:"PMT-20260318-0001", provider:"Metropolitan Hospital", amount:22211, claims:2, stage:"Completed", risk:28, date:"18 Mar 2026" },
];

const FIN_ETIMS_SEED = [
  { id:finId(), inv:"INV2026579662", batch:"PMT-20260330-0001", provider:"Metropolitan Hospital", gross:7500, wht:375, net:7125, claims:3, etims:"Generated", pay:"Paid" },
  { id:finId(), inv:"INV2026921643", batch:"PMT-20260318-0005", provider:"Metropolitan Hospital", gross:45285, wht:2264.25, net:43020.75, claims:6, etims:"Generated", pay:"Paid" },
  { id:finId(), inv:"INV2026341670", batch:"PMT-20260318-0004", provider:"Metropolitan Hospital", gross:1000, wht:50, net:950, claims:1, etims:"Generated", pay:"Paid" },
  { id:finId(), inv:"INV2026606912", batch:"PMT-20260318-0003", provider:"Metropolitan Hospital", gross:14600, wht:730, net:13870, claims:4, etims:"Generated", pay:"Paid" },
  { id:finId(), inv:"INV2026288435", batch:"PMT-20260318-0002", provider:"Metropolitan Hospital", gross:37500, wht:1875, net:35625, claims:3, etims:"Generated", pay:"Paid" },
  { id:finId(), inv:"INV2026090979", batch:"PMT-20260318-0001", provider:"Metropolitan Hospital", gross:23380, wht:1169, net:22211, claims:2, etims:"Generated", pay:"Paid" },
];

const FIN_QUOTES_SEED = [
  { id:finId(), business:"Kentra Group Ltd", email:"finance@kentra.co.ke", product:"U-CARE Premier Plus", lives:120, premium:14400000, tender:false, invoice:true, status:"Approved" },
  { id:finId(), business:"Cybertron", email:"accounts@cybertron.io", product:"Jumbo Health Corporate", lives:64, premium:9800000, tender:true, invoice:false, status:"Pending" },
  { id:finId(), business:"Kasper Kenya", email:"ap@kasper.co.ke", product:"U-CARE Premium Plus", lives:210, premium:32134969, tender:false, invoice:true, status:"Approved" },
];

const FIN_PROVIDERS = ["Metropolitan Hospital","Aga Khan Hospital","SecureLife Brokers","Cybertron"];
const FIN_STRATEGIES = [
  { id:"fifo", label:"FIFO – First in, first out by received date" },
  { id:"aging", label:"Oldest aging first" },
  { id:"largest", label:"Largest amount first" },
];

const FinCtx = createContext(null);
const useFin = () => useContext(FinCtx);

function FinanceProvider({ children, onNavigate }) {
  const [payables, setPayables] = useState(FIN_PAYABLES_SEED);
  const [receivables, setReceivables] = useState(FIN_RECEIVABLES_SEED);
  const [batches, setBatches] = useState(FIN_BATCHES_SEED);
  const [etims] = useState(FIN_ETIMS_SEED);
  const [quotes] = useState(FIN_QUOTES_SEED);
  const [creditNotes, setCreditNotes] = useState([]);
  const [toast, setToast] = useState(null);
  const notify = useCallback((msg, tone="success") => { const t={msg,tone,id:Date.now()}; setToast(t); setTimeout(()=>setToast(c=>c&&c.id===t.id?null:c),2800); }, []);

  const markPayablePaid = (id) => { setPayables(l=>l.map(p=>p.id===id?{...p,status:"Paid"}:p)); notify("Payable marked as paid"); };
  const recordReceipt = (id) => { setReceivables(l=>l.map(r=>r.id===id?{...r,received:r.expected,outstanding:0,status:"Received"}:r)); notify("Receipt recorded"); };
  const STAGES = ["New","eTIMS & File","Approval","Disburse","Completed"];
  const advanceBatch = (id) => { setBatches(l=>l.map(b=>{ if(b.id!==id) return b; const i=STAGES.indexOf(b.stage); return {...b, stage:STAGES[Math.min(i+1,STAGES.length-1)]}; })); notify("Batch advanced"); };
  const commitAllocation = (provider, items) => {
    const total = items.reduce((s,p)=>s+p.net,0);
    const code = `PMT-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-${String(batches.length+1).padStart(4,"0")}`;
    setBatches(l=>[{ id:finId(), code, provider, amount:total, claims:items.length, stage:"New", risk:Math.round(Math.random()*30), date:"Today" }, ...l]);
    setPayables(l=>l.map(p=>items.find(i=>i.id===p.id)?{...p,status:"Validated"}:p));
    notify(`Allocation committed · ${items.length} claims · ${ksh(total)}`);
  };
  const addCreditNote = (cn) => { setCreditNotes(l=>[cn,...l]); notify("Credit note created"); };

  const api = { payables, receivables, batches, etims, quotes, creditNotes, STAGES, notify, markPayablePaid, recordReceipt, advanceBatch, commitAllocation, addCreditNote, go:(f)=>onNavigate&&onNavigate(f) };
  return (
    <FinCtx.Provider value={api}>
      {children}
      {toast && (
        <div style={{ position:"fixed", bottom:20, left:"50%", transform:"translateX(-50%)", zIndex:9999, display:"flex", alignItems:"center", gap:9, padding:"11px 16px", borderRadius:"var(--radius-md)", background:"var(--content-strong)", color:"var(--content-onInverse)", boxShadow:"var(--elev-3)", fontSize:13, fontFamily:"var(--font-body)" }}>
          <span style={{ width:18, height:18, borderRadius:"50%", background:toast.tone==="danger"?"var(--ec-destructive)":"var(--ec-primary)", display:"flex", alignItems:"center", justifyContent:"center" }}><Icon name={toast.tone==="danger"?"X":"Check"} size={11} color="#fff" strokeWidth={3} /></span>
          {toast.msg}
        </div>
      )}
    </FinCtx.Provider>
  );
}

const FIN = { teal:"#005B60", green:"#00B050", blue:"#276EF1", amber:"#F59E0B", grey:"#9CA3AF", pink:"#EC4899", grid:"#E5E2DA", axis:"#8C8A82" };
const finTip = { contentStyle:{ fontFamily:"var(--font-body)", fontSize:12, borderRadius:8, border:"1px solid var(--border-subtle)", boxShadow:"var(--elev-2)" } };

/* ── Dashboard ── */
function FinDashboard() {
  const fin = useFin();
  const pipeline = [{ name:"Confirmed", value:19, c:FIN.green },{ name:"Validated", value:2, c:FIN.blue },{ name:"Received", value:112, c:FIN.grey }];
  const total = 133;
  const providers = [
    { p:"SecureLife Brokers", v:22.4, c:FIN.teal },{ p:"Eden Care Kenya", v:8.1, c:FIN.green },
    { p:"Metropolitan Hosp.", v:6.3, c:FIN.blue },{ p:"Aga Khan Hospital", v:4.2, c:FIN.amber },
    { p:"Cybertron", v:2.8, c:FIN.pink },{ p:"Mediheal General", v:1.6, c:FIN.teal },
  ];
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
      <PageHeader title="Dashboard" subtitle="Real-time payment pipeline overview" actions={<Badge tone="success" leadingDot>System live</Badge>} />
      <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
        <StatCard label="Total payables" value="133" sub="Gross: Ksh 24.5M" />
        <StatCard label="Pending pipeline" value="114" sub="Awaiting allocation" trend="up" />
        <StatCard label="In process" value="0" sub="Allocated → Payment" />
        <StatCard label="Confirmed paid" value="19" sub="Ksh 129.3K" trend="up" />
      </div>

      <div className="sb-card">
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
          <span style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)" }}>Payment pipeline</span>
          <span style={{ fontSize:12, color:"var(--content-muted)" }}>133 total claims</span>
        </div>
        <div style={{ display:"flex", height:10, borderRadius:99, overflow:"hidden", background:"var(--ec-muted)" }}>
          {pipeline.map(s=><div key={s.name} style={{ width:`${s.value/total*100}%`, background:s.c }} />)}
        </div>
        <div style={{ display:"flex", gap:18, marginTop:10, flexWrap:"wrap" }}>
          {pipeline.map(s=><span key={s.name} style={{ display:"flex", alignItems:"center", gap:6, fontSize:11.5, color:"var(--content-muted)" }}><span style={{ width:8, height:8, borderRadius:"50%", background:s.c }} />{s.name} <strong style={{ color:"var(--content-strong)", fontFamily:"var(--font-mono)" }}>{s.value}</strong></span>)}
        </div>
      </div>

      <div className="sb-card">
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <span style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)" }}>Receivables overview</span>
          <button onClick={()=>fin.go("receivables")} style={{ background:"none", border:"none", cursor:"pointer", color:"var(--ec-link)", fontSize:12.5, fontFamily:"var(--font-body)", display:"flex", alignItems:"center", gap:4 }}>View ledger <Icon name="ArrowUpRight" size={13} color="var(--ec-link)" /></button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12 }}>
          <div style={{ padding:"12px 14px", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-md)" }}><div style={{ fontSize:11.5, color:"var(--content-muted)" }}>Expected</div><div style={{ fontSize:20, fontWeight:700, color:"var(--content-strong)" }}>Ksh 421.4M</div><div style={{ fontSize:11, color:"var(--content-faint)" }}>347 entries</div></div>
          <div style={{ padding:"12px 14px", border:"1px solid var(--ec-status-success-bg,#D1F4DE)", borderRadius:"var(--radius-md)", background:"rgba(0,176,80,0.04)" }}><div style={{ fontSize:11.5, color:"var(--content-muted)" }}>Received</div><div style={{ fontSize:20, fontWeight:700, color:"var(--ec-primary)" }}>Ksh 177.2M</div><div style={{ fontSize:11, color:"var(--content-faint)" }}>42% collected</div></div>
          <div style={{ padding:"12px 14px", border:"1px solid #FFE9D6", borderRadius:"var(--radius-md)", background:"rgba(245,158,11,0.05)" }}><div style={{ fontSize:11.5, color:"var(--content-muted)" }}>Outstanding</div><div style={{ fontSize:20, fontWeight:700, color:"#A65A11" }}>Ksh 544.4M</div><div style={{ fontSize:11, color:"var(--content-faint)" }}>Pending collection</div></div>
          <div style={{ padding:"12px 14px", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-md)" }}><div style={{ fontSize:11.5, color:"var(--content-muted)", marginBottom:6 }}>By type</div><div style={{ display:"flex", justifyContent:"space-between", fontSize:12 }}><span style={{ color:"var(--content-base)" }}>Premium</span><strong style={{ fontFamily:"var(--font-mono)" }}>235</strong></div><div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginTop:3 }}><span style={{ color:"var(--content-base)" }}>Debit note</span><strong style={{ fontFamily:"var(--font-mono)" }}>112</strong></div></div>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1.3fr 1fr", gap:14 }}>
        <div className="sb-card">
          <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)" }}>Top providers by amount</div>
          <div style={{ fontSize:12, color:"var(--content-muted)", marginBottom:12 }}>Top providers by total payable amount</div>
          <div style={{ height:260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RBarChart data={providers} layout="vertical" margin={{ top:4, right:16, left:10, bottom:0 }}>
                <CartesianGrid stroke={FIN.grid} horizontal={false} />
                <XAxis type="number" tick={{ fontSize:11, fontFamily:"var(--font-mono)", fill:FIN.axis }} tickLine={false} axisLine={{ stroke:FIN.grid }} tickFormatter={v=>`${v}M`} />
                <YAxis type="category" dataKey="p" tick={{ fontSize:10.5, fill:"var(--content-muted)" }} tickLine={false} axisLine={false} width={108} />
                <Tooltip {...finTip} formatter={v=>[`Ksh ${v}M`,"Payable"]} />
                <Bar dataKey="v" radius={[0,3,3,0]} maxBarSize={16}>{providers.map((d,i)=><Cell key={i} fill={d.c} />)}</Bar>
              </RBarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="sb-card">
          <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)" }}>Status breakdown</div>
          <div style={{ fontSize:12, color:"var(--content-muted)", marginBottom:12 }}>Claims distribution by current stage</div>
          <div style={{ height:260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pipeline} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="86%" paddingAngle={2}>{pipeline.map((d,i)=><Cell key={i} fill={d.c} />)}</Pie>
                <Tooltip {...finTip} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:6, marginTop:6 }}>
            {pipeline.map(s=><div key={s.name} style={{ display:"flex", alignItems:"center", gap:8, fontSize:12 }}><span style={{ width:9, height:9, borderRadius:"50%", background:s.c }} /><span style={{ flex:1, color:"var(--content-base)" }}>{s.name}</span><strong style={{ fontFamily:"var(--font-mono)", color:"var(--content-strong)" }}>{s.value}</strong><span style={{ color:"var(--content-faint)", width:34, textAlign:"right" }}>{Math.round(s.value/total*100)}%</span></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Payables Ledger ── */
function FinPayables() {
  const fin = useFin();
  const [sel, setSel] = useState(null);
  const p = fin.payables.find(x=>x.id===sel);
  const outstanding = fin.payables.filter(x=>x.status!=="Paid").reduce((s,x)=>s+x.net,0);
  const paid = fin.payables.filter(x=>x.status==="Paid").reduce((s,x)=>s+x.net,0);
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Payables ledger" subtitle="Outgoing payments: claims to providers, credit notes, and broker commissions" actions={<Button variant="secondary" size="sm" leadingIcon={<Icon name="Download" size={13} />}>Export</Button>} />
      <RxList
        footLabel="payables" search={["code","claim","provider","scheme","member"]}
        statuses={["Validated","Received","Paid","Pending"]}
        onRowClick={(r)=>setSel(r.id)}
        stats={[
          {label:"Outstanding",value:ksh(Math.round(outstanding)),sub:`${fin.payables.filter(x=>x.status!=="Paid").length} payables`},
          {label:"Paid",value:ksh(Math.round(paid)),sub:`${fin.payables.filter(x=>x.status==="Paid").length} paid`,trend:"up"},
          {label:"Avg. payable age",value:"73 days",sub:"Oldest 76d · Newest 47d"},
          {label:"Due date status",value:"2",sub:"overdue"},
        ]}
        columns={[
          {key:"code",label:"Payable ID",render:r=>mono(r.code)},
          {key:"claim",label:"Claim code",render:r=><span style={{fontFamily:"var(--font-mono)",fontSize:11}}>{r.claim}</span>},
          {key:"provider",label:"Provider",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.provider}</span>},
          {key:"scheme",label:"Scheme"},
          {key:"category",label:"Category",render:r=><Badge tone="neutral" size="xs">{r.category}</Badge>},
          {key:"type",label:"Type",render:r=><Badge tone={r.type==="Credit Note"?"warning":r.type==="Commission"?"info":"neutral"} size="xs">{r.type}</Badge>},
          {key:"gross",label:"Gross",render:r=>num(ksh(r.gross))},
          {key:"wht",label:"WHT",render:r=>r.wht?<span style={{color:"var(--ec-destructive)",fontFamily:"var(--font-mono)",fontSize:12}}>{ksh(r.wht)}</span>:<span style={{color:"var(--content-faint)"}}>—</span>},
          {key:"net",label:"Net (payable)",render:r=><span style={{fontWeight:600,fontFamily:"var(--font-mono)",fontSize:12.5,color:"var(--content-strong)"}}>{ksh(r.net)}</span>},
          {key:"status",label:"Status",render:r=><FinStatus value={r.status} />},
          {key:"aging",label:"Aging",render:r=><span style={{fontSize:12,color:r.aging>60?"var(--ec-destructive)":"var(--content-muted)"}}>{r.aging}d</span>},
        ]}
        rows={fin.payables}
      />
      {p && (
        <FinDrawer title="Payable detail" subtitle={p.code} onClose={()=>setSel(null)}
          footer={<><Button variant="secondary" size="sm" onClick={()=>setSel(null)}>Close</Button>{p.status!=="Paid" && <Button variant="primary" size="sm" onClick={()=>{ fin.markPayablePaid(p.id); setSel(null); }}>Mark as paid</Button>}</>}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"2px 0 6px" }}><span style={{ fontSize:12.5, color:"var(--content-muted)" }}>Status</span><FinStatus value={p.status} /></div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"6px 0" }}><span style={{ fontSize:12.5, color:"var(--content-muted)" }}>Type</span><Badge tone={p.type==="Credit Note"?"warning":p.type==="Commission"?"info":"neutral"} size="sm">{p.type}</Badge></div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px 16px", marginTop:10 }}>
            <div><div className="sb-label" style={{ marginBottom:3 }}>Provider</div><div style={{ fontSize:13, color:"var(--content-strong)" }}>{p.provider}</div></div>
            <div><div className="sb-label" style={{ marginBottom:3 }}>Scheme</div><div style={{ fontSize:13, color:"var(--content-strong)" }}>{p.scheme}</div></div>
            <div><div className="sb-label" style={{ marginBottom:3 }}>Member no.</div><div style={{ fontSize:13, color:"var(--content-strong)", fontFamily:"var(--font-mono)" }}>{p.member}</div></div>
            <div><div className="sb-label" style={{ marginBottom:3 }}>Claim code</div><div style={{ fontSize:11.5, color:"var(--content-strong)", fontFamily:"var(--font-mono)" }}>{p.claim}</div></div>
          </div>
          <FinSection label="Financials">
            <FinRow label="Gross (approved)" value={ksh(p.gross)} />
            <FinRow label="WHT" value={p.wht?<span style={{color:"var(--ec-destructive)"}}>{ksh(p.wht)}</span>:"—"} />
            <FinRow label="Net (payable)" value={<span style={{ fontWeight:700, color:"var(--ec-primary)" }}>{ksh(p.net)}</span>} />
          </FinSection>
          <FinSection label="Details">
            <FinRow label="Approval date" value={p.approval} />
            <FinRow label="Category" value={p.category} />
            <FinRow label="Aging" value={<span style={{ color:p.aging>60?"var(--ec-destructive)":"var(--content-strong)" }}>{p.aging} days</span>} />
          </FinSection>
        </FinDrawer>
      )}
    </div>
  );
}

/* ── Receivables ── */
function FinReceivables() {
  const fin = useFin();
  const [sel, setSel] = useState(null);
  const r = fin.receivables.find(x=>x.id===sel);
  const expected = fin.receivables.reduce((s,x)=>s+x.expected,0);
  const received = fin.receivables.reduce((s,x)=>s+x.received,0);
  const outstanding = fin.receivables.reduce((s,x)=>s+x.outstanding,0);
  const overdue = fin.receivables.filter(x=>x.status==="Overdue").length;
  const pct = (rr) => rr.expected ? Math.round(rr.received/rr.expected*100) : 0;
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Receivables ledger" subtitle="Track all incoming payments: premiums, debit notes, member additions, and co-payments" actions={<Button variant="secondary" size="sm" leadingIcon={<Icon name="Download" size={13} />}>Export</Button>} />
      <InlineNotif tone="info" title="What are receivables?">Payments the insurance company receives — premiums for new policies, debit-note payments from corporates, member-addition fees, and co-payments from claims. Track expected vs received amounts and outstanding balances.</InlineNotif>
      <RxList
        footLabel="receivables" search={["code","client","type"]}
        statuses={["Pending","Received","Confirmed","Reconciled","Partially Paid","Overdue","Cancelled","Paid"]}
        onRowClick={(row)=>setSel(row.id)}
        stats={[
          {label:"Total expected",value:ksh(Math.round(expected)),sub:`${fin.receivables.length} entries`},
          {label:"Total received",value:ksh(Math.round(received)),sub:`${expected?Math.round(received/expected*100):0}% collected`,trend:"up"},
          {label:"Outstanding",value:ksh(Math.round(outstanding)),sub:"Pending collection"},
          {label:"Overdue",value:String(overdue),sub:"Requires follow-up"},
        ]}
        columns={[
          {key:"code",label:"Receivable ID",render:r=>mono(r.code)},
          {key:"client",label:"Client",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.client}</span>},
          {key:"type",label:"Type",render:r=><Badge tone={r.type==="Premium"?"info":"neutral"} size="xs">{r.type}</Badge>},
          {key:"expected",label:"Expected",render:r=>num(ksh(r.expected))},
          {key:"received",label:"Received",render:r=>num(ksh(r.received))},
          {key:"outstanding",label:"Outstanding",render:r=>r.outstanding?<span style={{color:"var(--ec-destructive)",fontFamily:"var(--font-mono)",fontSize:12}}>{ksh(r.outstanding)}</span>:<span style={{color:"var(--content-faint)"}}>—</span>},
          {key:"status",label:"Status",render:r=><FinStatus value={r.status} />},
          {key:"due",label:"Due date"},
        ]}
        rows={fin.receivables}
      />
      {r && (
        <FinDrawer title="Receivable detail" subtitle={r.code} onClose={()=>setSel(null)}
          footer={<><Button variant="secondary" size="sm" onClick={()=>setSel(null)}>Close</Button>{r.outstanding>0 && <Button variant="primary" size="sm" onClick={()=>{ fin.recordReceipt(r.id); setSel(null); }}>Record receipt</Button>}</>}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"2px 0 6px" }}><span style={{ fontSize:12.5, color:"var(--content-muted)" }}>Status</span><FinStatus value={r.status} /></div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"6px 0" }}><span style={{ fontSize:12.5, color:"var(--content-muted)" }}>Type</span><Badge tone={r.type==="Premium"?"info":"neutral"} size="sm">{r.type}</Badge></div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px 16px", marginTop:10 }}>
            <div><div className="sb-label" style={{ marginBottom:3 }}>Client</div><div style={{ fontSize:13, color:"var(--content-strong)" }}>{r.client}</div></div>
            <div><div className="sb-label" style={{ marginBottom:3 }}>Due date</div><div style={{ fontSize:13, color:"var(--content-strong)" }}>{r.due}</div></div>
          </div>
          <FinSection label="Financials">
            <FinRow label="Expected amount" value={ksh(r.expected)} />
            <FinRow label="Received" value={<span style={{ color:"var(--ec-primary)" }}>{ksh(r.received)}</span>} />
            <FinRow label="Outstanding" value={r.outstanding?<span style={{ color:"var(--ec-destructive)", fontWeight:700 }}>{ksh(r.outstanding)}</span>:<span style={{ color:"var(--ec-primary)", fontWeight:700 }}>Fully paid</span>} />
            <div style={{ padding:"8px 0 2px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"var(--content-muted)", marginBottom:5 }}><span>Collection progress</span><span>{pct(r)}%</span></div>
              <Progress value={pct(r)} h={6} />
            </div>
          </FinSection>
          <FinSection label="Details">
            <FinRow label="Type" value={r.type} />
            <FinRow label="Due date" value={r.due} />
          </FinSection>
        </FinDrawer>
      )}
    </div>
  );
}

/* ── Allocation ── */
function FinAllocation() {
  const fin = useFin();
  const [tab, setTab] = useState("allocate");
  const [provider, setProvider] = useState("");
  const [strategy, setStrategy] = useState("fifo");
  const [preview, setPreview] = useState(null);
  const [compare, setCompare] = useState(null);
  const BUDGET = 300000;
  const runStrategy = (strat) => {
    let pool = fin.payables.filter(p=>p.status!=="Paid" && (!provider || p.provider===provider));
    if (strat==="aging") pool = [...pool].sort((a,b)=>b.aging-a.aging);
    else if (strat==="largest") pool = [...pool].sort((a,b)=>b.net-a.net);
    const picked = []; let sum = 0;
    for (const p of pool) { if (sum+p.net<=BUDGET) { picked.push(p); sum+=p.net; } }
    return { items:picked, total:sum };
  };
  const generate = () => setPreview(runStrategy(strategy));
  const compareAll = () => setCompare(FIN_STRATEGIES.map(s=>({ ...s, ...runStrategy(s.id) })));
  const available = BUDGET;
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Payment allocation" subtitle="Treasury budget management and payment allocation engine" actions={<><Badge tone="success" leadingDot>Live data</Badge><Badge tone="neutral" variant="outline">Maker-checker enforced</Badge></>} />
      <InlineNotif tone="neutral" title="How it works">Select a provider → choose a strategy → generate preview → review risk flags → commit. A second user must approve allocations above Ksh 1K before payment can proceed.</InlineNotif>
      <Tabs tabs={[{id:"allocate",label:"Allocate payments"},{id:"batches",label:`Batches (${fin.batches.length})`}]} value={tab} onChange={setTab} />
      {tab==="allocate" && <>
        <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
          <StatCard label="Total budget" value="Ksh 300K" />
          <StatCard label="Available" value={ksh(available - (preview?.total||0))} trend="up" />
          <StatCard label="Providers" value={String(FIN_PROVIDERS.length)} />
        </div>
        <div className="sb-card" style={{ display:"flex", gap:12, alignItems:"flex-end", flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 240px" }}>
            <label className="sb-label">Provider</label>
            <Select value={provider} onChange={e=>setProvider(e.target.value)}><option value="">All providers</option>{FIN_PROVIDERS.map(p=><option key={p} value={p}>{p}</option>)}</Select>
          </div>
          <div style={{ flex:"1 1 240px" }}>
            <label className="sb-label">Strategy</label>
            <Select value={strategy} onChange={e=>setStrategy(e.target.value)} options={FIN_STRATEGIES.map(s=>({value:s.id,label:s.label}))} />
          </div>
          <Button variant="primary" size="md" onClick={generate} leadingIcon={<Icon name="Play" size={13} color="#fff" />}>Generate preview</Button>
          <Button variant="secondary" size="md" onClick={compareAll} leadingIcon={<Icon name="Layers" size={13} />}>Compare all</Button>
        </div>
        {!preview ? <EmptyState icon="LayoutGrid" title="No preview generated" desc="Select a provider and strategy above, then click Generate preview to see which claims will be allocated within the budget." />
          : preview.items.length===0 ? <EmptyState icon="LayoutGrid" title="Nothing fits the budget" desc="No outstanding payables fit within the available budget for this selection." />
          : <div className="sb-card" style={{ padding:0, overflow:"hidden" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 16px", borderBottom:"1px solid var(--border-subtle)" }}>
                <div><span style={{ fontWeight:700, color:"var(--content-strong)" }}>Allocation preview</span> <span style={{ fontSize:12, color:"var(--content-muted)" }}>· {preview.items.length} claims · {ksh(Math.round(preview.total))}</span></div>
                <Button variant="primary" size="sm" onClick={()=>{ fin.commitAllocation(provider||"All providers", preview.items); setPreview(null); }}>Commit allocation</Button>
              </div>
              <table className="sb-table"><thead><tr><th>Payable ID</th><th>Provider</th><th>Type</th><th>Net</th><th>Aging</th></tr></thead>
                <tbody>{preview.items.map(p=>(<tr key={p.id}><td>{mono(p.code)}</td><td>{p.provider}</td><td><Badge tone="neutral" size="xs">{p.type}</Badge></td><td>{num(ksh(p.net))}</td><td style={{fontSize:12,color:"var(--content-muted)"}}>{p.aging}d</td></tr>))}</tbody>
              </table>
            </div>}
      </>}
      {tab==="batches" && (
        <RxList footLabel="batches" search={["code","provider"]} statuses={fin.STAGES} statusKey="stage"
          columns={[
            {key:"code",label:"Batch ID",render:r=>mono(r.code)},
            {key:"provider",label:"Provider",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.provider}</span>},
            {key:"claims",label:"Claims",render:r=>num(r.claims)},
            {key:"amount",label:"Amount",render:r=><span style={{fontWeight:600,fontFamily:"var(--font-mono)",fontSize:12.5}}>{ksh(r.amount)}</span>},
            {key:"stage",label:"Stage",render:r=><Badge tone={r.stage==="Completed"?"success":"info"} size="sm">{r.stage}</Badge>},
            {key:"date",label:"Date"},
          ]}
          rows={fin.batches} />
      )}
      {compare && (
        <RxModal title="Compare allocation strategies" subtitle={`Budget Ksh 300K · ${provider||"all providers"}`} onClose={()=>setCompare(null)} width={560}
          footer={<Button variant="secondary" size="sm" onClick={()=>setCompare(null)}>Close</Button>}>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {compare.map(c=>(
              <div key={c.id} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:12, padding:"12px 14px", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-md)" }}>
                <div><div style={{ fontSize:13, fontWeight:600, color:"var(--content-strong)" }}>{c.label}</div><div style={{ fontSize:11.5, color:"var(--content-muted)" }}>{c.items.length} claims allocated</div></div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontFamily:"var(--font-mono)", fontWeight:700, color:"var(--content-strong)" }}>{ksh(Math.round(c.total))}</div>
                  <button onClick={()=>{ setStrategy(c.id); setPreview({items:c.items,total:c.total}); setCompare(null); }} style={{ background:"none", border:"none", cursor:"pointer", color:"var(--ec-link)", fontSize:12, fontFamily:"var(--font-body)" }}>Use this</button>
                </div>
              </div>
            ))}
          </div>
        </RxModal>
      )}
    </div>
  );
}

/* ── Payments (batch pipeline) ── */
function FinPayments() {
  const fin = useFin();
  const [tab, setTab] = useState("New");
  const byStage = (s) => fin.batches.filter(b=>b.stage===s);
  const disbursed = fin.batches.filter(b=>b.stage==="Completed").reduce((s,b)=>s+b.amount,0);
  const inPipeline = fin.batches.filter(b=>b!=="Completed"&&b.stage!=="Completed");
  const stages = fin.STAGES;
  const rows = byStage(tab);
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Payments" subtitle="Track batches from allocation through eTIMS, approval, and bank disbursement" actions={<Button variant="secondary" size="sm" leadingIcon={<Icon name="RefreshCw" size={13} />}>Refresh</Button>} />
      <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
        <StatCard label="Action needed" value={String(byStage("Approval").length)} sub="batches need attention" />
        <StatCard label="In pipeline" value={ksh(inPipeline.reduce((s,b)=>s+b.amount,0))} sub={`${inPipeline.length} batches`} />
        <StatCard label="Disbursed" value={ksh(Math.round(disbursed))} sub={`${byStage("Completed").length} confirmed`} trend="up" />
        <StatCard label="Total batches" value={String(fin.batches.length)} sub="across all stages" />
      </div>
      <Tabs tabs={stages.map(s=>({id:s,label:`${s}${byStage(s).length?` (${byStage(s).length})`:""}`}))} value={tab} onChange={setTab} />
      {rows.length===0 ? <EmptyState icon="Inbox" title={`No batches in ${tab}`} desc="Batches will appear here as they move through the payment pipeline." />
        : <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {rows.map(b=>{ const i=stages.indexOf(b.stage); const next=stages[i+1];
              return (
                <div key={b.id} className="sb-card" style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:14, flexWrap:"wrap" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                    <div style={{ width:38, height:38, borderRadius:"var(--radius-md)", background:"var(--ec-secondary)", display:"flex", alignItems:"center", justifyContent:"center" }}><Icon name="CreditCard" size={18} color="var(--ec-primary)" /></div>
                    <div><div style={{ fontFamily:"var(--font-mono)", fontWeight:600, color:"var(--content-strong)" }}>{b.code}</div><div style={{ fontSize:12, color:"var(--content-muted)" }}>{b.provider} · {b.claims} claims</div></div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:18 }}>
                    <div style={{ textAlign:"right" }}><div style={{ fontWeight:700, fontFamily:"var(--font-mono)", color:"var(--content-strong)" }}>{ksh(b.amount)}</div><div style={{ fontSize:11, color:"var(--content-faint)" }}>{b.date}</div></div>
                    <Badge tone={b.stage==="Completed"?"success":"info"} size="sm">{b.stage}</Badge>
                    {next && <Button variant="primary" size="sm" onClick={()=>fin.advanceBatch(b.id)}>Advance to {next}</Button>}
                  </div>
                </div>
              );
            })}
          </div>}
    </div>
  );
}

/* ── Credit Notes (create) ── */
function FinCreditNotes() {
  const fin = useFin();
  const [provider, setProvider] = useState("");
  const [client, setClient] = useState("");
  const [member, setMember] = useState("");
  const [reason, setReason] = useState("Member Left Organization");
  const [annual, setAnnual] = useState("");
  const [totalDays, setTotalDays] = useState("366");
  const [unused, setUnused] = useState("");
  const gross = (Number(annual)&&Number(totalDays)&&Number(unused)) ? (Number(annual)*Number(unused)/Number(totalDays)) : 0;
  const wht = gross*0.05; const net = gross-wht;
  const reasons = [["Member Left Organization","Insured member has left the corporate/SME"],["Cover Suspended","Member cover has been suspended by the client"],["Policy Cancelled","Entire group policy cancelled by client"],["Overpayment Adjustment","Previous overpayment requires refund"],["Other","Custom reason for credit note"]];
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Create credit note" subtitle="Issue a credit note for pro-rata refund when a member leaves or cover is suspended" />
      <InlineNotif tone="warning" title="What are credit notes?">Issued when a corporate/SME client notifies Ginja that a member has left or their cover is suspended. Ginja calculates a pro-rata refund for the unused portion of the premium and creates a credit-note payable entry.</InlineNotif>
      <div style={{ display:"grid", gridTemplateColumns:"1.6fr 1fr", gap:14, alignItems:"start" }}>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div className="sb-card">
            <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)", marginBottom:12 }}>Provider / beneficiary</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <div><label className="sb-label">Provider</label><Select value={provider} onChange={e=>setProvider(e.target.value)} placeholder="Select provider…" options={FIN_PROVIDERS} /></div>
              <Input label="Bank details" placeholder="Account name" value="" onChange={()=>{}} />
            </div>
          </div>
          <div className="sb-card">
            <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)", marginBottom:12 }}>Client & member</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <Input label="Client (Corporate/SME)" placeholder="e.g. Safaricom PLC" value={client} onChange={e=>setClient(e.target.value)} />
              <Input label="Policy number" placeholder="e.g. GRP-SAF-2026" value="" onChange={()=>{}} />
              <Input label="Member name" placeholder="Full name of the insured member" value={member} onChange={e=>setMember(e.target.value)} />
              <Input label="Member ID" placeholder="e.g. MBR-0001" value="" onChange={()=>{}} />
            </div>
          </div>
          <div className="sb-card">
            <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)", marginBottom:12 }}>Reason for credit note</div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {reasons.map(([r,d])=>(
                <div key={r} role="radio" aria-checked={reason===r} tabIndex={0} onClick={()=>setReason(r)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setReason(r);}}} style={{ display:"flex", alignItems:"center", gap:11, padding:"12px 14px", borderRadius:"var(--radius-md)", cursor:"pointer", textAlign:"left", fontFamily:"var(--font-body)", border:`1px solid ${reason===r?"var(--ec-primary)":"var(--border-base)"}`, background:reason===r?"var(--ec-secondary)":"var(--bg-surface)" }}>
                  <Radio checked={reason===r} onChange={()=>setReason(r)} />
                  <span><span style={{ fontSize:13, fontWeight:600, color:"var(--content-strong)" }}>{r}</span><br/><span style={{ fontSize:11.5, color:"var(--content-muted)" }}>{d}</span></span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div className="sb-card" style={{ background:"rgba(245,158,11,0.05)", border:"1px solid #FFE9D6" }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}><Icon name="Calculator" size={15} color="#A65A11" /><span style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)" }}>Pro-rata calculator</span></div>
            <div style={{ fontSize:11.5, color:"var(--content-muted)", marginBottom:12 }}>Calculate the refund based on unused cover days</div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              <Input label="Annual premium (KES)" type="number" placeholder="e.g. 120000" value={annual} onChange={e=>setAnnual(e.target.value)} />
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                <Input label="Total cover days" type="number" value={totalDays} onChange={e=>setTotalDays(e.target.value)} />
                <Input label="Unused days" type="number" placeholder="e.g. 180" value={unused} onChange={e=>setUnused(e.target.value)} />
              </div>
            </div>
          </div>
          <div className="sb-card">
            <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)", marginBottom:12 }}>Summary</div>
            {[["Provider",provider||"—"],["Client",client||"—"],["Member",member||"—"],["Reason",reason]].map(([l,v])=><div key={l} style={{ display:"flex", justifyContent:"space-between", fontSize:12.5, padding:"5px 0", color:"var(--content-muted)" }}><span>{l}</span><span style={{ color:l==="Reason"?"var(--ec-accent)":"var(--content-strong)", fontWeight:500, textAlign:"right", maxWidth:160 }}>{v}</span></div>)}
            <div style={{ borderTop:"1px solid var(--border-subtle)", margin:"8px 0", paddingTop:8 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12.5, padding:"4px 0" }}><span style={{ color:"var(--content-muted)" }}>Gross amount</span><span style={{ fontFamily:"var(--font-mono)", color:"var(--content-strong)" }}>{gross?ksh(Math.round(gross)):"—"}</span></div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12.5, padding:"4px 0" }}><span style={{ color:"var(--content-muted)" }}>WHT (5%)</span><span style={{ fontFamily:"var(--font-mono)", color:"var(--ec-destructive)" }}>{gross?`-${ksh(Math.round(wht))}`:"—"}</span></div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:14, fontWeight:700, padding:"6px 0" }}><span style={{ color:"var(--content-strong)" }}>Net refund</span><span style={{ fontFamily:"var(--font-mono)", color:"var(--ec-primary)" }}>{net>0?ksh(Math.round(net)):"—"}</span></div>
            </div>
            <Button variant="primary" size="md" style={{ width:"100%", marginTop:6 }} onClick={()=>{ if(!provider||!net){fin.notify("Complete provider and calculator","danger");return;} fin.addCreditNote({provider,client,member,reason,net:Math.round(net)}); setClient("");setMember("");setAnnual("");setUnused(""); }}>Create credit note</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── eTIMS Compliance ── */
function FinEtims() {
  const fin = useFin();
  const wht = fin.etims.reduce((s,e)=>s+e.wht,0);
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="eTIMS compliance" subtitle="KRA electronic Tax Invoice Management System" actions={<Button variant="secondary" size="sm" leadingIcon={<Icon name="Download" size={13} />}>Export register</Button>} />
      <InlineNotif tone="success" title="KRA eTIMS compliance active">Every payment batch generates a reverse eTIMS invoice automatically. WHT (5%) calculated per KRA regulations. All invoices linked to payment references.</InlineNotif>
      <RxList footLabel="invoices" search={["inv","batch","provider"]} statuses={["Generated"]} statusKey="etims"
        stats={[
          {label:"Total eTIMS invoices",value:String(fin.etims.length),trend:"up"},
          {label:"Total WHT collected",value:ksh(wht)},
          {label:"Pending eTIMS",value:"0"},
        ]}
        columns={[
          {key:"inv",label:"eTIMS invoice no.",render:r=><span style={{fontWeight:600,fontFamily:"var(--font-mono)",fontSize:12}}>{r.inv}</span>},
          {key:"batch",label:"Payment batch",render:r=><span style={{fontFamily:"var(--font-mono)",fontSize:11}}>{r.batch}</span>},
          {key:"provider",label:"Provider"},
          {key:"gross",label:"Gross",render:r=>num(ksh(r.gross))},
          {key:"wht",label:"WHT (5%)",render:r=><span style={{color:"var(--ec-destructive)",fontFamily:"var(--font-mono)",fontSize:12}}>{ksh(r.wht)}</span>},
          {key:"net",label:"Net",render:r=><span style={{fontWeight:600,fontFamily:"var(--font-mono)",fontSize:12}}>{ksh(r.net)}</span>},
          {key:"claims",label:"Claims",render:r=>num(r.claims)},
          {key:"etims",label:"eTIMS status",render:r=><FinStatus value={r.etims} size="xs" />},
          {key:"pay",label:"Payment",render:r=><FinStatus value={r.pay} size="xs" />},
          {key:"receipt",label:"Receipt",render:r=><button onClick={e=>{e.stopPropagation();fin.notify("Receipt downloaded");}} style={{background:"none",border:"none",cursor:"pointer",color:"var(--ec-link)",fontSize:12,display:"flex",alignItems:"center",gap:4,fontFamily:"var(--font-body)"}}><Icon name="Download" size={12} color="var(--ec-link)" />PDF</button>},
        ]}
        rows={fin.etims}
      />
    </div>
  );
}

/* ── Risk Scoring ── */
function FinRiskScoring() {
  const fin = useFin();
  const [tab, setTab] = useState("batch");
  const tier = (s)=> s>60?"High":s>30?"Medium":"Low";
  const tierTone = (s)=> s>60?"danger":s>30?"warning":"success";
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Risk scoring" subtitle="Batch-level risk analysis and factor monitoring" actions={<Button variant="secondary" size="sm" leadingIcon={<Icon name="RefreshCw" size={13} />}>Refresh</Button>} />
      <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
        <StatCard label="Average risk score" value="9.7" sub="Low risk" />
        <StatCard label="High risk batches" value="0" sub="Score > 60" />
        <StatCard label="Risk factors active" value="6" sub="Being monitored" />
        <StatCard label="Approval tiers" value="1" sub="In use" />
      </div>
      <Tabs tabs={[{id:"batch",label:"Batch risk analysis"},{id:"factors",label:"Risk factors"},{id:"provider",label:"Provider risk profile"}]} value={tab} onChange={setTab} />
      {tab==="batch" && (
        <RxList footLabel="batches" search={["code","provider"]}
          columns={[
            {key:"code",label:"Batch ID",render:r=>mono(r.code)},
            {key:"provider",label:"Provider",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.provider}</span>},
            {key:"amount",label:"Net amount",render:r=><span style={{fontWeight:600,fontFamily:"var(--font-mono)",fontSize:12.5}}>{ksh(r.amount)}</span>},
            {key:"risk",label:"Risk score",render:r=><Badge tone={tierTone(r.risk)} size="sm">{r.risk}</Badge>},
            {key:"tier",label:"Tier",render:r=><span style={{fontSize:12,color:"var(--content-muted)"}}>{`Tier A — ${tier(r.risk)} risk`}</span>},
            {key:"stage",label:"Status",render:r=><FinStatus value={r.stage==="Completed"?"Paid":"Pending"} size="xs" />},
            {key:"date",label:"Date"},
          ]}
          rows={fin.batches}
        />
      )}
      {tab==="factors" && (
        <div className="sb-card"><div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {[["Amount threshold","Flags batches above Ksh 100K","Active"],["Provider aging","High average aging increases score","Active"],["New provider","First 3 batches scored higher","Active"],["WHT variance","Unexpected WHT deltas flagged","Active"],["Duplicate claims","Repeated claim codes in a batch","Active"],["Velocity","Unusual batch frequency","Active"]].map(([n,d,s])=>(
            <div key={n} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 12px", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-md)" }}>
              <div><div style={{ fontSize:13, fontWeight:600, color:"var(--content-strong)" }}>{n}</div><div style={{ fontSize:11.5, color:"var(--content-muted)" }}>{d}</div></div>
              <Badge tone="success" size="sm" leadingDot>{s}</Badge>
            </div>
          ))}
        </div></div>
      )}
      {tab==="provider" && (
        <RxList footLabel="providers" search={["provider"]}
          columns={[
            {key:"provider",label:"Provider",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.provider}</span>},
            {key:"batches",label:"Batches",render:r=>num(r.batches)},
            {key:"avg",label:"Avg. risk",render:r=><Badge tone={tierTone(r.avg)} size="sm">{r.avg}</Badge>},
            {key:"total",label:"Total paid",render:r=><span style={{fontFamily:"var(--font-mono)",fontSize:12.5,fontWeight:600}}>{ksh(r.total)}</span>},
          ]}
          rows={[
            {id:"p1",provider:"Metropolitan Hospital",batches:6,avg:10,total:122801.75},
            {id:"p2",provider:"Aga Khan Hospital",batches:0,avg:0,total:0},
            {id:"p3",provider:"SecureLife Brokers",batches:0,avg:0,total:0},
          ]}
        />
      )}
    </div>
  );
}

/* ── Quotations ── */
function FinQuotations() {
  const fin = useFin();
  const [tab, setTab] = useState("kyb");
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Quotations" subtitle="Businesses that have completed KYB verification in Sales, ready for Finance review" actions={<Button variant="secondary" size="sm" leadingIcon={<Icon name="RefreshCw" size={13} />}>Refresh</Button>} />
      <Tabs tabs={[{id:"kyb",label:"KYB completed"},{id:"terms",label:"Payment terms"}]} value={tab} onChange={setTab} />
      <InlineNotif tone="info" title="Finance review">Quotations here have passed KYB verification in Sales. Finance can review payment terms for approval or rejection, and generate invoices once terms are approved.</InlineNotif>
      <RxList footLabel="quotations" search={["business","email","product"]} statuses={["Approved","Pending","Rejected"]}
        stats={[
          {label:"Total quotations",value:String(fin.quotes.length),sub:"KYB completed"},
          {label:"Businesses",value:String(new Set(fin.quotes.map(q=>q.business)).size),sub:"Unique clients",trend:"up"},
          {label:"Tender bids",value:String(fin.quotes.filter(q=>q.tender).length),sub:"Tender quotations"},
          {label:"With invoices",value:String(fin.quotes.filter(q=>q.invoice).length),sub:"Already have invoices"},
        ]}
        columns={[
          {key:"business",label:"Business",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.business}</span>},
          {key:"email",label:"Email",render:r=><span style={{fontSize:12,color:"var(--content-muted)"}}>{r.email}</span>},
          {key:"product",label:"Product"},
          {key:"lives",label:"Lives",render:r=>num(r.lives)},
          {key:"premium",label:"Premium",render:r=><span style={{fontFamily:"var(--font-mono)",fontSize:12.5,fontWeight:600}}>{ksh(r.premium)}</span>},
          {key:"tender",label:"Tender",render:r=>r.tender?<Badge tone="info" size="xs">Tender</Badge>:<span style={{color:"var(--content-faint)"}}>—</span>},
          {key:"status",label:"Status",render:r=><FinStatus value={r.status} />},
        ]}
        rows={fin.quotes}
      />
    </div>
  );
}

/* ── Reinsurance (finance view) ── */
function FinReinsurance() {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Reinsurance" subtitle="Cession financials and reinsurer settlement positions" />
      <RxList footLabel="cessions" search={["treaty","reinsurer"]} statuses={["Settled","Outstanding"]}
        stats={[
          {label:"Ceded premium",value:"Ksh 92.4M",sub:"This quarter"},
          {label:"Recoveries due",value:"Ksh 18.7M",sub:"From reinsurers"},
          {label:"Net retained",value:"Ksh 73.7M"},
        ]}
        columns={[
          {key:"treaty",label:"Treaty",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.treaty}</span>},
          {key:"reinsurer",label:"Reinsurer"},
          {key:"ceded",label:"Ceded premium",render:r=>num(ksh(r.ceded))},
          {key:"recovery",label:"Recovery due",render:r=>num(ksh(r.recovery))},
          {key:"status",label:"Status",render:r=><FinStatus value={r.status==="Settled"?"Paid":"Pending"} />},
        ]}
        rows={[
          {id:"t1",treaty:"Quota Share 2026",reinsurer:"Africa Re",ceded:54200000,recovery:9800000,status:"Outstanding"},
          {id:"t2",treaty:"Surplus Treaty 2026",reinsurer:"Munich Re",ceded:28100000,recovery:6400000,status:"Outstanding"},
          {id:"t3",treaty:"Cat XL 2026",reinsurer:"Swiss Re",ceded:10100000,recovery:2500000,status:"Settled"},
        ]}
      />
    </div>
  );
}

/* ── Payment History ── */
function FinPaymentHistory() {
  const fin = useFin();
  const rows = fin.etims.map(e=>({ id:e.id, ref:e.batch, provider:e.provider, amount:e.net, method:"Bank transfer", date:"18 Mar 2026", status:"Paid" }));
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Payment history" subtitle="Confirmed disbursements across all payment batches" actions={<Button variant="secondary" size="sm" leadingIcon={<Icon name="Download" size={13} />}>Export</Button>} />
      <RxList footLabel="payments" search={["ref","provider"]} statuses={["Paid"]}
        columns={[
          {key:"ref",label:"Reference",render:r=>mono(r.ref)},
          {key:"provider",label:"Provider",render:r=><span style={{fontWeight:500,color:"var(--content-strong)"}}>{r.provider}</span>},
          {key:"method",label:"Method",render:r=><Badge tone="neutral" size="xs">{r.method}</Badge>},
          {key:"amount",label:"Amount",render:r=><span style={{fontWeight:600,fontFamily:"var(--font-mono)",fontSize:12.5}}>{ksh(r.amount)}</span>},
          {key:"date",label:"Date"},
          {key:"status",label:"Status",render:r=><FinStatus value={r.status} />},
        ]}
        rows={rows}
      />
    </div>
  );
}

/* ── Notifications ── */
function FinNotifications() {
  const items = [
    ["Payment batch PMT-20260330-0001 disbursed","Ksh 7,125.00 confirmed to Metropolitan Hospital","2h ago","success"],
    ["Receivable overdue","Kasper Kenya · Ksh 32.1M past due date","5h ago","danger"],
    ["eTIMS invoice generated","INV2026579662 linked to PMT-20260330-0001","1d ago","info"],
    ["Allocation pending approval","A second approver is required for budget commit","1d ago","warning"],
  ];
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Notifications" subtitle="Finance alerts and system events" />
      <div className="sb-card" style={{ padding:0, overflow:"hidden" }}>
        {items.map(([t,d,time,tone],i)=>(
          <div key={i} style={{ display:"flex", gap:12, padding:"14px 16px", borderBottom:i<items.length-1?"1px solid var(--border-subtle)":"none" }}>
            <span style={{ width:8, height:8, borderRadius:"50%", marginTop:5, flexShrink:0, background:tone==="danger"?"var(--ec-destructive)":tone==="warning"?"var(--ec-accent)":tone==="success"?"var(--ec-primary)":"var(--ec-link)" }} />
            <div style={{ flex:1 }}><div style={{ fontSize:13, fontWeight:600, color:"var(--content-strong)" }}>{t}</div><div style={{ fontSize:12, color:"var(--content-muted)" }}>{d}</div></div>
            <span style={{ fontSize:11, color:"var(--content-faint)", fontFamily:"var(--font-mono)" }}>{time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Settings ── */
function FinSettings() {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <PageHeader title="Settings" subtitle="Finance configuration and payment policies" />
      <div className="sb-card">
        <div style={{ fontSize:13.5, fontWeight:700, color:"var(--content-strong)", marginBottom:12 }}>Payment policies</div>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {[["Maker-checker approval","Require a second approver for allocations above Ksh 1K",true],["Auto eTIMS generation","Generate reverse eTIMS invoice per payment batch",true],["WHT auto-calculation","Apply 5% withholding tax per KRA regulations",true],["Overdue reminders","Email reminders for overdue receivables",false]].map(([n,d,on])=>(
            <div key={n} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 12px", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-md)" }}>
              <div><div style={{ fontSize:13, fontWeight:600, color:"var(--content-strong)" }}>{n}</div><div style={{ fontSize:11.5, color:"var(--content-muted)" }}>{d}</div></div>
              <Toggle on={on} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PORTAL DEFINITIONS — 15 platform modules
   Each flow.render is a thin component delegating to a builder.
   ═══════════════════════════════════════════════════════════════════════ */
const REGISTRY = {
  portals: [

    /* 1 ─ CLAIMS · IntelliDesk (interactive · mirrors intellidesk.sandbox.ginja.ai) */
    { id:"claims", label:"Claims", shortLabel:"IntelliDesk", color:"#005D2A", icon:"FileCheck", nav:"sidebar",
      description:"IntelliDesk — claims lead board, pre-authorization adjudication, rules, policies and provider accreditation. Mirrors the live module.",
      roles:["Claims Manager","Claims Officer","Medical Reviewer"],
      layer:"Insurance Core · Claims Engine",
      flows:[
        { id:"lead-board", label:"Lead Board", navLabel:"Lead Board", icon:"LayoutDashboard", group:"Claims",
          description:"Monitor and manage claims at all stages across ongoing, auto-adjudicated, e-claim and manual channels.",
          module:"IntelliDesk · Lead Board", workflow:"/lead-board",
          states:[{id:"app",label:"Lead Board"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <IdLeadBoard /> },
        { id:"pre-auth", label:"Pre-Authorization", navLabel:"Pre-Authorization", icon:"FileCheck", group:"Claims",
          description:"Review and adjudicate pre-authorization requests, with approve / partially approve / reject.",
          module:"IntelliDesk · Pre-Authorization", workflow:"/pre-authorizations",
          states:[{id:"app",label:"Pre-Authorization"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <IdPreAuthList /> },
        { id:"rules", label:"Rules", navLabel:"Rules", icon:"SlidersHorizontal", group:"Configuration",
          description:"Adjudication rules applied to incoming claims and pre-authorizations.",
          module:"IntelliDesk · Rules", workflow:"/rules",
          states:[{id:"app",label:"Rules"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <IdRules /> },
        { id:"policies", label:"Policies", navLabel:"Policies", icon:"FileText", group:"Configuration",
          description:"Member policies, schemes and benefit utilisation.",
          module:"IntelliDesk · Policies", workflow:"/policies",
          states:[{id:"app",label:"Policies"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <IdPolicies /> },
        { id:"providers", label:"Provider Accreditation", navLabel:"Provider Accreditation", icon:"Shield", group:"Configuration",
          description:"Accredited facilities in the provider network.",
          module:"IntelliDesk · Provider Accreditation", workflow:"/provider-accreditation",
          states:[{id:"app",label:"Provider Accreditation"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <IdProviders /> },
      ],
    },

    /* 2 ─ UNDERWRITING ───────────────────────────────────────────────────── */
    { id:"underwriting", label:"Underwriting", color:"#2F38BE", icon:"Shield",
      description:"Risk assessment, quote rating, and acceptance of new and renewing business.",
      roles:["Underwriter","Senior Underwriter","Actuary"],
      layer:"Insurance Core · Product & Underwriting",
      flows:[
        { id:"risk-queue", label:"Risk Queue", navLabel:"Risk", icon:"Shield",
          description:"Submissions awaiting underwriting assessment, sorted by SLA and risk score.",
          module:"Product & Underwriting", workflow:"Sell & Onboard",
          states:[{id:"empty",label:"Empty"},{id:"active",label:"Active Queue"}],
          variants:[{id:"default",label:"Default"},{id:"sla",label:"With SLA Monitor"}],
          render: ({state,variant}) => state==="empty"
            ? <QueueScreen rows={[]} emptyIcon="Shield" emptyTitle="No submissions awaiting review" emptyDesc="New group submissions from Sales arrive here for risk assessment." />
            : <QueueScreen
                stats={[{label:"In Queue",value:"12",sub:"3 high-risk"},{label:"Avg Turnaround",value:"1.8d",trend:"up",sub:"SLA 2d"},{label:"Acceptance Rate",value:"71%",sub:"this quarter"},...(variant==="sla"?[{label:"SLA Breaches",value:"1",trend:"dn",sub:"this week"}]:[])]}
                primaryAction={<Button variant="secondary" size="sm">Risk Filters</Button>}
                columns={["Submission","Group","Lives","Sector","Risk Score","Status"]}
                rows={[
                  [mono("SUB-0231"),"Safaricom Ltd",num("450"),"Telco",<Badge tone="warning" size="sm">Medium · 62</Badge>,bdg("progress","Assessing")],
                  [mono("SUB-0230"),"KCB Group",num("820"),"Banking",<Badge tone="success" size="sm">Low · 38</Badge>,bdg("info","Quoted")],
                  [mono("SUB-0228"),"Mombasa Cement",num("310"),"Manufacturing",<Badge tone="danger" size="sm">High · 84</Badge>,bdg("warning","Referred")],
                ]}
              /> },
        { id:"quote-assessment", label:"Quote Assessment", navLabel:"Assess", icon:"SlidersHorizontal",
          description:"Detailed risk assessment with loading factors and final rate decision.",
          module:"Product & Underwriting · Rules Engine", workflow:"Sell & Onboard",
          states:[{id:"pending",label:"Pending"},{id:"rated",label:"Rated"}],
          variants:[{id:"default",label:"Default"},{id:"factors",label:"With Loading Factors"}],
          render: ({state,variant}) => {
            const rated = state==="rated";
            return <DetailScreen
              eyebrow="UNDERWRITING ASSESSMENT" recordRef="SUB-0231 · Safaricom Ltd"
              badges={<><Badge tone={rated?"success":"progress"} leadingDot>{rated?"Rated":"Assessing"}</Badge><Badge tone="warning" variant="outline">Risk 62 · Medium</Badge></>}
              actions={rated?<Button variant="primary" size="sm">Issue Quote</Button>:<><Button variant="secondary" size="sm">Refer</Button><Button variant="primary" size="sm">Rate Now</Button></>}
              notice={rated?<InlineNotif tone="success" title="Final rate computed — KES 3.8M / month">Includes +18% risk loading. Sent to Sales for proposal.</InlineNotif>:null}
              fields={variant==="factors"
                ? [["Base Premium","KES 3.2M/m"],["Age Loading","+6%"],["Industry Loading","+8%"],["Claims History","+4%"],["Group Size Discount","−3%"],["Final Rate","KES 3.8M/m"]]
                : [["Group","Safaricom Ltd"],["Lives","450"],["Sector","Telco"],["Requested Plan","Gold Mix"],["Prior Insurer","AAA Insurance"],["Loss Ratio","68%"]]}
            />;
          } },
      ],
    },

    /* 3 ─ PRODUCT CONFIGURATION ──────────────────────────────────────────── */
    { id:"product-config", label:"Product Configuration", shortLabel:"Product Config", color:"#276EF1", icon:"Package",
      description:"Define insurance products, benefit catalogues, and plan templates.",
      roles:["Product Manager","Actuary","Admin"],
      layer:"Insurance Core · Product & Underwriting",
      flows:[
        { id:"catalog", label:"Product Catalog", navLabel:"Catalog", icon:"Package",
          description:"Browse and manage the portfolio of configured insurance products.",
          module:"Product & Underwriting", workflow:"Policy Lifecycle",
          states:[{id:"empty",label:"Empty"},{id:"configured",label:"Configured"}],
          variants:[{id:"table",label:"Table"},{id:"grid",label:"Card Grid"}],
          render: ({state,variant}) => {
            if (state==="empty") return <QueueScreen rows={[]} emptyIcon="Package" emptyTitle="No products configured" emptyDesc="Create your first insurance product to start building plans." emptyAction={<Button variant="primary">+ New Product</Button>} />;
            if (variant==="grid") return <GridScreen headerAction={<Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={13} />}>New Product</Button>} cards={[
              {icon:"Package",title:"Gold Mix",desc:"6 benefits · Inpatient + Outpatient + Maternity",top:<Badge tone="success" size="xs" leadingDot>Live</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>284 members enrolled</div>},
              {icon:"Package",title:"Silver Standard",desc:"4 benefits · Inpatient + Outpatient",top:<Badge tone="success" size="xs" leadingDot>Live</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>156 members enrolled</div>},
              {icon:"Package",title:"Bronze Essential",desc:"2 benefits · Inpatient only",top:<Badge tone="neutral" size="xs">Draft</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>Not published</div>},
            ]} />;
            return <QueueScreen
              stats={[{label:"Products",value:"8",sub:"3 live, 5 draft"},{label:"Active Plans",value:"5",sub:"published"},{label:"Members Covered",value:"3.4K",trend:"up",sub:"across products"}]}
              primaryAction={<Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={13} />}>New Product</Button>}
              columns={["Product","Code","Benefits","Members","Updated","Status"]}
              rows={[
                ["Gold Mix",mono("PRD-GOLD"),"6 benefits",num("284"),"12 Apr",bdg("success","Live")],
                ["Silver Standard",mono("PRD-SILV"),"4 benefits",num("156"),"08 Apr",bdg("success","Live")],
                ["Bronze Essential",mono("PRD-BRNZ"),"2 benefits",num("0"),"02 Apr",bdg("neutral","Draft")],
              ]}
            />;
          } },
        { id:"benefit-builder", label:"Benefit Builder", navLabel:"Builder", icon:"Layers",
          description:"Configure benefit blocks to compose a product. Live premium estimate.",
          module:"Product & Underwriting · Rules Engine", workflow:"Policy Lifecycle",
          states:[{id:"blank",label:"Blank"},{id:"configured",label:"Configured"}],
          variants:[{id:"basic",label:"Basic"},{id:"advanced",label:"Advanced (descriptions)"}],
          render: ({state,variant}) => state==="blank"
            ? <div className="sb-card" style={{maxWidth:540,margin:"0 auto"}}><EmptyState icon="Layers" title="Start building a product" desc="Toggle benefit blocks to compose a plan. The Rules Engine validates combinations." action={<Button variant="primary">Start Building</Button>} /></div>
            : <BuilderScreen title="Benefit Builder" subtitle="Toggle benefit blocks · Rules Engine validates combinations" cta="Create Product"
                items={[
                  {key:"ip",label:"Inpatient Hospitalisation",cost:3500,default:true,desc:variant==="advanced"?"Admissions, surgery, ICU":null},
                  {key:"op",label:"Outpatient (GP & Specialist)",cost:1800,default:true,desc:variant==="advanced"?"Consultations, diagnostics":null},
                  {key:"mat",label:"Maternity Cover",cost:2200,default:false,desc:variant==="advanced"?"ANC, delivery, postnatal":null},
                  {key:"dent",label:"Dental",cost:900,default:false,desc:variant==="advanced"?"Extractions, fillings":null},
                  {key:"opt",label:"Optical",cost:700,default:false,desc:variant==="advanced"?"Frames, lenses":null},
                  {key:"rx",label:"Pharmacy / Chronic Meds",cost:600,default:true,desc:variant==="advanced"?"Monthly chronic scripts":null},
                ]} /> },
      ],
    },

    /* 4 ─ POLICIES ───────────────────────────────────────────────────────── */
    { id:"policies", label:"Policies", color:"#00893E", icon:"FileText",
      description:"Policy register, endorsements, renewals, and lifecycle management.",
      roles:["Policy Admin","Operations","HR Partner"],
      layer:"Insurance Core · Policy Admin (PAS)",
      flows:[
        { id:"register", label:"Policy Register", navLabel:"Register", icon:"FileText",
          description:"All active and lapsed policies across employer groups and individuals.",
          module:"Policy Admin (PAS)", workflow:"Policy Lifecycle",
          states:[{id:"empty",label:"Empty"},{id:"active",label:"Active"}],
          variants:[{id:"default",label:"Default"},{id:"filtered",label:"Renewals Due"}],
          render: ({state,variant}) => state==="empty"
            ? <QueueScreen rows={[]} emptyIcon="FileText" emptyTitle="No policies yet" emptyDesc="Issued policies appear here once onboarding completes." />
            : <QueueScreen
                stats={[{label:"Active Policies",value:"42",trend:"up",sub:"3 issued this month"},{label:"Renewals (60d)",value:"7",sub:"action needed"},{label:"Lives Covered",value:"3.4K",sub:"total"},{label:"Lapsed",value:"2",trend:"dn",sub:"this quarter"}]}
                tabs={variant==="filtered"?[{id:"due",label:"Renewals Due"},{id:"all",label:"All"}]:null}
                primaryAction={<Button variant="primary" size="sm">+ Issue Policy</Button>}
                columns={["Policy No.","Group","Plan","Lives","Premium/m","Renewal","Status"]}
                rows={(variant==="filtered"?[
                  [mono("POL-2024-003"),"Atelier Ltd","Gold",num("48"),num("408,000"),"30 May 2024",bdg("warning","Renewal Due")],
                  [mono("POL-2024-007"),"Naivas Ltd","Silver",num("280"),"KES 2.1M","12 Jun 2024",bdg("warning","Renewal Due")],
                ]:[
                  [mono("POL-2024-001"),"Jibu Group","Gold Mix",num("284"),"KES 2.2M","01 Jan 2025",bdg("success","Active")],
                  [mono("POL-2024-002"),"Acme Health","Silver",num("120"),num("744,000"),"01 Feb 2025",bdg("success","Active")],
                  [mono("POL-2024-003"),"Atelier Ltd","Gold",num("48"),num("408,000"),"30 May 2024",bdg("warning","Renewal Due")],
                ])}
              /> },
        { id:"endorsements", label:"Endorsements", navLabel:"Endorse", icon:"SlidersHorizontal",
          description:"Add, remove, or change member cover on an existing policy.",
          module:"Policy Admin (PAS)", workflow:"Policy Lifecycle",
          states:[{id:"empty",label:"No Pending"},{id:"pending",label:"4 Pending"}],
          variants:[{id:"add",label:"Add Member"},{id:"remove",label:"Remove Member"}],
          render: ({state,variant}) => (
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {state==="pending" && <QueueScreen
                stats={[{label:"Pending",value:"4",sub:"awaiting insurer"},{label:"Processed MTD",value:"23",trend:"up",sub:"adds + removes"}]}
                primaryAction={<Button variant="primary" size="sm">+ New Endorsement</Button>}
                columns={["Reference","Type","Member","Effective","Status"]}
                rows={[
                  [mono("END-0041"),"Add Member",<AvatarLabel name="Peter Kamau" />,"01 May 2024",bdg("warning","Pending")],
                  [mono("END-0040"),"Remove Member",<AvatarLabel name="James Otieno" />,"30 Apr 2024",bdg("info","Sent to Insurer")],
                  [mono("END-0038"),"Change Plan",<AvatarLabel name="Sara Wanjiku" />,"01 May 2024",bdg("warning","Pending")],
                ]} />}
              <WizardScreen title={`${variant==="add"?"Add":"Remove"} Member · New Endorsement`} maxWidth={520}
                steps={[{label:variant==="add"?"Employee details":"Select member"},{label:"Effective date"},{label:"Submit to insurer"}]}
                content={(step)=> step===0
                  ? (variant==="add"
                    ? <div style={{display:"flex",flexDirection:"column",gap:12}}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="Full Name" /><Input label="National ID" /></div><Input label="Date of Birth" type="date" /></div>
                    : <Input label="Search member to remove" placeholder="Type a name…" />)
                  : step===1 ? <Input label="Effective Date" type="date" hint="Retroactive dates need insurer approval" />
                  : <InlineNotif tone="info" title="Submitting via Policy Admin (PAS)">Sent to Eden Care for processing. Confirmation within 24h.</InlineNotif>}
              />
            </div>
          ) },
      ],
    },

    /* 5 ─ CASE MANAGEMENT ────────────────────────────────────────────────── */
    { id:"case-management", label:"Case Management", shortLabel:"Cases", color:"#A65A11", icon:"ClipboardList",
      description:"Manage inpatient cases, chronic care programs, and high-cost interventions.",
      roles:["Case Manager","Clinical Reviewer","Care Coordinator"],
      layer:"Insurance Core · Case Management",
      flows:[
        { id:"active-cases", label:"Active Cases", navLabel:"Cases", icon:"ClipboardList",
          description:"Inpatient and chronic care cases currently being managed.",
          module:"Case Management", workflow:"Claims Lifecycle",
          states:[{id:"empty",label:"No Active Cases"},{id:"active",label:"Active Cases"}],
          variants:[{id:"table",label:"Table"},{id:"grid",label:"Card Grid"}],
          render: ({state,variant}) => {
            if (state==="empty") return <QueueScreen rows={[]} emptyIcon="ClipboardList" emptyTitle="No active cases" emptyDesc="Inpatient admissions and chronic care enrolments appear here." />;
            const stats=[{label:"Active Inpatient",value:"23",trend:"up",sub:"3 new today"},{label:"Avg LOS",value:"4.1d",sub:"vs 3.8d benchmark"},{label:"Chronic Care",value:"8",sub:"ongoing"},{label:"High-Cost",value:"5",trend:"dn",sub:">KES 300K"}];
            if (variant==="grid") return <div style={{display:"flex",flexDirection:"column",gap:14}}><StatRow stats={stats} /><GridScreen cards={[
              {title:"Amara Osei",desc:"Hypertensive Crisis · Kenyatta · Day 4",top:<Badge tone="warning" size="xs" leadingDot>Active</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>KES 142K to date · Mgr: Wanjiru K.</div>},
              {title:"M. Njoroge",desc:"Post-op Recovery · Aga Khan · Day 6",top:<Badge tone="info" size="xs" leadingDot>Extended</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>KES 220K to date · Mgr: Kamau D.</div>},
              {title:"F. Hassan",desc:"Diabetic Complication · MP Shah · Day 8",top:<Badge tone="danger" size="xs" leadingDot>High Cost</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>KES 310K to date · Mgr: Wanjiru K.</div>},
            ]} /></div>;
            return <QueueScreen stats={stats}
              primaryAction={<Button variant="secondary" size="sm">+ Open Case</Button>}
              columns={["Patient","Hospital","Diagnosis","Admission","LOS","Case Manager","Cost","Status"]}
              rows={[
                [<AvatarLabel name="Amara Osei" />,"Kenyatta Nat.","Hypertensive Crisis","14 Apr","4d",<AvatarLabel name="Wanjiru K." size="xs" />,"KES 142K",bdg("warning","Active")],
                [<AvatarLabel name="M. Njoroge" />,"Aga Khan","Post-op Recovery","12 Apr","6d",<AvatarLabel name="Kamau D." size="xs" />,"KES 220K",bdg("info","Extended")],
                [<AvatarLabel name="F. Hassan" />,"MP Shah","Diabetic Complication","10 Apr","8d",<AvatarLabel name="Wanjiru K." size="xs" />,"KES 310K",bdg("danger","High Cost")],
              ]} />;
          } },
        { id:"case-detail", label:"Case Detail", navLabel:"Detail", icon:"FileText",
          description:"Clinical timeline, cost accumulation, and discharge planning for a case.",
          module:"Case Management · Clinical Risk Register", workflow:"Claims Lifecycle",
          states:[{id:"active",label:"Active"},{id:"discharge",label:"Discharge Planning"}],
          variants:[{id:"default",label:"Default"},{id:"with-panel",label:"With Cost Panel"}],
          render: ({state,variant}) => {
            const dis = state==="discharge";
            return <DetailScreen
              eyebrow="CASE" recordRef="CASE-0231 · Amara Osei"
              badges={<><Badge tone={dis?"info":"warning"} leadingDot>{dis?"Discharge Planning":"Active"}</Badge><Badge tone="neutral">Day 4</Badge><Badge tone="accent" variant="outline">Cardiology</Badge></>}
              actions={dis?<Button variant="primary" size="sm">Confirm Discharge</Button>:<Button variant="secondary" size="sm">Add Clinical Note</Button>}
              notice={dis?<InlineNotif tone="info" title="Discharge planned for 18 Apr">Final bill estimate KES 142,000. Follow-up appointment scheduled.</InlineNotif>:null}
              fields={[["Patient","Amara Osei"],["Hospital","Kenyatta National"],["Diagnosis","Hypertensive Crisis · I10"],["Admission","14 Apr 2024"],["Attending","Dr. Muthoni"],["Plan","Jibu Group Gold"]]}
              sidePanel={variant==="with-panel"?<div className="sb-card"><div style={{fontWeight:700,fontSize:12,color:"var(--content-muted)",letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:12}}>Cost to Date</div><div style={{fontSize:22,fontWeight:700,color:"var(--content-strong)"}}>KES 142K</div><Progress value={47} tone="warning" /><div style={{fontSize:11,color:"var(--content-muted)",marginTop:5}}>47% of KES 300K inpatient limit</div></div>:null}
            />;
          } },
      ],
    },

    /* 6 ─ PROVIDER PORTAL ────────────────────────────────────────────────── */
    { id:"provider-portal", label:"Provider Portal", shortLabel:"Provider", color:"#0092A3", icon:"Stethoscope",
      description:"Front-desk, clinical and billing staff. Pre-auth, claims and payments.",
      roles:["Front Desk","Billing Officer","Clinical Admin"],
      layer:"Channels · Provider Portal + HMIS/SHA",
      flows:[
        { id:"preauth", label:"Pre-Auth Request", navLabel:"Pre-Auth", icon:"Shield",
          description:"Submit a pre-authorisation to the insurer's Pre-Auth Engine.",
          module:"Pre-Auth Engine", workflow:"Claims Lifecycle",
          states:[{id:"new",label:"New Request"},{id:"submitted",label:"Submitted"}],
          variants:[{id:"standard",label:"Standard"},{id:"urgent",label:"Urgent / ICU"}],
          render: ({state,variant}) => state==="submitted"
            ? <div style={{maxWidth:480,margin:"0 auto"}}><div className="sb-card" style={{textAlign:"center",padding:40}}><div style={{width:60,height:60,borderRadius:"50%",background:"var(--ec-status-success-bg)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}><Icon name="CheckCircle" size={30} color="var(--ec-status-success-fg)" strokeWidth={2} /></div><div style={{fontWeight:700,fontSize:18,marginBottom:6}}>Pre-Auth Submitted</div><div style={{fontSize:13,color:"var(--content-muted)",lineHeight:1.6}}>Reference: PA-2024-0313 · Response within {variant==="urgent"?"1 hour":"4 hours"}</div></div></div>
            : <div style={{maxWidth:520,margin:"0 auto"}}>{variant==="urgent"&&<div style={{marginBottom:14}}><InlineNotif tone="danger" title="Urgent — patient in ICU">SLA: 1 hour. On-call reviewer alerted on submit.</InlineNotif></div>}<div className="sb-card"><div style={{fontSize:15,fontWeight:700,marginBottom:18}}>Pre-Authorisation Request</div><div style={{display:"flex",flexDirection:"column",gap:13}}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="Patient Name" /><Input label="Member ID" placeholder="MEM-XXXXX" /></div><Input label="Insurer / Scheme" placeholder="Eden Care — Gold" /><Input label="Procedure / ICD-10" placeholder="M17.1 — Knee Arthroscopy" /><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="Est. Cost (KES)" type="number" /><Input label="Admission Date" type="date" /></div><Button variant="primary" fullWidth>Submit Request</Button></div></div></div> },
        { id:"submission", label:"Claim Submission", navLabel:"Submit", icon:"FileText",
          description:"Submit an itemised claim after discharge. Supports HMIS auto-population.",
          module:"Claims Engine · HMIS/SHA", workflow:"Claims Lifecycle",
          states:[{id:"new",label:"New Entry"},{id:"submitted",label:"Submitted"}],
          variants:[{id:"manual",label:"Manual Entry"},{id:"hmis",label:"HMIS Import"}],
          render: ({state,variant}) => state==="submitted"
            ? <div style={{maxWidth:480,margin:"0 auto"}}><div className="sb-card" style={{textAlign:"center",padding:40}}><div style={{width:60,height:60,borderRadius:"50%",background:"var(--ec-secondary)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}><Icon name="Upload" size={28} color="var(--ec-primary)" strokeWidth={2} /></div><div style={{fontWeight:700,fontSize:18,marginBottom:6}}>Claim Submitted</div><div style={{fontSize:13,color:"var(--content-muted)",lineHeight:1.6}}>Reference: CLM-2024-0895 · STP check running</div></div></div>
            : <div style={{maxWidth:520,margin:"0 auto"}}>{variant==="hmis"&&<div style={{marginBottom:14}}><InlineNotif tone="success" title="HMIS integration active — data pre-populated">Review imported fields before submitting.</InlineNotif></div>}<div className="sb-card"><div style={{fontSize:15,fontWeight:700,marginBottom:18}}>Submit Claim</div><div style={{display:"flex",flexDirection:"column",gap:13}}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="Member ID" value={variant==="hmis"?"MEM-00234":""} readOnly={variant==="hmis"} placeholder="MEM-XXXXX" /><Input label="Pre-Auth Ref" value={variant==="hmis"?"PA-2024-0312":""} readOnly={variant==="hmis"} /></div><Input label="Diagnosis (ICD-10)" value={variant==="hmis"?"I10 — Hypertensive Crisis":""} readOnly={variant==="hmis"} /><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="Amount (KES)" type="number" value={variant==="hmis"?"142000":""} readOnly={variant==="hmis"} /><Input label="Physician" value={variant==="hmis"?"Dr. Muthoni":""} readOnly={variant==="hmis"} /></div><div style={{display:"flex",gap:8}}><Button variant="primary" fullWidth>Submit Claim</Button><Button variant="secondary">Save Draft</Button></div></div></div></div> },
        { id:"payments", label:"Payment Tracker", navLabel:"Payments", icon:"Wallet",
          description:"Track payment status for submitted claims.",
          module:"Finance & Reconciliation", workflow:"Claims Lifecycle",
          states:[{id:"empty",label:"No Payments"},{id:"active",label:"With Payments"}],
          variants:[{id:"table",label:"Table"},{id:"chart",label:"With Chart"}],
          render: ({state,variant}) => state==="empty"
            ? <QueueScreen rows={[]} emptyIcon="Wallet" emptyTitle="No payment records yet" emptyDesc="Payments appear here once claims are approved." />
            : <div style={{display:"flex",flexDirection:"column",gap:14}}>
                <StatRow stats={[{label:"Paid This Month",prefix:"KES",value:"3.2M",trend:"up",sub:"14 settled"},{label:"Awaiting",prefix:"KES",value:"3.4M",sub:"18 pending"},{label:"Avg Days",value:"4.1d",trend:"up",sub:"vs 5.2d"}]} />
                {variant==="chart" && <div className="sb-card"><div style={{fontWeight:600,fontSize:13,marginBottom:14}}>Monthly Payment Volume</div><div style={{display:"flex",gap:4,alignItems:"flex-end",height:100}}>{[45,62,38,78,91,84,73,95,67,88,102,115].map((v,i)=><div key={i} style={{flex:1,background:i===11?"var(--ec-primary)":"var(--ec-secondary)",borderRadius:"var(--radius-sm) var(--radius-sm) 0 0",height:`${v}%`,minWidth:8,border:i===11?"none":"1px solid var(--teal-200)"}} />)}</div></div>}
                <QueueScreen columns={["Claim ID","Insurer","Amount (KES)","Submitted","Status"]} rows={[
                  [mono("CLM-0860"),"Eden Care",num("95,000"),"01 Apr",bdg("success","Paid")],
                  [mono("CLM-0875"),"AAA Insurance",num("18,000"),"08 Apr",bdg("warning","Processing")],
                  [mono("CLM-0891"),"Eden Care",num("142,000"),"14 Apr",bdg("info","In Review")],
                ]} />
              </div> },
      ],
    },

    /* 7 ─ SERVICE PROVIDER MANAGEMENT ────────────────────────────────────── */
    { id:"sp-management", label:"Service Provider Management", shortLabel:"SP Management", color:"#007E8B", icon:"Users",
      description:"Onboard, accredit, and manage the hospital and clinic network.",
      roles:["Provider Relations","Network Manager","Accreditation Officer"],
      layer:"Insurance Core · Provider Network",
      flows:[
        { id:"directory", label:"Provider Directory", navLabel:"Directory", icon:"Users",
          description:"All accredited hospitals, clinics, pharmacies and labs in the network.",
          module:"Provider Network", workflow:"Onboard & Manage SPs",
          states:[{id:"empty",label:"Empty"},{id:"active",label:"Active"}],
          variants:[{id:"table",label:"Table"},{id:"grid",label:"Card Grid"}],
          render: ({state,variant}) => {
            if (state==="empty") return <QueueScreen rows={[]} emptyIcon="Users" emptyTitle="No providers onboarded" emptyDesc="Accredited hospitals and clinics appear here." emptyAction={<Button variant="primary">+ Onboard Provider</Button>} />;
            const stats=[{label:"Network Size",value:"148",trend:"up",sub:"6 added Q1"},{label:"Accredited",value:"142",sub:"96% compliant"},{label:"SLA Avg",value:"94%",trend:"up",sub:"turnaround"},{label:"Pending Review",value:"4",sub:"accreditation"}];
            if (variant==="grid") return <div style={{display:"flex",flexDirection:"column",gap:14}}><StatRow stats={stats} /><GridScreen headerAction={<Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={13} />}>Onboard</Button>} cards={[
              {title:"Kenyatta National",desc:"Level 6 Referral · Nairobi · HMIS connected",top:<Badge tone="success" size="xs" leadingDot>Accredited</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>SLA 96% · 3 insurers</div>},
              {title:"Aga Khan Hospital",desc:"Level 6 · Nairobi · HMIS connected",top:<Badge tone="success" size="xs" leadingDot>Accredited</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>SLA 98% · 5 insurers</div>},
              {title:"Mediheal Eldoret",desc:"Level 4 · Uasin Gishu · Pending HMIS",top:<Badge tone="warning" size="xs" leadingDot>Review</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>Accreditation in progress</div>},
            ]} /></div>;
            return <QueueScreen stats={stats}
              primaryAction={<Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={13} />}>Onboard Provider</Button>}
              columns={["Provider","Tier","County","SLA","Integration","Status"]}
              rows={[
                ["Kenyatta National","Level 6","Nairobi",<Badge tone="success" size="xs">96%</Badge>,"HMIS",bdg("success","Accredited")],
                ["Aga Khan Hospital","Level 6","Nairobi",<Badge tone="success" size="xs">98%</Badge>,"HMIS",bdg("success","Accredited")],
                ["Mediheal Eldoret","Level 4","Uasin Gishu",<Badge tone="warning" size="xs">—</Badge>,"Pending",bdg("warning","Review")],
              ]} />;
          } },
        { id:"accreditation", label:"Accreditation", navLabel:"Accredit", icon:"UserCheck",
          description:"Onboard and accredit a new service provider: contract → accredit → train → audit.",
          module:"Provider Network", workflow:"Onboard & Manage SPs",
          states:[{id:"step",label:"Wizard"}],
          variants:[{id:"new",label:"New Provider"},{id:"renewal",label:"Re-Accreditation"}],
          render: ({variant}) => <WizardScreen title={variant==="renewal"?"Re-Accreditation":"Provider Accreditation"} subtitle={variant==="renewal"?"Annual re-accreditation for Kenyatta National":"Onboard a new hospital or clinic into the network"}
            steps={[{label:"Contract"},{label:"Accreditation check"},{label:"Tariff agreement"},{label:"Training"},{label:"Go live"}]}
            content={(step)=> [
              <div style={{display:"flex",flexDirection:"column",gap:12}}><Input label="Provider Name" value={variant==="renewal"?"Kenyatta National":""} readOnly={variant==="renewal"} /><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="NHIF Code" /><Input label="Facility Tier" /></div></div>,
              <InlineNotif tone="info" title="Accreditation checklist">KMPDC licence, facility inspection, equipment audit, and staff credentials verification.</InlineNotif>,
              <InlineNotif tone="warning" title="Tariff agreement">Negotiate and lock the tariff schedule. Feeds the Rules Engine for STP validation.</InlineNotif>,
              <InlineNotif tone="info" title="Portal training">Schedule front-desk and billing staff onboarding for the Provider Portal + HMIS.</InlineNotif>,
              <InlineNotif tone="success" title="Ready to go live">Provider will be added to the directory and matched against active insurer networks.</InlineNotif>,
            ][step]} /> },
      ],
    },

    /* 8 ─ SALES (interactive · mirrors sales.sandbox.ginja.ai) ───────────── */
    { id:"sales", label:"Sales", shortLabel:"Sales", color:"#F45A18", icon:"BarChart3", nav:"sidebar",
      description:"Sales distribution portal — prospects, quotes, policies, commissions, debt and performance. Mirrors the live module.",
      roles:["Sales Manager","Account Executive","Sales Ops"],
      layer:"Customer & Distribution · Distribution & Sales",
      flows:[
        { id:"dashboard", label:"Dashboard", navLabel:"Dashboard", icon:"LayoutDashboard", group:"Main",
          description:"Pipeline, quote outcomes and revenue at a glance, with recent quotes.",
          module:"Sales · Dashboard", workflow:"/",
          states:[{id:"app",label:"Dashboard"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <SxDashboard /> },
        { id:"prospects", label:"Prospects", navLabel:"Prospects", icon:"Users", group:"Main",
          description:"Leads pipeline with deal value, win probability and one-click quote generation.",
          module:"Sales · Prospects", workflow:"/prospects",
          states:[{id:"app",label:"Prospects"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <SxProspects /> },
        { id:"quotes", label:"Quotes", navLabel:"Quotes", icon:"FileText", group:"Main",
          description:"Quotations across Smart, Manual, Interim and Renewal channels with the 6-step create wizard.",
          module:"Sales · Quotes", workflow:"/quotes",
          states:[{id:"app",label:"Quotes"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <SxQuotes /> },
        { id:"policies", label:"Policies", navLabel:"Policies", icon:"FileCheck", group:"Main",
          description:"Issued policies with renewal dates and client status.",
          module:"Sales · Policies", workflow:"/policies",
          states:[{id:"app",label:"Policies"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <SxPolicies /> },
        { id:"commissions", label:"Commissions", navLabel:"Commissions", icon:"Coins", group:"Main",
          description:"Earned commission and outstanding balances by transaction, with payment recording.",
          module:"Sales · Commissions", workflow:"/commissions",
          states:[{id:"app",label:"Commissions"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <SxCommissions /> },
        { id:"debt", label:"Debt Management", navLabel:"Debt Management", icon:"Wallet", group:"Main",
          description:"Premium receivables, ageing breakdown and recovery actions.",
          module:"Sales · Debt Management", workflow:"/debt-management",
          states:[{id:"app",label:"Debt Management"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <SxDebt /> },
        { id:"u-care", label:"U-Care", navLabel:"U-Care", icon:"Activity", group:"Tools",
          external:"https://ucare-tau.vercel.app/",
          description:"Member wellness companion (opens in a new tab).",
          module:"Sales · Tools", workflow:"external",
          states:[{id:"app",label:"U-Care"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <EmptyState icon="Activity" title="U-Care opens in a new tab" desc="U-Care is a separate wellness tool linked from the sidebar." /> },
        { id:"sales-performance", label:"Sales Performance", navLabel:"Sales Performance", icon:"TrendingUp", group:"Tools",
          description:"Portfolio analytics — gross written premium, retention, product and regional splits.",
          module:"Sales · Sales Performance", workflow:"/sales-performance",
          states:[{id:"app",label:"Sales Performance"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <SxPerformance /> },
      ],
    },

    /* 9 ─ BROKER PORTAL ──────────────────────────────────────────────────── */
    { id:"broker-portal", label:"Broker Portal", shortLabel:"Broker", color:"#4C707A", icon:"Briefcase",
      description:"Broker-facing portal for client portfolio, quotes, and commission.",
      roles:["Broker","Account Manager","Sponsor Admin"],
      layer:"Channels · Broker / Sponsor Portals",
      flows:[
        { id:"dashboard", label:"Broker Dashboard", navLabel:"Dashboard", icon:"LayoutDashboard",
          description:"Portfolio overview: clients, lives covered, commission, renewals.",
          module:"Distribution & Sales", workflow:"Sell & Onboard",
          states:[{id:"new",label:"New Broker"},{id:"active",label:"Active"}],
          variants:[{id:"default",label:"Default"},{id:"with-alert",label:"With Renewal Alert"}],
          render: ({state,variant}) => <DashboardScreen
            banner={state==="new"?<InlineNotif tone="info" title="Welcome — add your first client">Your portfolio is empty. Add a client group to begin tracking commission.</InlineNotif>:variant==="with-alert"?<InlineNotif tone="warning" title="3 client policies renew within 60 days" onDismiss={()=>{}}>Atelier Ltd, Naivas Ltd, and Atlas Corp need renewal action.</InlineNotif>:null}
            stats={state==="new"
              ? [{label:"Clients",value:"0",sub:"none yet"},{label:"Lives",value:"0",sub:"—"},{label:"Commission MTD",prefix:"KES",value:"0",sub:"—"}]
              : [{label:"Active Clients",value:"18",trend:"up",sub:"2 added Q1"},{label:"Lives Covered",value:"3.4K",trend:"up",sub:"+284 this month"},{label:"Commission MTD",prefix:"KES",value:"482K",trend:"up",sub:"12% above target"},{label:"Renewals Due",value:"3",trend:"dn",sub:"within 60d"}]}
            barsTitle="Premium by Client" bars={state==="new"?null:[["Jibu Group","KES 2.2M",40,"primary"],["KCB Group","KES 6.2M",100,"primary"],["Acme Health","KES 744K",18,"primary"],["Atelier Ltd","KES 408K",10,"warning"]]}
            listTitle="Top Sectors" list={state==="new"?null:[["Banking","8"],["Tech","5"],["Retail","3"],["Healthcare","2"]]}
          /> },
        { id:"commission", label:"Commission Statements", navLabel:"Commission", icon:"Coins",
          description:"Commission earned per client, with IFRS 17 allocation and payout status.",
          module:"Finance & Reconciliation", workflow:"Sell & Onboard",
          states:[{id:"empty",label:"Empty"},{id:"active",label:"Active"}],
          variants:[{id:"default",label:"Default"},{id:"pending",label:"Pending Payout"}],
          render: ({state,variant}) => state==="empty"
            ? <QueueScreen rows={[]} emptyIcon="Coins" emptyTitle="No commission records" emptyDesc="Commission accrues as client premiums are earned." />
            : <QueueScreen
                stats={[{label:"Q1 Commission",prefix:"KES",value:"1.24M",trend:"up",sub:"8% above Q4"},{label:"Pending Payout",prefix:"KES",value:"482K",sub:"due 30 Apr"},{label:"Avg Rate",value:"10.8%",trend:"up",sub:"across clients"}]}
                primaryAction={<Button variant="secondary" size="sm" leadingIcon={<Icon name="Download" size={13} />}>Statement</Button>}
                columns={["Client","Premium (KES)","Rate","Commission (KES)","Period","Status"]}
                rows={(variant==="pending"?[
                  [<span style={{fontWeight:500,color:"var(--content-strong)"}}>Atlas Corp</span>,num("900,000"),"10%",num("90,000"),"Apr 2024",bdg("warning","Accrued")],
                ]:[
                  [<span style={{fontWeight:500,color:"var(--content-strong)"}}>Jibu Group</span>,num("2,200,000"),"10%",num("220,000"),"Apr 2024",bdg("success","Paid")],
                  [<span style={{fontWeight:500,color:"var(--content-strong)"}}>Acme Health</span>,num("744,000"),"10%",num("74,400"),"Apr 2024",bdg("success","Paid")],
                  [<span style={{fontWeight:500,color:"var(--content-strong)"}}>Atelier Ltd</span>,num("408,000"),"12%",num("48,960"),"Apr 2024",bdg("success","Paid")],
                ])}
              /> },
      ],
    },

    /* 10 ─ ASSISTED CUSTOMER ONBOARDING ──────────────────────────────────── */
    { id:"assisted-onboarding", label:"Assisted Customer Onboarding", shortLabel:"Onboarding", color:"#00893E", icon:"UserPlus",
      description:"Agent-assisted onboarding for new employer groups and individual members.",
      roles:["Onboarding Agent","Sales Support","Operations"],
      layer:"Customer & Distribution · Onboarding",
      flows:[
        { id:"group-onboarding", label:"Group Onboarding", navLabel:"Onboard", icon:"UserPlus",
          description:"5-step assisted wizard to activate a new employer group or renewal.",
          module:"Onboarding · Identity & Authorization", workflow:"Sell & Onboard · Policy Lifecycle",
          states:[{id:"step",label:"Wizard"}],
          variants:[{id:"new-group",label:"New Group"},{id:"renewal",label:"Renewal"}],
          render: ({variant}) => <WizardScreen title={variant==="renewal"?"Policy Renewal":"New Group Onboarding"} subtitle={variant==="renewal"?"Renewal for Jibu Group · Expires 31 Dec 2024":"Assisted activation of a new employer group"}
            steps={[{label:"Company details"},{label:"Policy configuration"},{label:"Member upload"},{label:"Payment setup"},{label:"Activate"}]}
            content={(step)=> [
              variant==="renewal"
                ? <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="Company" value="Jibu Group" readOnly /><Input label="Policy No." value="POL-2024-001" readOnly /></div>
                : <div style={{display:"flex",flexDirection:"column",gap:12}}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="Company Name" /><Input label="KRA PIN" placeholder="A123456789B" /></div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Input label="NHIF Employer No." /><Input label="Employees" type="number" /></div></div>,
              <Input label="Selected Plan" value={variant==="renewal"?"Gold Mix (unchanged)":"Gold Mix (Custom)"} readOnly={variant==="renewal"} hint="Configured in Product & Underwriting" />,
              <InlineNotif tone="info" title="Bulk member upload · Document Service">Download the CSV template, populate, upload. OCR validation runs automatically.</InlineNotif>,
              <InlineNotif tone="warning" title="Payment setup · Bank / Comms / Identity">Set up direct debit + KYC. Triggers Finance & Reconciliation billing schedule.</InlineNotif>,
              <InlineNotif tone="success" title={variant==="renewal"?"Policy renewed · members notified":"Ready to activate · 284 members get welcome SMS"}>Provisions user accounts via Identity, Access & Authorization.</InlineNotif>,
            ][step]} /> },
        { id:"application-review", label:"Application Review", navLabel:"Review", icon:"UserCheck",
          description:"Review and approve assisted onboarding applications before activation.",
          module:"Onboarding", workflow:"Sell & Onboard",
          states:[{id:"empty",label:"No Applications"},{id:"active",label:"Pending Review"}],
          variants:[{id:"default",label:"Default"},{id:"detail",label:"With KYC Column"}],
          render: ({state,variant}) => state==="empty"
            ? <QueueScreen rows={[]} emptyIcon="UserCheck" emptyTitle="No applications to review" emptyDesc="Submitted onboarding applications appear here for approval." />
            : <QueueScreen
                stats={[{label:"Pending Review",value:"6",sub:"3 individual, 3 group"},{label:"Approved Today",value:"4",trend:"up",sub:"activated"},{label:"Avg Review Time",value:"22m",sub:"per application"}]}
                primaryAction={<Button variant="secondary" size="sm">Filters</Button>}
                columns={["Application","Type","Applicant","Submitted",...(variant==="detail"?["KYC"]:[]),"Status"]}
                rows={[
                  [mono("APP-0091"),"Group","Safaricom Ltd","Today",...(variant==="detail"?[<Badge tone="success" size="xs">Verified</Badge>]:[]),bdg("warning","Review")],
                  [mono("APP-0090"),"Individual","Jane Achieng","Today",...(variant==="detail"?[<Badge tone="warning" size="xs">Pending</Badge>]:[]),bdg("info","KYC")],
                  [mono("APP-0088"),"Group","Naivas Ltd","Yesterday",...(variant==="detail"?[<Badge tone="success" size="xs">Verified</Badge>]:[]),bdg("success","Approved")],
                ]}
              /> },
      ],
    },

    /* 11 ─ CUSTOMER SUPPORT ──────────────────────────────────────────────── */
    { id:"customer-support", label:"Customer Support", shortLabel:"Support", color:"#1E40AF", icon:"MessageSquare",
      description:"Member and provider support tickets, SLAs, and resolution tracking.",
      roles:["Support Agent","Team Lead","Escalations"],
      layer:"Customer & Distribution · Customer Experience",
      flows:[
        { id:"ticket-queue", label:"Ticket Queue", navLabel:"Tickets", icon:"Inbox",
          description:"Inbound support tickets sorted by priority and SLA.",
          module:"Customer Experience", workflow:"Support",
          states:[{id:"empty",label:"Inbox Zero"},{id:"active",label:"Active Queue"}],
          variants:[{id:"default",label:"Default"},{id:"sla",label:"With SLA Column"}],
          render: ({state,variant}) => state==="empty"
            ? <QueueScreen rows={[]} emptyIcon="Inbox" emptyTitle="Inbox zero 🎉" emptyDesc="No open tickets. New member and provider queries land here." />
            : <QueueScreen
                stats={[{label:"Open Tickets",value:"34",trend:"dn",sub:"5 high priority"},{label:"Avg First Response",value:"18m",trend:"up",sub:"SLA 30m"},{label:"Resolved Today",value:"42",trend:"up",sub:"CSAT 4.6"},{label:"Breaching SLA",value:"3",trend:"dn",sub:"escalate"}]}
                tabs={[{id:"all",label:"All"},{id:"mine",label:"Assigned to me"},{id:"unassigned",label:"Unassigned"}]}
                primaryAction={<Button variant="primary" size="sm">+ New Ticket</Button>}
                columns={["Ticket","Subject","Requester","Channel","Priority",...(variant==="sla"?["SLA"]:[]),"Status"]}
                rows={[
                  [mono("TKT-1042"),"Claim CLM-0891 status query",<AvatarLabel name="Amara Osei" size="xs" />,"App",<Badge tone="danger" size="xs">High</Badge>,...(variant==="sla"?[<span style={{color:"var(--ec-destructive)",fontSize:12}}>12m left</span>]:[]),bdg("warning","Open")],
                  [mono("TKT-1041"),"Add dependant to policy",<AvatarLabel name="John Mwangi" size="xs" />,"WhatsApp",<Badge tone="warning" size="xs">Medium</Badge>,...(variant==="sla"?[<span style={{color:"var(--content-muted)",fontSize:12}}>1h left</span>]:[]),bdg("info","In Progress")],
                  [mono("TKT-1038"),"Provider payment delay",<AvatarLabel name="MP Shah" size="xs" />,"Email",<Badge tone="neutral" size="xs">Low</Badge>,...(variant==="sla"?[<span style={{color:"var(--content-muted)",fontSize:12}}>4h left</span>]:[]),bdg("progress","Awaiting")],
                ]}
              /> },
        { id:"ticket-detail", label:"Ticket Detail", navLabel:"Detail", icon:"MessageSquare",
          description:"Ticket conversation, member context, and resolution actions.",
          module:"Customer Experience", workflow:"Support",
          states:[{id:"open",label:"Open"},{id:"resolved",label:"Resolved"}],
          variants:[{id:"default",label:"Default"},{id:"with-context",label:"With Member Context"}],
          render: ({state,variant}) => {
            const resolved = state==="resolved";
            return <DetailScreen
              eyebrow="SUPPORT TICKET" recordRef="TKT-1042"
              badges={<><Badge tone={resolved?"success":"warning"} leadingDot>{resolved?"Resolved":"Open"}</Badge><Badge tone="danger" variant="outline">High</Badge><Badge tone="neutral">App</Badge></>}
              actions={resolved?<Button variant="secondary" size="sm">Reopen</Button>:<><Button variant="secondary" size="sm">Assign</Button><Button variant="primary" size="sm">Resolve</Button></>}
              notice={resolved?<InlineNotif tone="success" title="Resolved by Aisha M. · CSAT 5/5">Member confirmed claim status was clarified. Closed 18 Apr.</InlineNotif>:<InlineNotif tone="warning" title="SLA breach in 12 minutes">First response required. Auto-escalates to Team Lead if breached.</InlineNotif>}
              fields={[["Subject","Claim CLM-0891 status query"],["Requester","Amara Osei"],["Member ID","MEM-00234"],["Channel","Member App"],["Opened","18 Apr, 14:02"],["Assigned","Aisha Mwangi"]]}
              fieldCols={variant==="with-context"?3:2}
              sidePanel={variant==="with-context"?<div className="sb-card"><div style={{fontWeight:700,fontSize:12,color:"var(--content-muted)",letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:12}}>Member Context</div>{[["Plan","Jibu Group Gold"],["Active Claims","1"],["Open Tickets","1"],["Tenure","2 years"]].map(([l,v])=><div key={l} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",fontSize:12.5}}><span style={{color:"var(--content-muted)"}}>{l}</span><span style={{color:"var(--content-strong)",fontWeight:500}}>{v}</span></div>)}</div>:null}
            />;
          } },
      ],
    },

    /* 12 ─ WELLNESS ──────────────────────────────────────────────────────── */
    { id:"wellness", label:"Wellness", color:"#00B050", icon:"Activity",
      description:"Preventive and chronic care programs, enrolment, and engagement.",
      roles:["Wellness Coordinator","Clinical Lead","Engagement"],
      layer:"Customer & Distribution · Wellness",
      flows:[
        { id:"programs", label:"Programs", navLabel:"Programs", icon:"Activity",
          description:"Active wellness programs with enrolment and outcomes.",
          module:"Wellness", workflow:"Wellness",
          states:[{id:"empty",label:"Empty"},{id:"active",label:"Active"}],
          variants:[{id:"grid",label:"Card Grid"},{id:"table",label:"Table"}],
          render: ({state,variant}) => {
            if (state==="empty") return <QueueScreen rows={[]} emptyIcon="Activity" emptyTitle="No programs running" emptyDesc="Create a wellness program to start enrolling members." emptyAction={<Button variant="primary">+ New Program</Button>} />;
            const stats=[{label:"Active Programs",value:"6",sub:"3 chronic, 3 preventive"},{label:"Enrolled",value:"1,840",trend:"up",sub:"54% of members"},{label:"Screenings Done",value:"920",trend:"up",sub:"this quarter"},{label:"Avg Engagement",value:"68%",sub:"weekly active"}];
            if (variant==="table") return <QueueScreen stats={stats} primaryAction={<Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={13} />}>New Program</Button>}
              columns={["Program","Type","Enrolled","Engagement","Status"]}
              rows={[
                ["Hypertension Management","Chronic",num("420"),<Badge tone="success" size="xs">74%</Badge>,bdg("success","Running")],
                ["Annual Wellness Screening","Preventive",num("680"),<Badge tone="warning" size="xs">58%</Badge>,bdg("success","Running")],
                ["Diabetes Prevention","Chronic",num("240"),<Badge tone="success" size="xs">81%</Badge>,bdg("success","Running")],
                ["Mental Wellbeing","Preventive",num("500"),<Badge tone="neutral" size="xs">—</Badge>,bdg("warning","Launching")],
              ]} />;
            return <div style={{display:"flex",flexDirection:"column",gap:14}}><StatRow stats={stats} /><GridScreen headerAction={<Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={13} />}>New Program</Button>} cards={[
              {icon:"Activity",title:"Hypertension Management",desc:"Monthly BP check-ins + medication adherence",top:<Badge tone="success" size="xs" leadingDot>Running</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>420 enrolled · 74% engaged</div>},
              {icon:"Activity",title:"Annual Wellness Screening",desc:"Full blood panel, BMI, vision, dental",top:<Badge tone="success" size="xs" leadingDot>Running</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>680 enrolled · 58% engaged</div>},
              {icon:"Activity",title:"Diabetes Prevention",desc:"6-month lifestyle intervention",top:<Badge tone="success" size="xs" leadingDot>Running</Badge>,footer:<div style={{fontSize:11,color:"var(--content-muted)"}}>240 enrolled · 81% engaged</div>},
            ]} /></div>;
          } },
        { id:"enrolment", label:"Member Enrolment", navLabel:"Enrol", icon:"UserPlus",
          description:"Enrol members into wellness programs, individually or in bulk.",
          module:"Wellness · Onboarding", workflow:"Wellness",
          states:[{id:"empty",label:"None Enrolled"},{id:"active",label:"Enrolled"}],
          variants:[{id:"default",label:"Default"},{id:"bulk",label:"Bulk Actions"}],
          render: ({state,variant}) => state==="empty"
            ? <QueueScreen rows={[]} emptyIcon="UserPlus" emptyTitle="No members enrolled" emptyDesc="Enrol members into wellness programs to begin tracking." emptyAction={<Button variant="primary">Enrol Members</Button>} />
            : <QueueScreen
                stats={[{label:"Enrolled",value:"1,840",trend:"up",sub:"this program"},{label:"Eligible",value:"3,400",sub:"total members"},{label:"Completion",value:"62%",trend:"up",sub:"program goals"}]}
                bulk={variant==="bulk"?["Send Reminder","Mark Complete","Unenrol"]:null}
                primaryAction={<Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={13} />}>Enrol</Button>}
                columns={["Member","Program","Enrolled","Progress","Status"]}
                rows={[
                  [<AvatarLabel name="Amara Osei" />,"Hypertension Mgmt","12 Jan",<Progress value={70} h={5} />,bdg("success","On Track")],
                  [<AvatarLabel name="John Mwangi" />,"Diabetes Prevention","02 Feb",<Progress value={45} tone="warning" h={5} />,bdg("warning","Behind")],
                  [<AvatarLabel name="Sara Kimani" />,"Annual Screening","18 Mar",<Progress value={100} tone="success" h={5} />,bdg("success","Complete")],
                ]}
              /> },
      ],
    },

    /* 13 ─ FINANCE ───────────────────────────────────────────────────────── */
    /* 13 ─ FINANCE (interactive · mirrors finance.sandbox.ginja.ai) ───────── */
    { id:"finance", label:"Finance", shortLabel:"Finance", color:"#009E48", icon:"Wallet", nav:"sidebar",
      description:"Finance & reconciliation — payment pipeline, payables, receivables, allocation, batch payments, credit notes, eTIMS compliance and risk scoring. Mirrors the live module.",
      roles:["Finance Manager","Accountant","Reconciliation"],
      layer:"Money & Risk · Finance & Reconciliation",
      flows:[
        { id:"dashboard", label:"Dashboard", navLabel:"Dashboard", icon:"LayoutDashboard", group:"Overview",
          description:"Real-time payment pipeline overview.", module:"Finance · Dashboard", workflow:"/",
          states:[{id:"app",label:"Dashboard"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinDashboard /> },
        { id:"quotations", label:"Quotations", navLabel:"Quotations", icon:"FileText", group:"Finance",
          description:"KYB-completed businesses ready for Finance review.", module:"Finance · Quotations", workflow:"/quotations",
          states:[{id:"app",label:"Quotations"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinQuotations /> },
        { id:"payables", label:"Payables Ledger", navLabel:"Payables Ledger", icon:"BookOpen", group:"Finance",
          description:"Outgoing payments: claims, credit notes, and broker commissions.", module:"Finance · Payables", workflow:"/ledger",
          states:[{id:"app",label:"Payables"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinPayables /> },
        { id:"receivables", label:"Receivables", navLabel:"Receivables", icon:"ArrowDownLeft", group:"Finance",
          description:"Incoming payments: premiums, debit notes, co-payments.", module:"Finance · Receivables", workflow:"/receivables",
          states:[{id:"app",label:"Receivables"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinReceivables /> },
        { id:"reinsurance", label:"Reinsurance", navLabel:"Reinsurance", icon:"Umbrella", group:"Finance",
          description:"Cession financials and reinsurer settlement positions.", module:"Finance · Reinsurance", workflow:"/reinsurance",
          states:[{id:"app",label:"Reinsurance"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinReinsurance /> },
        { id:"allocation", label:"Allocation", navLabel:"Allocation", icon:"Layers", group:"Finance",
          description:"Treasury budget management and payment allocation engine.", module:"Finance · Allocation", workflow:"/allocation",
          states:[{id:"app",label:"Allocation"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinAllocation /> },
        { id:"payments", label:"Payments", navLabel:"Payments", icon:"CreditCard", group:"Finance",
          description:"Batches from allocation through eTIMS, approval, and disbursement.", module:"Finance · Payments", workflow:"/payments",
          states:[{id:"app",label:"Payments"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinPayments /> },
        { id:"credit-notes", label:"Credit Notes", navLabel:"Credit Notes", icon:"Receipt", group:"Finance",
          description:"Issue a credit note for pro-rata refund.", module:"Finance · Credit Notes", workflow:"/credit-notes/new",
          states:[{id:"app",label:"Credit Notes"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinCreditNotes /> },
        { id:"etims", label:"eTIMS Register", navLabel:"eTIMS Register", icon:"ShieldCheck", group:"Compliance",
          description:"KRA electronic Tax Invoice Management System.", module:"Finance · eTIMS", workflow:"/etims",
          states:[{id:"app",label:"eTIMS"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinEtims /> },
        { id:"risk-scoring", label:"Risk Scoring", navLabel:"Risk Scoring", icon:"Shield", group:"Compliance",
          description:"Batch-level risk analysis and factor monitoring.", module:"Finance · Risk Scoring", workflow:"/risk-scoring",
          states:[{id:"app",label:"Risk Scoring"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinRiskScoring /> },
        { id:"payment-history", label:"Payment History", navLabel:"Payment History", icon:"Clock", group:"Reports",
          description:"Confirmed disbursements across all batches.", module:"Finance · Reports", workflow:"/payment-history",
          states:[{id:"app",label:"History"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinPaymentHistory /> },
        { id:"notifications", label:"Notifications", navLabel:"Notifications", icon:"Bell", group:"System",
          description:"Finance alerts and system events.", module:"Finance · System", workflow:"/notifications",
          states:[{id:"app",label:"Notifications"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinNotifications /> },
        { id:"settings", label:"Settings", navLabel:"Settings", icon:"Settings", group:"System",
          description:"Finance configuration and payment policies.", module:"Finance · System", workflow:"/settings",
          states:[{id:"app",label:"Settings"}], variants:[{id:"interactive",label:"Interactive"}], render:()=><FinSettings /> },
      ],
    },

    /* 14 ─ REINSURANCE (interactive · mirrors live module routes) ────────── */
    { id:"reinsurance", label:"Reinsurance", color:"#005B60", icon:"Share2", nav:"sidebar",
      description:"Treaty and facultative reinsurance, broker & reinsurer registers, compliance and reporting. Fully interactive — mirrors the live module.",
      roles:["Reinsurance Manager","Compliance Manager"],
      layer:"Money & Risk · Reinsurance",
      flows:[
        { id:"treaty", label:"Treaty", navLabel:"Treaty", icon:"Share2",
          description:"Treaty register with working status filter, column toggle and pagination. Add Treaty opens the create form; clicking a row opens the treaty detail with participants, exclusions, rules, documents and timeline.",
          module:"Reinsurance · Treaty", workflow:"/re-insurance/treaty",
          states:[{id:"app",label:"Treaty"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <RxTreaty /> },
        { id:"facultative", label:"Facultative", navLabel:"Facultative", icon:"FileText",
          description:"Facultative placements with filters, column toggle and pagination. Row click opens placement detail.",
          module:"Reinsurance · Facultative", workflow:"/re-insurance/facultative",
          states:[{id:"app",label:"Facultative"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <RxFacultative /> },
        { id:"brokers", label:"Brokers", navLabel:"Brokers", icon:"Briefcase",
          description:"Broker register. Status filter, column toggle and pagination work; Add Broker opens the form (routes to Compliance).",
          module:"Reinsurance · Brokers", workflow:"/re-insurance/brokers",
          states:[{id:"app",label:"Brokers"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <RxBrokers /> },
        { id:"reinsurers", label:"Reinsurers", navLabel:"Reinsurers", icon:"Users",
          description:"Reinsurer register. Status filter, column toggle and pagination work; Add Reinsurer opens the form (routes to Compliance).",
          module:"Reinsurance · Reinsurers", workflow:"/re-insurance/reinsurers",
          states:[{id:"app",label:"Reinsurers"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <RxReinsurers /> },
        { id:"compliance", label:"Compliance", navLabel:"Compliance", icon:"Shield",
          description:"Compliance workspace with working Treaties / Brokers / Reinsurers sub-tabs and Approve / Decline / Request Info actions.",
          module:"Reinsurance · Compliance", workflow:"/re-insurance/compliance",
          states:[{id:"app",label:"Compliance"}], variants:[{id:"interactive",label:"Interactive"}],
          render: () => <RxCompliance /> },
        { id:"reports", label:"Reports", navLabel:"Reports", icon:"BarChart3",
          description:"Reinsurance report library — bordereaux, cessions, recoveries and loss ratios.",
          module:"Reinsurance · Reports", workflow:"/re-insurance/reports",
          states:[{id:"app",label:"Reports"}], variants:[{id:"standard",label:"Standard"}],
          render: () => <RxReports /> },
      ],
    },

    /* 15 ─ SYSTEM CONFIGURATION & SETTINGS ───────────────────────────────── */
    { id:"system-config", label:"System Configuration & Settings", shortLabel:"Settings", color:"#4F5152", icon:"Settings",
      description:"Tenant configuration, roles & permissions, and platform-wide settings.",
      roles:["Platform Admin","Tenant Admin","Security Officer"],
      layer:"Core Platform · Tenancy + Identity & Access",
      flows:[
        { id:"tenant-settings", label:"Tenant Settings", navLabel:"Tenant", icon:"Settings",
          description:"Per-tenant configuration: data residency, branding, modules, and integrations.",
          module:"Tenancy & Data Residency", workflow:"Platform",
          states:[{id:"default",label:"Default"}],
          variants:[{id:"general",label:"General"},{id:"integrations",label:"Integrations"}],
          render: ({variant}) => variant==="integrations"
            ? <SettingsScreen sections={[
                { title:"Connected Integrations", rows:[
                  { label:"HMIS / EMR Gateway", desc:"Hospital management system sync", control:<Badge tone="success" leadingDot size="sm">Connected</Badge> },
                  { label:"SHA API", desc:"Social Health Authority claims", control:<Badge tone="success" leadingDot size="sm">Connected</Badge> },
                  { label:"M-Pesa / Bank Gateway", desc:"Premium collection & payouts", control:<Badge tone="success" leadingDot size="sm">Connected</Badge> },
                  { label:"SMS / WhatsApp Provider", desc:"Member & SP communications", control:<Badge tone="warning" leadingDot size="sm">Re-auth needed</Badge> },
                ]},
                { title:"Webhooks", rows:[
                  { label:"Claim decision webhook", desc:"POST on every STP decision", control:<Toggle on={true} /> },
                  { label:"Payment instruction webhook", desc:"POST on payout release", control:<Toggle on={true} /> },
                ]},
              ]} />
            : <SettingsScreen sections={[
                { title:"Tenant Profile", rows:[
                  { label:"Tenant Name", desc:"Eden Care Insurance", control:<Button variant="secondary" size="xs">Edit</Button> },
                  { label:"Data Residency", desc:"Per-country isolation · Kenya", control:<Badge tone="accent" size="sm">RLS · Silo</Badge> },
                  { label:"Default Currency", desc:"Displayed across the platform", control:<Badge tone="neutral" size="sm">KES</Badge> },
                  { label:"Brand Theme", desc:"Logo, colours, email templates", control:<Button variant="secondary" size="xs">Customise</Button> },
                ]},
                { title:"Enabled Modules", rows:[
                  { label:"Claims & Pre-Auth", desc:"Core adjudication engine", control:<Toggle on={true} /> },
                  { label:"Reinsurance", desc:"Treaty & facultative management", control:<Toggle on={true} /> },
                  { label:"Wellness Programs", desc:"Preventive & chronic care", control:<Toggle on={true} /> },
                  { label:"Factoring & Lending", desc:"Provider credit facilities", control:<Toggle on={false} /> },
                ]},
              ]} /> },
        { id:"roles-permissions", label:"Roles & Permissions", navLabel:"Roles", icon:"Users",
          description:"Manage user roles, RBAC/ABAC policies, and access scopes.",
          module:"Identity, Access & Authorization", workflow:"Platform",
          states:[{id:"active",label:"Active"}],
          variants:[{id:"roles",label:"Roles"},{id:"users",label:"Users"}],
          render: ({variant}) => variant==="users"
            ? <QueueScreen
                stats={[{label:"Active Users",value:"86",trend:"up",sub:"6 this month"},{label:"Roles",value:"9",sub:"configured"},{label:"MFA Enabled",value:"100%",sub:"enforced"}]}
                primaryAction={<Button variant="primary" size="sm" leadingIcon={<Icon name="UserPlus" size={13} />}>Invite User</Button>}
                columns={["User","Role","Last Active","MFA","Status"]}
                rows={[
                  [<AvatarLabel name="Wanjiru K." sub="wanjiru@edencare.co" />,"Claims Manager","2m ago",<Badge tone="success" size="xs">On</Badge>,bdg("success","Active")],
                  [<AvatarLabel name="Aisha Mwangi" sub="aisha@edencare.co" />,"Support Lead","1h ago",<Badge tone="success" size="xs">On</Badge>,bdg("success","Active")],
                  [<AvatarLabel name="John Korich" sub="john@edencare.co" />,"Finance Manager","Yesterday",<Badge tone="success" size="xs">On</Badge>,bdg("success","Active")],
                  [<AvatarLabel name="New Invite" sub="pending@edencare.co" />,"Underwriter","—",<Badge tone="neutral" size="xs">—</Badge>,bdg("warning","Invited")],
                ]}
              />
            : <QueueScreen
                stats={[{label:"Roles",value:"9",sub:"configured"},{label:"Permissions",value:"64",sub:"granular scopes"},{label:"Policy Model",value:"RBAC + ABAC",sub:"hybrid"}]}
                primaryAction={<Button variant="primary" size="sm" leadingIcon={<Icon name="Plus" size={13} />}>New Role</Button>}
                columns={["Role","Users","Scope","Module Access","Status"]}
                rows={[
                  ["Claims Manager",num("12"),"Tenant",<Badge tone="accent" size="xs">Claims · Cases · Pre-Auth</Badge>,bdg("success","Active")],
                  ["Underwriter",num("6"),"Tenant",<Badge tone="accent" size="xs">Underwriting · Products</Badge>,bdg("success","Active")],
                  ["Finance Manager",num("4"),"Tenant",<Badge tone="accent" size="xs">Finance · Reinsurance</Badge>,bdg("success","Active")],
                  ["Support Agent",num("18"),"Tenant",<Badge tone="accent" size="xs">Support · Read-only</Badge>,bdg("success","Active")],
                ]}
              /> },
      ],
    },

  ],
};

/* ═══════════════════════════════════════════════════════════════════════════
   PORTAL FRAME — in-app chrome (top bar + portal nav) wrapping every screen
   ═══════════════════════════════════════════════════════════════════════ */
function PortalFrame({ portal, flowId, onFlowChange, role, viewport, children }) {
  const isMobile = viewport === "mobile";
  const useSidebar = portal.nav === "sidebar" && !isMobile;
  const [gq, setGq] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  const TopBar = ({ showTabs }) => (
    <header style={{ height:52, borderBottom:"1px solid var(--border-subtle)", display:"flex", alignItems:"center", padding:"0 16px", gap:12, flexShrink:0, background:"var(--bg-surface)" }}>
      <div style={{ display:"flex", alignItems:"center", gap:9 }}>
        <div style={{ width:28, height:28, borderRadius:"var(--radius-md)", background:portal.color, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <Icon name={portal.icon} size={15} color="#fff" strokeWidth={2} />
        </div>
        {!isMobile&&<div>
          <div style={{ fontSize:13, fontWeight:700, color:"var(--content-strong)", lineHeight:1 }}>{portal.shortLabel||portal.label}</div>
          <div style={{ fontSize:9.5, color:"var(--content-faint)", fontFamily:"var(--font-mono)", marginTop:1 }}>Eden Care · Ginja AI</div>
        </div>}
      </div>
      {showTabs&&!isMobile&&<nav style={{ display:"flex", gap:2, marginLeft:10, overflowX:"auto" }}>
        {portal.flows.map(f=>{
          const active = f.id===flowId;
          return (
            <button key={f.id} onClick={()=>onFlowChange(f.id)} style={{
              display:"flex", alignItems:"center", gap:6, padding:"7px 12px", border:"none", cursor:"pointer",
              background:active?"var(--ec-secondary)":"transparent", borderRadius:"var(--radius-md)",
              color:active?"var(--ec-primary)":"var(--content-muted)", fontWeight:active?600:500,
              fontSize:12.5, fontFamily:"var(--font-body)", whiteSpace:"nowrap", transition:"all 120ms var(--ease-standard)",
            }}>
              <Icon name={f.icon||"FileText"} size={14} color={active?"var(--ec-primary)":"var(--content-faint)"} strokeWidth={1.8} />
              {f.navLabel||f.label}
            </button>
          );
        })}
      </nav>}
      <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:10 }}>
        <button style={{ width:32, height:32, borderRadius:"var(--radius-md)", border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
          <Icon name="Bell" size={17} color="var(--content-muted)" strokeWidth={1.8} />
          <span style={{ position:"absolute", top:5, right:6, width:7, height:7, borderRadius:"50%", background:"var(--ec-destructive)", border:"1.5px solid var(--bg-surface)" }} />
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:7 }}>
          <Avatar size="xs" name={role} status="online" />
          {!isMobile&&<div style={{ fontSize:12, color:"var(--content-base)" }}><div style={{ fontWeight:600, lineHeight:1 }}>{role}</div></div>}
        </div>
      </div>
    </header>
  );

  // ── DS AppShell · layout="sidebar-top" (primary Ginja.Ai shell) ──
  // Fixed light Sidebar (left) + TopNav (top, offset right of sidebar) + scrollable Main.
  if (useSidebar) {
    const groups = [];
    portal.flows.forEach(f => {
      const g = f.group || (portal.shortLabel||portal.label);
      let bucket = groups.find(x=>x.label===g);
      if (!bucket) { bucket={label:g, items:[]}; groups.push(bucket); }
      bucket.items.push(f);
    });
    const sidebarTone = SIDEBAR_TONE; // DS Sidebar tone: "dark" | "light"
    const dark = sidebarTone === "dark";
    const T = dark
      ? { bg:"var(--neutral-900)", border:"rgba(255,255,255,0.08)", text:"rgba(255,255,255,0.92)", muted:"rgba(255,255,255,0.55)", divider:"rgba(255,255,255,0.12)", icon:"rgba(255,255,255,0.55)" }
      : { bg:"var(--bg-surface)", border:"var(--border-subtle)", text:"var(--content-strong)", muted:"var(--content-base)", divider:"var(--border-base)", icon:"#374151" };
    return (
      <div style={{ height:"100%", background:"var(--shell-bg)", padding:isMobile?0:12, boxSizing:"border-box", display:"flex", gap:12 }}>
        {/* Sidebar — DS Sidebar component, flat in the chrome (Linear separation), collapsible */}
        <aside className={`app-sidebar ${dark?"is-dark":"is-light"}`} style={{ width:collapsed?64:240, flexShrink:0, background:dark?T.bg:"transparent", display:"flex", flexDirection:"column", minHeight:0, transition:"width 160ms var(--ease-standard)" }}>
          {/* Header — workspace switcher + collapse toggle */}
          <div style={{ height:52, padding:collapsed?"0":"0 8px 0 14px", display:"flex", alignItems:"center", gap:8, borderBottom:`1px solid ${T.border}`, flexShrink:0, justifyContent:collapsed?"center":"flex-start" }}>
            {!collapsed && (
              <button className="sb-ws" style={{ flex:1, minWidth:0, height:38, padding:"0 6px", display:"flex", alignItems:"center", gap:9, background:"transparent", border:"none", borderRadius:"var(--radius-md)", cursor:"pointer", textAlign:"left", fontFamily:"inherit" }}>
                <GinjaIcon size={20} />
                <div style={{ display:"flex", alignItems:"center", gap:7, minWidth:0 }}>
                  <span style={{ width:7, height:7, borderRadius:2, background:portal.color, flexShrink:0 }} />
                  <span style={{ fontSize:13.5, fontWeight:600, color:T.text, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{portal.shortLabel||portal.label}</span>
                </div>
                <span style={{ marginLeft:"auto", display:"flex", flexShrink:0 }}><Icon name="ChevronDown" size={14} color={T.icon} /></span>
              </button>
            )}
            <button onClick={()=>setCollapsed(c=>!c)} className="ginja-focus" title={collapsed?"Expand sidebar":"Collapse sidebar"} aria-label={collapsed?"Expand sidebar":"Collapse sidebar"} aria-expanded={!collapsed}
              style={{ width:32, height:32, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", padding:4, borderRadius:"var(--radius-sm)", border:"none", background:"transparent", cursor:"pointer", color:dark?"rgba(255,255,255,0.45)":"#374151" }}>
              <Icon name={collapsed?"PanelLeftOpen":"PanelLeftClose"} size={17} color="currentColor" strokeWidth={1.8} />
            </button>
          </div>
          {/* Nav */}
          <div style={{ flex:1, overflowY:collapsed?"visible":"auto", overflowX:"visible", padding:collapsed?"6px 8px 12px":"4px 10px 12px", minHeight:0 }}>
            {groups.map((g,gi) => (
              <div key={g.label}>
                {collapsed ? (gi>0 && <div style={{ height:1, background:T.border, margin:"8px 6px" }} />) : <div className="nav-section-label">{g.label}</div>}
                <nav style={{ display:"flex", flexDirection:"column", gap:2 }}>
                  {g.items.map(f=>{
                    const active = f.id===flowId;
                    const icon = <Icon name={f.icon||"FileText"} size={17} color={active?(dark?"#fff":"var(--ec-primary)"):T.icon} strokeWidth={1.8} />;
                    const collapsedStyle = collapsed?{ justifyContent:"center", padding:"9px 0" }:null;
                    if (f.external) return (
                      <a key={f.id} href={f.external} target="_blank" rel="noreferrer" className="nav-item" style={{ textDecoration:"none", ...collapsedStyle }}>
                        {icon}{!collapsed && <><span style={{ flex:1 }}>{f.navLabel||f.label}</span><Icon name="Share2" size={12} color={T.icon} /></>}
                        {collapsed && <span className="nav-tip">{f.navLabel||f.label}</span>}
                      </a>
                    );
                    return (
                      <button key={f.id} onClick={()=>onFlowChange(f.id)} className={`nav-item${active?" active":""}`} style={collapsedStyle||undefined}>
                        {icon}{!collapsed && <span style={{ flex:1 }}>{f.navLabel||f.label}</span>}
                        {collapsed && <span className="nav-tip">{f.navLabel||f.label}</span>}
                      </button>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>
          {/* Account footer */}
          <div style={{ padding:collapsed?"10px 0":"10px 14px", borderTop:`1px solid ${T.border}`, display:"flex", alignItems:"center", justifyContent:collapsed?"center":"flex-start", gap:10, flexShrink:0 }}>
            <Avatar size="xs" name={role} status="online" />
            {!collapsed && (
              <div style={{ minWidth:0 }}>
                <div style={{ fontSize:12.5, fontWeight:600, color:T.text, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{role}</div>
                <div style={{ fontSize:10.5, color:T.muted, display:"flex", alignItems:"center", gap:4 }}><span style={{ width:7, height:7, borderRadius:"50%", background:"#10B981", display:"inline-block" }} />Active</div>
              </div>
            )}
          </div>
        </aside>

        {/* Main content — separated rounded panel (Linear: content card offset from the sidebar) */}
        <div style={{ flex:1, minWidth:0, display:"flex", flexDirection:"column", minHeight:0, background:"var(--bg-surface)", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-lg)", overflow:"hidden", boxShadow:"var(--elev-1)" }}>
          <header style={{ height:52, flexShrink:0, background:"var(--bg-surface)", borderBottom:"1px solid var(--border-subtle)", display:"flex", alignItems:"center", padding:"0 20px", gap:14 }}>
            <SearchInput value={gq} onChange={setGq} placeholder="Search Ginja.Ai…" size="sm" width={300} />
            <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:10 }}>
              <button style={{ width:32, height:32, borderRadius:"var(--radius-md)", border:"none", background:"transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
                <Icon name="Bell" size={17} color="var(--content-muted)" strokeWidth={1.8} />
                <span style={{ position:"absolute", top:5, right:6, width:7, height:7, borderRadius:"50%", background:"var(--ec-destructive)", border:"1.5px solid var(--bg-surface)" }} />
              </button>
              <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                <Avatar size="xs" name={role} status="online" />
                <div style={{ fontSize:12, color:"var(--content-base)", fontWeight:600 }}>{role}</div>
              </div>
            </div>
          </header>
          <main role="main" style={{ flex:1, overflow:"auto", padding:24, minWidth:0, background:"var(--bg-surface)" }}>
            {children}
          </main>
        </div>
      </div>
    );
  }

  // ── DS AppShell · layout="top-nav" (TopNav + scrollable Main, wrapped shell) ──
  return (
    <div style={{ height:"100%", background:"var(--shell-bg)", padding:isMobile?0:12, boxSizing:"border-box" }}>
    <div style={{ height:"100%", display:"flex", flexDirection:"column", background:"var(--bg-surface)", border:"1px solid var(--border-subtle)", borderRadius:"var(--radius-lg)", overflow:"hidden", boxShadow:"var(--elev-1)", minHeight:0 }}>
      <TopBar showTabs={true} />
      {isMobile&&<nav style={{ display:"flex", borderBottom:"1px solid var(--border-subtle)", overflowX:"auto", flexShrink:0, background:"var(--bg-surface)" }}>
        {portal.flows.map(f=>{
          const active = f.id===flowId;
          return (
            <button key={f.id} onClick={()=>onFlowChange(f.id)} style={{ flex:1, minWidth:64, display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"8px 4px", border:"none", borderBottom:active?"2px solid var(--ec-primary)":"2px solid transparent", cursor:"pointer", background:"transparent", color:active?"var(--ec-primary)":"var(--content-faint)", fontSize:9.5, fontFamily:"var(--font-body)", fontWeight:active?600:400 }}>
              <Icon name={f.icon||"FileText"} size={17} color={active?"var(--ec-primary)":"var(--content-faint)"} strokeWidth={1.8} />
              {(f.navLabel||f.label).split(" ")[0]}
            </button>
          );
        })}
      </nav>}
      <main role="main" style={{ flex:1, padding:isMobile?16:24, overflow:"auto", minWidth:0, background:"var(--bg-surface)" }}>
        {children}
      </main>
    </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SANDBOX SHELL
   ═══════════════════════════════════════════════════════════════════════ */
const VIEWPORTS = [{ id:"desktop", label:"Desktop", w:null },{ id:"tablet", label:"Tablet", w:768 },{ id:"mobile", label:"Mobile", w:390 }];

export default function GinjaAISandbox() {
  const [portalId, setPortalId] = useState("claims");
  const [flowId, setFlowId] = useState("queue");
  const [stateId, setStateId] = useState(null);
  const [variantId, setVariantId] = useState(null);
  const [viewport, setViewport] = useState("desktop");
  const [roleIdx, setRoleIdx] = useState(0);
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [commentAuthor, setCommentAuthor] = useState(TEAM[0].id);
  const [comments, setComments] = useState([]);

  const portal = REGISTRY.portals.find(p=>p.id===portalId);
  const flow = portal?.flows.find(f=>f.id===flowId);
  const state = flow?.states.find(s=>s.id===stateId) || flow?.states[0];
  const variant = flow?.variants.find(v=>v.id===variantId) || flow?.variants[0];
  const vp = VIEWPORTS.find(v=>v.id===viewport);
  const role = portal?.roles[roleIdx % portal.roles.length];
  const flKey = `${portalId}-${flowId}-${stateId||""}-${variantId||""}`;

  // Sync stateId/variantId when flow changes
  useEffect(() => {
    if (flow) { setStateId(flow.states[0].id); setVariantId(flow.variants[0].id); setRoleIdx(0); }
  }, [flowId]);
  useEffect(() => { if (portal && !portal.flows.find(f=>f.id===flowId)) setFlowId(portal.flows[0].id); }, [portalId]);

  const flowComments = comments.filter(c=>c.key===flKey);

  const addComment = () => {
    if (!commentText.trim()) return;
    const author = TEAM.find(t=>t.id===commentAuthor);
    setComments(c=>[...c, { id:Date.now(), key:flKey, author, text:commentText.trim(), ts:new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}) }]);
    setCommentText("");
  };

  const ToolbarSep = () => <div style={{ width:1, height:20, background:"var(--border-subtle)", flexShrink:0 }} />;
  const ToolBtn = ({ label, icon, active, onClick, badge }) => (
    <button onClick={onClick} style={{ display:"flex", alignItems:"center", gap:5, padding:"4px 10px", borderRadius:"var(--radius-md)", border:`1px solid ${active?"var(--ec-primary)":"transparent"}`, background:active?"var(--ec-secondary)":"transparent", color:active?"var(--ec-primary)":"var(--content-muted)", fontSize:12, fontFamily:"var(--font-body)", fontWeight:active?600:400, cursor:"pointer", whiteSpace:"nowrap", position:"relative" }}>
      {icon&&<span style={{ fontSize:13 }}>{icon}</span>}{label}
      {badge!=null&&badge>0&&<span style={{ position:"absolute", top:-4, right:-4, minWidth:15, height:15, borderRadius:99, background:"var(--ec-destructive)", color:"white", fontSize:9, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", padding:"0 2px" }}>{badge}</span>}
    </button>
  );

  const RenderFlow = flow?.render;

  return (
    <div className="sb-root" data-theme={darkMode?"dark":undefined} style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <GinjaV2Styles />
      <ReinsuranceProvider>
      <FinanceProvider onNavigate={(fid)=>{ setPortalId("finance"); setFlowId(fid); }}>
      <IdProvider onNavigate={(fid)=>{ setPortalId("claims"); setFlowId(fid); }}>
      <SalesProvider onNavigate={(fid)=>{ setPortalId("sales"); setFlowId(fid); }}>

      {/* ── Top toolbar ── */}
      <div style={{ height:48, background:"var(--bg-surface)", borderBottom:"1px solid var(--border-subtle)", display:"flex", alignItems:"center", padding:"0 12px", gap:8, flexShrink:0, overflowX:"auto" }}>
        {/* Logo */}
        <div style={{ display:"flex", alignItems:"center", gap:8, marginRight:4, flexShrink:0 }}>
          <div style={{ width:26, height:26, background:"var(--ec-primary)", borderRadius:"var(--radius-md)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:12, color:"white" }}>G</div>
          <div>
            <div style={{ fontWeight:700, fontSize:13, color:"var(--content-strong)", lineHeight:1 }}>Ginja AI</div>
            <div style={{ fontSize:9, color:"var(--content-faint)", fontFamily:"var(--font-mono)" }}>UX SANDBOX v2</div>
          </div>
        </div>
        <ToolbarSep />

        {/* Portal */}
        <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
          <span style={{ fontSize:10.5, color:"var(--content-faint)", fontWeight:600, letterSpacing:"0.06em", whiteSpace:"nowrap" }}>PORTAL</span>
          <Select value={portalId} onChange={e=>setPortalId(e.target.value)} size="sm" width={150} options={REGISTRY.portals.map(p=>({ value:p.id, label:p.shortLabel||p.label }))} />
        </div>
        <ToolbarSep />

        {/* Flow */}
        <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
          <span style={{ fontSize:10.5, color:"var(--content-faint)", fontWeight:600, letterSpacing:"0.06em" }}>FLOW</span>
          <Select value={flowId} onChange={e=>setFlowId(e.target.value)} size="sm" width={160} options={(portal?.flows||[]).map(f=>({ value:f.id, label:f.label }))} />
        </div>
        <ToolbarSep />

        {/* State */}
        <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
          <span style={{ fontSize:10.5, color:"var(--content-faint)", fontWeight:600, letterSpacing:"0.06em" }}>STATE</span>
          <Select value={state?.id||""} onChange={e=>setStateId(e.target.value)} size="sm" width={140} options={(flow?.states||[]).map(s=>({ value:s.id, label:s.label }))} />
        </div>
        <ToolbarSep />

        {/* Variant */}
        <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
          <span style={{ fontSize:10.5, color:"var(--content-faint)", fontWeight:600, letterSpacing:"0.06em" }}>VARIANT</span>
          <Select value={variant?.id||""} onChange={e=>setVariantId(e.target.value)} size="sm" width={150} options={(flow?.variants||[]).map(v=>({ value:v.id, label:v.label }))} />
        </div>
        <ToolbarSep />

        {/* Viewport */}
        <div style={{ display:"flex", gap:3, flexShrink:0 }}>
          {VIEWPORTS.map(v=><ToolBtn key={v.id} label={v.label} active={viewport===v.id} onClick={()=>setViewport(v.id)} />)}
        </div>
        <ToolbarSep />

        {/* Role */}
        <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
          <span style={{ fontSize:10.5, color:"var(--content-faint)", fontWeight:600, letterSpacing:"0.06em" }}>ROLE</span>
          <button onClick={()=>setRoleIdx(i=>(i+1)%(portal?.roles.length||1))} style={{ display:"flex", alignItems:"center", gap:6, padding:"4px 10px", borderRadius:"var(--radius-md)", border:"1px solid var(--border-base)", background:"var(--bg-surface)", cursor:"pointer", fontSize:12, color:"var(--content-base)", fontFamily:"var(--font-body)" }}>
            <Avatar size="xs" name={role} />{role}
          </button>
        </div>
        <div style={{ marginLeft:"auto", display:"flex", gap:4, flexShrink:0 }}>
          <ToolbarSep />
          <ToolBtn label="Left" icon={leftOpen?"◀":"▶"} active={leftOpen} onClick={()=>setLeftOpen(o=>!o)} />
          <ToolBtn label="Notes" icon="📋" active={rightOpen} onClick={()=>setRightOpen(o=>!o)} />
          <ToolBtn label="Comments" icon="💬" active={commentsOpen} badge={flowComments.length} onClick={()=>setCommentsOpen(o=>!o)} />
          <ToolBtn label={darkMode?"☀️ Light":"🌙 Dark"} active={darkMode} onClick={()=>setDarkMode(d=>!d)} />
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ flex:1, display:"flex", minHeight:0 }}>

        {/* Left nav */}
        {leftOpen&&<aside style={{ width:220, flexShrink:0, background:"var(--bg-page)", borderRight:"1px solid var(--border-subtle)", display:"flex", flexDirection:"column", overflow:"hidden" }}>
          <div style={{ overflowY:"auto", flex:1, padding:"6px 8px" }}>
            {REGISTRY.portals.map(p=>{
              const isActive = p.id===portalId;
              return (
                <div key={p.id}>
                  <button onClick={()=>{setPortalId(p.id); if(!isActive) setFlowId(p.flows[0].id);}} style={{ display:"flex", alignItems:"center", gap:9, width:"100%", padding:"7px 10px", border:"none", background:"transparent", cursor:"pointer", textAlign:"left", fontFamily:"var(--font-body)", borderRadius:"var(--radius-md)", marginBottom:2 }}>
                    <span style={{ width:24, height:24, borderRadius:"var(--radius-sm)", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", background:isActive?p.color:"var(--bg-sunken)" }}>
                      <Icon name={p.icon} size={14} color={isActive?"#fff":"var(--content-muted)"} strokeWidth={2} />
                    </span>
                    <span style={{ fontSize:12.5, fontWeight:isActive?700:500, color:isActive?p.color:"var(--content-base)" }}>{p.shortLabel||p.label}</span>
                  </button>
                  {isActive&&p.flows.map(f=>(
                    <button key={f.id} onClick={()=>setFlowId(f.id)} className={`nav-item${f.id===flowId?" active":""}`} style={{ paddingLeft:28, marginBottom:2, fontSize:12.5, ...(f.id===flowId?{ color:p.color }:{}) }}>
                      <span style={{ width:4, height:4, borderRadius:"50%", flexShrink:0, background:f.id===flowId?p.color:"transparent" }}/>
                      {f.label}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
          {/* Module tag */}
          {flow&&<div style={{ padding:"10px 12px", borderTop:"1px solid var(--border-subtle)", fontSize:10.5, color:"var(--content-faint)", lineHeight:1.6 }}>
            <div style={{ fontWeight:700, color:"var(--content-muted)", marginBottom:3 }}>{flow.module}</div>
            <div style={{ fontFamily:"var(--font-mono)", fontSize:9.5 }}>{flow.workflow}</div>
          </div>}
        </aside>}

        {/* Canvas */}
        <main style={{ flex:1, background:"var(--shell-bg)", overflow:"hidden", display:"flex", alignItems:"stretch", justifyContent:"center", padding:viewport==="desktop"?0:20 }}>
          <div style={{ width:vp.w?`${vp.w}px`:"100%", maxWidth:vp.w?`${vp.w}px`:1280, height:"100%", animation:"fadeIn 180ms var(--ease-decelerate)" }} key={flKey}>
            {flow&&portal
              ? <PortalFrame portal={portal} flowId={flowId} onFlowChange={setFlowId} role={role} viewport={viewport}>
                  <RenderFlow key={flKey} state={state?.id||flow.states[0].id} variant={variant?.id||flow.variants[0].id} />
                </PortalFrame>
              : <div className="sb-card" style={{ textAlign:"center", padding:48, color:"var(--content-muted)", margin:24 }}>Select a flow to preview</div>}
          </div>
        </main>

        {/* Right panel — flow notes */}
        {rightOpen&&<aside style={{ width:260, flexShrink:0, background:"var(--bg-surface)", borderLeft:"1px solid var(--border-subtle)", overflow:"auto", padding:"16px" }}>
          {flow&&<>
            <div style={{ fontSize:13, fontWeight:700, color:"var(--content-strong)", marginBottom:4 }}>{flow.label}</div>
            <div style={{ fontSize:12, color:"var(--content-muted)", lineHeight:1.6, marginBottom:14 }}>{flow.description}</div>
            <div style={{ marginBottom:12 }}>
              <div style={{ fontSize:10.5, fontWeight:700, color:"var(--content-faint)", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:6 }}>States</div>
              {flow.states.map(s=>(
                <button key={s.id} onClick={()=>setStateId(s.id)} style={{ display:"flex", alignItems:"center", gap:6, width:"100%", padding:"5px 8px", borderRadius:"var(--radius-sm)", border:"none", cursor:"pointer", background:s.id===stateId?"var(--ec-secondary)":"transparent", color:s.id===stateId?"var(--ec-primary)":"var(--content-base)", fontFamily:"var(--font-body)", fontSize:12.5, textAlign:"left", fontWeight:s.id===stateId?600:400, marginBottom:2 }}>
                  <span style={{ width:5, height:5, borderRadius:"50%", flexShrink:0, background:s.id===stateId?"var(--ec-primary)":"var(--border-base)" }}/>
                  {s.label}
                </button>
              ))}
            </div>
            <div style={{ marginBottom:12 }}>
              <div style={{ fontSize:10.5, fontWeight:700, color:"var(--content-faint)", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:6 }}>Variants</div>
              {flow.variants.map(v=>(
                <div key={v.id}>
                  <button onClick={()=>setVariantId(v.id)} style={{ display:"flex", alignItems:"center", gap:6, width:"100%", padding:"5px 8px", borderRadius:"var(--radius-sm)", border:"none", cursor:"pointer", background:v.id===variantId?"var(--ec-secondary)":"transparent", color:v.id===variantId?"var(--ec-primary)":"var(--content-base)", fontFamily:"var(--font-body)", fontSize:12.5, textAlign:"left", fontWeight:v.id===variantId?600:400, marginBottom:2 }}>
                    <span style={{ width:5, height:5, borderRadius:"50%", flexShrink:0, background:v.id===variantId?"var(--ec-primary)":"var(--border-base)" }}/>
                    {v.label}
                  </button>
                  {v.id===variantId&&v.notes&&<ul style={{ margin:"0 0 6px 22px", padding:0 }}>
                    {v.notes.map((n,i)=><li key={i} style={{ fontSize:11.5, color:"var(--content-muted)", marginBottom:3, lineHeight:1.5 }}>{n}</li>)}
                  </ul>}
                </div>
              ))}
            </div>
            <hr style={{ border:"none", borderTop:"1px solid var(--border-subtle)", margin:"10px 0" }} />
            <div style={{ fontSize:10.5, fontWeight:700, color:"var(--content-faint)", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:6 }}>Portal</div>
            <div style={{ fontSize:11.5, color:"var(--content-muted)", lineHeight:1.6 }}>
              <div style={{ fontWeight:600, color:"var(--content-base)", marginBottom:2 }}>{portal?.label}</div>
              {portal?.layer}
              <div style={{ marginTop:6, display:"flex", flexWrap:"wrap", gap:3 }}>
                {portal?.roles.map(r=><span key={r} style={{ fontSize:10.5, padding:"1px 6px", borderRadius:"var(--radius-full)", background:"var(--bg-sunken)", color:"var(--content-muted)", fontWeight:roleIdx!==undefined&&portal.roles[roleIdx]===r?600:400, border:portal.roles[roleIdx]===r?"1px solid var(--ec-primary)":"1px solid var(--border-subtle)", color:portal.roles[roleIdx]===r?"var(--ec-primary)":"var(--content-muted)" }}>{r}</span>)}
              </div>
            </div>
          </>}
        </aside>}

        {/* Comments panel */}
        {commentsOpen&&<aside style={{ width:280, flexShrink:0, background:"var(--bg-surface)", borderLeft:"1px solid var(--border-subtle)", display:"flex", flexDirection:"column" }}>
          <div style={{ padding:"12px 14px", borderBottom:"1px solid var(--border-subtle)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ fontWeight:700, fontSize:13, color:"var(--content-strong)" }}>Comments</div>
            <div style={{ display:"flex", gap:6, alignItems:"center" }}>
              <span style={{ fontSize:11.5, color:"var(--content-faint)", fontFamily:"var(--font-mono)" }}>{flow?.label}</span>
              <button onClick={()=>setCommentsOpen(false)} style={{ background:"none", border:"none", cursor:"pointer", color:"var(--content-muted)", fontSize:16 }}>×</button>
            </div>
          </div>
          <div style={{ flex:1, overflow:"auto", padding:12, display:"flex", flexDirection:"column", gap:10 }}>
            {flowComments.length===0&&<div style={{ textAlign:"center", padding:"24px 12px", color:"var(--content-faint)", fontSize:12.5 }}>No comments on this flow yet</div>}
            {flowComments.map(c=>(
              <div key={c.id} style={{ background:"var(--bg-sunken)", borderRadius:"var(--radius-md)", padding:"10px 12px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
                  <Avatar size="xs" name={c.author.name} />
                  <div>
                    <div style={{ fontSize:12.5, fontWeight:600, color:"var(--content-strong)" }}>{c.author.name}</div>
                    <div style={{ fontSize:10.5, color:"var(--content-faint)" }}>{c.author.role} · {c.ts}</div>
                  </div>
                </div>
                <div style={{ fontSize:12.5, color:"var(--content-base)", lineHeight:1.55 }}>{c.text}</div>
              </div>
            ))}
          </div>
          <div style={{ padding:"10px 12px", borderTop:"1px solid var(--border-subtle)" }}>
            <div style={{ display:"flex", gap:6, marginBottom:8 }}>
              <Select size="sm" value={commentAuthor} onChange={e=>setCommentAuthor(e.target.value)} options={TEAM.map(t=>({value:t.id,label:t.name}))} />
            </div>
            <Textarea value={commentText} onChange={e=>setCommentText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),addComment())} placeholder="Add a comment…" rows={3} style={{ fontSize:12.5 }} />
            <div style={{ marginTop:6, textAlign:"right" }}>
              <Button variant="primary" size="sm" onClick={addComment} disabled={!commentText.trim()}>Post Comment</Button>
            </div>
          </div>
        </aside>}
      </div>
      </SalesProvider>
      </IdProvider>
      </FinanceProvider>
      </ReinsuranceProvider>
    </div>
  );
}
