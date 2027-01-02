/* SIL Package 006 (Rebar) regression suite — the 30 steps and 7 pairs of SIL-PKG-006-RECONCILED.md r2 (§4, §5), the
   ordinary names it lists, and its approved words. Under the Package 006 wording rule (PR #24) no other phrasings are added.
   Usage: node tests/sil-pkg006.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'adena-jsa.html'), 'utf8');
const a = html.indexOf('const TASK_TO_HAZARD = ['), b = html.indexOf('];', html.indexOf('const HAZ_TO_CONTROL = [')) + 2;
const e1 = html.indexOf('/* ============================================================\n   SAFETY INTELLIGENCE LIBRARY (SIL)');
const e2 = html.indexOf('/* Track how many suggestions are currently visible per drawer');
const E = {}; vm.createContext(E);
vm.runInContext(html.slice(a, b).replace('const TASK', 'var TASK').replace('const HAZ', 'var HAZ') + '\n' + html.slice(e1, e2), E);
require('./sil-layer17.js')(E); /* the layer Package 018 sits on, compared with the finished app as it goes */
require('./sil-layer16.js')(E); /* the layer Package 017 sits on, compared with the finished app as it goes */
/* Package 015 rewrites these demolition and removal steps. This suite checks the layers under them, and sil-pkg015.js checks the same steps in the finished app. Every other step here, mixed steps included, runs on the finished app */
const P15 = /^(?:Demo reinforced concrete)$/i, was15 = t => !P15.off && P15.test(t || ''); { const g15 = E.getSuggestions; E.getSuggestions = (kind, text, o) => { const t = kind === 'hazard' ? text : (o || {}).task; return !was15(t) ? g15(kind, text, o) : kind === 'hazard' ? E.silHazards14(t) : E.silControls14(text, t); }; }
const norm = s => (s || '').trim().replace(/\.\s*$/, '').toLowerCase();
const hzId = {}, ctlId = {};
E.SIL_DATA.hazards.forEach(h => { hzId[norm(h.t)] = h.id; });
Object.keys(E.SIL_DATA.controls).forEach(k => { ctlId[norm(E.SIL_DATA.controls[k])] = k; });
let pass = 0, fail = 0; const fails = [];
function check(name, cond, info){ if(cond) pass++; else { fail++; fails.push('  ✗ ' + name + (info ? ' :: ' + info : '')); } }
function run(task){
  const hz = E.getSuggestions('hazard', task, {}), ctl = E.getSuggestions('control', hz.join('\n'), {task}), notes = E.silP6ConfirmNotes(task);
  const of = id => { const h = E.SIL_HZ[id]; return E.getSuggestions('control', h.t, {task}).map(x => ctlId[norm(x)] || x); };
  return {hz, ids: hz.map(h => hzId[norm(h)]).filter(Boolean), cond: hz.filter(h => notes[h]).map(h => hzId[norm(h)]), ctl, cids: ctl.map(c => ctlId[norm(c)]).filter(Boolean), of};
}
const split = s => (s || '').split(' ').filter(Boolean), id = x => 'H-' + x;
/* def: definite; cond: possible, not confirmed; c: controls; notC: controls that must not show; not/notCT: words that must not show; txt: words that must show */
function step(n, task, s){
  const r = run(task), L = n + ' ' + task;
  split(s.def).map(id).forEach(h => { check(L + ' shows ' + h, r.ids.includes(h), r.ids.join(' ')); check(L + ' shows ' + h + ' as definite', !r.cond.includes(h)); });
  split(s.cond).map(id).forEach(h => check(L + ' shows ' + h + ' as possible', r.ids.includes(h) && r.cond.includes(h), r.ids.join(' ') + ' | ' + r.cond.join(' ')));
  split(s.off).map(id).forEach(h => check(L + ' does not show ' + h, !r.ids.includes(h)));
  split(s.c).forEach(x => check(L + ' control C-000' + x, r.cids.includes('C-000' + x), r.cids.join(' ')));
  split(s.notC).forEach(x => check(L + ' no control C-000' + x, !r.cids.includes('C-000' + x)));
  Object.entries(s.on || {}).forEach(([h, want]) => check(L + ' controls on ' + h, r.of(id(h)).join(' ') === split(want).map(x => 'C-000' + x).join(' '), r.of(id(h)).join(' ')));
  (s.txt || []).forEach(rx => check(L + ' hazard text ' + rx, r.hz.some(h => rx.test(h)), r.hz.join(' | ')));
  (s.not || []).forEach(rx => check(L + ' no hazard text ' + rx, !r.hz.some(h => rx.test(h)), r.hz.filter(h => rx.test(h)).join(' | ')));
  (s.notCT || []).forEach(rx => check(L + ' no control text ' + rx, !r.ctl.some(h => rx.test(h)), r.ctl.filter(h => rx.test(h)).join(' | ')));
}
const CONCRETE = /wet cement|silica|pump hose|jackhammer|concrete splash/i, DEMO = /demo|collapsing material/i, STEEL = /leading edge|overhead steel/i,
  WELD = /weld|arc |fire from hot work/i, EQUIP = /suspended load|equipment operat|swing radius|spotters|barricades and exclusion/i;
const TIE = 'RB-006 BT-001 BT-002 BT-008', T1 = {'BT-001': '376', 'BT-008': '021'};

/* ---------- the 30 steps (§4) ---------- */
[
  ['Unload rebar bundles with crane', {def: 'RB-003', c: '634 643', notC: '635 547', txt: [/crane/i, /rigging/i]}],
  ['Unload rebar with telehandler', {def: 'RB-003', c: '634 643', notC: '547', txt: [/struck-by from equipment/i]}],
  ['Stage rebar bundles in laydown yard', {def: 'RB-003 RB-002 BT-002', c: '634 633 004', notC: '005 006 643'}],
  ['Cut bands on rebar bundles', {def: 'RB-003 BT-002', on: {'RB-003': '634 635 054 055'}, not: [/fire|hot work|burn/i]}],
  ['Carry rebar to work area', {def: 'RB-006 RB-002 BT-002', on: {'RB-006': '639'}, notCT: [EQUIP]}],
  ['Cut rebar with chop saw', {def: 'BT-002 HW-029 HW-001', notC: '005 006', not: [/wood chips/i]}],
  ['Cut rebar with torch', {def: 'BT-002 HW-001 HW-007'}],
  ['Bend rebar', {def: 'RB-005 BT-002', on: {'RB-005': '637 638'}}],
  ['Build rebar cages', {def: TIE, cond: 'BT-013', on: Object.assign({'RB-006': '640'}, T1)}],
  ['Install rebar in footings', {def: 'RB-001 RB-002 BT-001 BT-002', cond: 'BT-012', on: {'BT-001': '376', 'BT-012': '639'}, notC: '029 632', txt: [/trench|excavation/i], not: [CONCRETE]}],
  ['Tie rebar mat', {def: 'RB-002 ' + TIE, cond: 'RB-001', on: T1}],
  ['Tie rebar on slab', {def: 'RB-001 RB-002 ' + TIE, on: T1, not: [CONCRETE]}],
  ['Install reinforcing steel', {def: 'RB-002 RB-006 BT-001 BT-002', cond: 'RB-001 BT-012 BT-017', on: {'BT-001': '376', 'BT-012': '639'}, c: '631', notC: '029'}],
  ['Tie wall rebar', {def: 'BT-013 ' + TIE, cond: 'RB-001 BT-017', on: Object.assign({'BT-013': '641 642'}, T1)}],
  ['Tie column rebar', {def: 'BT-013 ' + TIE, cond: 'RB-001 BT-017', on: Object.assign({'BT-013': '641 642'}, T1), not: [STEEL]}],
  ['Set rebar cage with crane', {def: 'BT-013 BT-012 BT-015 RH-016 RH-018', on: {'BT-013': '641 642', 'BT-012': '029'}, c: '472 512 471'}],
  ['Brace rebar cage', {def: 'BT-013 BT-002', on: {'BT-013': '641 642 031'}}],
  ['Tie rebar on elevated deck', {def: 'BT-017 BT-018 RB-002 ' + TIE, cond: 'RB-001', c: '039', on: T1}],
  ['Tie rebar from scaffold', {def: 'FP-011 FP-012 BT-001 BT-002 BT-008', on: T1}],
  ['Tie rebar from scissor lift', {def: 'FP-015 BT-001 BT-002 BT-008', c: '040', on: T1}],
  ['Install rebar caps', {def: 'RB-001 BT-002', on: {'RB-001': '631 632'}}],
  ['Remove rebar caps', {def: 'RB-001 BT-002', on: {'RB-001': '631 632'}, not: [DEMO]}],
  ['Work around exposed rebar', {def: 'RB-001 BT-002', on: {'RB-001': '631'}}],
  ['Install wire mesh', {def: 'RB-002 BT-002', cond: 'RB-004', on: {'RB-004': '636 644 054'}}],
  ['Install welded wire mesh', {def: 'RB-002 BT-002', cond: 'RB-004', not: [WELD]}],
  ['Drill and epoxy rebar dowels', {def: 'RB-001 DF-017 DF-013 DF-014 DF-023 DF-024 BT-004', not: [/coating|confined space/i]}],
  ['Tie rebar for rockwork', {def: TIE, cond: 'RB-001', on: T1}],
  ['Inspect rebar', {def: 'BT-002', cond: 'RB-001 RB-002', notC: '005 006', not: [/cut-free|suspended|fall from/i, /maintenance/i]}],
  ['Unroll wire mesh', {def: 'RB-004 BT-002', on: {'RB-004': '636 644 054'}}],
  ['Climb wall rebar', {def: 'BT-017 BT-013', cond: 'RB-001', c: '039 042 044 641 642'}]
].forEach(([t, s], i) => step(i + 1, t, s));

/* ---------- the 7 pairs (§5) ---------- */
step('P1', 'Tie rebar on elevated deck', {def: 'BT-017'}); step('P1', 'Tie rebar on slab', {off: 'BT-017'});
step('P2', 'Unroll wire mesh', {def: 'RB-004'}); step('P2', 'Lay flat mesh sheets', {def: 'RB-002 BT-002', off: 'RB-004'});
step('P3', 'Unload rebar bundles with crane', {txt: [/crane/i]}); step('P3', 'Carry rebar to work area', {not: [/crane/i]});
step('P4', 'Weld rebar', {txt: [/welding/i]}); step('P4', 'Install welded wire mesh', {not: [WELD]});
step('P5', 'Pour concrete over rebar mat', {def: 'RB-001 DF-022', on: {'RB-001': '631 632'}}); step('P5', 'Tie rebar on slab', {off: 'DF-022'});
step('P6', 'Demo reinforced concrete', {txt: [/demolition/i]}); step('P6', 'Remove rebar caps', {not: [DEMO]});
step('P7', 'Set steel column with crane', {def: 'FP-001 BT-014', not: [/overhead steel/i]}); step('P7', 'Tie column rebar', {off: 'FP-001', not: [/overhead steel/i]});

/* ---------- ordinary names count as the same work; "Cut rebar" is unchanged ---------- */
{ const base = run('Install rebar').ids.join();
  ['rebar', 're-bar', 'reinforcing steel', 'reinforcing bars', 'reinforcement', 'resteel'].forEach(m => ['Install', 'Place', 'Set'].forEach(v => check('same lines: ' + v + ' ' + m, run(v + ' ' + m).ids.join() === base, run(v + ' ' + m).ids.join())));
  const tie = run('Tie rebar').ids.join();
  ['re-bar', 'reinforcing steel', 'reinforcing bars', 'reinforcement', 'resteel'].forEach(m => check('same lines: Tie ' + m, run('Tie ' + m).ids.join() === tie));
  ['Install dowels', 'Set dowels', 'Place dowels'].forEach(t => step('names', t, {def: 'RB-001'}));
  ['Place wire mesh', 'Lay wire mesh'].forEach(t => step('names', t, {def: 'RB-002 BT-002', cond: 'RB-004'}));
  const cut = run('Cut rebar');
  check('"Cut rebar" keeps its v1.4.3 hazards', cut.ids.join(' ') === 'H-BT-002 H-HW-001 H-HW-032 H-HW-043 H-HW-003 H-HW-006 H-HW-031 H-HW-038' && cut.hz.length === 8, cut.ids.join(' '));
  check('"Cut rebar" keeps C-000006', cut.cids.includes('C-000006')); }

/* ---------- controls that depend on the step ---------- */
step('c', 'Work above exposed rebar', {def: 'RB-001', on: {'RB-001': '631 039'}});
step('c', 'Unload rebar with forklift and slings', {def: 'RB-003', on: {'RB-003': '634 643 547'}});
/* Architect review of 088fc10 */
['Install rebar in columns', 'Install column rebar', 'Tie column rebar'].forEach(t => step('a1', t, {cond: 'BT-017'}));
['Install rebar in columns at ground level', 'Install column rebar at ground level', 'Tie column rebar from ground level'].forEach(t => step('a1', t, {def: 'BT-013', off: 'BT-017'}));
['Install rebar in columns at height', 'Install column rebar at height', 'Tie column rebar at height', 'Climb column rebar from ground level'].forEach(t => step('a1', t, {def: 'BT-017', c: '039'}));
const BOLTFIRE = [/fire from|fire watch|extinguish|combust|hot work|torch|spark|weld|wrench|socket|torque|\bbolts?\b|bolting|loto|energy|fall protection/i];
['Cut rebar with bolt cutters', 'Use bolt cutters to cut rebar'].forEach(t => step('a2', t, {def: 'BT-002 HW-032 BT-008', c: '004 021 054 230 231', notC: '020 039', not: BOLTFIRE, notCT: BOLTFIRE}));
step('a2', 'Cut bands on rebar bundles with bolt cutters', {def: 'RB-003 BT-002', on: {'RB-003': '634 635 054 055'}, not: BOLTFIRE});
step('a2', 'Cut rebar with bolt cutters or torch', {def: 'HW-001 HW-007'});
{ const n = E.silP6ConfirmNotes('Tie column rebar'), T = i => E.SIL_HZ[i].t;
  check('a3 note on H-RB-001', n[T('H-RB-001')] === 'Confirm first: only if someone could fall onto exposed bar ends', n[T('H-RB-001')]);
  check('a3 note on H-BT-017', n[T('H-BT-017')] === 'Confirm first: only if the crew is exposed to a fall to a lower level', n[T('H-BT-017')]); }
step('c', 'Uncap rebar for pour', {def: 'RB-001 BT-002', on: {'RB-001': '631 632'}});
step('c', 'Install rebar for equipment pad', {def: 'RB-001 RB-002', off: 'BT-017'});
step('c', 'Remove rebar bundles from truck', {def: 'RB-003', not: [DEMO]});
step('c', 'Remove bracing from rebar wall', {def: 'BT-013', on: {'BT-013': '641 642 031'}, not: [DEMO]});

/* Codex review of 01ff040: mesh laid at height keeps its fall lines; a rebar hazard entered on a step that names no
   rebar keeps its controls */
step('c', 'Install welded wire mesh on elevated deck', {def: 'BT-017 BT-018 RB-002 BT-002', cond: 'RB-004', c: '039', not: [WELD]});
E.SIL_DATA.hazards.filter(h => /^H-RB-/.test(h.id)).forEach(h => { const got = E.getSuggestions('control', h.t, {task: 'Prepare work area'}).map(x => ctlId[norm(x)]);
  const want = h.id === 'H-RB-006' ? ['C-000639', 'C-000640'] : h.c.filter(r => r[1] === 'p6:').map(r => r[0]);
  check(h.id + ' entered on another step keeps its controls', want.length > 0 && got.join() === want.join(), got.join()); });

/* ---------- the app's words, records and conditions are the approved ones (§2, §3) ---------- */
const C = k => E.SIL_DATA.controls[k] || '', NEWC = Object.keys(E.SIL_DATA.controls).filter(k => k >= 'C-000631' && k <= 'C-000644'), NEWH = E.SIL_DATA.hazards.filter(h => /^H-RB-/.test(h.id));
check('219 hazards with Package 018, 6 of them H-RB', E.SIL_DATA.hazards.length === 219 && NEWH.length === 6);
check('770 controls with Package 018, 14 of them Package 006', Object.keys(E.SIL_DATA.controls).length === 770 && NEWC.length === 14);
{ const spec = fs.readFileSync(path.join(__dirname, '..', 'SIL-PKG-006-RECONCILED.md'), 'utf8');
  NEWC.forEach(k => check('approved wording ' + k, spec.includes('| ' + k + ' | ' + C(k) + ' |')));
  NEWH.forEach(h => { const row = (spec.split('\n').find(l => l.startsWith('| ' + h.id + ' | ' + h.t + ' |')) || '').replace('only if slings', 'if slings').replace(', its approved scope', '');
    const rels = h.c.map(([k, l]) => { const q = l.replace(/^p6:(if )?/, ''); return k + (q ? ' *(if ' + q + ')*' : ''); }).join('; ');
    check('approved record and conditions ' + h.id, row.trim().endsWith('| ' + rels + ' |'), rels); });
  const src = String(E.silP6Cond); E.SIL_DATA.hazards.forEach(h => h.c.forEach(r => { if(/^p6:if /.test(r[1])) check('known condition ' + r[1], src.includes("case '" + r[1].slice(3).replace(/^if /, '') + "':")); }));
  check('no citation in crew text', !NEWC.some(k => /\b19(26|10)\b|\bCFR\b|\bOSHA\b|\bANSI\b|§/.test(C(k))) && !NEWH.some(h => /OSHA|CFR/.test(h.t))); }
check('conditional rebar notes reach the drawer', html.includes('silP6ConfirmNotes(sourceText)'));
{ const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8'), v = (html.match(/var APP_VERSION = '([\d.]+)'/) || [])[1], p = (html.match(/var APP_BUILD\s*=\s*'(\w+)'/) || [])[1];
  check('version, build and cache name agree', sw.includes("'adena-jsa-v" + v + '-' + p + "'"), v + '-' + p); }

console.log('SIL Package 006 — rebar');
console.log('PASS ' + pass + ' FAIL ' + fail);
if(fail){ console.log(fails.join('\n')); process.exit(1); }
