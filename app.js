/* ===== Fiber Academy · Mentor prototype · app ===== */
const P = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  form: '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  hist: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12l5 5 9-10"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>', star: '<path d="M12 3l2.7 5.6 6.3.9-4.5 4.4 1 6.2L12 17l-5.5 3 1-6.2L3 9.5l6.3-.9z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', swap: '<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>', clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/>', eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
const I = (n, s) => `<svg viewBox="0 0 24 24" width="${s || 18}" height="${s || 18}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n] || ""}</svg>`;
const MN = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], DN = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const pd = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const fmt = d => `${DN[d.getDay()]}, ${MN[d.getMonth()]} ${d.getDate()}`;
const fmtS = d => `${MN[d.getMonth()]} ${d.getDate()}`;
const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const avg = a => { const v = a.filter(x => x > 0); return v.length ? v.reduce((p, c) => p + c, 0) / v.length : 0; };
const ini = n => n.split(" ").map(x => x[0]).join("").slice(0, 2);
const sc = v => v >= 4.5 ? "s5" : v >= 3.5 ? "s4" : v >= 2.5 ? "s3" : v >= 1.5 ? "s2" : v > 0 ? "s1" : "s0";
const todayIso = iso(TODAY);

/* ---------- illustrations (small, one palette) ---------- */
const ILLO = {
  find: '<circle cx="60" cy="60" r="44" fill="#e9f2ec"/><path d="M14 92c14-14 28-14 46-4s32 8 46-8" stroke="#9fd0b2" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="1 7"/><circle cx="52" cy="52" r="16" fill="#fff" stroke="#2f6b4f" stroke-width="3"/><path d="M64 64l16 16" stroke="#2f6b4f" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="47" r="4" fill="#4f8f6e"/><path d="M44 60c2-6 14-6 16 0" stroke="#4f8f6e" stroke-width="3" fill="none" stroke-linecap="round"/>',
  chart: '<circle cx="60" cy="60" r="44" fill="#e9f2ec"/><rect x="30" y="64" width="12" height="22" rx="3" fill="#9fd0b2"/><rect x="48" y="50" width="12" height="36" rx="3" fill="#4f8f6e"/><rect x="66" y="38" width="12" height="48" rx="3" fill="#2f6b4f"/><path d="M28 48l20-12 16 6 24-18" stroke="#17372a" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="88" cy="24" r="4" fill="#17372a"/>',
  form: '<circle cx="60" cy="60" r="44" fill="#e9f2ec"/><rect x="38" y="26" width="44" height="58" rx="6" fill="#fff" stroke="#2f6b4f" stroke-width="3"/><path d="M48 44h24M48 54h24M48 64h14" stroke="#9fd0b2" stroke-width="3" stroke-linecap="round"/><circle cx="78" cy="78" r="12" fill="#2f6b4f"/><path d="M72 78l4 4 7-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  grad: '<circle cx="60" cy="60" r="44" fill="#e9f2ec"/><path d="M60 34L26 50l34 16 34-16z" fill="#2f6b4f"/><path d="M42 59v14c0 5 8 9 18 9s18-4 18-9V59L60 67z" fill="#4f8f6e"/><path d="M94 50v18" stroke="#17372a" stroke-width="3" stroke-linecap="round"/>',
  fiber: '<path d="M-10 70c30-30 50 20 90-10s60-20 90-40" stroke="#4f8f6e" stroke-width="3" fill="none" opacity=".55"/><path d="M-10 90c30-30 50 20 90-10s60-20 90-40" stroke="#9fd0b2" stroke-width="2" fill="none" opacity=".6"/><circle cx="150" cy="22" r="3" fill="#d7ecdf"/><circle cx="110" cy="48" r="2.5" fill="#d7ecdf"/><circle cx="40" cy="64" r="2.5" fill="#d7ecdf"/>'
};
const illo = (k, s) => `<svg class="illo" viewBox="0 0 120 120" width="${s || 96}" height="${s || 96}" aria-hidden="true">${ILLO[k]}</svg>`;
const emptyState = (k, t, d) => `<div class="empty es">${illo(k)}<b>${t}</b><span>${d}</span></div>`;

/* ---------- state ---------- */
let S, uid = 100;
const DIR0 = DIRECTORY.map(c => c.trainees.map(t => t[2]));
function mkForm(f, st) { return { id: ++uid, date: f[0], job: f[1], ref: f[2], r: st === "draft" ? f[3].map(x => x || null) : f[3].slice(), str: f[4], work: f[5], safety: f[6], safetyNote: f[6] ? "Re-test after breaks reminded on site." : "", status: st, subOn: st === "submitted" ? f[0] : null }; }
function reset(scene) {
  DIRECTORY.forEach((c, i) => c.trainees.forEach((t, j) => t[2] = DIR0[i][j]));
  const d = DIRECTORY[0];
  S = { scene, view: "home", modal: null, dd: false, fw: "all", fs: "all", find: { tab: "search", q: "", st: "", ci: "", co: "", sel: null, ok: false }, toastT: null,
    pair: scene === "paired" ? { name: "Dane Johnson", id: "dj7731", cohort: d.cohort, cid: d.cid, start: d.start, instructor: d.instructor, since: "Oct 2, 2026", sinceIso: "2026-10-02" } : null,
    forms: scene === "paired" ? SEED_FORMS.map(f => mkForm(f, "submitted")).concat([mkForm(DRAFT, "draft")]) : [],
    cancels: scene === "paired" ? SEED_CANCEL.map(c => ({ date: c[0], reason: c[1], note: c[2] })) : [],
    history: scene === "first" ? [] : HISTORY.slice(), seen: false, fq: "" };
}
reset("paired");

/* ---------- derived ---------- */
function visits() {
  if (!S.pair) return [];
  const plan = buildPlan(S.pair.start), out = [];
  FIELD_WEEKS.forEach(fw => [1, 2, 3, 4, 5].forEach(d => {
    const date = plan[(fw.wk - 1) * 5 + d - 1], key = iso(date), pre = key < S.pair.sinceIso, field = fw.days.includes(d) && !pre;
    out.push({ wk: fw.wk, d, date, key, field, pre, label: field ? "Field visit" : pre && fw.days.includes(d) ? "Before you were paired" : fw.other[d], when: key < todayIso ? "past" : key === todayIso ? "today" : "future",
      forms: S.forms.filter(f => f.date === key), cancel: S.cancels.find(c => c.date === key) });
  }));
  return out;
}
function weekStats() {
  if (!S.pair) return [];
  const v = visits();
  return FIELD_WEEKS.map(fw => {
    const days = v.filter(x => x.wk === fw.wk), fdays = days.filter(x => x.field);
    const sub = S.forms.filter(f => f.status === "submitted" && days.some(x => x.key === f.date)).length;
    const dr = S.forms.filter(f => f.status === "draft" && days.some(x => x.key === f.date)).length;
    const first = days[0].key, last = days[4].key;
    const state = last < S.pair.sinceIso ? "before" : todayIso > last ? (sub >= CONFIG.formsPerWeek ? "done" : "short") : todayIso >= first ? "now" : "next";
    const fs = S.forms.filter(f => f.status === "submitted" && days.some(x => x.key === f.date));
    return { ...fw, days, fdays, sub, dr, state, first: days[0].date, last: days[4].date, avg: fs.length ? avg(fs.map(f => avg(f.r))) : 0,
      cancelled: fdays.filter(x => x.cancel).length, done: fdays.filter(x => x.when !== "future" && !x.cancel).length };
  });
}
const wkOf = key => { const v = visits().find(x => x.key === key); return v ? v.wk : 0; };
const submitted = () => S.forms.filter(f => f.status === "submitted").sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id);
const editable = f => f.status === "draft" || iso(addD(pd(f.date), CONFIG.editDays)) >= todayIso;
const late = f => f.subOn && f.subOn > iso(addD(pd(f.date), CONFIG.editDays));

/* ---------- shell ---------- */
const NAV = [["home", "Home", "home"], ["visits", "Field visits", "truck"], ["forms", "Evaluations", "clip"], ["insights", "Insights", "chart"], ["trainee", "My trainee", "user"]];
const NAV2 = [["resources", "Resources", "book"], ["history", "Past trainees", "hist"], ["help", "Help", "help"]];
function shell(body) {
  const ws = weekStats(), cur = ws.find(w => w.state === "now"), due = S.forms.filter(f => f.status === "draft").length;
  const nl = ([k, t, ic]) => {
    let cnt = "";
    if (k === "forms" && due) cnt = `<span class="cnt" title="Drafts not yet submitted">${due}</span>`;
    if (k === "visits" && cur) cnt = `<span class="cnt t" title="Forms submitted this field week">${cur.sub}/${CONFIG.formsPerWeek}</span>`;
    const off = !S.pair && ["visits", "forms", "insights", "trainee"].includes(k);
    return `<div class="nl ${S.view === k ? "on" : ""}" data-a="nav" data-v="${k}" title="${t}${off ? " · pair with your trainee first" : ""}" ${off ? 'style="opacity:.45"' : ""}>${I(ic)}<span>${t}</span>${cnt}</div>`;
  };
  return `<div class="app"><aside class="sb">
    <div class="brand"><div class="logo">${I("truck")}</div><div><b>Fiber Academy</b><small>FIELD MENTOR</small></div></div>
        <div class="ml">MY TRAINEE</div><nav class="nav">${NAV.map(nl).join("")}</nav>
    <div class="ml">SUPPORT</div><nav class="nav">${NAV2.map(nl).join("")}</nav>
    <div class="me"><div class="av">${ME.ini}</div><div><b>${ME.name}</b><small>${ME.uid} · Mentor</small></div></div>
  </aside><div class="main">
    <header class="top"><div class="tctx">${S.pair ? `<div class="av tav" style="width:30px;height:30px;font-size:11px">${ini(S.pair.name)}</div><div style="min-width:0">${esc(S.pair.name)} <span>· ${esc(S.pair.cohort)}${cur ? " · Week " + cur.wk : ""}</span></div>` : `<span>No trainee paired yet</span>`}</div>
      <div class="tr">${S.pair ? `<span class="btn xs" data-a="newform">${I("clip")}Evaluate trainee</span>` : `<span class="btn xs" data-a="find">${I("search")}Find my trainee</span>`}
      <div class="ib" data-a="dd" title="Notifications">${I("bell")}${S.pair && !S.seen ? "<i></i>" : ""}</div>${S.dd ? notif() : ""}</div></header>
    <div class="sc" id="sc"><div class="wrap">${body}</div></div></div></div>`;
}
function notif() {
  const items = S.pair ? [["form", "Today's field visit", "Your draft for Nov 10 is not submitted yet.", "visits"], ["cal", "Week 9 field visits start Mon, Nov 16", "4 field days · 3 forms needed.", "visits"], ["eye", "Tomás Nguyen viewed your feedback", "Form for Nov 9 · New install.", "forms"]]
    : [["search", "Find your trainee", "Your manager tells you who to mentor. Search for them here.", "find"]];
  return `<div class="dd"><div class="hdr">Notifications<span class="m sm" style="float:right;font-weight:700">${items.length} update${items.length === 1 ? "" : "s"}</span></div>${items.map(i => `<div class="ddi" data-a="${i[3] === "find" ? "find" : "nav"}" data-v="${i[3]}"><div class="ico">${I(i[0], 16)}</div><div><b>${i[1]}</b><span>${i[2]}</span></div></div>`).join("")}</div>`;
}

/* ---------- home ---------- */
function vHome() {
  if (!S.pair) return unpairedHome();
  const ws = weekStats(), cur = ws.find(w => w.state === "now"), nxt = ws.find(w => w.state === "next");
  const v = visits(), tv = v.find(x => x.when === "today"), subs = submitted();
  const draft = S.forms.find(f => f.status === "draft");
  const pastF = v.filter(x => x.field && x.when !== "future"), done = pastF.filter(x => !x.cancel).length;
  const onTime = subs.length ? Math.round(subs.filter(f => !late(f)).length / subs.length * 100) : 0;
  const rated = ws.filter(w => w.avg), w3 = rated.length ? rated[0].avg : 0, wl = rated.length ? rated[rated.length - 1].avg : 0;
  const dueSoFar = ws.filter(w => w.state === "done" || w.state === "short" || w.state === "now").length * CONFIG.formsPerWeek;
  const pct = cur ? Math.min(1, cur.sub / CONFIG.formsPerWeek) : 0, C = 2 * Math.PI * 50;
  const heroTitle = tv && tv.field ? (tv.cancel ? "Today's visit was marked as not happening" : `Field visit with ${S.pair.name.split(" ")[0]} today`) : tv ? tv.label : nxt ? `Next field week starts ${fmt(nxt.first)}` : "All field weeks complete";
  const todo = [];
  if (draft) todo.push(["form", "a", `Finish your draft · ${fmt(pd(draft.date))}`, `${draft.job} · ${draft.r.filter(x => x !== null).length} of ${CRITERIA.length} criteria answered`, `<span class="btn xs" data-a="openform" data-id="${draft.id}">Continue</span>`]);
  if (cur && cur.sub < CONFIG.formsPerWeek) todo.push(["truck", "", `${CONFIG.formsPerWeek - cur.sub} more form${CONFIG.formsPerWeek - cur.sub > 1 ? "s" : ""} needed this field week`, `Week ${cur.wk} ends ${fmt(cur.last)} · one form per job you observe`, `<span class="btn xs gh" data-a="newform">Evaluate</span>`]);
  ws.filter(w => w.state === "short").forEach(w => todo.push(["alert", "r", `Week ${w.wk} closed with ${w.sub} of ${CONFIG.formsPerWeek} forms`, "You can still add a late form for a visit that happened", `<span class="btn xs gh" data-a="nav" data-v="visits">Review</span>`]));
  if (nxt) todo.push(["cal", "b", `Week ${nxt.wk} · ${nxt.title}`, `${fmt(nxt.first)} – ${fmt(nxt.last)} · ${nxt.fdays.length} field days`, `<span class="btn xs gh" data-a="nav" data-v="visits">View days</span>`]);
  return `<div class="hd"><div><div class="eb">${fmt(TODAY)}</div><div class="h1">Good morning, <em>${ME.name.split(" ")[0]}</em></div><div class="sub">You mentor <b>${esc(S.pair.name)}</b>. Everything here is about their field visits and your feedback.</div></div></div>
  <div class="hero"><div class="hl"><div class="chips"><span class="chip">${I("truck", 13)}${cur ? "Week " + cur.wk + " · " + cur.title : "Between field weeks"}</span>${tv ? `<span class="chip x">${I("cal", 13)}Program day ${(tv.wk - 1) * 5 + tv.d} of 45</span>` : ""}</div>
    <h2>${heroTitle}</h2><p class="m">${tv && tv.field && !tv.cancel ? `Evaluate ${S.pair.name.split(" ")[0]} on each job you watch them do. ${CONFIG.formsPerWeek} forms are needed across the week. There is no pass or fail.` : "Field days are listed in Field visits. Days in class are run by the instructor."}</p>
    <div class="chips">${tv && tv.field && !tv.cancel ? (draft && draft.date === todayIso ? `<span class="btn" data-a="openform" data-id="${draft.id}">${I("edit")}Continue evaluation</span>` : `<span class="btn" data-a="newform">${I("clip")}Start evaluation</span>`) + `<span class="btn gh" data-a="cancel" data-v="${todayIso}">${I("ban")}Visit didn't happen</span>` : `<span class="btn gh" data-a="nav" data-v="visits">See field visits</span>`}</div></div>
    <div class="hs"><div class="lbl">Forms this field week</div><div class="dial"><svg viewBox="0 0 118 118"><circle cx="59" cy="59" r="50" stroke="rgba(255,255,255,.18)" stroke-width="11" fill="none"/><circle cx="59" cy="59" r="50" stroke="#9fd0b2" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}"/></svg><div class="v"><b>${cur ? cur.sub : "–"}<small style="font-size:14px"> / ${CONFIG.formsPerWeek}</small></b><span>submitted</span></div></div>
    <p>${cur ? (cur.sub >= CONFIG.formsPerWeek ? "Week complete. Extra forms are welcome." : `Due by ${fmt(cur.last)}.`) + (cur.dr ? ` ${cur.dr} draft waiting.` : "") : "No field week in progress."}</p></div></div>
  <div class="kg">
    ${kpi("form", "Forms submitted", `${subs.length}<small> / ${dueSoFar} needed so far</small>`, `${CONFIG.formsPerWeek} per field week. Counts only submitted forms, not drafts.`, "forms")}
    ${kpi("truck", "Field days completed", `${done}<small> / ${pastF.length}</small>`, pastF.length ? `Field days since you paired, up to today. ${pastF.length - done} marked as not happening.` : "No field day since you paired yet.", "visits")}
    ${kpi("star", "Average rating", rated.length ? `${wl.toFixed(1)}<small> / 5${rated.length > 1 ? ` · was ${w3.toFixed(1)}` : ""}</small>` + spark(subs.map(f => avg(f.r))) : `–`, rated.length ? `Mean of rated criteria in Week ${rated[rated.length - 1].wk}${rated.length > 1 ? ` compared with Week ${rated[0].wk}` : ""}. Feedback only, not a pass mark.` : "Shows after your first submitted form.", "insights")}
    ${kpi("check", "Forms on time", subs.length ? `${onTime}<small>%</small>` : "–", `Submitted within ${CONFIG.editDays} day of the visit.`, "forms")}
  </div>
  <div class="g gs"><div class="c"><div class="ct">${I("form")}What needs your attention<span class="r">${todo.length} item${todo.length === 1 ? "" : "s"}</span></div><div class="rows">${todo.length ? todo.map(t => `<div class="row"><div class="ico ${t[1]}">${I(t[0], 16)}</div><div class="rm"><b>${t[2]}</b><span>${t[3]}</span></div>${t[4]}</div>`).join("") : `${emptyState("form", "You're all caught up", "Nothing needs your attention right now.")}`}</div></div>
  ${traineeCard()}</div>
  <div class="c"><div class="ct">${I("truck")}Field weeks<span class="r"><span class="lnk" data-a="nav" data-v="visits">Open field visits →</span></span></div>${weekCards(ws)}${legendWeeks()}</div>`;
}
function spark(v) {
  if (v.length < 2) return "";
  const W = 120, H = 26, p = v.map((x, i) => [2 + i * (W - 4) / (v.length - 1), 3 + (5 - x) / 4 * (H - 6)]);
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="Rating trend across ${v.length} forms"><polyline fill="none" stroke="#2f6b4f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${p.map(q => q.join(",")).join(" ")}"/><circle cx="${p[p.length - 1][0]}" cy="${p[p.length - 1][1]}" r="3.5" fill="#2f6b4f" stroke="#fff" stroke-width="2"/></svg>`;
}
const kpi = (ic, t, v, d, go) => `<div class="k clk" data-a="nav" data-v="${go}"><div class="kt"><span class="ki">${I(ic, 15)}</span>${t}</div><div class="kv">${v}</div><div class="kd">${d}</div></div>`;
function weekCards(ws, sel) {
  return `<div class="wkt">${ws.map(w => `<div class="wk ${sel === w.wk ? "on" : ""} ${w.state === "next" ? "fut" : ""}" data-a="pickwk" data-v="${w.wk}">
    <div style="display:flex;gap:8px;align-items:center"><b>Week ${w.wk}</b>${wkPill(w)}</div><small>${w.title}</small><small>${fmtS(w.first)} – ${fmtS(w.last)} · ${w.fdays.length} field days</small>
    <div class="dots">${Array.from({ length: Math.max(CONFIG.formsPerWeek, w.sub + w.dr) }, (_, i) => `<i class="${i < w.sub ? "d" : i < w.sub + w.dr ? "dr" : ""}"></i>`).join("")}</div>
    <small><b style="font-size:12px">${w.sub}</b> of ${CONFIG.formsPerWeek} forms${w.dr ? ` · ${w.dr} draft` : ""}${w.cancelled ? ` · ${w.cancelled} day${w.cancelled > 1 ? "s" : ""} not held` : ""}</small></div>`).join("")}</div>`;
}
const wkPill = w => w.state === "before" ? `<span class="pill x">Before pairing</span>` : w.state === "done" ? `<span class="pill g">Complete</span>` : w.state === "now" ? `<span class="pill t">This week</span>` : w.state === "short" ? `<span class="pill r">Short</span>` : `<span class="pill x">Upcoming</span>`;
const legendWeeks = () => `<div class="lg"><span><i style="background:var(--deep)"></i>Submitted form</span><span><i style="background:#c9ad6a"></i>Draft</span><span><i style="background:#e4ebe7"></i>Still needed</span></div>`;
function traineeCard() {
  const p = S.pair;
  return `<div class="c"><div class="ct">${I("user")}Your trainee</div><div style="display:flex;gap:12px;align-items:center"><div class="av big tav">${ini(p.name)}</div><div class="rm"><b style="font-size:16px">${esc(p.name)}</b><span>${esc(p.id)} · ${esc(p.cohort)}</span></div></div>
  <div class="rows" style="margin-top:8px"><div class="row"><div class="rm"><span>Instructor</span><b>${esc(p.instructor)}</b></div><span class="btn xs gh" data-a="contact">${I("mail")}Contact</span></div>
  <div class="row"><div class="rm"><span>Paired since</span><b>${p.since}</b></div><span class="lnk" data-a="nav" data-v="trainee">Details →</span></div></div>
  <div class="lock" style="margin-top:8px">${I("lock")}<span>You see field visits and your own feedback only. Lessons, exams and attendance stay with the instructor.</span></div></div>`;
}
function unpairedHome() {
  const first = S.scene === "first";
  return `<div class="hd"><div><div class="eb">${fmt(TODAY)}</div><div class="h1">Welcome${first ? "" : " back"}, <em>${ME.name.split(" ")[0]}</em></div><div class="sub">${first ? "You're signed in as a field mentor." : "Your last trainee has graduated. Your feedback for them is kept under Past trainees."}</div></div></div>
  <div class="hero"><div class="hl"><span class="chip">${I("search", 13)}Step 1 of 1</span><h2>Find the trainee your manager assigned you</h2>
  <p class="m">Your manager gives you the trainee's name and ID. Search for them, check the cohort and instructor, and confirm. You mentor one trainee at a time.</p>
  <div class="chips"><span class="btn" data-a="find">${I("search")}Find my trainee</span><span class="btn gh" data-a="nav" data-v="help">How it works</span></div></div>
  <div class="hs">${illo("find", 84)}<div class="lbl">What you'll do</div><p>1 · Find and confirm your trainee<br>2 · Take them on field visits<br>3 · Evaluate them on ${CONFIG.formsPerWeek} jobs each field week<br>4 · See how they improve</p></div></div>
  ${howTo()}`;
}
const howTo = () => `<div class="howto"><div><i>1</i><b>Find your trainee</b><span>Search by name or ID, or browse state → city → cohort.</span></div><div><i>2</i><b>Field visits</b><span>Your trainee rides with you on the field days shown for each field week.</span></div><div><i>3</i><b>Evaluate each job</b><span>Rate the 8 RIDE criteria after each job you observe. ${CONFIG.formsPerWeek} per field week. No pass or fail.</span></div><div><i>4</i><b>Insights</b><span>See ratings improve week by week and where to focus.</span></div></div>`;

/* ---------- field visits ---------- */
function vVisits() {
  const ws = weekStats(); if (!S.selWk) S.selWk = (ws.find(w => w.state === "now") || ws.find(w => w.state === "next") || ws[ws.length - 1]).wk;
  const w = ws.find(x => x.wk === S.selWk), cw = ws.find(x => x.state === "now") || ws.find(x => x.state === "next");
  return `<div class="hd"><div><div class="h1">Field visits</div><div class="sub">Days ${S.pair.name.split(" ")[0]} spends in the field with you. Pick a week to see each day and its forms.</div></div>
  <div class="r"><span class="btn gh xs ${ws[0].wk === w.wk ? "dis" : ""}" data-a="wkstep" data-v="-1" aria-label="Previous field week">← Previous</span>${cw && cw.wk !== w.wk ? `<span class="btn gh xs" data-a="pickwk" data-v="${cw.wk}">Current week</span>` : ""}<span class="btn gh xs ${ws[ws.length - 1].wk === w.wk ? "dis" : ""}" data-a="wkstep" data-v="1" aria-label="Next field week">Next →</span></div></div>
  ${weekCards(ws, S.selWk)}
  <div class="c"><div class="ct">${I("cal")}Week ${w.wk} · ${w.title} ${wkPill(w)}<span class="r">${w.sub} of ${CONFIG.formsPerWeek} forms submitted</span></div>
  ${w.days.map(dayRow).join("")}
  <div class="lg"><span><i style="background:var(--navy)"></i>Field day (past or today)</span><span><i style="background:#dfe8e2"></i>Upcoming field day</span><span><i style="background:#c9d2cd"></i>Not held / in class</span></div></div>`;
}
function dayRow(x) {
  const cls = `${x.when === "today" ? "today" : ""} ${x.when === "future" ? "fut" : ""} ${!x.field || x.cancel ? "cx" : ""}`;
  let st, act = "";
  if (x.pre) st = `<span class="pill x">Before pairing</span>`; else if (!x.field) st = `<span class="pill x">In class</span>`;
  else if (x.cancel) { st = `<span class="pill x">Not held · ${esc(x.cancel.reason)}</span>`; act = `<span class="btn xs gh" data-a="undocancel" data-v="${x.key}">Undo</span>`; }
  else if (x.when === "future") st = `<span class="pill x">Upcoming</span>`;
  else { st = x.forms.length ? `<span class="pill g">${x.forms.filter(f => f.status === "submitted").length} form${x.forms.length > 1 ? "s" : ""}</span>` : `<span class="pill a">No form yet</span>`;
    act = `<span class="btn xs" data-a="newform" data-v="${x.key}">${I("clip")}Add evaluation</span>${x.forms.length ? "" : `<span class="btn xs gh" data-a="cancel" data-v="${x.key}">Didn't happen</span>`}`; }
  return `<div class="vday ${cls}"><div class="dt"><span>${DN[x.date.getDay()]}</span><b>${x.date.getDate()}</b></div>
  <div class="rm"><b>${x.field ? "Field visit" : esc(x.label)} ${x.when === "today" ? `<span class="pill t">Today</span>` : ""}</b><span>${fmt(x.date)} · Day ${x.d} of week ${x.wk}${x.cancel && x.cancel.note ? " · " + esc(x.cancel.note) : ""}</span>
  ${x.forms.length ? `<div class="fchips">${x.forms.map(f => `<span class="fc ${f.status === "draft" ? "dr" : ""}" data-a="openform" data-id="${f.id}">${f.status === "draft" ? "Draft · " : ""}${esc(f.job)}${f.status === "submitted" ? " · " + avg(f.r).toFixed(1) : ""}</span>`).join("")}</div>` : ""}</div>
  <div class="va">${st}${act}</div></div>`;
}

/* ---------- forms list ---------- */
function vForms() {
  let list = S.forms.slice().sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id);
  if (S.fw !== "all") list = list.filter(f => wkOf(f.date) === +S.fw);
  if (S.fs !== "all") list = list.filter(f => f.status === S.fs);
  const fq = (S.fq || "").trim().toLowerCase(); if (fq) list = list.filter(f => (f.job + " " + f.ref + " " + f.str + " " + f.work).toLowerCase().includes(fq));
  const seg = (k, opts) => `<div class="seg">${opts.map(o => `<span class="${S[k] === o[0] ? "on" : ""}" data-a="filt" data-k="${k}" data-v="${o[0]}">${o[1]}</span>`).join("")}</div>`;
  return `<div class="hd"><div><div class="h1">Evaluations</div><div class="sub">Every form you've written for ${S.pair.name.split(" ")[0]}. Forms are shared with the trainee and the instructor once submitted.</div></div><div class="r"><span class="btn" data-a="newform">${I("clip")}Evaluate trainee</span></div></div>
  <div class="c"><div class="ct" style="gap:10px">${seg("fw", [["all", "All weeks"]].concat(FIELD_WEEKS.map(w => [String(w.wk), "Week " + w.wk])))}${seg("fs", [["all", "All"], ["submitted", "Submitted"], ["draft", "Drafts"]])}<input id="fq2" class="inp" data-in="fq" placeholder="Search job, reference or notes" value="${esc(S.fq)}" aria-label="Search forms" autocomplete="off" style="max-width:240px;padding:6px 12px;font-size:12.5px"><span class="r">${list.length} form${list.length === 1 ? "" : "s"}</span></div>
  <div class="tb h t1"><span>Visit date</span><span>Week</span><span>Job</span><span>Average</span><span>Status</span><span></span></div>
  ${list.length ? list.map(f => { const a = avg(f.r); return `<div class="tb t1 clk" data-a="openform" data-id="${f.id}"><b>${fmtS(pd(f.date))}</b><span>Week ${wkOf(f.date)}</span><div class="rm"><b>${esc(f.job)}${f.safety ? ` <span class="pill r">Safety</span>` : ""}</b><span>${esc(f.ref || "No job reference")}</span></div><span class="sc5 ${f.status === "draft" ? "s0" : sc(a)}">${f.status === "draft" ? "–" : a.toFixed(1)}</span>
  <span>${f.status === "draft" ? `<span class="pill a">Draft</span>` : late(f) ? `<span class="pill x">Late</span>` : `<span class="pill g">Submitted</span>`}</span><span class="lnk">${editable(f) ? "Edit" : "View"}</span></div>`; }).join("") : `<div class="empty es">${illo("form", 80)}<b>No forms match these filters</b><span class="lnk" data-a="clearfilt">Clear filters</span></div>`}
  <div class="lg"><span><i class="s1" style="background:#fbe1df"></i>1 Needs support</span><span><i style="background:#fbecd7"></i>2 Developing</span><span><i style="background:#f3f1df"></i>3 Meets standard</span><span><i style="background:#e6f2ea"></i>4 Strong</span><span><i style="background:#d7ecdf"></i>5 Excellent</span></div>
  <div class="lock" style="margin-top:12px">${I("edit")}<span>You can edit a submitted form until the end of the day after the visit. After that it is locked so the instructor and trainee see a stable record.</span></div></div>`;
}

/* ---------- insights ---------- */
function vInsights() {
  const subs = submitted(), ws = weekStats().filter(w => w.sub);
  if (!subs.length) return `<div class="h1">Insights</div><div class="c">${emptyState("chart", "No insights yet", "Charts appear after your first submitted evaluation.")}</div>`;
  const per = CRITERIA.map((c, i) => avg(subs.map(f => f.r[i]).filter(x => x)));
  const latestWk = ws[ws.length - 1], firstWk = ws[0];
  const lw = CRITERIA.map((c, i) => avg(S.forms.filter(f => f.status === "submitted" && wkOf(f.date) === latestWk.wk).map(f => f.r[i])));
  const fw = CRITERIA.map((c, i) => avg(S.forms.filter(f => f.status === "submitted" && wkOf(f.date) === firstWk.wk).map(f => f.r[i])));
  const order = CRITERIA.map((c, i) => i).filter(i => lw[i]).sort((a, b) => lw[b] - lw[a]);
  const flags = subs.filter(f => f.safety).length;
  const gain = latestWk.avg - firstWk.avg;
  /* trend chart */
  const W = 640, H = 150, pl = 28, pr = 84, pt = 10, pb = 26, Y = v => pt + (5 - v) * (H - pt - pb) / 4;
  const pts = subs.map((f, i) => [pl + (subs.length === 1 ? 0 : i * (W - pl - pr) / (subs.length - 1)), Y(avg(f.r))]);
  const grid = [1, 2, 3, 4, 5].map(v => `<line x1="${pl}" x2="${W - pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v === 3 ? "#9fb8a8" : "#e8efeb"}" ${v === 3 ? 'stroke-dasharray="4 4"' : ""}/><text x="${pl - 8}" y="${Y(v) + 4}" font-size="10" fill="#7b8a82" text-anchor="end">${v}</text>`).join("") + `<text x="${W - pr + 6}" y="${Y(3) + 4}" font-size="10" font-weight="700" fill="#5c6d64">Meets standard</text>`;
  const wkBands = []; let prev = 0; subs.forEach((f, i) => { const w = wkOf(f.date); if (w !== prev) { if (prev) wkBands.push(`<line x1="${(pts[i - 1][0] + pts[i][0]) / 2}" x2="${(pts[i - 1][0] + pts[i][0]) / 2}" y1="${pt}" y2="${H - pb}" stroke="#e1e9e4" stroke-dasharray="2 4"/>`); wkBands.push(`<text x="${pts[i][0]}" y="${H - 6}" font-size="10" font-weight="700" fill="#5c6d64" text-anchor="middle">Wk ${w}</text>`); prev = w; } });
  const lp = pts[pts.length - 1], line = pts.map(p => p.join(",")).join(" ");
  const chart = `<svg class="trend" viewBox="0 0 ${W} ${H}" role="img" aria-label="Average rating per submitted form, from ${avg(subs[0].r).toFixed(1)} to ${avg(subs[subs.length - 1].r).toFixed(1)}">${grid}${wkBands.join("")}<polygon points="${pl},${Y(1)} ${line} ${lp[0]},${Y(1)}" fill="#2f6b4f" opacity=".07"/><polyline fill="none" stroke="#2f6b4f" stroke-width="2" stroke-linejoin="round" points="${line}"/>${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${subs[i].safety ? "#c0453f" : "#2f6b4f"}" stroke="#fff" stroke-width="2"><title>${fmtS(pd(subs[i].date))} · ${subs[i].job} · ${avg(subs[i].r).toFixed(1)}${subs[i].safety ? " · safety concern" : ""}</title></circle>`).join("")}<text x="${lp[0]}" y="${lp[1] - 10}" font-size="11" font-weight="800" fill="#17372a" text-anchor="middle">${avg(subs[subs.length - 1].r).toFixed(1)}</text></svg>`;
  const heat = `<div class="heat" style="grid-template-columns:minmax(120px,1.4fr) ${ws.map(() => "minmax(56px,1fr)").join(" ")}"><span></span>${ws.map(w => `<span class="hh">Week ${w.wk}</span>`).join("")}
  ${CRITERIA.map((c, i) => `<span class="nm" title="${c[1]}">${SHORT[i]}</span>${ws.map(w => { const v = avg(S.forms.filter(f => f.status === "submitted" && wkOf(f.date) === w.wk).map(f => f.r[i])); return `<span class="hc ${sc(v)}">${v ? v.toFixed(1) : "–"}</span>`; }).join("")}`).join("")}</div>`;
  return `<div class="hd"><div><div class="h1">Insights</div><div class="sub">How ${S.pair.name.split(" ")[0]} is developing in the field, from your forms only. Ratings are feedback, not a pass or fail.</div></div></div>
  <div class="kg">${kpi("star", "Latest field week", `${latestWk.avg.toFixed(1)}<small> / 5</small>`, `Average of rated criteria in Week ${latestWk.wk}.`, "insights")}
  ${kpi("chart", "Change since Week " + firstWk.wk, `${gain >= 0 ? "+" : ""}${gain.toFixed(1)}`, `From ${firstWk.avg.toFixed(1)} to ${latestWk.avg.toFixed(1)}.`, "insights")}
  ${kpi("form", "Jobs observed", `${subs.length}`, `Submitted forms across ${ws.length} field week${ws.length > 1 ? "s" : ""}.`, "forms")}
  ${kpi("alert", "Safety concerns raised", `${flags}`, "Forms where you flagged a safety concern. The instructor is told straight away.", "forms")}</div>
  <div class="g gs"><div class="c"><div class="ct">${I("chart")}Average rating per form<span class="r">Each dot is one job · red = safety concern</span></div>${chart}</div>${mixCard(subs)}</div>
  <div class="g g2"><div class="c"><div class="ct">${I("star")}Strongest now<span class="r">Week ${latestWk.wk}</span></div>${order.slice(0, 3).map(i => hb(i, lw[i], fw[i])).join("")}
  <div class="ct" style="margin-top:14px">${I("alert")}Focus next<span class="r">Lowest in Week ${latestWk.wk}</span></div>${order.slice(-3).reverse().map(i => hb(i, lw[i], fw[i], true)).join("")}
  <div class="lg"><span>Bar = rating out of 5</span><span>▲/▼ = change since Week ${firstWk.wk}</span></div></div>
  <div class="c"><div class="ct">${I("form")}Criteria by field week<span class="r">Average rating</span></div>${heat}
  <div class="lg"><span><i style="background:#fbe1df"></i>1–1.4</span><span><i style="background:#fbecd7"></i>1.5–2.4</span><span><i style="background:#f3f1df"></i>2.5–3.4</span><span><i style="background:#e6f2ea"></i>3.5–4.4</span><span><i style="background:#d7ecdf"></i>4.5–5</span><span><i style="background:#eef1ef"></i>Not observed</span></div></div></div>
  <div class="g g2"><div class="c"><div class="ct">${I("star")}All criteria · all evaluations</div>${CRITERIA.map((c, i) => hb(i, per[i], 0, per[i] < 3)).join("")}</div>${jobCard(subs)}</div>`;
}
function mixCard(subs) {
  const n = [0, 0, 0, 0, 0, 0]; subs.forEach(f => f.r.forEach(x => { if (x) n[x]++; }));
  const tot = n.reduce((p, c) => p + c, 0) || 1, cls = ["", "#e3a29d", "#e2b877", "#cbc47a", "#86bb9c", "#2f6b4f"];
  const parts = [1, 2, 3, 4, 5].filter(k => n[k]).map(k => `<i style="width:${n[k] / tot * 100}%;background:${cls[k]}" title="${k} · ${SCALE[k]}: ${n[k]} ratings"></i>`).join("");
  const strong = n[4] + n[5];
  return `<div class="c"><div class="ct">${I("star")}Rating mix<span class="r">${tot} ratings</span></div><div class="kv">${Math.round(strong / tot * 100)}<small>% rated Strong or Excellent</small></div>
  <div class="stack">${parts}</div><div class="lg" style="margin-top:12px">${[1, 2, 3, 4, 5].map(k => `<span><i style="background:${cls[k]}"></i>${k} ${SCALE[k]} · ${n[k]}</span>`).join("")}</div></div>`;
}
function jobCard(subs) {
  const m = {}; subs.forEach(f => (m[f.job] = m[f.job] || []).push(avg(f.r)));
  const rows = Object.entries(m).map(([j, a]) => [j, a.length, a.reduce((p, c) => p + c, 0) / a.length]).sort((a, b) => b[1] - a[1]);
  return `<div class="c"><div class="ct">${I("truck")}Average by job type<span class="r">Number of jobs observed</span></div>${rows.map(r => `<div class="hb"><span>${esc(r[0])} <small class="m" style="font-weight:800">· ${r[1]}</small></span><div class="bar"><i style="width:${r[2] / 5 * 100}%"></i></div><b>${r[2].toFixed(1)}</b></div>`).join("")}</div>`;
}
function hb(i, v, was, low) {
  const d = was ? v - was : 0;
  return `<div class="hb ${low ? "low" : ""}"><span title="${CRITERIA[i][1]}">${CRITERIA[i][0]}${was ? ` <small class="m" style="font-weight:800">${d >= 0 ? "▲" : "▼"} ${Math.abs(d).toFixed(1)}</small>` : ""}</span><div class="bar"><i style="width:${v / 5 * 100}%"></i></div><b>${v ? v.toFixed(1) : "–"}</b></div>`;
}

/* ---------- my trainee ---------- */
function vTrainee() {
  const p = S.pair, ws = weekStats();
  return `<div class="hd"><div><div class="h1">My trainee</div><div class="sub">One mentor, one trainee. Pairing ends automatically when the trainee graduates or leaves the program.</div></div></div>
  ${timeline(ws)}
  <div class="g gs"><div class="c"><div style="display:flex;gap:14px;align-items:center"><div class="av big tav">${ini(p.name)}</div><div class="rm"><b style="font-size:18px">${esc(p.name)}</b><span>${esc(p.id)}${p.id.startsWith("TMP") ? " · temporary ID until the company account is linked" : ""}</span></div><span class="pill g">Paired</span></div>
  <div class="rows" style="margin-top:12px">
  ${[["Cohort", p.cohort], ["Location", p.cohort.split(" · ")[0] + " Training Center"], ["Program", "Reimagined New Hire Training · 9 weeks"], ["Field weeks", ws.map(w => "Week " + w.wk).join(", ")], ["Graduation", fmt(ws[ws.length - 1].last)], ["Paired since", p.since + " · confirmed by you"]].map(r => `<div class="row"><div class="rm"><span>${r[0]}</span><b>${esc(r[1])}</b></div></div>`).join("")}</div></div>
  <div class="g" style="align-content:start"><div class="c"><div class="ct">${I("user")}Instructor</div><div class="row" style="border:none;padding:0"><div class="av">${ini(p.instructor)}</div><div class="rm"><b>${esc(p.instructor)}</b><span>Runs class days, checkpoints and coaching</span></div></div><div style="margin-top:10px"><span class="btn gh xs" data-a="contact">${I("mail")}Email instructor</span></div></div>
  <div class="c"><div class="ct">${I("lock")}What you can see</div><div class="rows sm">
  ${[["Field visit days and your feedback", 1], ["Program week and graduation date", 1], ["Lessons and self-paced progress", 0], ["Exam and checkpoint scores", 0], ["Attendance and coaching notes", 0], ["Trainee's field-week survey answers", 0]].map(r => `<div class="row"><span class="ico ${r[1] ? "" : "x"}" style="width:26px;height:26px">${I(r[1] ? "check" : "lock", 13)}</span><div class="rm"><b style="font-size:13px;font-weight:600">${r[0]}</b></div></div>`).join("")}</div></div>
  <div class="c"><div class="ct">${I("swap")}Wrong trainee?</div><p class="sm m">If you picked the wrong person, or your manager reassigned you, end this pairing. Forms you already submitted stay with the trainee.</p><div style="margin-top:10px"><span class="btn dng xs" data-a="unpair">End pairing</span></div></div></div></div>`;
}

/* ---------- support ---------- */
function vResources() {
  return `<div class="hd"><div><div class="h1">Resources</div><div class="sub">Guides for field mentors. These open in SharePoint.</div></div></div>
  <div class="c"><div class="rows">${RESOURCES.map(r => `<div class="row clk" data-a="res" data-v="${esc(r[0])}"><div class="ico">${I(r[1] === "video" ? "eye" : "book", 16)}</div><div class="rm"><b>${r[0]}</b><span>${r[2]}</span></div><span class="pill x">${r[1]}</span>${I("link", 15)}</div>`).join("")}</div></div>`;
}
function vHistory() {
  const h = S.history;
  if (!h.length) return `<div class="hd"><div><div class="h1">Past trainees</div><div class="sub">Trainees you mentored before. Read-only.</div></div></div><div class="c">${emptyState("grad", "No past trainees yet", "They appear here after graduation.")}</div>`;
  const tf = h.reduce((p, x) => p + x.forms, 0), gain = h.reduce((p, x) => p + (x.avgLast - x.avgFirst), 0) / h.length;
  const fd = h.reduce((p, x) => p + x.fieldDays, 0), ot = Math.round(h.reduce((p, x) => p + x.onTime * x.forms, 0) / tf);
  const cols = "grid-template-columns:minmax(0,1.5fr) 110px 70px 90px 80px 70px 150px 70px";
  return `<div class="hd"><div><div class="h1">Past trainees</div><div class="sub">Trainees you mentored before. Read-only summaries of your own feedback.</div></div></div>
  <div class="kg">${kpi("user", "Trainees mentored", `${h.length}`, "Pairings that ended at graduation.", "history")}
  ${kpi("form", "Forms submitted", `${tf}<small> · ${(tf / h.length).toFixed(1)} per trainee</small>`, `Across ${fd} field days with your trainees.`, "history")}
  ${kpi("chart", "Average improvement", `${gain >= 0 ? "+" : ""}${gain.toFixed(1)}<small> / 5</small>`, "Change from first to last field week rating, averaged across trainees.", "history")}
  ${kpi("check", "Forms on time", `${ot}<small>%</small>`, `Submitted within ${CONFIG.editDays} day of the visit, all past trainees.`, "history")}</div>
  <div class="c"><div class="ct">${I("chart")}Rating growth per trainee<span class="r">First → last field week, out of 5</span></div>${growth(h)}</div>
  <div class="c"><div class="ct">${I("hist")}Trainee summaries<span class="r">${h.length} trainee${h.length === 1 ? "" : "s"}</span></div>
  <div class="tb h t2" style="${cols}"><span>Trainee</span><span>Graduated</span><span>Forms</span><span>Field days</span><span>On time</span><span>Safety</span><span>Rating first → last</span><span>Change</span></div>
  ${h.map(x => { const d = x.avgLast - x.avgFirst; return `<div class="tb t2" style="${cols};align-items:start"><div style="display:flex;gap:9px;align-items:flex-start"><div class="av tav" style="width:28px;height:28px;font-size:10.5px">${ini(x.name)}</div><div class="rm"><b>${esc(x.name)}</b><span>${esc(x.cohort)} · paired ${x.paired}</span>
  <div class="fchips"><span class="fc" title="Highest rated criterion in the last field week">Strongest · ${esc(x.strong)}</span><span class="fc dr" title="Lowest rated criterion in the last field week">Focus · ${esc(x.focus)}</span></div></div></div>
  <span>${x.grad}</span><span>${x.forms}</span><span>${x.fieldDays}${x.notHeld ? `<small class="m"> · ${x.notHeld} not held</small>` : ""}</span><span>${x.onTime}%</span>
  <span>${x.safety ? `<span class="pill r">${x.safety}</span>` : `<span class="pill x">0</span>`}</span>
  <span><span class="sc5 ${sc(x.avgFirst)}">${x.avgFirst.toFixed(1)}</span> → <span class="sc5 ${sc(x.avgLast)}">${x.avgLast.toFixed(1)}</span></span><b style="color:${d >= 0 ? "var(--deep)" : "#a3342f"}">${d >= 0 ? "▲" : "▼"} ${Math.abs(d).toFixed(1)}</b></div>`; }).join("")}
  <div class="lg"><span>Field days = days out with you · Safety = forms with a safety concern raised · Change = last field week rating minus first</span></div></div>`;
}
function growth(h) {
  const L = 130, R = 40, W = 700, rowH = 34, H = h.length * rowH + 24, X = v => L + (v - 1) / 4 * (W - L - R);
  const grid = [1, 2, 3, 4, 5].map(v => `<line x1="${X(v)}" x2="${X(v)}" y1="0" y2="${H - 22}" stroke="${v === 3 ? "#9fb8a8" : "#e8efeb"}" ${v === 3 ? 'stroke-dasharray="4 4"' : ""}/><text x="${X(v)}" y="${H - 6}" font-size="10" fill="#7b8a82" text-anchor="middle">${v}</text>`).join("");
  const rows = h.map((x, i) => { const y = i * rowH + 17; return `<text x="0" y="${y + 4}" font-size="12" font-weight="700" fill="#17372a">${esc(x.name)}</text><line x1="${X(x.avgFirst)}" x2="${X(x.avgLast)}" y1="${y}" y2="${y}" stroke="#9fd0b2" stroke-width="3" stroke-linecap="round"/><circle cx="${X(x.avgFirst)}" cy="${y}" r="5" fill="#fff" stroke="#2f6b4f" stroke-width="2"><title>${esc(x.name)} · first field week ${x.avgFirst.toFixed(1)}</title></circle><circle cx="${X(x.avgLast)}" cy="${y}" r="5" fill="#2f6b4f" stroke="#fff" stroke-width="2"><title>${esc(x.name)} · last field week ${x.avgLast.toFixed(1)}</title></circle><text x="${X(x.avgLast) + 12}" y="${y + 4}" font-size="11" font-weight="800" fill="#17372a">${x.avgLast.toFixed(1)}</text>`; }).join("");
  return `<svg class="growth" viewBox="0 0 ${W} ${H}" role="img" aria-label="First and last field week rating per past trainee">${grid}${rows}</svg><div class="lg"><span><i style="background:#fff;border:2px solid var(--deep)"></i>First field week</span><span><i style="background:var(--deep)"></i>Last field week</span></div>`;
}
function timeline(ws) {
  const first = ws[0], tv = visits().find(x => x.when === "today"), pos = tv ? ((tv.wk - 1) * 5 + tv.d - 0.5) / 45 * 100 : 0;
  const fw = new Map(ws.map(w => [w.wk, w]));
  const cells = Array.from({ length: 9 }, (_, i) => { const w = fw.get(i + 1); return `<div class="tl ${w ? "f " + w.state : ""}" title="Week ${i + 1}${w ? " · " + w.title : ""}"><b>${i + 1}</b>${w ? `<span>${w.state === "now" ? "Now" : "Field"}</span>` : ""}</div>`; }).join("");
  return `<div class="c"><div class="ct">${I("cal")}9-week program<span class="r">Field weeks are highlighted · you are in week ${tv ? tv.wk : "–"}</span></div><div class="tlw"><div class="tlg">${cells}</div></div>
  <div class="lg"><span><i style="background:var(--deep)"></i>Field week, complete</span><span><i style="background:#9fd0b2"></i>Field week, this week</span><span><i style="background:#fff;border:1px dashed #9fb8a8"></i>Field week, upcoming</span><span><i style="background:#eef1ef"></i>In class</span></div></div>`;
}
function vHelp() {
  const q = [["How do I know who to mentor?", "Your manager tells you the trainee's name and ID. Search for them in Find my trainee."],
    ["Can I mentor more than one trainee?", "One at a time. When your trainee graduates, you can pair with the next one."],
    ["How many forms do I fill in?", `One for each job you observe, with ${CONFIG.formsPerWeek} needed per field week. Extra forms are welcome.`],
    ["Is there a pass or fail?", "No. Ratings and notes are feedback to help the trainee improve."],
    ["What if a visit doesn't happen?", "Mark the day as Didn't happen with a reason. The instructor is told."],
    ["What if I see a safety problem?", "Tick Safety concern on the form and describe it. The instructor is told straight away."],
    ["Who sees my forms?", "The trainee, their instructor and the program team, once you submit."],
    ["My trainee has a temporary ID", "That's normal for new hires. Their ID changes to the company ID once linked; your forms stay attached."]];
  return `<div class="hd"><div><div class="h1">Help</div><div class="sub">How mentoring works in Fiber Academy.</div></div></div>${howTo()}
  <div class="c"><div class="rows">${q.map(x => `<div class="row" style="align-items:flex-start"><div class="ico">${I("help", 16)}</div><div class="rm"><b>${x[0]}</b><span style="font-weight:500">${x[1]}</span></div></div>`).join("")}</div></div>`;
}

/* ---------- find trainee (first sign-in & re-pairing) ---------- */
function vFind() {
  const f = S.find, all = DIRECTORY.flatMap(c => c.trainees.map(t => ({ name: t[0], id: t[1], mentor: t[2], c })));
  let list = [];
  if (f.tab === "search") { const q = f.q.trim().toLowerCase(); if (q.length >= 2) list = all.filter(t => t.name.toLowerCase().includes(q) || t.id.toLowerCase().includes(q)); }
  else if (f.co) list = all.filter(t => t.c.cid === f.co);
  const states = [...new Set(DIRECTORY.map(d => d.state))], cities = [...new Set(DIRECTORY.filter(d => d.state === f.st).map(d => d.city))], cos = DIRECTORY.filter(d => d.state === f.st && d.city === f.ci);
  const sel = f.sel && all.find(t => t.id === f.sel);
  const step = sel ? 2 : 1;
  return `<div class="lgp"><div class="lgs">${illo("find", 84)}<div class="t">Become a trainee's field mentor</div>
  <div><b>1 · Your manager assigns you</b><span>You'll get the trainee's name and ID.</span></div><div><b>2 · Find them here</b><span>Search by name or ID, or browse by location.</span></div><div><b>3 · Confirm</b><span>Check the cohort and instructor, then confirm. One trainee at a time.</span></div>
  <div><b>Not listed?</b><span>New hires may still be joining. Ask the instructor, or try again later.</span></div>
  ${S.pair || S.scene !== "first" ? `<span class="btn gh xs" data-a="closefind" style="align-self:flex-start">Back to portal</span>` : ""}</div>
  <div class="lgm"><div class="lgc"><div class="steps"><span class="${step === 1 ? "on" : "dn"}">1 · Find</span><span class="${step === 2 ? "on" : ""}">2 · Confirm</span></div>
  ${step === 1 ? `<div class="h2">Find your trainee</div><div class="seg"><span class="${f.tab === "search" ? "on" : ""}" data-a="ftab" data-v="search">Search name or ID</span><span class="${f.tab === "browse" ? "on" : ""}" data-a="ftab" data-v="browse">Browse by location</span></div>
  ${f.tab === "search" ? `<div class="fld"><label for="fq">Trainee name or ID</label><input id="fq" class="inp" data-in="q" placeholder="e.g. Dane Johnson, dj7731 or TMP-DAL-00591" value="${esc(f.q)}" autocomplete="off"></div>${f.q.trim().length === 1 ? `<span class="m sm">Type at least 2 characters.</span>` : ""}`
  : `<div class="g g3" style="gap:8px"><div class="fld"><label>State</label><select data-sel="st"><option value="">Select</option>${states.map(s => `<option ${s === f.st ? "selected" : ""}>${s}</option>`).join("")}</select></div>
  <div class="fld"><label>City</label><select data-sel="ci" ${f.st ? "" : "disabled"}><option value="">Select</option>${cities.map(s => `<option ${s === f.ci ? "selected" : ""}>${s}</option>`).join("")}</select></div>
  <div class="fld"><label>Cohort</label><select data-sel="co" ${f.ci ? "" : "disabled"}><option value="">Select</option>${cos.map(c => `<option value="${c.cid}" ${c.cid === f.co ? "selected" : ""}>${c.cohort}</option>`).join("")}</select></div></div>`}
  <div id="fres">${resList(list)}</div>`
  : `<div class="h2">Is this the trainee your manager assigned?</div><div class="c" style="padding:14px 16px"><div style="display:flex;gap:12px;align-items:center"><div class="av big tav">${ini(sel.name)}</div><div class="rm"><b style="font-size:16px">${esc(sel.name)}</b><span>${esc(sel.id)}</span></div></div>
  <div class="rows sm" style="margin-top:8px"><div class="row"><div class="rm"><span>Cohort</span><b>${esc(sel.c.cohort)}</b></div></div><div class="row"><div class="rm"><span>Instructor</span><b>${esc(sel.c.instructor)}</b></div></div><div class="row"><div class="rm"><span>Program started</span><b>${fmt(sel.c.start)}</b></div></div></div></div>
  <label style="display:flex;gap:10px;align-items:flex-start;font-weight:600;font-size:13px;cursor:pointer"><input type="checkbox" data-a="fok" ${f.ok ? "checked" : ""} style="margin-top:3px;accent-color:var(--deep)"> My manager assigned me ${esc(sel.name.split(" ")[0])}. I'll be their field mentor.</label>
  <div class="m sm">${esc(sel.c.instructor)} is told you've paired. Admin can remove a pairing if it's wrong.</div>
  <div style="display:flex;gap:8px"><span class="btn gh" data-a="fback">Back</span><span class="btn ${f.ok ? "" : "dis"}" data-a="fconfirm" style="margin-left:auto">${I("check")}Confirm pairing</span></div>`}
  </div></div></div>`;
}
function resList(list) {
  const f = S.find;
  if (f.tab === "search" && f.q.trim().length < 2) return `<div class="m sm">Results show here.</div>`;
  if (f.tab === "browse" && !f.co) return `<div class="m sm">Choose a state, city and cohort.</div>`;
  if (!list.length) return `<div class="notice x">${I("search")}No trainee found. Check the spelling or ID, or ask the instructor.</div>`;
  return `<div class="res">${list.slice(0, 8).map(t => { const taken = t.mentor; return `<div class="row ${taken ? "" : "clk"}" ${taken ? "" : `data-a="fpick" data-v="${t.id}"`} style="${taken ? "opacity:.6" : ""}"><div class="av tav" style="width:30px;height:30px;font-size:11px">${ini(t.name)}</div><div class="rm"><b>${esc(t.name)}</b><span>${esc(t.id)} · ${esc(t.c.cohort)} · ${esc(t.c.instructor)}</span></div>${taken ? `<span class="pill x" title="One mentor per trainee">Has a mentor</span>` : `<span class="btn xs gh">Select</span>`}</div>`; }).join("")}</div>
  ${list.some(t => t.mentor) ? `<div class="m sm" style="margin-top:6px">"Has a mentor" means another mentor already confirmed this trainee. If that's wrong, contact the instructor.</div>` : ""}`;
}

/* ---------- modals ---------- */
function formModal() {
  const m = S.modal, f = m.f, ro = m.ro;
  const v = visits().filter(x => x.field && x.when !== "future" && !x.cancel);
  const rated = f.r.filter(x => x !== null).length;
  const rate = (i) => `<div class="rate">${[1, 2, 3, 4, 5].map(n => `<span class="${f.r[i] === n ? "on" : ""}" ${ro ? "" : `data-a="rate" data-i="${i}" data-v="${n}"`} title="${SCALE[n]}">${n}</span>`).join("")}<span class="na ${f.r[i] === 0 ? "on" : ""}" ${ro ? "" : `data-a="rate" data-i="${i}" data-v="0"`} title="Not part of this job">Not seen</span></div>`;
  return `<div class="ovl" data-a="ovl"><div class="modal wide" data-stop="1"><div class="mh"><div class="av tav">${ini(S.pair.name)}</div><div><h3>${ro ? "Evaluation" : f.status === "draft" && m.existing ? "Continue evaluation" : m.existing ? "Edit evaluation" : "Evaluate " + S.pair.name.split(" ")[0]}</h3><p>${esc(S.pair.name)} · ${esc(S.pair.cohort)}${ro ? " · locked" : ""}</p></div>${rated ? `<span class="liveavg ${sc(avg(f.r))}" title="Average of rated criteria so far">${avg(f.r).toFixed(1)}<small> avg</small></span>` : ""}<span class="ib x" data-a="close">${I("x")}</span></div>
  <div class="mb">${ro ? `<div class="notice x">${I("lock")}Submitted ${fmt(pd(f.subOn || f.date))}. Locked after the edit window.</div>` : ""}
  <div class="g g3" style="gap:10px"><div class="fld"><label>Visit date</label><select data-f="date" ${ro ? "disabled" : ""}>${v.map(x => `<option value="${x.key}" ${x.key === f.date ? "selected" : ""}>${fmt(x.date)} · Wk ${x.wk}</option>`).join("")}</select></div>
  <div class="fld"><label>Type of job</label><select data-f="job" ${ro ? "disabled" : ""}>${JOB_TYPES.map(j => `<option ${j === f.job ? "selected" : ""}>${j}</option>`).join("")}</select></div>
  <div class="fld"><label>Job reference (optional)</label><input class="inp" data-f="ref" value="${esc(f.ref)}" placeholder="e.g. WO-63120" ${ro ? "disabled" : ""}></div></div>
  <div><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px"><div class="lbl" style="margin:0">Rate what you saw · ${rated} of ${CRITERIA.length} answered</div>${!ro && f.r.slice(1).some(x => x === null) ? `<span class="lnk" data-a="restna" style="margin-left:auto">Mark unanswered as Not seen</span>` : ""}</div><div class="bar" style="margin-bottom:8px"><i style="width:${rated / CRITERIA.length * 100}%"></i></div><div class="scale">${SCALE.slice(1).map((s, i) => `<span><i>${i + 1}</i>${s}</span>`).join("")}<span><i>–</i>Not seen on this job</span></div></div>
  <div>${CRITERIA.map((c, i) => `<div class="crit ${!ro && f.r[i] === null ? "need" : ""}"><div><b>${c[0]}${i === 0 ? ` <small class="m">· required</small>` : ""}</b><span>${c[1]}</span>${f.r[i] !== null ? `<em class="rl">${f.r[i] ? f.r[i] + " · " + SCALE[f.r[i]] : "Not seen on this job"}</em>` : ""}</div>${rate(i)}</div>`).join("")}</div>
  <div class="g g2" style="gap:10px"><div class="fld"><label>What went well</label><textarea class="ta" data-f="str" ${ro ? "disabled" : ""} placeholder="One or two things to keep doing">${esc(f.str)}</textarea></div>
  <div class="fld"><label>What to work on next</label><textarea class="ta" data-f="work" ${ro ? "disabled" : ""} placeholder="The most useful next step">${esc(f.work)}</textarea></div></div>
  <label style="display:flex;gap:10px;align-items:center;font-weight:700;font-size:13px;color:#a3342f;cursor:pointer"><input type="checkbox" data-a="safety" ${f.safety ? "checked" : ""} ${ro ? "disabled" : ""} style="accent-color:#c0453f"> I saw a safety concern on this job</label>
  ${f.safety ? `<div class="fld"><label>Describe the safety concern</label><textarea class="ta" data-f="safetyNote" ${ro ? "disabled" : ""} placeholder="What happened and what you did">${esc(f.safetyNote)}</textarea><span class="m sm">The instructor is told as soon as you submit.</span></div>` : ""}
  <div class="err" id="ferr">${m.err || ""}</div></div>
  <div class="mf">${m.guard ? `<span class="l" style="color:#7a4e0f">You have unsaved changes.</span><span class="btn gh" data-a="keepedit">Keep editing</span><span class="btn dng" data-a="discard">Discard changes</span></div></div></div>` : `<span class="l">${ro ? "" : "Your ratings are shared with the trainee and instructor when submitted. Feedback only, no pass or fail."}</span>
  ${ro ? `<span class="btn gh" data-a="close">Close</span>` : `${m.existing && f.status === "draft" ? `<span class="btn dng" data-a="deldraft">Delete draft</span>` : ""}${f.status === "draft" ? `<span class="btn gh" data-a="savedraft">Save draft</span>` : ""}<span class="btn" data-a="submitform">${I("check")}${f.status === "submitted" ? "Save changes" : "Submit evaluation"}</span>`}</div></div></div>`}`;
}
function cancelModal() {
  const m = S.modal;
  return `<div class="ovl" data-a="ovl"><div class="modal" data-stop="1"><div class="mh"><div class="ico a">${I("ban")}</div><div><h3>Visit didn't happen</h3><p>${fmt(pd(m.date))}</p></div><span class="ib x" data-a="close">${I("x")}</span></div>
  <div class="mb"><div class="fld"><label>Reason</label><select data-c="reason">${CANCEL_REASONS.map(r => `<option ${r === m.reason ? "selected" : ""}>${r}</option>`).join("")}</select></div>
  <div class="fld"><label>Note ${m.reason === "Other" ? "(required)" : "(optional)"}</label><textarea class="ta" data-c="note" placeholder="Anything the instructor should know">${esc(m.note)}</textarea></div>
  <div class="m sm">${esc(S.pair.instructor)} is told. This day won't count towards the forms needed, but the weekly number stays at ${CONFIG.formsPerWeek}; add extra forms on other days if you can.</div><div class="err">${m.err || ""}</div></div>
  <div class="mf"><span class="btn gh" data-a="close">Cancel</span><span class="btn" data-a="savecancel">Mark as not held</span></div></div></div>`;
}
function confirmModal() {
  const m = S.modal;
  return `<div class="ovl" data-a="ovl"><div class="modal" data-stop="1"><div class="mh"><div class="ico ${m.tone || ""}">${I(m.icon || "help")}</div><div><h3>${m.title}</h3></div><span class="ib x" data-a="close">${I("x")}</span></div>
  <div class="mb"><p class="sm">${m.body}</p>${m.select ? `<div class="fld"><label>Reason</label><select data-c="reason">${m.select.map(r => `<option>${r}</option>`).join("")}</select></div>` : ""}</div>
  <div class="mf"><span class="btn gh" data-a="close">Back</span><span class="btn ${m.tone === "r" ? "dng" : ""}" data-a="confirmok">${m.ok}</span></div></div></div>`;
}
function notesModal() {
  const d = [["D-03 · Mentor approval", "This prototype opens Mentor straight away after sign-in. The instructor is told of each pairing and Admin can remove it. Confirm with the client."],
    ["D-04 · How mentors find trainees", "Both are offered: search by name or ID, and browse state → city → cohort."],
    ["D-05 · Forms needed", `Set to ${CONFIG.formsPerWeek} per field week (Admin setting). Confirm per week vs per visit.`],
    ["Edit window", `Submitted forms can be edited until the end of the day after the visit (${CONFIG.editDays} day, Admin setting).`],
    ["Trainee survey", "The trainee fills in one survey per field week about their experience. Mentors do not see the answers."],
    ["Field days", "Weeks 3, 6, 8 and 9 field days follow the 9-week plan. Days in class are not mentor days."]];
  return `<div class="ovl" data-a="ovl"><div class="modal wide" data-stop="1"><div class="mh"><div class="ico">${I("help")}</div><div><h3>Prototype notes</h3><p>Rules used in this prototype and open decisions from the PRD</p></div><span class="ib x" data-a="close">${I("x")}</span></div>
  <div class="mb">${d.map(x => `<div class="dec"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div><div class="mf"><span class="btn" data-a="close">Close</span></div></div></div>`;
}

/* ---------- render ---------- */
const VIEWS = { home: vHome, visits: vVisits, forms: vForms, insights: vInsights, trainee: vTrainee, resources: vResources, history: vHistory, help: vHelp };
function render(keepScroll) {
  const sc = document.getElementById("sc"), top = sc ? sc.scrollTop : 0, mbx = document.querySelector(".mb"), mtop = mbx ? mbx.scrollTop : 0;
  const ae = document.activeElement, aid = ae && ae.id, sel = aid && ae.selectionStart != null ? [ae.selectionStart, ae.selectionEnd] : null;
  const pbar = `<div class="pbar"><span class="tag">PROTOTYPE</span><b>Mentor</b><span>Demo date ${fmt(TODAY)}</span>
  ${[["paired", "Paired · Week 8"], ["first", "First sign-in"], ["between", "Between trainees"]].map(s => `<span class="pb ${S.scene === s[0] ? "on" : ""}" data-a="scene" data-v="${s[0]}">${s[1]}</span>`).join("")}<span class="pb" data-a="notes">Notes & open decisions</span></div>`;
  let v = S.view;
  if (!S.pair && ["visits", "forms", "insights", "trainee"].includes(v)) v = S.view = "home";
  const body = S.view === "find" ? vFind() : shell(VIEWS[v]());
  const mod = !S.modal ? "" : S.modal.type === "form" ? formModal() : S.modal.type === "cancel" ? cancelModal() : S.modal.type === "notes" ? notesModal() : confirmModal();
  document.getElementById("root").innerHTML = body + mod + pbar + `<div class="toasts" id="toasts"></div>`;
  const n = document.getElementById("sc"); if (n && keepScroll) n.scrollTop = top;
  const mb2 = document.querySelector(".mb"); if (mb2 && keepScroll) mb2.scrollTop = mtop;
  const root = document.getElementById("root");
  root.querySelectorAll("[data-a]").forEach(el => { if (!/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && !el.classList.contains("ovl")) { el.setAttribute("role", "button"); el.tabIndex = el.classList.contains("dis") ? -1 : 0; if (el.classList.contains("dis")) el.setAttribute("aria-disabled", "true"); } });
  root.querySelectorAll(".ib").forEach(el => el.setAttribute("aria-label", el.title || "Close"));
  root.querySelectorAll(".nl.on").forEach(el => el.setAttribute("aria-current", "page"));
  const md = root.querySelector(".modal");
  if (md) { md.setAttribute("role", "dialog"); md.setAttribute("aria-modal", "true"); md.tabIndex = -1; if (!S.modal._f) { S.modal._f = 1; md.focus({ preventScroll: true }); } }
  if (aid) { const el = document.getElementById(aid); if (el && el !== document.activeElement) { el.focus({ preventScroll: true }); if (sel && el.setSelectionRange) el.setSelectionRange(sel[0], sel[1]); } }
}
function toast(t) { const box = document.getElementById("toasts"); if (!box) return; const el = document.createElement("div"); el.className = "toast"; el.innerHTML = I("check") + esc(t); box.appendChild(el); setTimeout(() => el.remove(), 2600); }
function go(v) { S.view = v; S.dd = false; render(); }

/* ---------- actions ---------- */
function openForm(f, existing) {
  const ro = existing && !editable(f);
  S.modal = { type: "form", f: JSON.parse(JSON.stringify(f)), orig: JSON.stringify(f), existing, ro, err: "" }; S.dd = false; render(true);
}
function newForm(date) {
  const v = visits().filter(x => x.field && x.when !== "future" && !x.cancel);
  if (!v.length) { toast("No field visit has happened yet. Forms open on the first field day."); return; }
  const d = date && v.some(x => x.key === date) ? date : (v.find(x => x.key === todayIso) || v[v.length - 1]).key;
  openForm({ id: 0, date: d, job: JOB_TYPES[0], ref: "", r: CRITERIA.map(() => null), str: "", work: "", safety: false, safetyNote: "", status: "draft", subOn: null }, false);
}
function saveForm(submit, auto) {
  const m = S.modal, f = m.f;
  if (submit) {
    if (!f.r[0]) return setErr("Give Safety & PPE a rating. It applies to every job.");
    if (f.r.some(x => x === null)) return setErr("Answer every criterion: give a rating, or choose Not seen if it wasn't part of this job.");
    if (!f.str.trim() || !f.work.trim()) return setErr("Add what went well and what to work on next.");
    if (f.safety && !f.safetyNote.trim()) return setErr("Describe the safety concern.");
  }
  const wasNew = !m.existing;
  if (submit && f.status === "draft") { f.status = "submitted"; f.subOn = todayIso; }
  if (wasNew) { f.id = ++uid; S.forms.push(f); } else { const i = S.forms.findIndex(x => x.id === f.id); S.forms[i] = f; }
  S.modal = null; render(true);
  toast(!submit ? (auto ? "Draft saved so your answers are not lost" : "Draft saved") : f.safety ? "Form submitted · instructor alerted about the safety concern" : wasNew || f.subOn === todayIso ? "Feedback submitted · shared with trainee and instructor" : "Changes saved");
}
function setErr(t) { S.modal.err = t; render(true); const n = document.querySelector(".crit.need") || document.getElementById("ferr"); if (n) n.scrollIntoView({ block: "center", behavior: "smooth" }); }
function tryClose() {
  const m = S.modal;
  if (m && m.type === "form" && !m.ro && JSON.stringify(m.f) !== m.orig) {
    if (m.f.status === "draft") { saveForm(false, true); return; }
    m.guard = true; render(true); return;
  }
  S.modal = null; S.dd = false; render(true);
}

document.addEventListener("click", e => {
  const stop = e.target.closest("[data-stop]"), t = e.target.closest("[data-a]");
  if (!t) { if (S.dd && !e.target.closest(".dd")) { S.dd = false; render(true); } return; }
  const a = t.dataset.a, v = t.dataset.v;
  if (a === "ovl" && stop) return;
  if (a !== "dd" && S.dd && !t.closest(".dd")) S.dd = false;
  switch (a) {
    case "nav": if (!S.pair && ["visits", "forms", "insights", "trainee"].includes(v)) { toast("Pair with your trainee first"); return; } go(v); break;
    case "dd": S.dd = !S.dd; S.seen = true; render(true); break;
    case "scene": reset(v); S.selWk = null; render(); break;
    case "notes": S.modal = { type: "notes" }; render(true); break;
    case "find": S.find = { tab: "search", q: "", st: "", ci: "", co: "", sel: null, ok: false }; if (S.pair) { S.modal = { type: "confirm", title: "You already have a trainee", body: `You mentor ${esc(S.pair.name)}. To pair with someone else, end this pairing first from My trainee.`, ok: "Go to My trainee", icon: "user", then: () => go("trainee") }; render(true); } else go("find"); break;
    case "closefind": go("home"); break;
    case "ftab": S.find.tab = v; S.find.sel = null; render(); break;
    case "fpick": S.find.sel = v; S.find.ok = false; render(); break;
    case "fback": S.find.sel = null; render(); break;
    case "fok": S.find.ok = t.checked; render(); break;
    case "fconfirm": { if (!S.find.ok) return; const c = DIRECTORY.find(d => d.trainees.some(x => x[1] === S.find.sel)), tr = c.trainees.find(x => x[1] === S.find.sel);
      tr[2] = ME.name; S.pair = { name: tr[0], id: tr[1], cohort: c.cohort, cid: c.cid, start: c.start, instructor: c.instructor, since: fmtS(TODAY) + ", " + TODAY.getFullYear(), sinceIso: todayIso };
      S.forms = []; S.cancels = []; S.scene = "paired-new"; S.selWk = null; go("home"); toast(`Paired with ${tr[0]} · ${c.instructor} has been told`); break; }
    case "wkstep": { if (t.classList.contains("dis")) return; const ks = FIELD_WEEKS.map(x => x.wk), i = ks.indexOf(S.selWk) + +v; if (ks[i]) { S.selWk = ks[i]; render(true); } break; }
    case "pickwk": S.selWk = +v; if (S.view !== "visits") go("visits"); else render(true); break;
    case "newform": newForm(v); break;
    case "openform": { const f = S.forms.find(x => x.id === +t.dataset.id); if (f) openForm(f, true); break; }
    case "rate": S.modal.f.r[+t.dataset.i] = +v; S.modal.err = ""; render(true); break;
    case "safety": S.modal.f.safety = t.checked; render(true); break;
    case "savedraft": saveForm(false); break;
    case "submitform": saveForm(true); break;
    case "deldraft": S.forms = S.forms.filter(x => x.id !== S.modal.f.id); S.modal = null; render(true); toast("Draft deleted"); break;
    case "cancel": S.modal = { type: "cancel", date: v, reason: CANCEL_REASONS[0], note: "" }; render(true); break;
    case "savecancel": { const m = S.modal; if (m.reason === "Other" && !m.note.trim()) { m.err = "Add a note for Other."; render(true); return; }
      S.cancels.push({ date: m.date, reason: m.reason, note: m.note.trim() }); S.modal = null; render(true); toast("Marked as not held · instructor told"); break; }
    case "undocancel": S.cancels = S.cancels.filter(c => c.date !== v); render(true); toast("Visit restored"); break;
    case "clearfilt": S.fw = "all"; S.fs = "all"; S.fq = ""; render(true); break;
    case "filt": S[t.dataset.k] = v; render(true); break;
    case "contact": toast(`Opens an email to ${S.pair.instructor}`); break;
    case "res": toast(`Opens "${v}" in SharePoint`); break;
    case "unpair": S.modal = { type: "confirm", title: `End pairing with ${esc(S.pair.name)}?`, body: "Forms you already submitted stay with the trainee and instructor. Any drafts are deleted. You can then find the right trainee.", select: ["Picked the wrong trainee", "Manager reassigned me", "Trainee moved to another location", "Other"], ok: "End pairing", tone: "r", icon: "swap",
      then: () => { const n = S.pair.name, ins = S.pair.instructor; S.pair = null; S.forms = []; S.cancels = []; S.scene = "between"; go("home"); toast(`Pairing ended · ${ins} has been told`); } }; render(true); break;
    case "confirmok": { const fn = S.modal.then; S.modal = null; fn ? fn() : render(true); break; }
    case "close": case "ovl": tryClose(); break;
    case "keepedit": S.modal.guard = false; render(true); break;
    case "discard": S.modal = null; render(true); toast("Changes discarded"); break;
    case "restna": S.modal.f.r = S.modal.f.r.map((x, i) => x === null && i > 0 ? 0 : x); S.modal.err = ""; render(true); break;
  }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.dataset.f && S.modal && S.modal.f) { S.modal.f[t.dataset.f] = t.value; return; }
  if (t.dataset.c && S.modal) { S.modal[t.dataset.c] = t.value; return; }
  if (t.dataset.in === "fq") { S.fq = t.value; render(true); return; }
  if (t.dataset.in === "q") { S.find.q = t.value; const all = DIRECTORY.flatMap(c => c.trainees.map(x => ({ name: x[0], id: x[1], mentor: x[2], c }))), q = t.value.trim().toLowerCase();
    document.getElementById("fres").innerHTML = resList(q.length >= 2 ? all.filter(x => x.name.toLowerCase().includes(q) || x.id.toLowerCase().includes(q)) : []); }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.f && S.modal && S.modal.f) { S.modal.f[t.dataset.f] = t.value; return; }
  if (t.dataset.c && S.modal) { S.modal[t.dataset.c] = t.value; if (S.modal.type === "cancel") render(true); return; }
  if (t.dataset.sel) { const k = t.dataset.sel; S.find[k] = t.value; if (k === "st") { S.find.ci = ""; S.find.co = ""; } if (k === "ci") S.find.co = ""; render(); }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && (S.modal || S.dd)) { if (S.modal) tryClose(); else { S.dd = false; render(true); } return; }
  const t = e.target;
  if ((e.key === "Enter" || e.key === " ") && t.getAttribute && t.getAttribute("role") === "button") { e.preventDefault(); t.click(); }
});
render();
