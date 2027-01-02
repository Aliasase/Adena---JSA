/* SIL Package 008 (Drill rigs) regression suite — the 32 steps and 14 pairs of SIL-PKG-008-RECONCILED.md r2 (§4, §5), the 24-inch
   utility line, the ordinary names it lists, steps with other work, and its approved words.
   Usage: node tests/sil-pkg008.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'adena-jsa.html'), 'utf8');
const a = html.indexOf('const TASK_TO_HAZARD = ['), b = html.indexOf('];', html.indexOf('const HAZ_TO_CONTROL = [')) + 2;
const e1 = html.indexOf('/* ============================================================\n   SAFETY INTELLIGENCE LIBRARY (SIL)');
const e2 = html.indexOf('/* Track how many suggestions are currently visible per drawer');
const E = {}; vm.createContext(E);
vm.runInContext(html.slice(a, b).replace('const TASK', 'var TASK').replace('const HAZ', 'var HAZ') + '\n' + html.slice(e1, e2), E);
require('./sil-layer17.js')(E); /* the layer Package 018 sits on, compared with the finished app as it goes */
require('./sil-layer16.js')(E); /* the layer Package 017 sits on, compared with the finished app as it goes */
/* Package 016 rewrites these equipment and material handling steps. This suite checks the layers under them, and sil-pkg016.js checks the same steps in the finished app. Every other step here, mixed steps included, runs on the finished app */
const P16 = /^(?:Load spoils into dump truck|Auger holes for foundations by excavator|(?:Drill piers|Drill rock|Drill post holes|Take soil samples|Work near drill rig|Raise mast|Drill blast holes|Set casing|Add drill rods) and (?:operate forklift|run excavator))$/i, was16 = t => P16.test(t || ''); { const g16 = E.getSuggestions; E.getSuggestions = (kind, text, o) => { const t = kind === 'hazard' ? text : (o || {}).task; return !was16(t) ? g16(kind, text, o) : kind === 'hazard' ? E.silHazards15(t) : E.silControls15(text, t); }; }
const norm = s => (s || '').trim().replace(/\.\s*$/, '').toLowerCase();
const hzId = {}, ctlId = {};
E.SIL_DATA.hazards.forEach(h => { hzId[norm(h.t)] = h.id; });
Object.keys(E.SIL_DATA.controls).forEach(k => { ctlId[norm(E.SIL_DATA.controls[k])] = k; });
let pass = 0, fail = 0; const fails = [];
function check(name, cond, info){ if(cond) pass++; else { fail++; fails.push('  ✗ ' + name + (info ? ' :: ' + info : '')); } }
function run(task){
  const hz = E.getSuggestions('hazard', task, {}), ctl = E.getSuggestions('control', hz.join('\n'), {task}), notes = Object.assign({}, E.silP6ConfirmNotes(task), E.silP7ConfirmNotes(task), E.silP8ConfirmNotes(task));
  const of = id => { const h = E.SIL_HZ[id]; return E.getSuggestions('control', h.t, {task}).map(x => ctlId[norm(x)] || x); };
  return {hz, notes, ids: hz.map(h => hzId[norm(h)]).filter(Boolean), cond: hz.filter(h => notes[h]).map(h => hzId[norm(h)]), ctl, cids: ctl.map(c => ctlId[norm(c)]).filter(Boolean), of};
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
  (s.cf || []).forEach(rx => { const m = r.hz.filter(h => rx.test(h)), n = r.notes; check(L + ' shows as possible ' + rx, m.length > 0 && m.every(h => n[h]), m.join(' | ')); });
  (s.sure || []).forEach(rx => { const m = r.hz.filter(h => rx.test(h)), n = r.notes; check(L + ' shows as definite ' + rx, m.length > 0 && !m.some(h => n[h]), m.join(' | ')); });
  (s.ctxt || []).forEach(rx => check(L + ' control text ' + rx, r.ctl.some(h => rx.test(h)), r.ctl.join(' | ')));
  (s.txt || []).forEach(rx => check(L + ' hazard text ' + rx, r.hz.some(h => rx.test(h)), r.hz.join(' | ')));
  (s.not || []).forEach(rx => check(L + ' no hazard text ' + rx, !r.hz.some(h => rx.test(h)), r.hz.filter(h => rx.test(h)).join(' | ')));
  (s.notCT || []).forEach(rx => check(L + ' no control text ' + rx, !r.ctl.some(h => rx.test(h)), r.ctl.filter(h => rx.test(h)).join(' | ')));
}
const HAND = 'BT-004 BT-010 BT-021 BT-026 HW-029 HW-031 BT-020', HANDTXT = [/^puncture hazard$/i, /^hand injury$/i], POURTXT = [/wet cement/i, /pump hose/i, /jackhammer/i, /concrete splash/i],
  FALLIN = /^falls into open excavation$/i, UTIL = /^underground utility strike/i, CAVE = /cave-in|soil collapse|trench/i, DEMO = /demo|collapsing material|lead or asbestos|hidden utilities/i,
  STRUCK = /^struck-by from equipment$/i, CAUGHT = /^caught-between equipment and fixed object$/i, STRAIN = /^strains and sprains from improper lifting$/i, TRIP = /^slip and trip from material in path$/i,
  HANDLING = /^crush hazard from dropped material$|^pinch points from material handling$|^struck-by from shifting material$/i, CALL811 = /^call 811 and verify all utilities/i, DIG24 = /within 24 inches of either outside edge of a marked utility, or a wider zone/i, DIG18 = /18 inches/;
const RIG = 'BT-014 RH-002 RH-016', RIGALL = 'BT-014 RH-002 RH-003 RH-006 RH-007 RH-011 RH-016 RH-032 RH-042', TRAVEL = [/^use spotters when equipment/i, /^keep workers out of equipment swing radius/i, /^wear high-visibility clothing/i];
const DRILL = {def: 'DR-001 DR-002 DR-005 BT-019', cond: 'DR-003 DF-017', off: HAND + ' BT-007 BT-013 DF-021 DF-022 DR-004 RH-030 HW-030', sure: [UTIL, FALLIN], cf: [CAUGHT], not: HANDTXT.concat(POURTXT, [CAVE]),
  on: {'DR-001': '658 659 660 026 275', 'DR-002': '664 448 449 450', 'DR-003': '665 478 480', 'DR-005': '667 054 055', 'DF-017': '668 316'}, c: '669 666 113 039 469 049', notC: '315 479 276 552 618 452 662 663', ctxt: [CALL811], notCT: [/^hand dig or hydrovac/i, /sloping, shoring/i]};
const MOVE = {def: 'DR-002', cond: 'DR-003', off: 'DR-001 DR-004 DR-005', sure: [STRUCK, CAUGHT], c: '469 663', notC: '664 659', ctxt: TRAVEL, on: {'DR-002': '663 448 449 450'}};
const RODS = {def: 'DR-001 DR-004 BT-002 BT-007', cond: RIG, off: HAND + ' DR-002 DR-005', on: {'DR-001': '658 660 026 275', 'DR-004': '660 661', 'BT-002': '004', 'BT-007': '661'}, notC: '276 671 659', not: HANDTXT.concat([DEMO])};
const MAST = {cond: 'DR-002 DR-003 DR-004 ' + RIGALL, off: 'DR-001 DR-005'};
const EITHER = {def: 'BT-019', cond: 'DR-001 DR-002 DR-003 DR-005 BT-007 ' + HAND, cf: HANDTXT.concat([UTIL, FALLIN, CAUGHT]), c: '669 666 668'};
const MOBILE = [/^blind spots around equipment$/i, /^tip-over$/i, /^backing hazard$/i, STRUCK, CAUGHT];

/* ---------- the 32 steps (§4) ---------- */
const S32 = [
  ['Unload drill rig from trailer', {def: 'DR-002 FP-020', cond: 'DR-003', off: 'DR-001', sure: [STRUCK, CAUGHT], on: {'DR-002': '662 663 448 449 450'}, ctxt: TRAVEL, c: '469', not: [HANDLING, STRAIN]}],
  ['Walk drill rig to hole location', MOVE],
  ['Move drill rig to next hole', MOVE],
  ['Set up drill rig', {def: 'DR-002 DR-003 DR-004', off: 'DR-001', sure: [STRUCK, CAUGHT], on: {'DR-002': '664 448 449 450', 'DR-003': '665 478 480', 'DR-004': '660'}, c: '469', ctxt: TRAVEL}],
  ['Set mats for drill rig', {def: 'DR-002', cond: RIG, off: 'DR-003', on: {'DR-002': '664 448 449 450'}, c: '376', sure: [/^pinch points from material handling$/i]}],
  ['Raise mast', MAST],
  ['Lower mast', MAST],
  ['Call in utility locates', {sure: [UTIL], notC: '669', ctxt: [CALL811, DIG24], not: [CAVE, FALLIN]}], /* no drilling named: the two general utility controls (SIL-PKG-009-RECONCILED.md §6) */
  ['Operate drill rig', DRILL],
  ['Drill holes with drill rig', DRILL],
  ['Drill piers', DRILL],
  ['Drill foundation holes', DRILL],
  ['Auger holes for foundations', DRILL],
  ['Drill auger cast piles', DRILL],
  ['Drill soil borings', DRILL],
  ['Take soil samples', {cond: 'DR-001', sure: [STRAIN], cf: [FALLIN], on: {'DR-001': '658 660 026 275'}, c: '671 666'}],
  ['Drill post holes with skid steer auger', {def: 'DR-001 DR-005 BT-019', cond: 'DF-017', off: 'DR-002 DR-003 ' + HAND, sure: [UTIL, FALLIN].concat(MOBILE), c: '669 666 448 449 668', notC: '452 315', not: HANDTXT}],
  ['Add drill rods', RODS],
  ['Add auger sections', RODS],
  ['Change auger', RODS],
  ['Clean auger', {def: 'DR-001 DR-004 DR-005 BT-002', off: 'DR-002', on: {'DR-001': '658 660 026 275', 'DR-005': '667 054 055', 'BT-002': '004'}}],
  ['Shovel spoils away from hole', {cond: 'DR-001 DR-005', sure: [FALLIN, TRIP, STRAIN], on: {'DR-001': '658 660 026 275'}, c: '671 666', ctxt: [/^keep all walkways/i, /^wear proper slip-resistant/i]}],
  ['Remove spoils', {cond: 'DR-001 DR-005', sure: [TRIP, STRAIN], cf: [FALLIN].concat(MOBILE), c: '671', not: [DEMO]}],
  ['Load spoils into dump truck', {off: 'DR-001 DR-002 DR-003 DR-005', sure: MOBILE}],
  ['Set casing', {def: 'DR-004 BT-002', cond: RIG, off: 'DR-001', sure: [FALLIN], on: {'DR-004': '660 661'}, c: '666'}],
  ['Set rebar cage in hole', {def: 'BT-012 BT-013', cond: 'RB-001 ' + RIG, off: 'DR-004 ' + HAND, sure: [FALLIN], c: '631 666', not: HANDTXT}],
  ['Place concrete in drilled shaft', {def: 'DF-017 DF-021 DF-022 BT-019', off: 'DR-001 DR-002', sure: [FALLIN], c: '666', txt: [/pump hose/i], not: [/fall into form/i, /jackhammer/i]}],
  ['Cover open holes', {def: 'FP-003 FP-004', off: 'DR-001 DR-002 DR-005', c: '666 618 552 553 559 039 113'}],
  ['Drill blast holes', {def: 'DR-001 DR-002 DR-005', cond: 'DR-003', off: HAND + ' DF-017', c: '668 666', cf: [FALLIN], txt: E.TASK_TO_HAZARD[39].haz.map(x => new RegExp('^' + x.replace(/[()]/g, '.') + '$')), not: HANDTXT.concat([UTIL])}],
  ['Fuel drill rig', {off: 'DR-001 DR-002', c: '670', sure: [/^flammable liquid/i, /^spill and slip/i, /^skin and chemical burns/i], not: [/^chemical exposure through/i, /^eye injury from splash/i, /^incompatible/i, /^inadequate ventilation/i, /^respiratory exposure/i]}],
  ['Raise drill mast', {def: 'DR-002 DR-003 DR-004', off: HAND + ' ' + RIGALL}],
  ['Drill rock', Object.assign({}, EITHER, {def: 'BT-019 DF-017'})]
];
S32.forEach(([t, s], i) => step(i + 1, t, s));
step(32, 'Drill post holes', Object.assign({}, EITHER, {cond: EITHER.cond + ' DF-017'}));

/* ---------- the 14 pairs (§5) ---------- */
step('P1', 'Drill holes in steel beam', {def: HAND}); step('P1', 'Drill piers', {off: HAND});
step('P2', 'Core drill concrete slab', {def: 'DF-011 DF-012'}); step('P2', 'Drill soil borings', {off: 'DF-011 DF-012'});
step('P3', 'Drill through rock with drill rig', {def: 'DF-017 DR-001 DR-002', off: HAND}); step('P3', 'Drill soil borings', {cond: 'DF-017'});
step('P4', 'Demo old wall', {txt: [DEMO]}); step('P4', 'Remove spoils', {not: [DEMO]});
step('P5', 'Excavate trench', {txt: [CAVE]}); step('P5', 'Call in utility locates', {not: [CAVE]});
step('P6', 'Pour footing', {def: 'DF-022'}); step('P6', 'Drill foundation holes', {off: 'DF-022'});
step('P7', 'Set rebar cage with crane', {def: 'BT-012 BT-013 ' + RIG}); step('P7', 'Set rebar cage in hole', {cond: RIG});
check('P8 Conduct fire drill shows no drill rig line', !run('Conduct fire drill').ids.some(h => /^H-DR/.test(h)));
step('P9', 'Shovel spoils away from hole', {c: '671'}); step('P9', 'Add drill rods', {notC: '671'});
step('P10', 'Drill post holes with skid steer auger under power lines', {def: 'DR-003', c: '665'}); step('P10', 'Drill post holes with skid steer auger', {off: 'DR-003'});
step('P11', 'Drill blast holes near buried gas line', {sure: [UTIL], c: '669'}); step('P11', 'Drill blast holes', {not: [UTIL]});
step('P12', 'Drill post holes in rock with skid steer auger', {def: 'DF-017'}); step('P12', 'Drill post holes with skid steer auger', {cond: 'DF-017'});
step('P13', 'Clean auger', {def: 'DR-001'}); step('P13', 'Clean and stack forms', {off: 'DR-001'});
step('P14', 'Excavate trench', {ctxt: [DIG24, /supervise any machine digging in that zone/i], notCT: [DIG18]});

/* ---------- the 24-inch line everywhere it shows, and nowhere the old one (E-1) ---------- */
['Excavate trench', 'Dig footing', 'Set footing forms in excavation', 'Backfill trench', 'Hand dig around utilities'].forEach(t => step('24', t, {ctxt: [DIG24], notCT: [DIG18]}));
['adena-jsa.html', 'lab/sentriq-jsa.html', 'lab/sentriq-jsa-demo.html', 'A4-LIBRARY-EXPORT.md'].forEach(f => { const x = fs.readFileSync(path.join(__dirname, '..', f), 'utf8'); check('no 18-inch utility line in ' + f, !/within 18 inches of marked utilities/.test(x) && DIG24.test(x)); });

/* ---------- ordinary names count as the same work (§4) ---------- */
{ const same = (a, list) => { const base = run(a); list.forEach(t => { const r = run(t); check('same lines: ' + t, r.hz.slice().sort().join() === base.hz.slice().sort().join() && r.hz.filter(h => r.notes[h]).sort().join() === base.hz.filter(h => base.notes[h]).sort().join(), r.ids.join()); }); };
  same('Drill piers', ['Drill drilled shafts', 'Drill shafts', 'Drill caissons', 'Install auger cast piles', 'Install drilled shafts', 'Take soil borings', 'Drill test borings', 'Soil borings', 'Auger holes', 'Auger pier holes', 'Bore holes for foundations', 'Drill holes for foundations',
    'Drill holes for light pole bases', 'Drill 24 inch pier holes', 'Drill holes with auger', 'Drill holes with truck auger', 'Run drill rig', 'Drill soldier piles', 'Drill pier foundations', 'Drill for light pole foundations', 'Drill piers for building columns', 'Drill test holes']);
  same('Move drill rig to next hole', ['Track drill rig to next pier', 'Reposition drill rig', 'Move rig to next hole', 'Drive drill rig to site', 'Tram drill rig to next hole']);
  same('Set up drill rig', ['Level drill rig', 'Set up rig over hole', 'Set outriggers on drill rig', 'Set up truck mounted drill rig']);
  same('Unload drill rig from trailer', ['Load drill rig on trailer', 'Load drill rig onto lowboy', 'Load out drill rig']); same('Mobilize drill rig', ['Demobilize drill rig', 'Demob drill rig', 'Mob drill rig to site']);
  same('Raise drill mast', ['Lower drill mast', 'Raise mast on drill rig', 'Raise rig mast', 'Lay down mast on drill rig']);
  same('Add drill rods', ['Remove drill rods', 'Pull drill rods', 'Trip rods out of hole', 'Remove auger sections', 'Change auger teeth', 'Change drill bit on rig', 'Add rods to drill rig', 'Remove drill bit from auger', 'Remove drill steel', 'Raise auger']);
  same('Clean auger', ['Clean mud off auger', 'Knock dirt off auger', 'Clear auger jam']);
  same('Set casing', ['Install casing', 'Remove casing', 'Install steel casing', 'Set steel casing']);
  same('Set rebar cage in hole', ['Set rebar cage in drilled shaft', 'Install rebar cage in shaft']);
  same('Place concrete in drilled shaft', ['Pour drilled shafts', 'Pour caissons', 'Pour concrete in pier holes']);
  same('Cover open holes', ['Cover pier holes', 'Cover drilled shafts', 'Barricade open shaft', 'Guard open holes', 'Cover bore holes']);
  same('Shovel spoils away from hole', ['Shovel cuttings', 'Shovel dirt away from hole']); same('Remove spoils', ['Haul spoils', 'Spread spoils']);
  same('Call in utility locates', ['Call 811', 'Locate utilities', 'Mark utilities', 'Verify utility locates', 'Call in locates before digging']);
  same('Drill rock', ['Drill holes in rock', 'Drill into bedrock']); same('Drill post holes', ['Drill holes for fence posts']); same('Take soil samples', ['Collect soil samples', 'Split spoon sampling']); same('Fuel drill rig', ['Refuel drill rig']); }

/* ---------- other ordinary steps around the rig ---------- */
step('o', 'Work near drill rig', {cond: 'DR-001 DR-002 DR-003 DR-005'}); step('o', 'Inspect drill rig', {cond: 'DR-001 DR-004', c: '660'}); step('o', 'Service drill rig', {def: 'DR-001 DR-004', c: '660'});
step('o', 'Drill piers near power lines', {def: 'DR-001 DR-003'}); step('o', 'Set casing with crane', {def: 'DR-004 ' + RIG}); step('o', 'Drill post holes with skid steer auger near trench', {def: 'DR-001', c: '452', txt: [CAVE]});
['Measure hole depth', 'Clean out drilled shaft', 'Inspect drilled shaft'].forEach(t => step('o', t, {cond: 'DR-001', cf: [FALLIN], c: '666'})); step('o', 'Lower casing into hole', {def: 'DR-004 ' + RIG, sure: [FALLIN]}); step('o', 'Pull auger out of hole', {def: 'DR-001 DR-004', off: 'DR-002'});
step('o', 'Pour auger cast piles', {def: 'DR-001 DF-022', not: [/jackhammer/i]}); step('o', 'Drill post holes with two man auger', {def: HAND, sure: [UTIL], off: 'DR-002'});

/* ---------- words that only look like rig work show no drill rig line ---------- */
['Drill holes', 'Change drill bit', 'Drill steel with mag drill', 'Drill steel angle with a cordless drill', 'Drill holes in footing for dowels', 'Drill holes for anchor bolts', 'Drill holes in concrete pier for anchors', 'Drill pile caps for dowels', 'Drill holes in foundation wall', 'Drill holes for handrail posts',
 'Bore holes in studs', 'Drill and tap holes', 'Core drill slab', 'Clean auger conveyor', 'Remove auger from conveyor', 'Install door casing', 'Remove casing from pump', 'Raise light tower mast', 'Install mast climber', 'Align pump shaft', 'Install guardrail at elevator shaft', 'Take concrete samples',
 'Cover holes in deck', 'Rig up chain fall', 'Move rigging to laydown', 'Sharpen drill bits', 'Fuel generator', 'Conduct fire drill', 'Backfill holes', 'Inspect bolt holes', 'Drill rock with jackleg', 'Directional drill under road', 'Drill rig training'].forEach(t => check('"' + t + '" shows no drill rig line', !run(t).ids.some(h => /^H-DR/.test(h)), run(t).ids.join()));

/* ---------- other work in the same step takes nothing away from the rig work, and loses nothing itself ---------- */
{ const memo = {}, get = t => memo[t] || (memo[t] = (() => { const h = E.getSuggestions('hazard', t, {}); return {h, c: E.getSuggestions('control', h.join('\n'), {task: t})}; })());
  const lc = s => s[0].toLowerCase() + s.slice(1), keeps = (base, t) => { const m = get(t).h, lost = get(base).h.filter(x => !m.includes(x)); check('"' + t + '" keeps every hazard of "' + base + '"', lost.length === 0, lost.join(' | ')); };
  const JOBS = ['Unload drill rig from trailer', 'Move drill rig to next hole', 'Set up drill rig', 'Set mats for drill rig', 'Raise drill mast', 'Call in utility locates', 'Operate drill rig', 'Drill piers', 'Auger holes for foundations', 'Take soil samples', 'Drill post holes with skid steer auger', 'Add drill rods', 'Change auger',
    'Clean auger', 'Shovel spoils away from hole', 'Remove spoils', 'Set casing', 'Set rebar cage in hole', 'Place concrete in drilled shaft', 'Cover open holes', 'Drill blast holes', 'Fuel drill rig'];
  JOBS.forEach(a => JOBS.forEach(b => { if(a !== b){ const t = a + ' and ' + lc(b); keeps(a, t); keeps(b, t); } }));
  ['Drill holes in steel beam', 'Core drill concrete slab', 'Weld embeds', 'Demo old wall', 'Pour footing', 'Set wall forms', 'Install conduit', 'Remove concrete wall', 'Install anchor bolts', 'Unload material from truck', 'Paint handrail', 'Install metal decking', 'Drill holes for anchor bolts', 'Set footing forms', 'Lift beam with crane'].forEach(o =>
    ['Drill piers', 'Move drill rig to next hole', 'Add drill rods', 'Set casing', 'Remove spoils', 'Clean auger', 'Call in utility locates', 'Shovel spoils away from hole'].forEach(a => [a + ' and ' + lc(o), o + ' and ' + lc(a)].forEach(t => { keeps(a, t); if(!/^Lift/.test(o)) keeps(o, t); })));
  JOBS.concat('Drill rock').forEach(a => ['near trench', 'near power lines', 'on slope', 'near slab edge', 'next to building', 'near steel columns', 'at night', 'on mine site'].forEach(p => keeps(a, a + ' ' + p)));
  /* one utility instruction on rig steps, two only if trench work has its own */
  check('Drill piers shows one utility distance', get('Drill piers').c.filter(x => /24 inches/.test(x)).length === 1);
  ['Excavate trench and drill piers', 'Drill piers near trench'].forEach(t => { check(t + ' keeps the trench lines', get(t).h.some(x => CAVE.test(x)) && get(t).c.some(x => /sloping, shoring/i.test(x))); check(t + ' shows one utility distance', get(t).c.filter(x => /24 inches/.test(x)).length === 1); }); }

/* ---------- a line that other work makes certain carries no "Confirm first" note (Codex review of 2b1f9a8) ---------- */
{ const sure = (t, re) => { const r = run(t), m = r.hz.filter(h => re.test(h)); check('definite in "' + t + '": ' + re, m.length > 0 && m.every(h => !r.notes[h]), m.map(h => r.notes[h]).join(' | ')); };
  const JOBS = {'operate forklift': MOBILE, 'excavate trench': [FALLIN, UTIL, CAVE], 'run excavator': MOBILE, 'unload material from truck': [STRAIN, TRIP, /^pinch points/i], 'demo old wall': [/^falling debris/i], 'lift beam with crane': [/^struck by, or caught between, a suspended/i]};
  ['Drill piers', 'Drill rock', 'Drill post holes', 'Take soil samples', 'Remove spoils', 'Work near drill rig', 'Raise mast', 'Drill blast holes', 'Set casing', 'Add drill rods'].forEach(a => Object.entries(JOBS).forEach(([j, l]) => l.forEach(re => sure(a + ' and ' + j, re))));
  ['Drill piers beside operating forklift', 'Drill rock near operating loader', 'Take soil samples beside excavator'].forEach(t => { sure(t, CAUGHT); check(t + ' keeps the equipment controls', run(t).ctl.some(x => /^keep body parts out of all crush zones/i.test(x))); });
  sure('Drill piers and set footing forms', FALLIN); sure('Drill piers and set footing forms', UTIL); step('n', 'Set footing forms', {cf: [FALLIN, UTIL]}); }

/* ---------- what stands beside the rig work takes nothing away from it, hazards or controls (Codex review of d849ec9) ---------- */
{ const get = t => { const h = E.getSuggestions('hazard', t, {}), n = E.silP8ConfirmNotes(t); return {h, c: E.getSuggestions('control', h.join('\n'), {task: t}), n}; };
  ['Move drill rig to next hole', 'Set up drill rig', 'Raise drill mast', 'Operate drill rig', 'Drill piers', 'Auger holes for foundations', 'Drill post holes with skid steer auger', 'Take soil samples', 'Add drill rods', 'Clean auger', 'Shovel spoils away from hole', 'Set casing', 'Place concrete in drilled shaft', 'Cover open holes'].forEach(a => { const b = get(a);
    ['beside excavator', 'near telehandler', 'beside operating forklift', 'near skid steer', 'behind backhoe', 'near conveyor', 'near hopper', 'near tunnel', 'near anchor bolts', 'near concrete wall', 'near pump', 'near helical piles', 'by excavator', 'near rock face', 'near crane'].forEach(p => { const m = get(a + ' ' + p);
      const lost = b.h.filter(x => !m.h.includes(x)).concat(b.c.filter(x => !m.c.includes(x)), b.h.filter(x => !b.n[x] && m.n[x])); check('"' + a + ' ' + p + '" keeps every hazard and control of "' + a + '"', lost.length === 0, lost.join(' | ')); }); });
  step('b', 'Drill piers beside excavator', {def: 'DR-002', cond: 'DR-003 DF-017', c: '664 665'}); step('b', 'Drill piers with excavator auger', {def: 'DR-001', off: 'DR-002'}); step('b', 'Drill piers near concrete wall', {cond: 'DF-017'});
  step('b', 'Drill piers with drill rig beside skid steer', {def: 'DR-002'}); step('b', 'Dig post holes with auger on skid steer', {def: 'DR-001', off: 'DR-002'}); }

/* ---------- covering a drilled opening is a cover task, not drilling (Architect review of d849ec9, finding 1) ---------- */
{ const get = t => { const h = E.getSuggestions('hazard', t, {}); return {h, c: E.getSuggestions('control', h.join('\n'), {task: t})}; };
  const same = (a, b) => a.length === b.length && a.every(x => b.includes(x)), ref = get('Cover holes in deck'), hole = get('Cover hole');
  ['Cover open drilled holes', 'Cover open drill casing', 'Cover drilled holes', 'Cover drill holes', 'Cover open casing', 'Cap casing', 'Cover drilled openings', 'Guard drilled pier holes'].forEach(t => { const g = get(t);
    check('"' + t + '" shows the same hazards as "Cover holes in deck"', same(g.h, ref.h), g.h.join(' | ')); check('"' + t + '" keeps every control of "Cover holes in deck"', ref.c.every(x => g.c.includes(x)), ref.c.filter(x => !g.c.includes(x)).join(' | '));
    step('b', t, {c: '666 552 553 559 039 618'}); });
  const hand = get('Drill holes in steel beam'), both = get('Cover drilled holes and drill holes in steel beam');
  check('covering plus real hand drilling keeps every hand drilling hazard', hand.h.every(x => both.h.includes(x)), hand.h.filter(x => !both.h.includes(x)).join(' | ')); check('and every hand drilling control', hand.c.every(x => both.c.includes(x)), hand.c.filter(x => !both.c.includes(x)).join(' | ')); check('and the cover hazards', hole.h.every(x => both.h.includes(x)));
  /* what the rig stands on takes nothing away from setting it up (Codex review of 84821df) */
  [['Set up drill rig near power lines', 'Set up drill rig on mats near power lines'], ['Set up drill rig', 'Set up drill rig on cribbing'], ['Set up drill rig', 'Set up drill rig on timber mats'], ['Move drill rig to next hole', 'Move drill rig on mats to next hole']].forEach(([a, b]) => { const x = get(a), y = get(b);
    check('"' + b + '" keeps every hazard of "' + a + '"', x.h.every(z => y.h.includes(z)), x.h.filter(z => !y.h.includes(z)).join(' | ')); check('"' + b + '" keeps every control of "' + a + '"', x.c.every(z => y.c.includes(z)), x.c.filter(z => !y.c.includes(z)).join(' | ')); }); }

/* ---------- and the other way round: an ordinary step beside the rig, an auger or a drilled shaft keeps all of its own lines (Codex review of 3b5a37e) ---------- */
{ const get = t => { const h = E.getSuggestions('hazard', t, {}), n = E.silP8ConfirmNotes(t); return {h, c: E.getSuggestions('control', h.join('\n'), {task: t}), n}; };
  ['Drill holes in steel beam', 'Drill anchor bolt holes in slab', 'Drill dowel holes', 'Core drill slab', 'Drill holes', 'Drill rock', 'Dig trench', 'Pour slab', 'Place concrete', 'Tie rebar', 'Weld embeds', 'Set forms', 'Move material with forklift', 'Set up scaffold', 'Backfill trench', 'Demo wall'].forEach(a => { const b = get(a);
    ['near auger', 'beside auger', 'next to auger', 'near drill rig', 'beside drill rig', 'behind drill rig', 'away from drill rig', 'near drilled shaft', 'beside caisson'].forEach(p => { const t = a + ' ' + p, m = get(t);
      const lost = b.h.filter(x => !m.h.includes(x)).concat(b.c.filter(x => !m.c.includes(x)), b.h.filter(x => !b.n[x] && m.n[x])); check('"' + t + '" keeps every hazard and control of "' + a + '"', lost.length === 0, lost.join(' | '));
      if(/drill rig/.test(p)) check('"' + t + '" also shows the rig beside it', m.h.some(x => /drill rig/i.test(x)), ''); }); });
  step('b', 'Drill piers with drill rig near auger', {def: 'DR-001 DR-002'}); step('b', 'Drill holes with auger', {def: 'DR-001 DR-002'}); step('b', 'Drill holes by drill rig', {def: 'DR-001 DR-002'}); }

/* ---------- fueling the rig or calling in locates never takes a line from other work in the step (Codex review of 12ad7f2) ---------- */
{ const get = t => { const h = E.getSuggestions('hazard', t, {}); return {h, c: E.getSuggestions('control', h.join('\n'), {task: t})}; };
  [['Fuel drill rig', ['mix hardener', 'change oil', 'mix epoxy', 'apply adhesive', 'handle solvent', 'grease fittings', 'clean parts with acid']],
   ['Call in utility locates', ['excavate footings', 'set trench box', 'slope excavation', 'install sheet pile', 'dig test holes', 'mix hardener', 'pour slab']],
   ['Fuel drill rig', ['weld embeds', 'cut rebar', 'tie rebar', 'set forms']]].forEach(([a, l]) => l.forEach(o => { const m = get(a + ' and ' + o);
    [a, o].forEach(b => { const x = get(b), lost = x.h.filter(z => !m.h.includes(z)).concat(b === o ? x.c.filter(z => !m.c.includes(z) && !(/24 inches/.test(z) && m.c.some(y => /24 inches/.test(y)))) : []); /* the 24-inch line shows once, in either wording */ check('"' + a + ' and ' + o + '" keeps the lines of "' + b + '"', lost.length === 0, lost.join(' | ')); }); }));
  const f = get('Fuel drill rig'); check('"Fuel drill rig" alone shows no chemical mixing lines', !f.h.includes('Incompatible chemical reaction'), f.h.join(' | ')); }

/* ---------- mixed steps: each clause keeps its own reading, hazards, controls and certainty (Codex review of 79c22d5) ---------- */
{ const get = t => { const h = E.getSuggestions('hazard', t, {}), n = Object.assign({}, E.silP8ConfirmNotes(t), E.silP13ConfirmNotes(t)); return {h, c: E.getSuggestions('control', h.join('\n'), {task: t}), n}; };
  const same = x => /24 inches/.test(x), weak = /^(?:Use wet cutting|Use HEPA vacuum attachment|Review SDS for silica)/; /* shown once; the drilling silica controls take their place */
  ['Drill concrete wall', 'Drill steel plate', 'Drill concrete slab', 'Drill curb', 'Drill masonry wall', 'Grind steel', 'Tie rebar', 'Inspect slings', 'Mix grout', 'Pour footing', 'Install metal decking', 'Clean up debris near trench', 'Drill holes in steel beam'].forEach(o => { const x = get(o);
    ['Set up rig over hole', 'Set up drill rig near trench', 'Drill piers', 'Drill caissons near auger', 'Call in utility locates', 'Change auger', 'Set mats for drill rig'].forEach(a => [a + ' and ' + o[0].toLowerCase() + o.slice(1), o + ', ' + a[0].toLowerCase() + a.slice(1)].forEach(t => { const m = get(t);
      check('"' + t + '" keeps every hazard of "' + o + '"', x.h.every(z => m.h.includes(z)), x.h.filter(z => !m.h.includes(z)).join(' | '));
      check('"' + t + '" adds no doubt to a hazard of "' + o + '"', x.h.every(z => x.n[z] || !m.n[z]), x.h.filter(z => !x.n[z] && m.n[z]).join(' | ')); })); });
  ['Drill concrete wall', 'Drill steel plate'].forEach(o => { const x = get(o), m = get('Set up rig over hole and ' + o.toLowerCase()); check('"Set up rig over hole and ' + o.toLowerCase() + '" keeps every control of "' + o + '"', x.c.every(z => m.c.includes(z) || weak.test(z)), x.c.filter(z => !m.c.includes(z)).join(' | ')); });
  [['Set up drill rig near trench and drill piers through rock', true], ['Set up drill rig near trench and drill piers', false], ['Drill piers through rock near trench', true], ['Drill piers near rock wall', false]].forEach(([t, sure]) => { const m = get(t), k = m.h.find(z => /silica/i.test(z)); check('"' + t + '" shows silica as ' + (sure ? 'certain' : 'to confirm'), !!k && !m.n[k] === sure, String(m.n[k])); });
  step('b', 'Drill column footings with drill rig', {def: 'DR-001 DR-002'}); step('b', 'Drill concrete with drill rig', {def: 'DR-001 DR-002'}); }

/* ---------- odd word orders never stop the app ---------- */
{ const W = 'drill drilling auger rig drill rig mast raise lower rock post holes pier casing spoils remove set and then , near beside cage rebar crane bit rods concrete trench for in the foundation locates cover shaft samples fuel work clear'.split(' '); let s = 11, bad = ''; const r = n => { s = (s * 1103515245 + 12345) % 2147483648; return Math.floor(s / 65536) % n; };
  ['Drill and blast rock', 'Drill and blast rock and grind steel', 'Drill and shoot'].forEach(t => { let n = 0; try { n = E.getSuggestions('hazard', t, {}).length; E.silP8ConfirmNotes(t); } catch(e){ n = -1; } check('"' + t + '" returns without an error', n >= 0, String(n)); });
  for(let i = 0; i < 400 && !bad; i++){ const t = Array.from({length: 3 + r(8)}, () => W[r(W.length)]).join(' '); try { const h = E.getSuggestions('hazard', t, {}); E.silP8ConfirmNotes(t); E.getSuggestions('control', h.join('\n'), {task: t}); } catch(e){ bad = t + ' :: ' + e.message; } }
  check('400 odd word orders all return suggestions without an error', !bad, bad); }

/* ---------- a drill rig hazard entered on a step that names no rig keeps its controls ---------- */
E.SIL_DATA.hazards.filter(h => /^H-DR-/.test(h.id)).forEach(h => { const got = E.getSuggestions('control', h.t, {task: 'Prepare work area'}).map(x => ctlId[norm(x)]);
  const want = h.c.filter(r => !/named|reach the face/.test(r[1])).map(r => r[0]); check(h.id + ' entered on another step keeps its controls', want.length > 0 && got.join() === want.join(), got.join()); });

/* ---------- each note states its own condition ---------- */
{ const T = i => E.SIL_HZ[i].t, n = (t, k) => (E.silP8ConfirmNotes(t)[/^H-/.test(k) ? T(k) : k] || '').replace('Confirm first: only if ', ''), is = (t, k, want) => check('note on ' + k + ' for ' + t, n(t, k) === want, n(t, k));
  is('Raise mast', 'H-DR-002', 'it is a drill rig mast'); is('Raise mast', 'H-BT-014', 'a load is lifted'); is('Drill rock', 'H-DR-001', 'a drill rig or auger is used'); is('Drill rock', 'H-BT-010', 'a handheld drill is used'); is('Drill post holes', 'Puncture hazard', 'a handheld drill is used');
  is('Drill piers', 'H-DR-003', 'power lines are near'); is('Drill piers', 'H-DF-017', 'drilling in rock or concrete, or it raises silica dust'); is('Drill piers', 'Caught-between equipment and fixed object', 'the rig swings or moves near people');
  is('Take soil samples', 'H-DR-001', 'near a rig that could move or restart'); is('Take soil samples', 'Falls into open excavation', 'a hole is open nearby'); is('Drill blast holes', 'Falls into open excavation', 'the hole is big enough to step or fall into');
  is('Remove spoils', 'Tip-over', 'equipment loads or hauls the spoils'); is('Set mats for drill rig', 'H-BT-014', 'the mats are lifted'); is('Set rebar cage in hole', 'H-BT-014', 'the cage is lifted'); is('Set rebar cage in hole', 'H-RB-001', 'bar ends stick up'); is('Add drill rods', 'H-BT-014', 'a hoist line lifts them');
  check('conditional drill rig notes reach the drawer', html.includes('silP8ConfirmNotes(sourceText)')); }

/* ---------- the app's words, records and conditions are the approved ones (§2, §3) ---------- */
const C = k => E.SIL_DATA.controls[k] || '', NEWC = Object.keys(E.SIL_DATA.controls).filter(k => k >= 'C-000658' && k <= 'C-000671'), NEWH = E.SIL_DATA.hazards.filter(h => /^H-DR-/.test(h.id));
check('219 hazards, 5 of them H-DR', E.SIL_DATA.hazards.length === 219 && NEWH.length === 5);
check('774 controls, 14 of them new', Object.keys(E.SIL_DATA.controls).length === 774 && NEWC.length === 14);
{ const spec = fs.readFileSync(path.join(__dirname, '..', 'SIL-PKG-008-RECONCILED.md'), 'utf8');
  NEWC.forEach(k => check('approved wording ' + k, spec.includes('| ' + k + ' | ' + C(k) + ' |')));
  NEWH.forEach(h => { const row = spec.split('\n').find(l => l.startsWith('| ' + h.id + ' | ' + h.t + ' |')) || '';
    const rels = h.c.map(([k, l]) => { const q = l.replace(/^p8:(if )?/, ''); return k + (q ? ' *(if ' + q + ')*' : ''); }).join('; ');
    check('approved record and conditions ' + h.id, row.trim().endsWith('| ' + rels + ' |'), rels); });
  check('approved 24-inch wording', spec.includes('"' + E.SIL_P8_HANDDIG + '"') && E.HAZ_TO_CONTROL.some(e => e.controls.includes(E.SIL_P8_HANDDIG)));
  const src = String(E.silP8Cond); E.SIL_DATA.hazards.forEach(h => h.c.forEach(r => { if(/^p8:if /.test(r[1])) check('known condition ' + r[1], src.includes("case '" + r[1].slice(3).replace(/^if /, '') + "':")); }));
  const lib = new Set([].concat(...E.TASK_TO_HAZARD.map(e => e.haz))), oldc = new Set([].concat(...E.HAZ_TO_CONTROL.map(e => e.controls)));
  ['SIL_P8_FALL', 'SIL_P8_UTIL', 'SIL_P8_STRUCK', 'SIL_P8_CAUGHT', 'SIL_P8_STRAIN', 'SIL_P8_TRIP', 'SIL_P8_PINCH', 'SIL_P8_FLAM', 'SIL_P8_TIP', 'SIL_P8_BLASTDUST'].forEach(k => check('old line exists: ' + k, lib.has(E[k]))); check('old 811 control exists', oldc.has(E.SIL_P8_811));
  check('no citation in crew text', !NEWC.some(k => /\b19(26|10)\b|\bCFR\b|\bOSHA\b|\bANSI\b|\bMSHA\b|\bNIOSH\b|§/.test(C(k))) && !NEWH.some(h => /OSHA|CFR|MSHA/.test(h.t))); }
{ const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8'), v = (html.match(/var APP_VERSION = '([\d.]+)'/) || [])[1], p = (html.match(/var APP_BUILD\s*=\s*'(\w+)'/) || [])[1];
  check('version, build and cache name agree', sw.includes("'adena-jsa-v" + v + '-' + p + "'"), v + '-' + p); }

console.log('SIL Package 008 — drill rigs');
console.log('PASS ' + pass + ' FAIL ' + fail);
if(fail){ console.log(fails.join('\n')); process.exit(1); }
