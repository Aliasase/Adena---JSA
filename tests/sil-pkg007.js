/* SIL Package 007 (Formwork) regression suite — the 32 steps and 11 pairs of SIL-PKG-007-RECONCILED.md r2 (§4, §5), the
   ordinary names it lists, stated height or ground, steps with other work, and its approved words.
   Usage: node tests/sil-pkg007.js */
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
const P15 = /^(?:Jackhammer concrete|Place concrete in wall forms and jackhammer old curb)$/i, was15 = t => !P15.off && P15.test(t || ''); { const g15 = E.getSuggestions; E.getSuggestions = (kind, text, o) => { const t = kind === 'hazard' ? text : (o || {}).task; return !was15(t) ? g15(kind, text, o) : kind === 'hazard' ? E.silHazards14(t) : E.silControls14(text, t); }; }
const norm = s => (s || '').trim().replace(/\.\s*$/, '').toLowerCase();
const hzId = {}, ctlId = {};
E.SIL_DATA.hazards.forEach(h => { hzId[norm(h.t)] = h.id; });
Object.keys(E.SIL_DATA.controls).forEach(k => { ctlId[norm(E.SIL_DATA.controls[k])] = k; });
let pass = 0, fail = 0; const fails = [];
function check(name, cond, info){ if(cond) pass++; else { fail++; fails.push('  ✗ ' + name + (info ? ' :: ' + info : '')); } }
function run(task){
  const hz = E.getSuggestions('hazard', task, {}), ctl = E.getSuggestions('control', hz.join('\n'), {task}), notes = Object.assign({}, E.silP6ConfirmNotes(task), E.silP7ConfirmNotes(task));
  const of = id => { const h = E.SIL_HZ[id]; return E.getSuggestions('control', h.t, {task}).map(x => ctlId[norm(x)] || x); };
  return {hz, ids: hz.map(h => hzId[norm(h)]).filter(Boolean), cond: hz.filter(h => notes[h]).map(h => hzId[norm(h)]), ctl, cids: ctl.map(c => ctlId[norm(c)]).filter(Boolean), of};
}
const split = s => (s || '').split(' ').filter(Boolean), id = x => 'H-' + x;
/* def: definite; cond: possible, not confirmed; c: controls; notC: controls that must not show; not/notCT: words that must not show; txt: words that must show;
   cf, sure: old-library lines that must show as possible, or as definite; ctxt: old-library controls that must show */
function step(n, task, s){
  const r = run(task), L = n + ' ' + task;
  split(s.def).map(id).forEach(h => { check(L + ' shows ' + h, r.ids.includes(h), r.ids.join(' ')); check(L + ' shows ' + h + ' as definite', !r.cond.includes(h)); });
  split(s.cond).map(id).forEach(h => check(L + ' shows ' + h + ' as possible', r.ids.includes(h) && r.cond.includes(h), r.ids.join(' ') + ' | ' + r.cond.join(' ')));
  split(s.off).map(id).forEach(h => check(L + ' does not show ' + h, !r.ids.includes(h)));
  split(s.c).forEach(x => check(L + ' control C-000' + x, r.cids.includes('C-000' + x), r.cids.join(' ')));
  split(s.notC).forEach(x => check(L + ' no control C-000' + x, !r.cids.includes('C-000' + x)));
  Object.entries(s.on || {}).forEach(([h, want]) => check(L + ' controls on ' + h, r.of(id(h)).join(' ') === split(want).map(x => 'C-000' + x).join(' '), r.of(id(h)).join(' ')));
  (s.cf || []).forEach(rx => { const m = r.hz.filter(h => rx.test(h)), n = E.silP7ConfirmNotes(task); check(L + ' shows as possible ' + rx, m.length > 0 && m.every(h => n[h]), m.join(' | ')); });
  (s.sure || []).forEach(rx => { const m = r.hz.filter(h => rx.test(h)), n = E.silP7ConfirmNotes(task); check(L + ' shows as definite ' + rx, m.length > 0 && !m.some(h => n[h]), m.join(' | ')); });
  (s.ctxt || []).forEach(rx => check(L + ' control text ' + rx, r.ctl.some(h => rx.test(h)), r.ctl.join(' | ')));
  (s.txt || []).forEach(rx => check(L + ' hazard text ' + rx, r.hz.some(h => rx.test(h)), r.hz.join(' | ')));
  (s.not || []).forEach(rx => check(L + ' no hazard text ' + rx, !r.hz.some(h => rx.test(h)), r.hz.filter(h => rx.test(h)).join(' | ')));
  (s.notCT || []).forEach(rx => check(L + ' no control text ' + rx, !r.ctl.some(h => rx.test(h)), r.ctl.filter(h => rx.test(h)).join(' | ')));
}
const CONCRETE = /wet cement|silica|pump hose|jackhammer|concrete splash/i, DEMO = /demo|collapsing material|lead or asbestos|hidden utilities/i, STEEL = /leading edge|overhead steel/i,
  TRENCH = /cave-in|open excavation|soil collapse/i, ELEC = /electrical shock|arc flash|energiz/i, JACK = /jackhammer/i, FLAM = /^flammable liquid/i, UTIL = /^underground utility/i;
const FALL = 'BT-017 BT-018 FP-009', FC = '039 042 044 047 586', SETC = {'BT-013': '645', 'BT-001': '376', 'FW-002': '652', 'FW-004': '655'};
const STRIP = {'BT-013': '649 031', 'FW-002': '651 652', 'FW-003': '653 654 054', 'FW-004': '655'}, SHORE = {'BT-013': '646', 'FW-002': '652', 'FW-004': '655', 'BT-001': '376'};
const DECK = {def: 'BT-013 FW-002 FW-004 BT-001 FP-001 BT-018', cond: 'FP-003 FW-001', c: '039 557 556 047 609 551', notC: '555 003', on: {'BT-013': '645 646', 'BT-001': '376', 'FW-001': '648'}, not: [/overhead steel/i, TRENCH]};
const OIL = {def: 'FW-005 DF-021', on: {'FW-005': '334 335 331 337', 'DF-021': '065'}, cf: [FLAM], ctxt: [/^control all ignition sources/i], not: [/chemical burns|incompatible|respiratory exposure from vapor/i]};

/* ---------- the 32 steps (§4) ---------- */
const S32 = [
  ['Set wall forms', {def: 'BT-013 FW-002 FW-004 BT-001', cond: FALL, c: FC, on: SETC, notC: '003 641 642 031'}],
  ['Brace wall forms', {def: 'BT-013 FW-002 BT-001', cond: FALL, c: FC, on: {'BT-013': '645 031'}}],
  ['Plumb and align wall forms', {def: 'BT-013 FW-002 BT-001', cond: FALL, c: FC, on: {'BT-013': '645 031'}}],
  ['Install form ties', {def: 'BT-013 BT-001 FW-003', cond: FALL, c: FC, on: {'BT-013': '645', 'FW-003': '654'}}],
  ['Set wall forms with crane', {def: 'BT-013 FW-002 BT-015 RH-016 RH-018', cond: FALL, c: '472 512 471 457 645 ' + FC}],
  ['Set column forms', {def: 'BT-013 FW-002 FW-004 BT-001', cond: FALL, c: FC, on: SETC, not: [STEEL]}],
  ['Set footing forms', {def: 'BT-013 FW-003 FW-004 BT-001', on: {'BT-013': '645'}, cf: [TRENCH], not: [CONCRETE]}],
  ['Set edge forms', {def: 'BT-013 FW-003 FW-004 BT-001', cond: 'FP-001', c: '039 557'}],
  ['Install slab edge forms', {def: 'BT-013 FW-003 FW-004 BT-001', cond: 'FP-001', c: '039 557', not: [CONCRETE]}],
  ['Drive form stakes', {def: 'FW-003 BT-030', on: {'BT-030': '656', 'FW-003': '654 054'}, cf: [UTIL], ctxt: [/^call 811/i], not: [TRENCH]}],
  ['Install shoring', {cond: 'BT-013 FW-002 FW-004', on: {'BT-013': '646'}, cf: [TRENCH, UTIL], ctxt: [/trench shielding/i]}],
  ['Install shoring under deck', {def: 'BT-013 FW-002 FW-004 BT-001', on: SHORE, not: [TRENCH]}],
  ['Set shores under beam', {def: 'BT-013 FW-002 FW-004 BT-001', on: SHORE, not: [STEEL, TRENCH]}],
  ['Install deck forms', DECK],
  ['Set stringers and joists', DECK],
  ['Lay plywood on deck forms', {def: 'FW-001 FW-002 FW-004 FP-001 BT-018', cond: 'FP-003', c: '039 557 556 047 609 551', on: {'FW-001': '648'}}],
  ['Install reshores', {def: 'BT-013 FW-002 FW-004', on: {'BT-013': '646 650'}, not: [TRENCH]}],
  ['Strip wall forms', {def: 'BT-013 FW-002 FW-003 FW-004', cond: FALL, c: FC, on: STRIP}],
  ['Strip column forms', {def: 'BT-013 FW-002 FW-003 FW-004', cond: FALL, c: FC, on: STRIP, not: [STEEL]}],
  ['Strip deck forms', {def: 'BT-013 FW-002 FW-003 FW-004', cond: 'FP-001 BT-018 FP-003', c: '551 556 039', on: {'BT-013': '649 650 031', 'FW-002': '651 652', 'FW-003': '653 654 054 055'}}],
  ['Remove forms', {def: 'BT-013 FW-002 FW-003 FW-004', cond: FALL, c: FC, on: STRIP, not: [DEMO]}],
  ['Remove shoring', {cond: 'BT-013 FW-002 FW-004', on: {'BT-013': '649 650 031'}, cf: [TRENCH], not: [DEMO]}],
  ['Pull nails from form lumber', {def: 'FW-003', on: {'FW-003': '653 654 054'}}],
  ['Clean and stack forms', {def: 'FW-002 FW-003 FW-004', off: 'FP-001 FP-003 BT-017', on: {'FW-002': '652 657', 'FW-003': '653 654'}}],
  ['Carry form panels', {def: 'FW-004 FW-002 FW-003', not: [ELEC]}],
  ['Oil forms', OIL],
  ['Cut plywood for forms', {def: 'DF-018 HW-032 HW-031 BT-019 BT-027', c: '054 049', txt: [/blade kickback/i]}],
  ['Watch forms during pour', {def: 'FW-001 DF-022', on: {'FW-001': '647'}}],
  ['Place concrete in wall forms', {def: 'FW-001 DF-022 DF-017 DF-021', on: {'FW-001': '647'}, txt: [/pump hose/i], not: [JACK]}],
  ['Strip forms from scaffold', {def: 'BT-013 FW-002 FW-003 FW-004 FP-011 FP-012 BT-018 FP-009', off: 'BT-017', on: STRIP}],
  ['Install blockouts', {def: 'BT-001 FW-003', not: [ELEC, CONCRETE]}],
  ['Apply form release', OIL]
];
S32.forEach(([t, s], i) => step(i + 1, t, s));

/* ---------- the 11 pairs (§5) ---------- */
step('P1', 'Install trench shoring', {off: 'BT-013 FW-002', sure: [TRENCH]}); step('P1', 'Install shoring under deck', {not: [TRENCH]});
step('P2', 'Demo old wall', {txt: [/demolition/i]}); step('P2', 'Remove wall forms', {def: 'BT-013', not: [DEMO]});
step('P3', 'Set steel column with crane', {def: 'FP-001 BT-014', off: 'FW-002', not: [/overhead steel/i]}); step('P3', 'Set column forms', {not: [STEEL]});
step('P4', 'Pour footing', {def: 'DF-022'}); step('P4', 'Set footing forms', {off: 'DF-022'});
step('P5', 'Install electrical panel', {txt: [/electrical shock/i]}); step('P5', 'Carry form panels', {not: [ELEC]});
step('P6', 'Apply lockout', {txt: [/electrical shock/i]}); step('P6', 'Install blockouts', {not: [ELEC]});
step('P7', 'Install slab edge forms on elevated deck', {def: 'FP-001 FW-003 BT-018'}); step('P7', 'Strip slab on grade forms', {def: 'BT-013 FW-002', off: 'FP-001 BT-017', notC: '649', not: [CONCRETE]});
step('P8', 'Install deck forms', {def: 'FP-001', cond: 'FP-003'}); step('P8', 'Clean and stack forms', {off: 'FP-001 FP-003'});
step('P9', 'Oil forms with flammable release agent', {def: 'FW-005', sure: [FLAM]}); step('P9', 'Oil forms', {cf: [FLAM]});
step('P10', 'Set footing forms in excavation', {def: 'BT-013', sure: [TRENCH]}); step('P10', 'Set footing forms', {cf: [TRENCH]});
step('P11', 'Jackhammer concrete', {txt: [JACK]}); step('P11', 'Place concrete in wall forms', {not: [JACK]});

/* ---------- ordinary names count as the same work (§4) ---------- */
{ const same = (a, list) => { const base = run(a); list.forEach(t => { const r = run(t); check('same lines: ' + t, r.ids.join() === base.ids.join() && r.cond.join() === base.cond.join(), r.ids.join()); }); };
  same('Set wall forms', ['Install wall forms', 'Erect wall forms', 'Install wall formwork', 'Set wall form panels', 'Form up walls', 'Set column forms', 'Form columns', 'Set forms', 'Install formwork']);
  same('Build wall forms', ['Build forms', 'Build column forms']);
  same('Strip wall forms', ['Remove wall forms', 'Take down wall forms', 'Strip forms', 'Remove formwork']);
  same('Install shoring under deck', ['Set shoring towers', 'Set shores']);
  same('Install reshores', ['Set reshores', 'Set reshoring']);
  same('Install shoring', ['Erect shoring']); same('Remove shoring', ['Dismantle shoring', 'Lower shoring']);
  same('Set footing forms', ['Install footing forms', 'Form footings']);
  same('Install blockouts', ['Install box outs']); same('Install form ties', ['Install snap ties']); }

/* ---------- height, ground, openings and steps with other work (§4) ---------- */
['Set wall forms at height', 'Install wall forms on second floor', 'Set wall forms on elevated deck', 'Strip column forms at height'].forEach(t => step('h', t, {def: 'BT-013 ' + FALL, c: '039'}));
step('h', 'Build wall forms on the ground', {def: 'BT-013 FW-002', off: FALL + ' FP-001'});
step('h', 'Strip slab edge forms on second floor', {def: 'FP-001 BT-018'});
step('h', 'Install deck forms near floor opening', {def: 'FP-001 FP-003'});
step('h', 'Set forms from ladder', {def: 'BT-013 FP-007 FP-008', off: 'BT-017'});
step('h', 'Install forms from scissor lift', {def: 'BT-013 FP-015', off: 'BT-017', c: '040'});
step('m', 'Set wall forms and place rebar', {def: 'BT-013 FW-002 RB-006', cond: 'RB-001'});
step('m', 'Tie rebar in wall forms', {def: 'BT-013 RB-006', off: 'FW-002', notC: '645'});
step('m', 'Set forms and pour footing', {def: 'BT-013 FW-001 DF-022', c: '647 645'});
step('m', 'Remove forms and demo old slab', {def: 'BT-013 FW-002', txt: [DEMO]});
step('m', 'Set wall forms and structural steel columns', {def: 'BT-013 FP-001 BT-014', not: [/overhead steel/i]});
step('m', 'Place concrete in wall forms and jackhammer old curb', {def: 'FW-001', txt: [JACK]});
step('m', 'Remove braces from wall forms', {def: 'BT-013 FW-002', c: '649 031 651', notC: '645'});
step('m', 'Stack plywood on deck forms', {def: 'FW-001 FW-002 FP-001', c: '648 657'});
step('m', 'Drill holes in forms for ties', {def: 'BT-004', off: 'BT-013 FW-002'});
step('m', 'Nail forms together with nail gun', {def: 'DF-028 DF-029 DF-032', off: 'BT-030'});
['Fill out permit forms', 'Set anchor bolts in forms'].forEach(t => step('n', t, {off: 'BT-013 FW-001 FW-002 FW-003 FW-004'}));

/* ---------- a formwork hazard entered on a step that names no formwork keeps its controls ---------- */
E.SIL_DATA.hazards.filter(h => /^H-FW-/.test(h.id)).forEach(h => { const got = E.getSuggestions('control', h.t, {task: 'Prepare work area'}).map(x => ctlId[norm(x)]);
  const want = h.id === 'H-FW-001' ? ['C-000647', 'C-000648'] : h.c.filter(r => r[1] === 'p7:').map(r => r[0]);
  check(h.id + ' entered on another step keeps its controls', want.length > 0 && got.join() === want.join(), got.join()); });

/* ---------- other work or an inspection in the same step takes nothing away from the formwork (Codex review of f0ae7a4) ---------- */
{ const get = t => { const h = E.getSuggestions('hazard', t, {}); return h.concat(E.getSuggestions('control', h.join('\n'), {task: t})); };
  const keeps = (base, task) => { const m = get(task), lost = get(base).filter(x => !m.includes(x)); check('"' + task + '" keeps every line of "' + base + '"', lost.length === 0, lost.join(' | ')); };
  ['Set wall forms', 'Strip wall forms', 'Set column forms', 'Set deck forms', 'Strip deck forms', 'Set edge forms', 'Brace wall forms', 'Drive form stakes', 'Oil forms', 'Apply form release'].forEach(b => {
    const l = b[0].toLowerCase() + b.slice(1);
    keeps(b, 'Inspect and ' + l); keeps(b, b + ' and place rebar'); keeps(b, b + ' and tie rebar'); keeps(b, 'Tie rebar and ' + l); keeps(b, b + ' and install anchor bolts'); });
  keeps('Remove shoring under deck', 'Inspect and remove shoring under deck'); keeps('Set wall forms with crane', 'Set wall forms with crane and check plumb'); keeps('Set wall forms with crane', 'Inspect and set wall forms with crane');
  /* two formwork jobs in one step (Codex review of 163b714) */
  const J = ['Set wall forms', 'Set column forms', 'Set footing forms', 'Set edge forms', 'Install deck forms', 'Install shoring under deck', 'Set reshores', 'Brace wall forms', 'Strip wall forms', 'Strip deck forms', 'Strip footing forms', 'Strip edge forms', 'Remove shoring under deck', 'Oil forms', 'Drive form stakes'],
    old = /^(?:Use guardrails, covers, or barricades|Protect floor holes and openings)/;
  J.forEach(a => J.forEach(b => { if(a === b) return; const t = a + ' and ' + b[0].toLowerCase() + b.slice(1), m = get(t), lost = [a, b].reduce((l, s) => l.concat(get(s).filter(x => !m.includes(x) && !old.test(x))), []);
    check('"' + t + '" keeps the lines of both jobs', lost.length === 0, lost.join(' | ')); }));
  keeps('Oil forms', 'Strip forms, clean and oil');
  /* the crew's own words for the same work (Codex review of f54219d) */
  [['Oil forms', ['Spray release agent on wall forms', 'Apply release agent to wall forms', 'Spray oil on forms', 'Coat forms with release agent']], ['Strip wall forms', ['Knock down wall forms', 'Pry off wall forms', 'Take down wall forms', 'Tear down wall forms']],
   ['Set wall forms', ['Put up wall forms', 'Bolt wall forms together', 'Clamp wall forms', 'Nail wall forms together']], ['Plumb and align wall forms', ['Line up wall forms']], ['Brace wall forms', ['Put braces on wall forms', 'Install kickers on wall forms']],
   ['Install form ties', ['Install ties in wall forms']], ['Remove shoring', ['Drop deck shores']], ['Set footing forms', ['Set and stake footing forms']]].forEach(([a, l]) => l.forEach(b => { if(a === 'Remove shoring') check(b + ' shows shores giving way', get(b).includes(E.SIL_HZ['H-BT-013'].t)); else keeps(a, b); }));
  /* other work in the step keeps its own lines too (Codex review of 5b1f8a0). A pour drops the jackhammer line, as approved */
  ['Patch concrete wall', 'Finish slab', 'Chip concrete', 'Cure slab', 'Core drill slab', 'Dig footing', 'Excavate for footings', 'Backfill foundation', 'Place anchor bolts in footing', 'Weld embeds', 'Remove concrete wall', 'Demo wall', 'Drill holes in slab', 'Paint columns', 'Pull wire', 'Install metal decking', 'Install pipe', 'Clean up area'].forEach(o =>
    ['set wall forms', 'strip deck forms', 'install shoring under deck', 'set footing forms', 'oil forms'].forEach(f => [o + ' and ' + f, f[0].toUpperCase() + f.slice(1) + ' and ' + o[0].toLowerCase() + o.slice(1)].forEach(t => {
      const m = get(t), lost = get(o).filter(x => !m.includes(x) && !old.test(x)); check('"' + t + '" keeps every line of "' + o + '"', lost.length === 0, lost.join(' | ')); })));
  ['Set wall and footing forms', 'Set footing and wall forms', 'Form walls and slab'].forEach(t => check(t + ' shows no concrete pour lines', !E.getSuggestions('hazard', t, {}).some(x => CONCRETE.test(x))));
  /* shores beside an excavation (Codex review of 4d2dfa0) */
  [['Install reshores', 'Install reshores near excavation'], ['Remove reshores', 'Remove reshores near excavation'], ['Install shoring under deck', 'Install shoring under deck near trench']].forEach(([a, b]) => { keeps(a, b); check(b + ' shows the excavation', E.getSuggestions('hazard', b, {}).some(x => TRENCH.test(x))); });
  check('Install trench shoring stays trench work', !get('Install trench shoring').includes(E.SIL_HZ['H-BT-013'].t));
  /* Architect review of 2479dcf */
  { const hz = t => E.getSuggestions('hazard', t, {}), H = i => E.SIL_HZ[i].t, K = i => E.SIL_DATA.controls['C-000' + i], has = (t, hs, cs) => { const g = get(t); hs.forEach(i => check('AR1 ' + t + ' shows ' + i, g.includes(H(i)))); (cs || []).forEach(i => check('AR1 ' + t + ' shows C-000' + i, g.includes(K(i)))); },
      no = (t, hs, cs) => { const g = get(t); hs.forEach(i => check('AR1 ' + t + ' leaves out ' + (i.source || i), !hz(t).some(x => i.source ? i.test(x) : x === H(i)))); (cs || []).forEach(i => check('AR1 ' + t + ' leaves out C-000' + i, !g.includes(K(i)))); },
      cf = (t, i, want) => check('AR1 ' + t + ' shows ' + i + (want ? ' as possible' : ' as definite'), hz(t).includes(H(i)) && !!E.silP7ConfirmNotes(t)[H(i)] === want);
    /* 1. ties off standing forms, tie ends after stripping, forms hammered loose */
    ['Remove ties from wall forms', 'Remove form ties before stripping', 'Remove form ties', 'Loosen form ties', 'Remove snap ties from column forms', 'Break ties from wall forms', 'Remove wall ties'].forEach(t => { has(t, ['H-BT-013', 'H-FW-002', 'H-FW-003'], ['649', '651', '652', '054', '055']); no(t, [DEMO]); });
    ['Break off form tie ends', 'Break off tie ends after stripping', 'Snap ties', 'Remove form ties after stripping'].forEach(t => { has(t, ['H-FW-003'], ['654', '054', '055']); no(t, ['H-BT-013', 'H-FW-002', DEMO], ['649']); });
    ['Hammer forms loose', 'Hammer wall forms loose with sledge'].forEach(t => has(t, ['H-BT-013', 'H-FW-002', 'H-FW-003', 'H-BT-030'], ['649', '651', '652', '054', '055', '079']));
    /* the same work in other words (Architect review of c9b80cc) */
    ['Hammer forms loose', 'Strip wall forms with hammer', 'Strip forms with hammer', 'Knock wall forms loose with hammer', 'Strip deck forms with sledgehammer'].forEach(t => { has(t, ['H-BT-013', 'H-FW-002', 'H-BT-030'], ['649', '651', '652', '079']); no(t, [], ['656']); });
    no('Strip wall forms', ['H-BT-030'], ['079']); has('Drive form stakes', ['H-BT-030'], ['656']); no('Drive form stakes', [], ['079']);
    no('Hammer nails into forms', ['H-BT-013', 'H-FW-002']); has('Hammer nails into forms', ['H-BT-030'], ['656']); no('Install brick wall ties', ['H-BT-013', 'H-FW-003']); has('Check form ties before pour', ['H-FW-001'], ['647']);
    /* 2. steel or metal is the material; ground level shows no worker fall */
    ['Install metal forms', 'Set steel forms', 'Set steel wall forms', 'Strip steel forms'].forEach(t => { FALL.split(' ').forEach(i => cf(t, 'H-' + i, true)); no(t, [STEEL, 'H-FP-001']); has(t, ['H-BT-013', 'H-FW-002', 'H-BT-002'], ['004']); no(t, [], ['005', '006']); });
    ['Install metal forms at 12 feet', 'Install metal forms on second floor'].forEach(t => FALL.split(' ').forEach(i => cf(t, 'H-' + i, false)));
    ['Install deck forms from ground level', 'Strip deck forms from ground level'].forEach(t => { no(t, ['H-FP-001', 'H-FP-003', 'H-BT-017', 'H-FP-009']); has(t, ['H-BT-013', 'H-FW-002', 'H-BT-018'], ['047']); });
    no('Set wall forms', ['H-BT-002']); no('Install deck forms at ground level and place rebar', ['H-FP-001']);
    /* 3. forms stripped with a crane are rigged and lowered */
    ['Strip wall forms with crane', 'Take down wall forms with crane', 'Strip deck forms with crane', 'Remove column forms with crane'].forEach(t => has(t, ['H-BT-013', 'H-FW-002', 'H-BT-014', 'H-RH-016'], ['457', '471', '512', '649', '651', '652']));
    has('Strip and fly wall forms', ['H-BT-013', 'H-FW-002', 'H-BT-014', 'H-RH-016'], ['649', '651', '652']);
    ['Strip wall forms', 'Strip deck forms', 'Remove form ties'].forEach(t => no(t, ['H-BT-014', 'H-RH-016'], ['457', '471', '512']));
    /* 4. the flammable line follows what the step says about the product */
    ['Oil forms with non-flammable release agent', 'Oil forms with nonflammable form oil', 'Apply non flammable form release'].forEach(t => { no(t, [FLAM]); has(t, ['H-FW-005', 'H-DF-021'], ['065', '334', '335', '331', '337']); });
    check('AR1 unknown product stays possible', !!E.silP7ConfirmNotes('Oil forms')['Flammable liquid and vapor hazard']);
    check('AR1 flammable product is definite', hz('Oil forms with flammable release agent').some(x => FLAM.test(x)) && !E.silP7ConfirmNotes('Oil forms with flammable release agent')['Flammable liquid and vapor hazard']); }
  /* a named skylight keeps its own control (Codex review of c9bca67) */
  ['Set wall forms on roof near skylight', 'Install deck forms around skylight', 'Strip deck forms near smoke dome', 'Set wall forms on roof'].forEach(t => check('"' + t + '" keeps C-000555', get(t).includes(E.SIL_DATA.controls['C-000555'])));
  check('Install deck forms leaves out C-000555', !get('Install deck forms').includes(E.SIL_DATA.controls['C-000555']));
  keeps('Install deck forms', 'Install deck forms on second floor from ground level'); /* two heights named: the fall lines stay */
  /* above ground level is height (Codex review of e335896) */
  ['above ground level', 'above grade', '10 feet above ground level', 'off the ground'].forEach(p => { keeps('Install deck forms', 'Install deck forms ' + p);
    check('Set wall forms ' + p + ' shows a definite fall', get('Set wall forms ' + p).includes(E.SIL_HZ['H-BT-017'].t) && !E.silP7ConfirmNotes('Set wall forms ' + p)[E.SIL_HZ['H-BT-017'].t]); });
  /* the place is not the kind of forms (Codex review of 8e5f3ca) */
  ['Set wall forms', 'Set column forms', 'Brace wall forms', 'Strip wall forms', 'Install deck forms', 'Strip deck forms', 'Set footing forms'].forEach(b => ['near slab edge', 'at building edge', 'on elevated slab', 'on second floor', 'on footing', 'next to steel columns', 'at east wall', 'near excavation'].forEach(p => {
    const m = get(b + ' ' + p), lost = get(b).filter(x => !m.includes(x) && !/^(?:Use guardrails, covers, or barricades|Protect floor holes and openings|Use aerial lift)/.test(x)); check('"' + b + ' ' + p + '" keeps every line of "' + b + '"', lost.length === 0, lost.join(' | ')); }));
  /* slab forms above a lower level are deck forms (Codex review of b2a7159) */
  [['Install elevated slab forms', 'Install slab forms on second floor'], ['Strip elevated slab forms', 'Strip slab forms on second floor'], ['Install elevated slab forms', 'Install slab forms at height']].forEach(([a, b]) => keeps(a, b));
  keeps('Install shoring under deck', 'Shore deck'); keeps('Install shoring under slab', 'Shore up slab');
  check('Set slab edge forms on second floor stays edge work', !get('Set slab edge forms on second floor').includes(E.SIL_HZ['H-FP-003'].t));
  ['Set wall forms near slab edge', 'Set column forms at slab edge'].forEach(t => check(t + ' shows the open edge', get(t).includes(E.SIL_HZ['H-FP-001'].t)));
  check('Set wall forms on elevated slab shows a definite fall', get('Set wall forms on elevated slab').includes(E.SIL_HZ['H-BT-017'].t) && !E.silP7ConfirmNotes('Set wall forms on elevated slab')[E.SIL_HZ['H-BT-017'].t]);
  keeps('Strip deck forms', 'Strip deck forms and shores'); keeps('Install deck forms', 'Install deck forms and shoring'); 
  [['Strip deck forms', 'and pull nails'], ['Strip wall forms', 'and pull nails']].forEach(([a, b]) => { const g = get(a + ' ' + b), ids = ['C-000649', 'C-000031'].concat(/deck/.test(a) ? ['C-000650'] : []); check(a + ' ' + b + ' keeps the stripping controls', ids.every(k => g.includes(E.SIL_DATA.controls[k]))); });
  ['Strip wall forms on slab on grade', 'Strip column forms on slab on grade'].forEach(t => check(t + ' keeps the concrete strength control', get(t).includes(E.SIL_DATA.controls['C-000649'])));
  check('Strip slab on grade forms leaves it off', !get('Strip slab on grade forms').includes(E.SIL_DATA.controls['C-000649']));
  ['Inspect wall forms', 'Inspect forms before stripping', 'Check forms before setting', 'Inspect wall forms before stripping forms'].forEach(t => { const h = E.getSuggestions('hazard', t, {}).map(x => (E.SIL_HZ_BY_TEXT[E.silNorm(x)] || {}).id);
    check('"' + t + '" is an inspection only', h.includes('H-FW-001') && !h.includes('H-BT-013') && !h.includes('H-FW-002'), h.join()); }); }

/* ---------- each note states its own condition ---------- */
{ const n = E.silP7ConfirmNotes('Set wall forms'), T = i => E.SIL_HZ[i].t, sh = E.silP7ConfirmNotes('Install shoring'), oil = E.silP7ConfirmNotes('Oil forms');
  check('note on H-BT-017', /could fall to a lower level/.test(n[T('H-BT-017')])); check('note on H-BT-018', /people work below/.test(n[T('H-BT-018')])); check('note on H-FP-009', /up on the forms/.test(n[T('H-FP-009')]));
  check('shoring has separate deck and trench notes', /holds up a deck/.test(sh[T('H-BT-013')]) && /holds back a trench/.test(sh['Cave-in / trench collapse']));
  check('form release note', oil['Flammable liquid and vapor hazard'] === 'Confirm first: only if the form-release product is flammable; check its SDS');
  const r = run('Install shoring'); check('no trench line is lost on "Install shoring"', E.TASK_TO_HAZARD[12].haz.every(h => r.hz.includes(h))); }

/* ---------- the app's words, records and conditions are the approved ones (§2, §3) ---------- */
const C = k => E.SIL_DATA.controls[k] || '', NEWC = Object.keys(E.SIL_DATA.controls).filter(k => k >= 'C-000645' && k <= 'C-000657'), NEWH = E.SIL_DATA.hazards.filter(h => /^H-FW-/.test(h.id));
check('219 hazards with Package 018, 5 of them H-FW', E.SIL_DATA.hazards.length === 219 && NEWH.length === 5);
check('774 controls with Package 018, 13 of them Package 007', Object.keys(E.SIL_DATA.controls).length === 774 && NEWC.length === 13);
{ const spec = fs.readFileSync(path.join(__dirname, '..', 'SIL-PKG-007-RECONCILED.md'), 'utf8');
  NEWC.forEach(k => check('approved wording ' + k, spec.includes('| ' + k + ' | ' + C(k) + ' |')));
  NEWH.forEach(h => { const row = spec.split('\n').find(l => l.startsWith('| ' + h.id + ' | ' + h.t + ' |')) || '';
    const rels = h.c.map(([k, l]) => { const q = l.replace(/^p7:(if )?/, ''); return k + (q ? ' *(if ' + q + ')*' : ''); }).join('; ');
    check('approved record and conditions ' + h.id, row.trim().endsWith('| ' + rels + ' |'), rels); });
  E.SIL_HZ['H-BT-013'].c.filter(r => /^p7:/.test(r[1])).forEach(([k, l]) => check('approved condition on H-BT-013 ' + k, spec.includes(k + ' *(' + l.slice(3) + ')*'), l));
  const src = String(E.silP7CondOf); E.SIL_DATA.hazards.forEach(h => h.c.forEach(r => { if(/^p7:if /.test(r[1])) check('known condition ' + r[1], src.includes("case '" + r[1].slice(3).replace(/^if /, '') + "':")); }));
  check('no citation in crew text', !NEWC.some(k => /\b19(26|10)\b|\bCFR\b|\bOSHA\b|\bANSI\b|§/.test(C(k))) && !NEWH.some(h => /OSHA|CFR/.test(h.t))); }
check('conditional formwork notes reach the drawer', html.includes('silP7ConfirmNotes(sourceText)'));
{ const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8'), v = (html.match(/var APP_VERSION = '([\d.]+)'/) || [])[1], p = (html.match(/var APP_BUILD\s*=\s*'(\w+)'/) || [])[1];
  check('version, build and cache name agree', sw.includes("'adena-jsa-v" + v + '-' + p + "'"), v + '-' + p); }

console.log('SIL Package 007 — formwork');
console.log('PASS ' + pass + ' FAIL ' + fail);
if(fail){ console.log(fails.join('\n')); process.exit(1); }
