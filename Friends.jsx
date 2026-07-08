/* ── HabitFlow design tokens ── */
:root {
  --deep: #052e2b;        /* deepwater teal */
  --deep-2: #0a4440;
  --lagoon: #0fa38a;      /* primary */
  --mint: #2dd4bf;        /* bright progress */
  --surface: #f2fbf8;     /* app background */
  --card: #ffffff;
  --ink: #0b2b28;
  --muted: #5c7d78;
  --line: #d9ece7;
  --flame: #f59e0b;       /* streaks */
  --coin: #eab308;        /* currency */
  --danger: #dc2626;
  --radius: 18px;
  --shadow: 0 2px 12px rgba(5, 46, 43, 0.08);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; }
body {
  font-family: 'Inter', system-ui, sans-serif;
  background: var(--surface);
  color: var(--ink);
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3, .display { font-family: 'Sora', 'Inter', sans-serif; }
button { font-family: inherit; cursor: pointer; }
input, select { font-family: inherit; font-size: 16px; }
a { color: var(--lagoon); text-decoration: none; }

.app { max-width: 480px; margin: 0 auto; min-height: 100dvh; padding-bottom: 84px; }
.page { padding: 20px 18px 12px; }

/* ── Header ── */
.topbar { display: flex; align-items: center; justify-content: space-between; padding: 18px 18px 6px; }
.topbar h1 { font-size: 22px; font-weight: 800; letter-spacing: -0.02em; }
.topbar .sub { color: var(--muted); font-size: 13px; margin-top: 2px; }
.pills { display: flex; gap: 8px; }
.pill {
  display: inline-flex; align-items: center; gap: 5px;
  background: var(--card); border: 1px solid var(--line);
  border-radius: 999px; padding: 6px 11px; font-size: 13px; font-weight: 700;
}
.pill.coin { color: #8a6d00; }
.pill.lvl { color: var(--deep-2); }

/* ── Cards ── */
.card {
  background: var(--card); border: 1px solid var(--line);
  border-radius: var(--radius); padding: 16px; box-shadow: var(--shadow);
}
.stack { display: flex; flex-direction: column; gap: 12px; }
.row { display: flex; align-items: center; gap: 10px; }
.spread { display: flex; align-items: center; justify-content: space-between; }
.muted { color: var(--muted); font-size: 13px; }
.section-title { font-size: 15px; font-weight: 700; margin: 18px 0 10px; color: var(--deep-2); }

/* ── Habit card + check ring (signature) ── */
.habit-card { display: flex; align-items: center; gap: 14px; padding: 14px 16px; }
.habit-card .info { flex: 1; min-width: 0; }
.habit-card .name { font-weight: 600; font-size: 15px; }
.habit-card .meta { font-size: 12.5px; color: var(--muted); margin-top: 2px; display: flex; gap: 8px; }
.streak-tag { color: var(--flame); font-weight: 700; }

.check-ring {
  width: 52px; height: 52px; flex-shrink: 0; border-radius: 50%;
  border: 3px solid var(--line); background: transparent;
  display: grid; place-items: center; font-size: 20px; color: transparent;
  transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.check-ring:active { transform: scale(0.9); }
.check-ring.done {
  background: var(--lagoon); border-color: var(--lagoon); color: #fff;
  box-shadow: 0 0 0 5px rgba(15, 163, 138, 0.15);
}

/* ── Buttons ── */
.btn {
  border: none; border-radius: 14px; padding: 13px 18px; font-weight: 700; font-size: 15px;
  background: var(--lagoon); color: #fff; width: 100%;
  transition: transform 0.15s, opacity 0.15s;
}
.btn:active { transform: scale(0.98); }
.btn.ghost { background: transparent; color: var(--deep-2); border: 1.5px solid var(--line); }
.btn.small { width: auto; padding: 8px 14px; font-size: 13px; border-radius: 10px; }
.btn.danger { background: #fbe9e9; color: var(--danger); }
.btn:disabled { opacity: 0.5; cursor: default; }

/* ── Forms ── */
.field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
.field label { font-size: 13px; font-weight: 600; color: var(--deep-2); }
.field input, .field select {
  border: 1.5px solid var(--line); border-radius: 12px; padding: 12px 14px; background: #fff;
  outline: none;
}
.field input:focus, .field select:focus { border-color: var(--lagoon); }
.chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
.chip {
  border: 1.5px solid var(--line); background: #fff; border-radius: 999px;
  padding: 8px 13px; font-size: 13px; font-weight: 600; color: var(--deep-2);
}
.chip.on { background: var(--deep); color: #fff; border-color: var(--deep); }

/* ── XP bar ── */
.xpbar { height: 10px; background: var(--line); border-radius: 999px; overflow: hidden; }
.xpbar > div { height: 100%; background: linear-gradient(90deg, var(--lagoon), var(--mint)); border-radius: 999px; transition: width 0.6s ease; }

/* ── Heatmap ── */
.heatmap { display: grid; grid-template-columns: repeat(13, 1fr); gap: 4px; }
.heatmap .cell { aspect-ratio: 1; border-radius: 4px; background: var(--line); }
.heatmap .cell.l1 { background: #99e5d6; }
.heatmap .cell.l2 { background: var(--mint); }
.heatmap .cell.l3 { background: var(--lagoon); }
.heatmap .cell.freeze { background: #93c5fd; }

/* ── Charts ── */
.bars { display: flex; align-items: flex-end; gap: 6px; height: 110px; }
.bars .bar { flex: 1; background: var(--lagoon); border-radius: 6px 6px 0 0; min-height: 3px; opacity: 0.9; }
.bars-labels { display: flex; gap: 6px; margin-top: 6px; }
.bars-labels span { flex: 1; text-align: center; font-size: 10.5px; color: var(--muted); }

/* ── Badges grid ── */
.badge-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.badge-tile { text-align: center; padding: 14px 8px; }
.badge-tile .icon { font-size: 28px; }
.badge-tile .bname { font-size: 12px; font-weight: 700; margin-top: 6px; }
.badge-tile.locked { opacity: 0.35; filter: grayscale(1); }

/* ── Leaderboard ── */
.lb-row { display: flex; align-items: center; gap: 12px; padding: 12px 14px; }
.lb-rank { width: 28px; font-weight: 800; font-family: 'Sora'; color: var(--deep-2); }
.lb-row.me { background: #e7f8f3; border-radius: 12px; }
.avatar {
  width: 38px; height: 38px; border-radius: 50%; background: var(--deep);
  color: #fff; display: grid; place-items: center; font-size: 17px; flex-shrink: 0;
}

/* ── Bottom nav ── */
.bottomnav {
  position: fixed; bottom: 0; left: 50%; transform: translateX(-50%);
  width: 100%; max-width: 480px; background: var(--card);
  border-top: 1px solid var(--line); display: flex;
  padding: 8px 4px calc(8px + env(safe-area-inset-bottom));
  z-index: 40;
}
.bottomnav a {
  flex: 1; text-align: center; color: var(--muted); font-size: 10.5px; font-weight: 600;
  display: flex; flex-direction: column; gap: 3px; padding: 4px 0;
}
.bottomnav a .ico { font-size: 20px; }
.bottomnav a.active { color: var(--lagoon); }

/* ── Toast ── */
.toast {
  position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
  background: var(--deep); color: #fff; padding: 12px 20px; border-radius: 999px;
  font-weight: 700; font-size: 14px; z-index: 100; box-shadow: 0 6px 20px rgba(0,0,0,0.25);
  animation: drop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  max-width: 90vw; text-align: center;
}
.toast.error { background: var(--danger); }
@keyframes drop { from { transform: translate(-50%, -30px); opacity: 0; } }

/* ── Auth ── */
.auth-hero {
  background: var(--deep); color: #fff; padding: 48px 24px 40px;
  border-radius: 0 0 32px 32px; text-align: center;
}
.auth-hero .logo { font-size: 44px; }
.auth-hero h1 { font-size: 30px; font-weight: 800; margin-top: 8px; }
.auth-hero p { color: #9fd8cd; margin-top: 6px; font-size: 14px; }
.auth-form { padding: 26px 22px; max-width: 420px; margin: 0 auto; }

/* ── Misc ── */
.empty { text-align: center; padding: 36px 20px; color: var(--muted); }
.empty .big { font-size: 40px; margin-bottom: 10px; }
.template-row { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; }
.template-card {
  flex-shrink: 0; background: #fff; border: 1.5px solid var(--line); border-radius: 14px;
  padding: 10px 14px; font-size: 13px; font-weight: 600; white-space: nowrap;
}
.stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.stat-box { text-align: center; padding: 14px 8px; }
.stat-box .num { font-family: 'Sora'; font-size: 24px; font-weight: 800; color: var(--deep-2); }
.stat-box .lbl { font-size: 11.5px; color: var(--muted); margin-top: 2px; }

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
