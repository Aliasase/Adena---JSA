/* SIL Package 005 regression suite — the 100 scenarios of SIL-PKG-005-REGRESSION.md r3, its library checks W-1 to W-14,
   and the Engineer's wording checks. Runs against the engine embedded in ../adena-jsa.html.
   Usage: node tests/sil-pkg005.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'adena-jsa.html'), 'utf8');
const a = html.indexOf('const TASK_TO_HAZARD = [');
const b = html.indexOf('];', html.indexOf('const HAZ_TO_CONTROL = [')) + 2;
const e1 = html.indexOf('/* ============================================================\n   SAFETY INTELLIGENCE LIBRARY (SIL)');
const e2 = html.indexOf('/* Track how many suggestions are currently visible per drawer');
const code = html.slice(a, b).replace('const TASK', 'var TASK').replace('const HAZ', 'var HAZ') + '\n' + html.slice(e1, e2);
const E = {}; vm.createContext(E); vm.runInContext(code, E);
require('./sil-layer17.js')(E); /* the layer Package 018 sits on, compared with the finished app as it goes */
require('./sil-layer16.js')(E); /* the layer Package 017 sits on, compared with the finished app as it goes */
const norm = s => (s || '').trim().replace(/\.\s*$/, '').toLowerCase();
const hzId = {}; E.SIL_DATA.hazards.forEach(h => { hzId[norm(h.t)] = h.id; });
const ctlId = {}; Object.keys(E.SIL_DATA.controls).forEach(k => { ctlId[norm(E.SIL_DATA.controls[k])] = k; });
let pass = 0, fail = 0; const fails = [];
function check(name, cond, info){ if(cond) pass++; else { fail++; fails.push('  ✗ ' + name + (info ? ' :: ' + info : '')); } }
function controls(hz, task){ const ctl = E.getSuggestions('control', [].concat(hz).join('\n'), {task}); return {ctl, cids: ctl.map(c => ctlId[norm(c)]).filter(Boolean)}; }
function run(task){
  const hz = E.getSuggestions('hazard', task, {});
  return Object.assign({hz, ids: hz.map(h => hzId[norm(h)]).filter(Boolean), c: E.silConcepts(task)}, controls(hz, task));
}
/* hazard lines of an old-library entry that are not the words of a canonical record */
const ownLines = n => E.TASK_TO_HAZARD[n - 1].haz.filter(s => !hzId[norm(s)]);
const CASES = require('./sil-pkg005-cases.js'), {TRENCH, LOCKOUT, VEHICLE, ORDER} = CASES;
function scenario([id, task, s]){
  const r = run(task), L = id + ' ' + task;
  (s.inc || []).forEach(h => check(L + ' shows ' + h, r.ids.includes(h), r.ids.join(',')));
  (s.incC || []).forEach(x => check(L + ' control ' + x, r.cids.includes(x), r.cids.join(',')));
  (s.excH || []).forEach(h => check(L + ' does not show ' + h, !r.ids.includes(h)));
  (s.excC || []).forEach(x => check(L + ' no control ' + x, !r.cids.includes(x)));
  (s.excT || []).forEach(rx => check(L + ' no hazard text ' + rx, !r.hz.some(h => rx.test(h)), r.hz.filter(h => rx.test(h)).join(' | ')));
  (s.excCT || []).forEach(rx => check(L + ' no control text ' + rx, !r.ctl.some(h => rx.test(h)), r.ctl.filter(h => rx.test(h)).join(' | ')));
  (s.incCT || []).forEach(rx => check(L + ' control text ' + rx, r.ctl.some(h => rx.test(h))));
  const has = n => ownLines(n).filter(l => r.hz.some(h => norm(h) === norm(l)));
  (s.excLeg || []).forEach(n => check(L + ' no old-library lines of entry ' + n, !has(n).length, has(n).join(' | ')));
  (s.incLeg || []).forEach(n => check(L + ' keeps old-library lines of entry ' + n, has(n).length > 0));
  if(s.firstC) check(L + ' first control ' + s.firstC, r.cids[0] === s.firstC, r.cids.slice(0, 3).join(','));
  if(s.first) check(L + ' first hazard ' + s.first, r.ids[0] === s.first, r.ids.slice(0, 4).join(','));
}
check('100 scenarios', CASES.length === 100, String(CASES.length));
CASES.forEach(scenario);

/* ---------- library ---------- */
const C = id => E.SIL_DATA.controls[id] || '', H = id => E.SIL_HZ[id];
const NEWC = Object.keys(E.SIL_DATA.controls).filter(k => k >= 'C-000551' && k <= 'C-000630');
const NEWH = E.SIL_DATA.hazards.filter(h => /^H-FP-/.test(h.id));
check('219 hazards with Package 018, 24 of them H-FP', E.SIL_DATA.hazards.length === 219 && NEWH.length === 24);
check('770 controls with Package 018, 80 of them Package 005', Object.keys(E.SIL_DATA.controls).length === 770 && NEWC.length === 80);
/* the app's words, records and conditions are the approved ones (SIL-PKG-005.md §3, §4) */
{ const spec = fs.readFileSync(path.join(__dirname, '..', 'SIL-PKG-005.md'), 'utf8');
  NEWC.forEach(k => check('approved wording ' + k, spec.includes('| ' + k + ' | ' + C(k) + ' |')));
  NEWH.forEach(h => {
    const rels = h.c.map(([id, l]) => { const k = l.replace(/^p5:(if )?/, ''); return id + (k ? ' *(if ' + k + ')*' : ''); }).join('; ');
    const row = spec.split('\n').find(l => l.startsWith('| ' + h.id + ' | ' + h.t + ' |'));
    check('approved record and conditions ' + h.id, !!row && row.trim().endsWith('| ' + rels + ' |'), rels); });
  ['H-BT-017', 'H-BT-018', 'H-DF-026', 'H-DF-043', 'H-DF-044'].forEach(id => {
    const rels = H(id).c.filter(x => /^p5:/.test(x[1])).map(([k, l]) => { const q = l.replace(/^p5:(if )?/, ''); return k + (q ? ' *(if ' + q + ')*' : ''); }).join('; ');
    const row = spec.split('\n').find(l => l.startsWith('| ' + id + ' (')); check('approved additions ' + id, !!row && row.trim().endsWith('| ' + rels + ' |'), rels); });
  [...spec.matchAll(/^\| T-2\d \| (C-\d{6}) \| (.*?) \| (.*?) \| /gm)].forEach(m => {
    check('wording change ' + m[1], C(m[1]) === m[3], C(m[1])); check('old wording gone ' + m[1], !Object.values(E.SIL_DATA.controls).includes(m[2])); });
}
/* every condition label is one the engine knows: with all concepts true it can be met */
{ const src = String(E.silP5Cond); const labels = new Set();
  E.SIL_DATA.hazards.forEach(h => h.c.forEach(r => { if(/^p5:/.test(r[1])) labels.add(r[1].slice(3).replace(/^if /, '')); }));
  labels.forEach(l => check('known condition: ' + (l || '(always)'), src.includes("case '" + l + "':"))); }

/* ---------- W-1 to W-14 ---------- */
const CITE = /\b19(26|10)\b|\bCFR\b|\bOSHA\b|\bANSI\b|§/;
check('W-1 no regulation number in the new controls or hazards', !NEWC.some(k => CITE.test(C(k))) && !NEWH.some(h => CITE.test(h.t)));
{ const num = NEWC.filter(k => /\d/.test(C(k).replace('100%', ''))), dim = NEWC.filter(k => /\d+ ?(feet|foot|inch|degrees?)/i.test(C(k))), load = NEWC.filter(k => /twice/i.test(C(k)));
  check('W-2 only C-000577 and C-000627 state a dimension', num.join() === 'C-000577,C-000627' && dim.join() === num.join(), num.join());
  check('W-2 only C-000552 states a load rule', load.join() === 'C-000552', load.join()); }
check('W-3 C-000039 unchanged', C('C-000039') === 'Use required fall protection when exposed to a fall hazard of 6 feet or greater, or at a lower height where required');
/* W-4: every line that §7 replaces, saved in a JSA, still finds its controls */
[['Overreaching and loss of balance', 'Work from ladder', 'C-000580'], ['Slip or trip on ladder rungs', 'Work from ladder', 'C-000579'],
 ['Unstable ladder setup', 'Work from ladder', 'C-000576'], ['Contact with electrical sources', 'Work from ladder', 'C-000584'],
 ['Contact with electrical sources', 'Move extension ladder near power lines', 'C-000585'],
 ['Unstable platform or plank', 'Work from scaffold', 'C-000594'], ['Overloading platform', 'Work from scaffold', 'C-000596'],
 ['Overloading platform', 'Work from scissor lift', 'C-000606'], ['Inadequate tie-in to structure', 'Build scaffold', 'C-000593'],
 ['Pinch points during erection and dismantling', 'Dismantle scaffold', 'C-000002'], ['Improper access / egress to scaffold', 'Work from scaffold', 'C-000586'],
 ['Equipment movement / unexpected travel', 'Drive scissor lift', 'C-000608'], ['Electrical contact from boom', 'Work from boom lift', 'C-000585'],
 ['Fall exposure at leading edge and open sides', 'Work at leading edge', 'C-000557'], ['Fall exposure at leading edge and roof perimeter', 'Install roofing at edge', 'C-000557'],
 ['Fall from ladder', 'Work from ladder', 'C-000575'], ['Ladder shifting or kick-out', 'Work from ladder', 'C-000576'], ['Improper access / egress', 'Work from ladder', 'C-000587'],
 ['Fall from scaffold platform', 'Work from scaffold', 'C-000595'], ['Scaffold collapse from overload or improper erection', 'Build scaffold', 'C-000590'],
 ['Struck-by from scaffold components', 'Build scaffold', 'C-000598'], ['Fall from aerial lift platform', 'Work from boom lift', 'C-000040'],
 ['Tip-over on uneven or soft ground', 'Drive scissor lift', 'C-000605'], ['Crushing / caught-between at overhead obstructions', 'Drive scissor lift', 'C-000607'],
 ['Struck-by from lift movement', 'Drive scissor lift', 'C-000608']
].forEach(([line, task, k]) => { const r = controls(line, task); check('W-4 saved "' + line + '" on "' + task + '" finds ' + k, r.cids.includes(k), r.cids.join(','));
  check('W-4 saved "' + line + '" finds controls with no step text', controls(line, '').ctl.length > 0); });
const STEPS = CASES.map(x => x[1]);
STEPS.forEach(t => { const r = run(t), fp = r.hz.filter(h => /^H-FP-/.test(hzId[norm(h)] || '')); if(!fp.length) return; const k = controls(fp, t);
  if(!/excavat|trench/i.test(t)) check('W-5 no trench control from a fall or access hazard: ' + t, !k.ctl.some(x => TRENCH.test(x)));
  if(!r.c.p5Elec) check('W-6 no lockout control from a fall or access hazard: ' + t, !k.ctl.some(x => LOCKOUT.test(x))); });
check('W-7 C-000561 never allows a guardrail as an anchor', /^Never tie off to a guardrail\./.test(C('C-000561')));
['Work from suspended scaffold', 'Work from swing stage', 'Paint from a two-point suspended scaffold'].forEach(t => { const r = run(t); check('W-8 ' + t, r.cids.includes('C-000600') && !r.cids.includes('C-000595')); });
check('W-8 C-000600 guardrails and tie-off together', /guardrails in place and also tie off/.test(C('C-000600')));
['H-FP-001', 'H-FP-002', 'H-FP-003', 'H-FP-004', 'H-FP-006', 'H-FP-011', 'H-FP-015', 'H-FP-022'].forEach(id => check('W-9 rescue plan always offered with ' + id, H(id).c.some(x => x[0] === 'C-000044' && x[1] === 'p5:')));
STEPS.concat(['Work at leading edge of low-slope roof deck', 'Install vent on flat roof', 'Install single-ply membrane on flat roof', 'Install metal roofing on steep roof']).forEach(t => {
  const r = run(t); if(r.cids.includes('C-000562')) check('W-10 warning line only for low-slope roofing: ' + t, !!r.c.roofingAct && /low[- ]slope|flat roof/i.test(t)); });
check('W-10 offered for flat roofing', run('Install single-ply membrane on flat roof').cids.includes('C-000562'));
const MOVES = ['Exit boom lift at height onto steel', 'Step off scissor lift onto roof', 'Leave aerial lift to access mezzanine', 'Climb out of man lift onto steel', 'Get off JLG at height', 'Transfer from lift to structure', 'Return from roof to scissor lift',
  'Step from lift to structure', 'Get out of lift onto roof', 'Move from boom lift to steel', 'Access roof from scissor lift', 'Exit the basket onto steel', 'Climb from boom lift to roof', 'Get into basket from roof', 'Board boom lift at the roof'];
MOVES.forEach(t => { const r = run(t); check('W-11 transfer shows: ' + t, r.ids.includes('H-FP-024') && r.cids.includes('C-000625') && r.cids.includes('C-000603') && r.cids.indexOf('C-000603') < r.cids.indexOf('C-000625'), r.ids.join(','));
  check('W-11 no outside anchor control: ' + t, !r.cids.includes('C-000630')); });
['Work from scissor lift', 'Drive boom lift to north side', 'Return scissor lift to laydown', 'Leave boom lift parked at gate', 'Exit boom lift at ground level', 'Transfer material from lift to roof', 'Install fiber board from scissor lift',
 'Move boom lift from bay to bay', 'Move scissor lift off the ramp', 'Work from lift and return lift to charger', 'Inspect boom lift'].forEach(t => { const r = run(t); check('W-11 nobody leaves the platform: ' + t, !r.ids.includes('H-FP-024') && !r.cids.includes('C-000625'), r.ids.join(',')); });
['halo', 'fall arrest bar', 'outside anchor'].forEach(x => { const r = run('Transfer from boom lift to roof using ' + x); check('W-11 outside anchor named: ' + x, r.ids.includes('H-FP-024') && r.cids.includes('C-000630') && r.cids[0] === 'C-000603', r.cids.slice(0, 4).join(',')); });
check('W-11 C-000625 points to the manufacturer and 100%, with no order of our own', /lift manufacturer's rule for tie-off while transferring/.test(C('C-000625')) && /100% tied off the whole way/.test(C('C-000625')) && !NEWC.some(k => ORDER.test(C(k))));
STEPS.filter(t => /ladder/i.test(t) && !/extension/i.test(t)).concat(['Climb ladder', 'Work from ladder on second floor']).forEach(t => { const r = run(t); check('W-12 no extension ladder control: ' + t, !r.cids.includes('C-000577') && !r.cids.includes('C-000627'));
  if(!/system|srl|rail|cable/i.test(t)) check('W-12 no climbing system control: ' + t, !r.cids.includes('C-000583')); });
['Hoist personnel platform over water with crane', 'Lift crew in crane-suspended platform near lagoon'].forEach(t => { const r = run(t); check('W-13 ' + t, r.ids.includes('H-RH-077') && !r.ids.includes('H-FP-021') && r.cids.includes('C-000508') && r.cids.includes('C-000511'), r.ids.join(',')); });
check('W-14 C-000616 protection before stepping off', /^Step off a ladder only onto a guarded landing, or with an approved tie-off already connected before you leave the ladder\. If you have neither, use another way up\.$/.test(C('C-000616')));

/* ---------- ranking (SIL-PKG-005.md §6) ---------- */
[['Install guardrails at leading edge', 'H-FP-004'], ['Work near floor opening', 'H-FP-003'], ['Set windows on the second floor', 'H-FP-022'], ['Rescue suspended worker', 'H-FP-006'],
 ['Exit boom lift at height onto steel', 'H-FP-024'], ['Erect scaffold near overhead power lines', 'H-FP-019']].forEach(([t, h]) => scenario(['Rank', t, {first: h}]));

/* ---------- Engineer's wording checks (SIL-ENGINE-v1.4.3.md §4) ---------- */
const EX = [
 ['EX-1', 'Remove guardrails and brick wall', {inc: ['H-FP-004'], incLeg: [18]}],
 ['EX-2', 'Remove existing handrail', {inc: ['H-FP-004'], incLeg: [18]}],
 ['EX-3', 'Remove temporary guardrails and stack them', {inc: ['H-FP-004'], excLeg: [18, 39]}],
 ['EX-4', 'Guardrails removed to land steel', {inc: ['H-FP-004'], incC: ['C-000559', 'C-000560']}],
 ['EX-5', 'Weld handrail in the shop', {excH: ['H-FP-004']}],
 ['EX-6', 'Fabricate stair stringers in fab shop', {excH: ['H-FP-010']}],
 ['EX-7', 'Core drill holes in floor slab', {excH: ['H-FP-003']}],
 ['EX-8', 'Install trench grate', {excH: ['H-FP-003', 'H-FP-004']}],
 ['EX-9', 'Pour concrete slab edge on grade', {excH: ['H-FP-001']}],
 ['EX-10', 'Strip slab edge forms on second floor', {inc: ['H-FP-001']}],
 ['EX-11', 'Tie off extension ladder', {inc: ['H-FP-008'], excH: ['H-FP-005', 'H-DF-043']}],
 ['EX-12', 'Use wire harness to connect panel', {excH: ['H-FP-005', 'H-FP-006']}],
 ['EX-13', 'Repair loading dock door', {excH: ['H-FP-021']}],
 ['EX-14', 'Work near water main', {excH: ['H-FP-021']}],
 ['EX-15', 'Replace deck boards on dock', {inc: ['H-FP-021']}],
 ['EX-16', 'Fix hydraulic reservoir leak', {excH: ['H-FP-021']}],
 ['EX-17', 'Install drywall track in ride building', {incLeg: [36]}],
 ['EX-18', 'Weld ride track supports', {excLeg: [36]}],
 ['EX-19', 'Install coaster track', {inc: ['H-BT-017'], incC: ['C-000613'], excLeg: [36]}],
 ['EX-20', 'Repair fixed ladder', {inc: ['H-FP-007'], excH: ['H-FP-008'], incLeg: [41]}],
 ['EX-21', 'Climb onto excavator to grease boom', {inc: ['H-FP-020'], excH: ['H-FP-007'], excLeg: [9]}],
 ['EX-22', 'Install metal roofing on 6:12 roof', {inc: ['H-FP-002'], incC: ['C-000619'], excC: ['C-000562']}],
 ['EX-23', 'Roll out roofing membrane on 2/12 roof', {inc: ['H-FP-002'], incC: ['C-000562'], excC: ['C-000619']}],
 ['EX-24', 'Install interior doors', {excH: ['H-FP-022']}],
 ['EX-25', 'Lift platform sections into place with crane', {excH: ['H-FP-015', 'H-FP-024']}],
 ['EX-26', 'Rig load for lift', {excH: ['H-FP-015']}],
 ['EX-27', 'Move pallets with JLG telehandler', {excH: ['H-FP-015']}],
 ['EX-28', 'Leave lift platform to connect steel', {inc: ['H-FP-024'], excH: ['H-BT-014', 'H-RH-002']}],
 ['EX-29', 'Add planks to scaffold', {inc: ['H-FP-013'], incC: ['C-000590', 'C-000623']}],
 ['EX-30', 'Take scaffold down', {inc: ['H-FP-013'], incC: ['C-000590', 'C-000592'], excLeg: [18, 39]}],
 ['EX-31', 'Work under mezzanine', {excH: ['H-FP-001']}],
 ['EX-32', 'Install crane runway beams', {inc: ['H-BT-017'], excH: ['H-FP-010']}],
 ['EX-33', 'Install rebar in columns', {inc: ['H-BT-017']}] /* conditional since Package 006 (Architect review of 088fc10, finding 1); tests/sil-pkg006.js checks that it is not definite */,
 ['EX-34', 'Confined space rescue standby', {excH: ['H-FP-006']}],
 ['EX-35', 'Weld beam near floor opening at ground level', {inc: ['H-FP-003']}],
 /* Codex review of ca9f193 (EX-36, EX-43 to EX-46) and the Engineer's follow-up on the same kinds of wording */
 ['EX-36', 'Exit boom lift onto roof 20 feet above ground level', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625', 'C-000629']}],
 ['EX-37', 'Leave boom lift at height', {inc: ['H-FP-024']}],
 ['EX-38', 'Leave lift at second floor', {inc: ['H-FP-024']}],
 ['EX-39', 'Return to lift from roof', {inc: ['H-FP-024', 'H-FP-015']}],
 ['EX-40', 'Exit boom lift onto roof then clean up on the ground', {inc: ['H-FP-024']}],
 ['EX-41', 'Work at ground level then transfer from lift to steel', {inc: ['H-FP-024']}],
 ['EX-42', 'Lower boom lift to the ground and exit', {excH: ['H-FP-024']}],
 ['EX-43', 'Replace drain grating', {excH: ['H-FP-003', 'H-FP-004']}],
 ['EX-44', 'Install drain grating in parking lot', {excH: ['H-FP-003', 'H-FP-004']}],
 ['EX-45', 'Install grating over trench drain', {excH: ['H-FP-003', 'H-FP-004']}],
 ['EX-46', 'Replace floor grating', {inc: ['H-FP-003', 'H-FP-004']}],
 ['EX-47', 'Weld handrail at gift shop mezzanine', {inc: ['H-FP-004', 'H-FP-001']}],
 ['EX-48', 'Install metal deck over foundation wall', {inc: ['H-FP-001']}],
 ['EX-49', 'Inspect scaffold before use', {inc: ['H-FP-012'], incC: ['C-000624'], excC: ['C-000591'], excH: ['H-FP-013']}],
 ['EX-50', 'Inspect scaffold and stock with block', {incC: ['C-000591']}],
 ['EX-51', 'Install windows above ground level', {inc: ['H-FP-022']}],
 ['EX-52', 'Bend knees to lift', {excH: ['H-FP-015']}],
 /* Codex review of 687a84e (EX-53, EX-54) and the Engineer's audit of every other step-wide exclusion */
 ['EX-53', 'Exit boom lift onto roof next to telehandler', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625', 'C-000629']}],
 ['EX-54', 'Install steel beams over concrete slab', {inc: ['H-BT-017'], incC: ['C-000613', 'C-000044']}],
 ['EX-55', 'Exit lift onto roof next to crane', {inc: ['H-FP-024']}],
 ['EX-56', 'Set steel beams beside the shop', {inc: ['H-BT-017']}],
 ['EX-57', 'Bolt up beam above crew on the ground', {inc: ['H-BT-017']}],
 ['EX-58', 'Work from scaffold next to crane man basket', {inc: ['H-FP-011']}],
 ['EX-59', 'Review rescue plan and rescue hanging worker', {inc: ['H-FP-006']}],
 ['EX-60', 'Work at slab edge on second floor above foundation', {inc: ['H-FP-001']}],
 ['EX-61', 'Cover holes drilled in slab', {inc: ['H-FP-003', 'H-FP-004']}],
 ['EX-62', 'Install steel columns on concrete footings', {inc: ['H-BT-017']}],
 ['EX-63', 'Climb onto truck bed beside boom lift', {inc: ['H-FP-020'], excH: ['H-FP-024']}],
 ['EX-64', 'Set precast columns with crane', {excC: ['C-000613']}],
 /* Codex review of 9c7e79c */
 ['EX-65', 'Paint from boom lift over river beside crane man basket', {inc: ['H-FP-021', 'H-FP-015'], incC: ['C-000626', 'C-000549']}],
 ['EX-66', 'Work from scaffold over lagoon next to crane personnel platform', {inc: ['H-FP-021', 'H-FP-011']}],
 /* Engineer's own pass */
 ['EX-67', 'Repair guardrail on mezzanine', {inc: ['H-FP-004', 'H-FP-001']}],
 ['EX-68', 'Install roof deck on steep roof', {inc: ['H-FP-001'], incC: ['C-000619']}],
 /* Codex review of c2d4d0e (EX-69, EX-70) and other ways a crew says it, both directions */
 ['EX-69', 'Step back onto boom lift from roof', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625', 'C-000629']}],
 ['EX-70', 'Get back into boom lift from steel', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625', 'C-000629']}],
 ['EX-71', 'Get back in the lift from the roof', {inc: ['H-FP-024']}],
 ['EX-72', 'Climb back into lift basket from steel', {inc: ['H-FP-024']}],
 ['EX-73', 'Walk out onto roof from scissor lift', {inc: ['H-FP-024']}],
 ['EX-74', 'Go back to boom lift from steel', {inc: ['H-FP-024']}],
 ['EX-75', 'Access to roof from boom lift', {inc: ['H-FP-024']}],
 ['EX-76', 'Egress from boom lift to mezzanine', {inc: ['H-FP-024']}],
 ['EX-77', 'Get workers off lift onto roof', {inc: ['H-FP-024']}],
 ['EX-78', 'Exit cherry picker onto steel', {inc: ['H-FP-024', 'H-FP-015']}],
 ['EX-79', 'Get in lift and go up to steel', {inc: ['H-FP-015'], excH: ['H-FP-024']}],
 ['EX-80', 'Drive boom lift onto trailer', {excH: ['H-FP-024']}],
 ['EX-81', 'Lower material to the ground from boom lift', {excH: ['H-FP-024']}],
 ['EX-82', 'Work out of boom lift', {excH: ['H-FP-024']}],
 /* Codex review of 6e1da49 (EX-83): inspecting something else from a scaffold, or in a harness, is not an inspection of it */
 ['EX-83', 'Inspect facade from scaffold', {incC: ['C-000595', 'C-000594', 'C-000591', 'C-000596'], excC: ['C-000624']}],
 ['EX-84', 'Inspect welds from swing stage', {incC: ['C-000600', 'C-000591'], excC: ['C-000624']}],
 ['EX-85', 'Inspect roof with harness', {inc: ['H-FP-005', 'H-FP-006', 'H-DF-044'], incC: ['C-000564']}],
 ['EX-86', 'Scaffold inspection', {incC: ['C-000624'], excC: ['C-000591']}],
 ['EX-87', 'Inspect harness and scaffold', {incC: ['C-000624', 'C-000571'], excH: ['H-FP-006']}],
 /* Codex review of 05ec747 (EX-88): shop work at an open edge or height keeps the protection records */
 ['EX-88', 'Weld guardrail at raised platform edge in shop', {inc: ['H-FP-004', 'H-FP-001'], incC: ['C-000559', 'C-000558', 'C-000561']}],
 ['EX-89', 'Install steel beams in shop', {inc: ['H-BT-017']}],
 ['EX-90', 'Set steel beams in the yard', {excC: ['C-000613']}],
 ['EX-91', 'Climb ladder beside fixed ladder', {inc: ['H-FP-007', 'H-FP-008']}],
 ['EX-92', 'Build scaffold beside swing stage', {incC: ['C-000592', 'C-000593', 'C-000595', 'C-000600']}],
 ['EX-93', 'Return from roof to lift platform using fall arrest bar near crane', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000630']}],
 /* Architect review of 2930915: ordinary names for lifts, landings, running equipment, and ride track named only as the place */
 ['EX-94', 'Step onto steel from the manlift', {inc: ['H-FP-024', 'H-FP-015'], incC: ['C-000603', 'C-000625', 'C-000629']}],
 ['EX-95', 'Exit the bucket onto steel', {inc: ['H-FP-024', 'H-FP-015'], incC: ['C-000603', 'C-000625', 'C-000629']}],
 ['EX-96', 'Step from the roof back into the bucket', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625']}],
 ['EX-97', 'Get back in the manlift from the roof', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625']}],
 ['EX-98', 'Step off the scissor onto the roof', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625']}],
 ['EX-99', 'Exit the boom onto steel', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625']}],
 ['EX-100', 'Climb over lift rail onto roof', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625']}],
 ['EX-101', 'Exit the manlift at ground level', {inc: ['H-FP-015'], excH: ['H-FP-024']}],
 ['EX-102', 'Exit the bucket at ground level', {inc: ['H-FP-015'], excH: ['H-FP-024']}],
 ['EX-103', 'Transfer materials from manlift to roof', {inc: ['H-FP-015'], excH: ['H-FP-024']}],
 ['EX-104', 'Climb ladder with paint bucket', {excH: ['H-FP-015', 'H-FP-024']}],
 ['EX-105', 'Mix grout in bucket', {excH: ['H-FP-015', 'H-FP-024']}],
 ['EX-106', 'Replace teeth on excavator bucket', {excH: ['H-FP-015', 'H-FP-024']}],
 ['EX-107', 'Climb the extension ladder to the second-floor landing', {inc: ['H-FP-022'], incC: ['C-000616', 'C-000627']}],
 ['EX-108', 'Step off the extension ladder onto the unguarded landing', {inc: ['H-FP-022'], incC: ['C-000616', 'C-000627']}],
 ['EX-109', 'Step off extension ladder at the landing', {inc: ['H-FP-022'], incC: ['C-000616', 'C-000627']}],
 ['EX-110', 'Climb down extension ladder from the roof', {inc: ['H-FP-022'], incC: ['C-000616', 'C-000627']}],
 ['EX-111', 'Climb ladder to repair platform bolts', {excH: ['H-FP-022']}],
 ['EX-112', 'Paint ceiling from ladder below the landing', {excH: ['H-FP-022']}],
 ['EX-113', 'Work above a running conveyor', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-114', 'Work above running machinery', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-115', 'Work over an open vat', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-116', 'Work beside a running conveyor', {excH: ['H-BT-017']}],
 ['EX-117', 'Work near dangerous equipment', {excH: ['H-BT-017']}],
 ['EX-118', 'Reach over running conveyor', {excH: ['H-BT-017']}],
 ['EX-119', 'Install metal stud track beside the ride track', {excH: ['H-BT-014', 'H-RH-002', 'H-RH-003', 'H-BT-017'], excT: [/overhead steel/i]}],
 ['EX-120', 'Install studs and track by the ride track', {excH: ['H-BT-014', 'H-RH-002'], excT: [/overhead steel/i]}],
 ['EX-121', 'Install conduit near the coaster track', {excH: ['H-BT-014', 'H-RH-002']}],
 ['EX-122', 'Install ride track next to metal stud track', {inc: ['H-BT-017', 'H-BT-014'], incC: ['C-000613']}],
 ['EX-123', 'Set coaster track near the metal stud wall', {inc: ['H-BT-017'], incC: ['C-000613']}],
 ['EX-124', 'Install ride track beside the building', {inc: ['H-BT-017', 'H-BT-014']}],
 ['EX-125', 'Straddle beam to make connection', {inc: ['H-BT-017'], incC: ['C-000613']}],
 ['EX-126', 'Work around open stairwell', {inc: ['H-FP-010', 'H-FP-003'], incC: ['C-000551']}],
 ['EX-127', 'Remove plywood from floor hole', {inc: ['H-FP-004', 'H-FP-003'], incC: ['C-000559']}],
 /* more wordings of ride track as the place, and work on the track itself */
 ['EX-128', 'Install walkway beside ride track', {excH: ['H-BT-014', 'H-RH-002']}],
 ['EX-129', 'Install metal stud track within 5 feet of ride track', {excH: ['H-BT-014', 'H-RH-002'], excT: [/overhead steel/i]}],
 ['EX-130', 'Install metal stud track between ride track and wall', {excH: ['H-BT-014', 'H-RH-002'], excT: [/overhead steel/i]}],
 ['EX-131', 'Beside the ride track, install metal stud track', {excH: ['H-BT-014', 'H-RH-002'], excT: [/overhead steel/i]}],
 ['EX-132', 'Near the building, install ride track', {inc: ['H-BT-014', 'H-BT-017'], incC: ['C-000613']}],
 ['EX-133', 'Bolt splice plates between ride track sections', {inc: ['H-BT-017'], excT: [/stilts/i, /joint compound/i]}],
 /* Codex review of 7015cc5: suspended platforms are suspended scaffolds; a crane platform is not */
 ['EX-134', 'Work from suspended platform', {inc: ['H-FP-011', 'H-FP-012'], incC: ['C-000600'], excC: ['C-000595']}],
 ['EX-135', 'Work from suspended access platform', {inc: ['H-FP-011', 'H-FP-012'], incC: ['C-000600']}],
 ['EX-136', 'Work from suspended work platform near crane', {inc: ['H-FP-011', 'H-FP-012'], incC: ['C-000600']}],
 ['EX-137', 'Work from swing scaffold', {inc: ['H-FP-011'], incC: ['C-000600']}],
 ['EX-138', 'Inspect suspended platform', {inc: ['H-FP-011', 'H-FP-012'], incC: ['C-000624']}],
 ['EX-139', 'Hoist crew in crane suspended platform', {excH: ['H-FP-011'], excC: ['C-000600']}],
 ['EX-140', 'Work from baker tower', {inc: ['H-FP-011', 'H-FP-014']}],
 ['EX-141', 'Set up mobile light tower', {excH: ['H-FP-011', 'H-FP-014']}],
 ['EX-142', 'Install HLL on steel', {inc: ['H-FP-004', 'H-FP-005'], incC: ['C-000569']}],
 /* Engineer synonym check of every record group */
 ['EX-143', 'Work from genie boom', {inc: ['H-FP-015', 'H-FP-019']}],
 ['EX-144', 'Work from slab scissor', {inc: ['H-FP-015']}],
 ['EX-145', 'Work from A-frame', {inc: ['H-FP-007', 'H-FP-008'], incC: ['C-000578']}],
 ['EX-146', 'Set A-frame gantry', {excH: ['H-FP-007']}],
 ['EX-147', 'Climb ext ladder to roof', {inc: ['H-FP-022'], incC: ['C-000627']}],
 ['EX-148', 'Use PFAS', {inc: ['H-FP-005', 'H-FP-006']}],
 ['EX-149', 'Hang iron', {inc: ['H-BT-017'], incC: ['C-000613']}],
 ['EX-150', 'Install angle iron', {excH: ['H-BT-017']}],
 ['EX-151', 'Work near open edge', {inc: ['H-FP-001'], incC: ['C-000557']}],
 ['EX-152', 'Work near open edge of trench', {excH: ['H-FP-001']}],
 /* Architect review of d4300e2: over equipment, the crew or only the load */
 ['EX-153', 'Set pipe over the conveyor with the crane from ground level', {inc: ['H-BT-014'], excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-154', 'Guide the load from ground level while the crane sets the pipe over the conveyor', {inc: ['H-BT-014'], excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-155', 'Set pipe over conveyor with crane', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-156', 'Swing load over running conveyor', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-157', 'Hoist motor over the conveyor', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-158', 'Lower gearbox over running machinery with crane', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-159', 'Crane swings load over conveyor while crew stands clear', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-160', 'Lift pump over conveyor using telehandler', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-161', 'Install pipe over conveyor from ground level', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-162', 'Use tag lines from the ground while crane sets duct over the conveyor', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-163', 'Crane working over conveyor', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-164', 'Signal crane setting pipe over conveyor', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-165', 'Move load over running conveyor', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-166', 'Position pipe above conveyor with forklift', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-167', 'While the crane sets pipe over the conveyor, hold tag line on the ground', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-168', 'Guide the pipe into place from a platform over the conveyor', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-169', 'Guide the pipe into place from a platform over the conveyor while the crane holds it', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-170', 'Guide the pipe from a platform over the conveyor with the crane', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-171', 'With the crane holding the pipe, guide it into place from a platform over the conveyor', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-172', 'Guide pipe into place with crane from scaffold above running conveyor', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-173', 'Work above running conveyor next to crane', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-174', 'Work above running conveyor with spotter on the ground', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-175', 'Connect pipe over conveyor while crane holds load', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-176', 'Stand on beam over conveyor to land load', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-177', 'Weld pipe above conveyor with fire watch at ground level', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-178', 'Set pipe over conveyor', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-179', 'Crew works over conveyor as crane sets pipe', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-180', 'Bolt up steel over conveyor from boom lift with crane', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-181', 'Set pipe over conveyor from boom lift', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-182', 'Install pipe over running conveyor', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-183', 'Unhook load from platform above conveyor', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-184', 'Walk pipe over conveyor', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-185', 'Guide pipe from catwalk above running machinery while crane lowers it', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-186', 'Working on platform over the conveyor guide the load set by crane', {inc: ['H-BT-017'], incC: ['C-000113']}],
 /* Codex review of 8d7e200: a ground-level place named as the surroundings does not make the edge or steel ground level */
 ['EX-187', 'Caulk floor edge above sidewalk', {inc: ['H-FP-001'], incC: ['C-000557', 'C-000044']}],
 ['EX-188', 'Caulk floor edge and barricade sidewalk', {inc: ['H-FP-001']}],
 ['EX-189', 'Caulk floor edge with sidewalk below', {inc: ['H-FP-001']}],
 ['EX-190', 'Work at slab edge above foundation', {inc: ['H-FP-001']}],
 ['EX-191', 'Work at slab edge near the footing', {inc: ['H-FP-001']}],
 ['EX-192', 'Form slab edge on grade', {excH: ['H-FP-001']}],
 ['EX-193', 'Strip slab edge forms at foundation', {excH: ['H-FP-001']}],
 ['EX-194', 'Work at floor edge of slab on grade', {excH: ['H-FP-001']}],
 ['EX-195', 'Install steel beams above concrete slab on grade', {inc: ['H-BT-017'], incC: ['C-000613']}],
 ['EX-196', 'Install window above first floor', {inc: ['H-FP-022']}],
 ['EX-197', 'Install window on ground floor', {excH: ['H-FP-022']}],
 /* Codex review of 485d7ab: getting into the lift at height, lift used as the way up, and every fixed scaffold change */
 ['EX-198', 'Enter boom lift from roof', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625', 'C-000629']}],
 ['EX-199', 'Access boom lift from roof', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625', 'C-000629']}],
 ['EX-200', 'Mount lift platform from steel', {inc: ['H-FP-024'], incC: ['C-000603']}],
 ['EX-201', 'Get in scissor lift from mezzanine', {inc: ['H-FP-024'], incC: ['C-000603']}],
 ['EX-202', 'Use boom lift to access roof', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625']}],
 ['EX-203', 'Access steel using manlift', {inc: ['H-FP-024'], incC: ['C-000603', 'C-000625']}],
 ['EX-204', 'Unload crew from boom lift onto roof', {inc: ['H-FP-024'], incC: ['C-000603']}],
 ['EX-205', 'Raise lift platform and get out on roof', {inc: ['H-FP-024'], incC: ['C-000603']}],
 ['EX-206', 'Enter boom lift at ground level', {excH: ['H-FP-024']}],
 ['EX-207', 'Access boom lift controls', {excH: ['H-FP-024']}],
 ['EX-208', 'Use boom lift to paint steel', {excH: ['H-FP-024']}],
 ['EX-209', 'Access roof drains from scissor lift', {excH: ['H-FP-024']}],
 ['EX-210', 'Add another level to scaffold', {inc: ['H-FP-013'], incC: ['C-000592', 'C-000593', 'C-000597']}],
 ['EX-211', 'Lower scaffold', {inc: ['H-FP-013'], incC: ['C-000593']}],
 ['EX-212', 'Add outriggers to scaffold', {inc: ['H-FP-013'], incC: ['C-000592', 'C-000593']}],
 ['EX-213', 'Take scaffold apart', {inc: ['H-FP-013'], incC: ['C-000597']}],
 ['EX-214', 'Change suspended scaffold', {excC: ['C-000592', 'C-000593']}],
 ['EX-215', 'Move rolling scaffold', {excC: ['C-000593']}],
 ['EX-216', 'Work from scaffold', {excC: ['C-000592', 'C-000593']}],
 /* Engineer check of each conditional control against other wordings */
 ['EX-217', 'Unbolt guardrail', {inc: ['H-FP-004'], incC: ['C-000559', 'C-000561']}],
 ['EX-218', 'Remove section of handrail', {inc: ['H-FP-004'], incC: ['C-000559']}],
 ['EX-219', 'Lower safety cable', {inc: ['H-FP-004'], incC: ['C-000559']}],
 ['EX-220', 'Drop guardrail to land material', {inc: ['H-FP-004'], incC: ['C-000560']}],
 ['EX-221', 'Slide floor plate off opening', {inc: ['H-FP-003', 'H-FP-004'], incC: ['C-000559']}],
 ['EX-222', 'Unload pipe from truck', {inc: ['H-FP-020'], incC: ['C-000610']}],
 ['EX-223', 'Terminate panel from scaffold', {inc: ['H-FP-023'], incC: ['C-000628']}],
 ['EX-224', 'Work at open wall on 4th floor', {inc: ['H-FP-022'], incC: ['C-000614']}],
 ['EX-225', 'Lower material off scaffold', {excH: ['H-FP-013'], excC: ['C-000593']}],
 /* Architect review of a678777: equipment, steel or a landing named once and then called it, or named as what is below the crew */
 ['EX-226', 'Inspect the running conveyor from the catwalk directly over it', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-227', 'Inspect the conveyor from the catwalk over it', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-228', 'Inspect conveyor from catwalk above', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-229', 'Inspect running conveyor from the platform directly above it', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-230', 'Lubricate conveyor rollers from walkway above it', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-231', 'Inspect conveyor from the overhead catwalk', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-232', 'Clean crusher while standing above it', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-233', 'Repair light over it after stopping conveyor from platform above conveyor', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-234', 'Approach the conveyor and work above it', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-235', 'Work on catwalk with running conveyor below', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-236', 'Work on catwalk with the conveyor running directly below it', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-237', 'Walk catwalk with conveyor underneath', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-238', 'Work from scaffold, conveyor running below', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-239', 'Install lights with live conveyor below the crew', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-240', 'Check machinery from the mezzanine above', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-241', 'Inspect running pump from platform over it', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-242', 'Stand on platform atop the crusher', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-243', 'Observe mixers from the catwalk above them', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-244', 'Inspect the conveyor from the catwalk beside it', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-245', 'Inspect the running conveyor from the catwalk next to it', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-246', 'Inspect conveyor from the ground', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-247', 'Inspect conveyor from the platform below it', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-248', 'Inspect conveyor with guard over it', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-249', 'Inspect conveyor and place cover over it', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-250', 'Rig pipe near conveyor and swing it over it with crane', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-251', 'Set pipe beside the conveyor, then crane lifts load over it', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-252', 'Inspect conveyor from ladder beside it', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-253', 'Go over it after inspecting conveyor', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-254', 'Inspect conveyor and go over it with crew', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-255', 'Repair conveyor below floor', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-256', 'Install conveyor under mezzanine', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-257', 'Inspect conveyor drive motor', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-258', 'Inspect conveyor from above ground walkway', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-259', 'Reach over it to clear conveyor', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-260', 'Stand beside conveyor and reach over it', {excH: ['H-BT-017'], excC: ['C-000113']}],
 ['EX-261', 'Inspect steel column and climb it', {inc: ['H-BT-017'], incC: ['C-000613']}],
 ['EX-262', 'Inspect concrete column and climb it', {excC: ['C-000613']}],
 ['EX-263', 'Inspect ride track and climb it', {inc: ['H-BT-017'], incC: ['C-000613']}],
 ['EX-264', 'Set extension ladder at roof and climb onto it', {inc: ['H-FP-022'], incC: ['C-000616', 'C-000627']}],
 ['EX-265', 'Set extension ladder at wall and climb on it', {excH: ['H-FP-022']}],
 /* catwalk that crosses the equipment */
 ['EX-266', 'Inspect conveyor from the catwalk spanning it', {inc: ['H-BT-017'], incC: ['C-000113']}],
 ['EX-267', 'Inspect conveyor from floor while crane sets pipe over it', {excH: ['H-BT-017'], excC: ['C-000113']}],
 /* Codex review of 34dcc08: demolition lines stay when another item is removed with the protection, in either order */
 ['EX-268', 'Remove brick wall and guardrails', {inc: ['H-FP-004'], incLeg: [18]}],
 ['EX-269', 'Remove guardrails, toe boards and brick wall', {inc: ['H-FP-004'], incLeg: [18]}],
 ['EX-270', 'Remove brick wall next to guardrail', {incLeg: [18]}],
 ['EX-271', 'Remove ductwork and floor grating', {inc: ['H-FP-004'], incLeg: [18]}],
 ['EX-272', 'Remove guardrails and toe boards', {inc: ['H-FP-004'], excLeg: [18]}],
 ['EX-273', 'Remove toe boards, midrails and guardrails', {inc: ['H-FP-004'], excLeg: [18]}],
 ['EX-274', 'Remove guardrails and store them', {inc: ['H-FP-004'], excLeg: [18]}],
 ['EX-275', 'Remove covers from floor openings', {inc: ['H-FP-004'], excLeg: [18]}],
 /* Codex review of 6945118: fastener holes that are covered are not floor openings; floor holes that are marked are */
 ['EX-276', 'Cover anchor holes in slab', {excH: ['H-FP-003', 'H-FP-004']}],
 ['EX-277', 'Cover bolt holes in base plate', {excH: ['H-FP-003', 'H-FP-004']}],
 ['EX-278', 'Install bolt hole covers', {excH: ['H-FP-003', 'H-FP-004']}],
 ['EX-279', 'Install cover over drilled holes in slab', {excH: ['H-FP-003', 'H-FP-004']}],
 ['EX-280', 'Cover floor holes', {inc: ['H-FP-003', 'H-FP-004'], incC: ['C-000552', 'C-000553', 'C-000559']}],
 ['EX-281', 'Cover floor openings and bolt holes', {inc: ['H-FP-003', 'H-FP-004']}],
 ['EX-282', 'Cover anchor holes near floor opening', {inc: ['H-FP-003']}],
 ['EX-283', 'Cover and mark floor holes', {inc: ['H-FP-003', 'H-FP-004'], incC: ['C-000552']}],
 ['EX-284', 'Mark floor holes with paint', {inc: ['H-FP-003']}]
];
EX.forEach(scenario);
/* what else is at the location never takes an approved hazard or control off a step (Codex reviews of 687a84e, 9c7e79c
   and 05ec747): every Package 005 scenario keeps what it must show with each of these added */
['next to telehandler', 'near crane', 'beside concrete slab', 'above crew on the ground', 'beside loading dock', 'next to boom lift', 'near storage tank', 'beside swing stage'].forEach(x =>
  CASES.filter(k => /^F-|^T-[1-4]$/.test(k[0])).forEach(([id, t, s]) => scenario([id + ' ' + x, t + ' ' + x, {inc: s.inc, incC: s.incC}])));
console.log('PASS ' + pass + ' FAIL ' + fail); fails.forEach(f => console.log(f));
process.exit(fail ? 1 : 0);
