/* SIL Package 004 regression suite — the 122 scenarios of SIL-PKG-004-REGRESSION.md (§A to §D) plus the wording
   assertions (§E) and acceptance checks. Runs against the engine embedded in ../adena-jsa.html.
   Usage: node tests/sil-pkg004.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'adena-jsa.html'), 'utf8');
const a = html.indexOf('const TASK_TO_HAZARD = [');
const b = html.indexOf('];', html.indexOf('const HAZ_TO_CONTROL = [')) + 2;
const e1 = html.indexOf('/* ============================================================\n   SAFETY INTELLIGENCE LIBRARY (SIL)');
const e2 = html.indexOf('/* Track how many suggestions are currently visible per drawer');
const code = html.slice(a, b).replace('const TASK', 'var TASK').replace('const HAZ', 'var HAZ') + '\n' + html.slice(e1, e2);
const E = {}; vm.createContext(E); vm.runInContext(code, E);
const norm = s => (s || '').trim().replace(/\.\s*$/, '').toLowerCase();
const hzId = {}; E.SIL_DATA.hazards.forEach(h => { hzId[norm(h.t)] = h.id; });
const ctlId = {}; Object.keys(E.SIL_DATA.controls).forEach(k => { ctlId[norm(E.SIL_DATA.controls[k])] = k; });
let pass = 0, fail = 0; const fails = [];
function check(name, cond, info){ if(cond) pass++; else { fail++; fails.push('  ✗ ' + name + (info ? ' :: ' + info : '')); } }
function run(task){
  const hz = E.getSuggestions('hazard', task, {});
  const ids = hz.map(h => hzId[norm(h)]).filter(Boolean);
  const ctl = E.getSuggestions('control', hz.join('\n'), {task});
  const cids = ctl.map(c => ctlId[norm(c)]).filter(Boolean);
  return {hz, ids, ctl, cids, c: E.silConcepts(task)};
}
/* hazard lines of the legacy (A-2) library, by entry number, that are not canonical text */
const legacyLines = n => E.TASK_TO_HAZARD[n - 1].haz.filter(s => !hzId[norm(s)]);
const CASES = require('./sil-pkg004-cases.js');
CASES.forEach(([id, task, s]) => {
  const r = run(task), L = id + ' ' + task;
  (s.inc || []).forEach(h => check(L + ' includes ' + h, r.ids.includes(h), r.ids.join(',')));
  (s.exc || []).forEach(h => check(L + ' excludes ' + h, !r.ids.includes(h), r.ids.join(',')));
  (s.incC || []).forEach(x => check(L + ' control ' + x, r.cids.includes(x), r.cids.join(',')));
  (s.excC || []).forEach(x => check(L + ' no control ' + x, !r.cids.includes(x), r.cids.join(',')));
  if(s.firstC) check(L + ' first control ' + s.firstC, r.cids[0] === s.firstC, r.cids.slice(0, 3).join(','));
  if(s.first){ const f = [].concat(s.first); check(L + ' first ' + f.join('+'), f.every(x => r.ids.indexOf(x) > -1 && r.ids.indexOf(x) < f.length), r.ids.slice(0, 4).join(',')); }
  Object.keys(s.cls || {}).forEach(h => check(L + ' ' + h + ' class ' + s.cls[h], E.SIL_RULES[h](r.c) === s.cls[h], String(E.SIL_RULES[h](r.c))));
  (s.notE || []).forEach(h => check(L + ' ' + h + ' not explicit', E.SIL_RULES[h](r.c) !== 'E', String(E.SIL_RULES[h](r.c))));
  if(s.noRH) check(L + ' no H-RH record', !r.ids.some(x => /^H-RH-/.test(x)), r.ids.filter(x => /^H-RH-/.test(x)).join(','));
  (s.excLeg || []).forEach(n => { const bad = legacyLines(n).filter(l => r.hz.some(h => norm(h) === norm(l))); check(L + ' no legacy entry ' + n, !bad.length, bad.join(' | ')); });
  (s.incT || []).forEach(rx => check(L + ' hazard text ' + rx, r.hz.some(h => rx.test(h)), r.hz.join(' | ').slice(0, 300)));
  (s.excT || []).forEach(rx => check(L + ' no hazard text ' + rx, !r.hz.some(h => rx.test(h)), r.hz.filter(h => rx.test(h)).join(' | ')));
  (s.incCT || []).forEach(rx => check(L + ' control text ' + rx, r.ctl.some(h => rx.test(h))));
  (s.excCT || []).forEach(rx => check(L + ' no control text ' + rx, !r.ctl.some(h => rx.test(h)), r.ctl.filter(h => rx.test(h)).join(' | ')));
  if(s.nonEmpty) check(L + ' has suggestions', r.hz.length > 0);
  Object.keys(s.ifC || {}).forEach(h => { if(r.ids.includes(h)) s.ifC[h].forEach(x => check(L + ' ' + h + ' presented with ' + x, r.cids.includes(x), r.cids.join(','))); });
});

/* §E wording assertions (W-1 to W-18) */
const C = id => E.SIL_DATA.controls[id] || '';
check('W-1 C-000523 each attachment point within its own rating', /each attachment point/i.test(C('C-000523')) && /manufacturer/i.test(C('C-000523')));
check('W-2 C-000457 no one under a moving load; guiding only a stationary load', /never go under a moving load/i.test(C('C-000457')) && /stationary load/i.test(C('C-000457')));
check('W-2 C-000457 tilt-up: assigned essential part only, nobody directly under', /assigned an essential part of the lift that can't be done from outside/i.test(C('C-000457')) && /nobody goes directly under the load/i.test(C('C-000457')));
check('W-3 C-000457 receiving at the landing; qualified rigger, secured load, closed latch', /receive the load as it lands/i.test(C('C-000457')) && /qualified rigger/i.test(C('C-000457')) && /secured/i.test(C('C-000457')) && /hook latch is closed/i.test(C('C-000457')));
check('W-4 C-000529 briefing, boundary and one more protection; blind-boundary spotter in addition', /brief the crew/i.test(C('C-000529')) && /visible boundary/i.test(C('C-000529')) && /at least one more protection/i.test(C('C-000529')) && /dedicated spotter who stays in contact/i.test(C('C-000529')) && /in addition to a proximity alarm, range control warning device, range limiter or insulating link/i.test(C('C-000529')) && !/in addition to the other protection/i.test(C('C-000529')));
check('W-4 C-000477 does not name a boundary', !/boundary/i.test(C('C-000477')));
check('W-5 C-000478 utility owner or operator; visibly grounded at the worksite', /utility owner or operator/i.test(C('C-000478')) && /visibly grounded at the worksite/i.test(C('C-000478')));
check('W-6 C-000429 operator or person handling the load; spotter does not replace', /the operator or the person handling the load calls for one/i.test(C('C-000429')) && /does not replace a required signal person/i.test(C('C-000429')));
check('W-7 C-000528 removes only the conventional-access restriction; recognition does not authorize', /removes only the conventional-access restriction/i.test(C('C-000528')) && /does not authorize the lift/i.test(C('C-000528')));
check('W-8 C-000504 employer determination', /employer has determined/i.test(C('C-000504')));
{ const num = Object.keys(E.SIL_DATA.controls).filter(k => k >= 'C-000419' && k <= 'C-000548' && /\d/.test(C(k)));
  check('W-9 numbers only in C-000522, C-000523, C-000525', num.every(k => ['C-000522','C-000523','C-000525'].includes(k)), num.join(','));
  const nums = ['C-000522','C-000523','C-000525'];
  ['Hoist beams on a multiple-lift rigging assembly','Christmas-tree beams at the plant','Christmas-tree precast double tees','Christmas-tree beams at an MSHA-regulated mine','Perform multiple lift of beams (christmas tree rigging)'].forEach(t => check('W-9 numbered multiple-lift controls only for confirmed steel erection: ' + t, !run(t).cids.some(x => nums.includes(x))));
  check('W-9 approved C-000114 keeps its 35 feet', /35 feet/.test(C('C-000114'))); }
check('W-10 C-000530 confirm route, clearance and spotter; no move without; stop; no number', /confirm the route, the clearance it needs and whether the move needs a dedicated spotter/i.test(C('C-000530')) && /don't move without one in constant contact/i.test(C('C-000530')) && /can't confirm the clearance, stop/i.test(C('C-000530')) && !/\d/.test(C('C-000530')) && !/boundary/i.test(C('C-000530')));
check('W-10 C-000530 spotter not tied to visibility or difficulty', !/hard to judge|when visibility/i.test(C('C-000530')));
check('W-11 C-000432 employer-designated competent person; each shift; remove defective', /competent person designated by the employer/i.test(C('C-000432')) && /each shift/i.test(C('C-000432')) && /remove defective rigging/i.test(C('C-000432')));
check('W-12 C-000534 lift director competent and qualified, or competent with qualified assistance', /both a competent and a qualified person, or a competent person assisted by one or more qualified persons/i.test(C('C-000534')));
check('W-13 C-000455 few inches, balance, rigging and brakes; no threshold or repetition', /few inches/i.test(C('C-000455')) && /brakes hold/i.test(C('C-000455')) && !/\d|line pull|threshold|each lift|repetitive/i.test(C('C-000455')));
check('W-14 C-000539 stop the hook before the top; not a normal stop; no test timing', /stop the hook before it reaches the top/i.test(C('C-000539')) && /never use the upper-limit switch as a normal stop/i.test(C('C-000539')) && !/shift|test/i.test(C('C-000539')));
['C-000536','C-000538','C-000546','C-000548'].forEach(k => check('W-15 withdrawn ' + k + ' in no selectable path', !E.SIL_DATA.controls[k]));
check('W-16 C-000547 wording', /never wrap, choke or hang slings, straps, chains or other rigging on or around the forks/i.test(C('C-000547')) && /only to the lifting lug or approved lifting attachment/i.test(C('C-000547')));
['Lift pipe bundle with slings from telehandler','Travel with suspended load on telehandler','Lift suspended load using approved forklift attachment','Move suspended load with telehandler winch','Lift pallet of block with telehandler and jib attachment','Lift steel beam with forklift and sling'].forEach(t => check('W-16 C-000547 on every forklift or telehandler suspended lift: ' + t, run(t).cids.includes('C-000547')));
['Move rigged load with excavator','Carry pallets on telehandler forks','Move materials using forklift forks'].forEach(t => check('W-16 C-000547 not without a forklift or telehandler suspended lift: ' + t, !run(t).cids.includes('C-000547')));
['Lift pipe bundle with slings from telehandler','Move rigged load with excavator','Lift suspended load using approved forklift attachment'].forEach(t => check('W-17 C-000535 never for a forklift, telehandler or excavator: ' + t, !run(t).cids.includes('C-000535')));
['Lift pipe bundle with mobile crane','Lift heavy valve on a single-part line with mobile crane'].forEach(t => check('W-17 C-000535 for a crane: ' + t, run(t).cids.includes('C-000535')));
check('W-18 C-000545 stay-clear default; connectors and hook/unhook workers only', /stay out from under the suspended load/i.test(C('C-000545')) && /only the connectors making the initial connection and the workers hooking or unhooking that load/i.test(C('C-000545')) && /planned route/i.test(C('C-000545')));
/* acceptance: personnel-hoisting controls C-000506 to C-000511, released by the Package 004 closeout (SIL-PKG-004-CLOSEOUT.md; were withheld), generalized wording, counts */
['C-000506','C-000507','C-000508','C-000509','C-000510','C-000511'].forEach(k => check('released ' + k + ' in the library', !!E.SIL_DATA.controls[k]));
['Hoist personnel using crane-suspended platform','Lift workers in a personnel basket with the crane'].forEach(t => { const r = run(t);
  ['C-000506','C-000507'].forEach(k => check('CL-1 ' + k + ' on a personnel lift (H-RH-073): ' + t, r.cids.includes(k)));
  check('CL-1 H-RH-073 and H-RH-074 on a personnel lift: ' + t, r.ids.includes('H-RH-073') && r.ids.includes('H-RH-074'), r.ids.join(','));
  ['C-000508','C-000509','C-000510','C-000511'].forEach(k => check('CL-1 ' + k + ' on a personnel lift (H-RH-074): ' + t, r.cids.includes(k))); });
['Lift pipe bundle with mobile crane','Set steel beams with crane and connect to columns','Operate scissor lift to install conduit'].forEach(t => check('CL-2 personnel-hoisting controls not on other work: ' + t, !run(t).cids.some(x => x >= 'C-000506' && x <= 'C-000511')));
check('CL-3 C-000506 attendees follow the rule', /operator/.test(C('C-000506')) && /signal person if one is used/.test(C('C-000506')) && /workers to be hoisted/.test(C('C-000506')) && /person responsible for the task/.test(C('C-000506')));
check('CL-3 C-000508 personal fall arrest tied off inside the platform', /personal fall arrest system/.test(C('C-000508')) && /approved attachment point inside the platform/.test(C('C-000508')));
check('CL-3 C-000507 go/no-go: proof test passed, trial lift with nobody aboard, competent person confirms', /Don't hoist anyone until the proof test has passed/.test(C('C-000507')) && /loaded platform and nobody aboard/.test(C('C-000507')) && /don't go on until the competent person confirms it is secure and balanced/.test(C('C-000507')) && !/test weight/i.test(C('C-000507')));
/* CL-5: personnel lift over or near water (Architect review of 8025fe9, finding 1): water protection, not fall arrest */
['Lift crew in a crane basket to paint the beam over water','Hoist painters in basket with mobile crane over the lagoon','Hoist electricians in crane-suspended platform near the river','Hoist electricians in crane-suspended platform to repair the building facade near the river'].forEach(t => { const r = run(t);
  check('CL-5 H-RH-077 drowning on a personnel lift over or near water: ' + t, r.ids.includes('H-RH-077'), r.ids.join(','));
  ['C-000549','C-000550','C-000511'].forEach(k => check('CL-5 ' + k + ' over or near water: ' + t, r.cids.includes(k))); });
/* fall arrest is lifted only over water (1926.1431(k)(10)(i)); near water it stays beside the water protection (Codex review of 01b873d) */
['Lift crew in a crane basket to paint the beam over water','Hoist painters in basket with mobile crane over the lagoon','Lift crew in a crane basket to paint the beam over the retention pond','Lift crew in crane basket above the cooling water basin','Hoist crew in personnel platform over the bay to inspect the pier','Hoist crew in personnel platform over the ship channel','Hoist workers in crane-suspended platform over Tampa Bay to inspect the bridge'].forEach(t => { const r = run(t);
  check('CL-5 no fall arrest (C-000508) over water: ' + t, !r.cids.includes('C-000508'));
  check('CL-5 H-RH-077 with water protection over water: ' + t, r.ids.includes('H-RH-077') && r.cids.includes('C-000549') && r.cids.includes('C-000550'), r.ids.join(',')); });
/* a pipe, tank or other object named for water, a numbered or work bay, a steel channel and a drain basin are not bodies of water
   (Architect review of b1694d6, finding 1; Codex review of b1694d6) */
['Lift crew in a crane basket over the water line to repair the facade','Hoist painters in basket with mobile crane over the pool deck','Hoist crew in personnel platform over the new water tank','Lift crew in crane basket near the water main to set the sign','Hoist electricians in crane-suspended platform over the water main','Hoist electricians in crane-suspended platform above bay 2 to replace lights','Lift crew in crane basket above the loading bay','Lift crew in crane basket above the north bay','Hoist ironworkers in crane-suspended platform over the steel channel to weld','Lift crew in crane basket over the catch basin','Hoist electricians in crane-suspended platform above the indoor pool roof to replace lights'].forEach(t => { const r = run(t);
  check('CL-6 no drowning hazard for a water pipe, tank, deck, work bay, steel channel or drain basin: ' + t, !r.ids.includes('H-RH-077'), r.ids.join(','));
  check('CL-6 fall arrest (C-000508) kept: ' + t, r.cids.includes('C-000508'));
  check('CL-6 no water protection: ' + t, !r.cids.includes('C-000549') && !r.cids.includes('C-000550')); });
/* over the bank, shore or edge is beside the water; "by", "along" and "at the edge of" are near it (Architect review of 5859a2c) */
['Hoist electricians in crane-suspended platform near the river','Hoist electricians in crane-suspended platform to repair the building facade near the river','Hoist electricians in crane-suspended platform above a beam near water','Lift crew in a crane basket to repair lights above the river bank','Lift crew in a crane basket to repair lights above the riverbank','Hoist painters in crane-suspended platform at the river bank to paint the bridge','Hoist crew in personnel platform to paint the lakeshore railing','Lift crew in crane basket over the seawall','Hoist crew in a crane basket to install lights by the pond','Hoist crew in crane basket at the edge of the lake'].forEach(t => { const r = run(t);
  check('CL-5 fall arrest (C-000508) kept near water: ' + t, r.cids.includes('C-000508'));
  check('CL-5 water protection near water: ' + t, r.ids.includes('H-RH-077') && r.cids.includes('C-000549') && r.cids.includes('C-000550')); });
['Hoist personnel using crane-suspended platform','Lift workers in a personnel basket with the crane'].forEach(t => { const r = run(t);
  check('CL-5 no drowning hazard away from water: ' + t, !r.ids.includes('H-RH-077'));
  check('CL-5 C-000508 on an ordinary personnel lift: ' + t, r.cids.includes('C-000508')); });
['Lift pipe bundle over water with mobile crane','Set steel beams over the river with crane'].forEach(t => check('CL-5 H-RH-077 only on a personnel lift: ' + t, !run(t).ids.includes('H-RH-077')));
check('CL-5 C-000549 life jacket or buoyant work vest, checked before and after use', /Coast Guard-approved life jacket or buoyant work vest/.test(C('C-000549')) && /before and after each use/.test(C('C-000549')));
check('CL-5 C-000550 ring buoys and lifesaving skiff, no numbers', /ring buoys/.test(C('C-000550')) && /lifesaving skiff/.test(C('C-000550')) && !/\d/.test(C('C-000550')));
check('CL-3 C-000510 has no wind number', !/\d/.test(C('C-000510')) && /qualified person/.test(C('C-000510')));
check('CL-4 C-000465 standard hand signals first; non-standard only where standard cannot be used', /^Use standard hand signals\./.test(C('C-000465')) && /non-standard hand signals where standard ones can't be used/.test(C('C-000465')) && !/or an agreed communication method/.test(C('C-000465')) && /confirm radios work/.test(C('C-000465')));
{ const T = {'H-BT-014': 'Struck by or caught between suspended structural steel', 'H-HW-037': 'Rigging or lifting equipment weakened by heat or welding current',
    'H-BT-007': 'Strain from applying force or from handling heavy torque, tensioning, drilling or fastening equipment',
    'H-BT-002': 'Cuts and punctures from sharp metal surfaces, burrs, swarf, pipe ends and flanges', 'H-BT-015': 'Structural member moving or collapsing when the hoisting line is released'};
  Object.keys(T).forEach(id => {
    check('prior wording kept as an alias of ' + id, E.SIL_DATA.prior[T[id]] === id);
    check('saved prior wording of ' + id + ' still gets controls', E.getSuggestions('control', T[id], {task: 'Set steel beams with crane and connect to columns'}).length > 0);
  }); }
check('40 Package 004 hazard records (39 + H-RH-077 from the closeout)', E.SIL_DATA.hazards.filter(h => /^H-RH-/.test(h.id)).length === 40);
check('closeout controls C-000549 and C-000550 in the library', !!E.SIL_DATA.controls['C-000549'] && !!E.SIL_DATA.controls['C-000550']);
check('126 selectable Package 004 controls', Object.keys(E.SIL_DATA.controls).filter(k => k >= 'C-000419' && k <= 'C-000548').length === 126);
check('every Package 004 relationship names a control in the app', E.SIL_DATA.hazards.every(h => h.c.every(r => E.SIL_DATA.controls[r[0]])));
{ const rx = /\b19(26|10)\.\d|\bCFR\b|\bOSHA\b|\bTable 1\b/;
  const p4 = E.SIL_DATA.hazards.filter(h => /^H-RH-/.test(h.id)).map(h => h.t).concat(Object.keys(E.SIL_DATA.controls).filter(k => k >= 'C-000419').map(k => C(k)));
  check('no regulatory citation in Package 004 text', !p4.some(s => rx.test(s)));
  check('"MSHA" only in C-000519 and C-000533', Object.keys(E.SIL_DATA.controls).filter(k => /\bMSHA\b/.test(C(k))).join(',') === 'C-000519,C-000533'); }
if(fail){ console.log(fails.join('\n')); }
console.log('PASS ' + pass + ' FAIL ' + fail);
process.exit(fail ? 1 : 0);
