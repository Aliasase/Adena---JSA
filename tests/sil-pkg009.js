/* SIL Package 009 (Ride testing and trench controls) regression suite — the 32 ride steps, the 23 excavation steps and the pairs of
   SIL-PKG-009-RECONCILED.md r2 (§4, §6, §7), ordinary names, steps with other work, notes, and the approved words.
   Usage: node tests/sil-pkg009.js */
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
const P16 = /^(?:Recover stuck truck|Carry material on ride track before testing)$/i, was16 = t => P16.test(t || ''); { const g16 = E.getSuggestions; E.getSuggestions = (kind, text, o) => { const t = kind === 'hazard' ? text : (o || {}).task; return !was16(t) ? g16(kind, text, o) : kind === 'hazard' ? E.silHazards15(t) : E.silControls15(text, t); }; }
const norm = s => (s || '').trim().replace(/\.\s*$/, '').toLowerCase();
const hzId = {}, ctlId = {};
E.SIL_DATA.hazards.forEach(h => { hzId[norm(h.t)] = h.id; });
Object.keys(E.SIL_DATA.controls).forEach(k => { ctlId[norm(E.SIL_DATA.controls[k])] = k; });
let pass = 0, fail = 0; const fails = [];
function check(name, cond, info){ if(cond) pass++; else { fail++; fails.push('  ✗ ' + name + (info ? ' :: ' + info : '')); } }
function run(task){
  const hz = E.getSuggestions('hazard', task, {}), ctl = E.getSuggestions('control', hz.join('\n'), {task}), notes = Object.assign({}, E.silP6ConfirmNotes(task), E.silP7ConfirmNotes(task), E.silP8ConfirmNotes(task), E.silP9ConfirmNotes(task));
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
const UNAUTH = /^unauthorized access during live system testing$/i, ENERG = /^unexpected energization$/i, STRAIN = /^strains and sprains from improper lifting$/i, TRIP = /^slip and trip from material in path$/i, SIM = /^simultaneous operations with show systems active$/i,
  HANDLING = [/^crush hazard from dropped material$/i, /^struck-by from shifting material$/i, /^pinch points from material handling$/i, /^hand injury$/i, /^poor body mechanics$/i], OVER = /^overhead work exposure$/i, GROUND = /^improper grounding$/i, SHOCK = /^electrical shock$/i,
  DRYWALL = [/stilts/i, /joint compound/i, /metal stud/i, /cutting and sanding/i, /^ergonomic strain from overhead work$/i], DEMO = [/demolition/i, /collapsing material/i, /lead or asbestos/i, /hidden utilities/i, /phased demo/i], MASONRY = [/concrete/i, /jackhammer/i, /silica/i, /^dust inhalation$/i, /^flying debris$/i], DRAG = /dragline|bucket/i,
  HANGTXT = [/^suspended load \/ dropped load$/i, /^struck-by from swinging load$/i, /^crushing \/ caught-between from load$/i, /^overhead work hazard$/i, /^swing radius exposure$/i], SHOWLINES = [/^fall from rigging and truss/i, /^electrical shock from show power/i, /^crush from counterweight/i, /^pyrotechnic/i, /^struck-by during load-in/i, /^noise during show/i, SIM], LIFTLINE = /aerial lift|stilts/i;
const HANG = 'BT-014 RH-002 RH-006 RH-007 RH-075', LIFT = 'BT-014 BT-015 RH-002 RH-003 RH-006 RH-007 RH-011 RH-016 RH-018 RH-032 RH-042', PULL = 'RH-023 RH-060 RH-042';
const N9 = [OVER], TEST = {def: 'RT-001 RT-004', cond: 'RT-002 RT-003 BT-019 BT-017 BT-018', sure: [UNAUTH], cf: [ENERG], c: '672 673 674 675 677 678 680 039 042 613 046 047 049', not: N9, on: {'RT-001': '672 673 678', 'RT-002': '675 674', 'RT-003': '677 674 675', 'RT-004': '678 672'}};
const but = (a, b) => Object.assign({}, a, b), ROLL = but(TEST, {def: 'RT-001 RT-002 RT-003 RT-004', cond: 'BT-019 BT-017 BT-018'});
const PUSH = {def: 'RT-002 RT-003', cond: PULL, sure: [STRAIN, TRIP], cf: [ENERG], c: '675 676 677 679 674 460 463 473 489 490', notC: '680', not: HANDLING.concat(OVER), off: HANG + ' RT-001'};
const POST = {def: 'RT-003 BT-018', cond: 'RT-001 RT-002', sure: [ENERG], c: '672 674 675 677 680', not: N9.concat(DRYWALL)}, PRE = {def: 'RT-001 RT-004 BT-017 BT-018', cond: 'RT-002 RT-003', sure: [UNAUTH, ENERG], c: '672 673 674 675 677 678 680 039 042 613', not: N9.concat(DRYWALL)};
const CLEAR = {def: 'RT-003', cond: 'RT-001 RT-002 RT-004 BT-019', sure: [ENERG], cf: [UNAUTH], notC: '680', not: N9.concat(DRYWALL, HANDLING)};

/* ---------- the 32 ride steps (§4) ---------- */
const S32 = [
  ['Set ride vehicle on track', {def: 'RT-002 RT-003 BT-017 BT-018 ' + LIFT, cf: [ENERG], c: '674 675 677 613', notC: '680', not: N9}],
  ['Set ride vehicle on track with crane', {def: 'RT-002 RT-003 BT-017 BT-018 RH-029 RH-030 RH-020 RH-044 ' + LIFT, cf: [ENERG], notC: '680', not: N9}],
  ['Remove ride vehicle from track', {def: 'RT-002 RT-003 BT-018', cond: LIFT, cf: [ENERG], off: 'BT-013', notC: '680', not: N9.concat(DEMO)}],
  ['Load water dummies in ride vehicle', {def: 'RT-002 RT-003 RT-004 DF-021', cond: 'BT-017 BT-018', sure: [STRAIN], cf: [ENERG], c: '679 065 678', notC: '680 676', on: {'RT-004': '678', 'RT-002': '675'}, not: N9}],
  ['Load sandbags in ride vehicle', {def: 'RT-002 RT-003 RT-004', cond: 'BT-017 BT-018', sure: [STRAIN], cf: [ENERG], off: 'DF-021', c: '679 678', notC: '680 676 065', not: N9}],
  ['Push ride vehicle through track by hand', but(PUSH, {def: 'RT-002 RT-003 FP-001 BT-018', on: {'RT-002': '675 676 674', 'RT-003': '677 674 675 676'}})],
  ['Push coaster train through station', but(PUSH, {cond: 'BT-017 BT-018 ' + PULL})],
  ['Pull ride vehicle along track with come-along', {def: 'RT-002 RT-003 FP-001 BT-018 ' + PULL, sure: [STRAIN, TRIP, /^rigging failure from overload/i, /^pinch points in rigging/i], off: HANG, c: '679 676 460 463 473 489 490', not: HANDLING.concat(OVER, HANGTXT)}],
  ['Pull test ride vehicle', but(PUSH, {cond: 'BT-017 BT-018 ' + PULL})],
  ['Winch ride vehicle up lift hill', {def: 'RT-002 RT-003 BT-017 BT-018 ' + PULL, off: HANG, c: '676 460 463 473 489 490', not: N9.concat(HANGTXT, LIFTLINE)}],
  ['Check ride clearances', but(CLEAR, {cond: 'RT-001 RT-002 RT-004 BT-019 BT-017 BT-018', notC: '676 680'})],
  ['Pull clearance gauge through track', but(CLEAR, {def: 'RT-003 BT-017 BT-018', sure: [ENERG, STRAIN, TRIP], c: '676 679', on: {'RT-003': '677 674 675 676', 'RT-002': '675 674'}})],
  ['Barricade ride area for testing', {def: 'RT-001', sure: [UNAUTH], cf: [ENERG], c: '672 673 674', notC: '680', not: N9}],
  ['Clear track before testing', PRE], ['Inspect track before cycling', PRE],
  ['Energize ride system', but(TEST, {sure: [UNAUTH, ENERG], cf: SHOWLINES, not: N9.concat(/^pinch from mechanical/i)})],
  ['Test ride system', but(TEST, {sure: [UNAUTH, ENERG], cf: SHOWLINES, not: N9.concat(/^pinch from mechanical/i)})],
  ['Cycle ride vehicle', TEST], ['Test ride vehicles', TEST], ['Test run coaster train', TEST],
  ['Test ride brakes', ROLL], ['Test block brakes', but(ROLL, {not: N9.concat(MASONRY), off: 'DF-017 DF-022'})],
  ['Launch test', but(TEST, {def: '', cond: 'RT-001 RT-002 RT-003 RT-004 BT-019 BT-017 BT-018', sure: [], cf: [UNAUTH, ENERG]})],
  ['Run lift hill chain', but(ROLL, {not: N9.concat(DRAG)})],
  ['Stand by during ride testing', {def: 'RT-001 RT-004', cond: 'BT-019', sure: [UNAUTH], c: '672 673 678', off: 'RT-002 RT-003 BT-017'}],
  ['Recover stalled ride vehicle', {def: 'RT-001 RT-002 RT-003', cond: 'BT-017 BT-018 RH-023 RH-060 ' + LIFT, sure: [ENERG, UNAUTH, STRAIN], c: '676 679 680 674', not: N9}],
  ['Inspect lift hill', but(POST, {def: 'RT-003 BT-017 BT-018'})],
  ['Lockout ride before track access', {def: 'FP-001 BT-018', cond: 'RT-001 RT-002 RT-003', sure: [ENERG, SHOCK, /^arc flash/i, /^stored energy release$/i], c: '674 680', notC: '242', not: N9.concat(GROUND)}],
  ['Adjust ride vehicle wheels', {def: 'RT-002 RT-003', cond: 'BT-017 BT-018 RT-001', sure: [ENERG], c: '674 675 677 680', not: N9}],
  ['Adjust sensors on ride track', but(POST, {def: 'RT-003 FP-001 BT-018'})], ['Adjust track after test run', but(POST, {def: 'RT-003 BT-017 BT-018'})], ['Inspect ride track after test', but(POST, {def: 'RT-003 FP-001 BT-018'})]
];
check('32 ride steps', S32.length === 32);
S32.forEach(([t, s], i) => step(String(i + 1), t, s));
/* every line on the 32 steps brings a control when it is picked alone */
S32.forEach(([t]) => run(t).hz.forEach(h => check('"' + h + '" alone brings a control on "' + t + '"', E.getSuggestions('control', h, {task: t}).length > 0)));
{ const alone = (t, h) => E.getSuggestions('control', h, {task: t}).map(x => ctlId[norm(x)] || x), en = 'Unexpected energization';
  S32.forEach(([t], i) => { const r = run(t), el = (i >= 13 && i <= 23) || i >= 25; if(r.hz.some(h => ENERG.test(h))) check('energization alone on "' + t + '"', alone(t, en).join(' ') === (el ? 'C-000674 C-000680' : 'C-000674'), alone(t, en).join(' '));
    if(r.hz.some(h => UNAUTH.test(h))) check('unauthorized access alone on "' + t + '"', alone(t, 'Unauthorized access during live system testing').join(' ') === 'C-000672 C-000673');
    if(r.hz.some(h => STRAIN.test(h))) check('strain alone on "' + t + '"', alone(t, 'Strains and sprains from improper lifting').join(' ') === 'C-000679'); });
  check('simultaneous operations alone', alone('Test ride system', 'Simultaneous operations with show systems active').join(' ') === 'C-000673');
  check('pressure named brings C-000060', alone('Replace hydraulic line on ride vehicle', en).join(' ') === 'C-000674 C-000680 C-000060'); check('no pressure named, no C-000060', !alone('Test ride brakes', en).includes('C-000060'));
  check('electrical work named brings C-000680 on a push step', alone('Push ride vehicle to terminate wiring', en).includes('C-000680')); }

/* ---------- the pairs (§7) ---------- */
step('P1', 'Install drywall track', {off: 'RT-001', txt: DRYWALL}); step('P2', 'Demo ride track', {txt: [/demolition/i]});
step('P3', 'Lay block', {txt: [/concrete|silica|dust/i]}); step('P4', 'Launch coaster train', {def: 'RT-001 RT-002 RT-004', sure: [UNAUTH]}); step('P4', 'Launch test coaster', {def: 'RT-001 RT-002 RT-004', sure: [UNAUTH]});
step('P5', 'Install track', {txt: DRYWALL, off: 'RT-001 RT-003'}); step('P6', 'Pull ride vehicle with come-along', {def: PULL}); step('P6', 'Pull ride vehicle by hand', {cond: PULL});
step('P7', 'Push coaster train through station', {off: 'RH-029 RH-020 RH-044'}); step('P8', 'Inspect ride vehicle at ground level', {def: 'RT-002 RT-003', off: 'BT-017 BT-018 FP-001'});
step('P9', 'Locate utilities before drilling piers', {c: '669'}); step('P9', 'Call in utility locates', {notC: '669'});
step('P10', 'Lift clearance gauge onto ride track', {def: 'BT-014 RH-002 BT-018 BT-002 RT-003'}); step('P10', 'Pull clearance gauge through track', {off: 'BT-014 RH-002'});
step('P11', 'Install electrical wiring on ride', {txt: [SHOCK, GROUND]});

/* ---------- the trench lines picked alone (§6) ---------- */
{ const UTIL = 'Underground utility strike (gas, electric, water, communications)', CALL = 'Call 811 and verify all utilities located before any digging', DIG = E.SIL_P8_HANDDIG, SHIFT = 'Inspect excavation at start of each shift and after any rain or change in conditions',
    T = [[UTIL, [CALL, DIG]], ['Water accumulation and hydrostatic pressure', ['C-000681', SHIFT]], ['Spoil pile surcharge causing wall failure', ['Keep spoil piles minimum 2 feet from the edge of excavation']], ['Inadequate access and egress', ['Provide safe access and egress every 25 linear feet of trench']], ['Undermining adjacent structures', ['C-000682', SHIFT]]];
  const alone = (t, h) => E.getSuggestions('control', h, {task: t}).map(x => { const k = ctlId[norm(x)]; return k === 'C-000681' || k === 'C-000682' || k === 'C-000669' ? k : x; }), is = (t, h, want) => check('"' + h + '" alone on "' + t + '"', alone(t, h).join(' | ') === want.join(' | '), alone(t, h).join(' | '));
  ['Dig trench', 'Excavate trench', 'Excavate footings', 'Dig footings', 'Dig footings by hand', 'Hand dig footings', 'Excavate foundation', 'Excavate for footings', 'Trench for conduit', 'Dig trench for conduit', 'Dig trench for underground pipe', 'Lay pipe in trench', 'Install conduit in trench', 'Backfill trench', 'Work in trench', 'Hand dig around utilities',
   'Pothole utilities', 'Hydrovac around utilities', 'Saw cut and excavate slab', 'Dig post holes', 'Trench with trencher', 'Compact trench backfill', 'Set trench box'].forEach(t => { const hz = E.getSuggestions('hazard', t, {}); T.forEach(([h, want]) => { check('"' + t + '" offers "' + h + '"', hz.includes(h)); is(t, h, want); }); });
  is('Drive form stakes', UTIL, [CALL]); is('Drill piers', UTIL, ['C-000669', CALL]); is('Locate utilities before drilling piers', UTIL, ['C-000669', CALL]); ['Call in utility locates', 'Locate underground utilities'].forEach(t => is(t, UTIL, [CALL, DIG]));
  /* the lines together bring what they bring alone, once */
  ['Dig trench', 'Excavate footings'].forEach(t => { const c = E.getSuggestions('control', T.map(x => x[0]).join('\n'), {task: t}); check('all five lines on "' + t + '"', c.length === new Set(c.map(norm)).size && [CALL, DIG, SHIFT].every(x => c.includes(x)), c.join(' | ')); }); }

/* ---------- other names a crew uses for the same work ---------- */
{ const same = (a, list) => { const b = run(a); list.forEach(t => { const r = run(t), miss = b.hz.filter(h => !r.hz.includes(h)), soft = b.hz.filter(h => !b.notes[h] && r.notes[h]); check('same ride lines: "' + t + '" as "' + a + '"', !miss.length && !soft.length, miss.concat(soft.map(x => 'soft ' + x)).join(' | ')); }); };
  same('Cycle ride vehicle', ['Run ride vehicles', 'Run coaster train', 'Cycle ride', 'Run ride', 'Test ride', 'Ride testing', 'Night ride testing', 'Coaster test runs', 'Test run ride with water dummies', 'Load test ride vehicles', 'Commission ride', 'Start up ride', 'Water dummy testing', 'Ride rollback test', 'Emergency stop testing on ride', 'Test ride on night shift']);
  same('Test ride brakes', ['Test block brakes', 'Block brake testing', 'Test trim brakes on coaster', 'Test lift hill chain', 'Test lift chain on ride', 'Test run lift hill chain']);
  same('Set ride vehicle on track', ['Set coaster train on track', 'Set train on ride track', 'Place ride vehicles on storage track', 'Install ride vehicle on track', 'Set ride vehicle on track for testing']);
  same('Remove ride vehicle from track', ['Take ride vehicle off track', 'Remove coaster train from track', 'Pull ride vehicle off track']);
  same('Load sandbags in ride vehicle', ['Load test dummies in coaster train', 'Put sandbags in ride vehicle', 'Load water dummies in ride vehicle', 'Carry sandbags to ride vehicle', 'Unload water dummies from ride vehicle', 'Fill water dummies']);
  same('Push coaster train through station', ['Roll ride vehicle to station', 'Move ride vehicle by hand', 'Push test sled to station on coaster', 'Bring train back to station on coaster', 'Push ride vehicle by hand', 'Tow ride vehicle']); same('Pull ride vehicle with come-along', ['Hook up come-along to ride vehicle']); same('Winch ride vehicle up lift hill', ['Winch train up lift hill', 'Pull ride vehicle up lift hill with tugger']);
  same('Check ride clearances', ['Clearance check on ride', 'Check ride vehicle clearances', 'Run clearance envelope through track', 'Check ride clearances near crane']);
  same('Barricade ride area for testing', ['Rope off test area for ride', 'Set up barricades for ride testing', 'Close off ride area during testing', 'Check ride area is clear before cycling', 'Clear people from track before testing']);
  same('Clear track before testing', ['Walk track before testing', 'Before testing, clear track', 'Pick up tools from track before test run', 'Inspect track for test run', 'Walk ride track before cycling'].slice(0, 4));
  same('Adjust track after test run', ['Inspect track after cycling', 'Adjust track between test runs', 'Work on lift hill', 'Climb lift hill', 'Grease lift hill chain']); same('Stand by during ride testing', ['Monitor ride testing', 'Watch for people during ride testing', 'Weld bracket during ride testing', 'Spot during ride testing']);
  same('Recover stalled ride vehicle', ['Recover valleyed train', 'Push stalled train back to station on coaster', 'Evacuate ride vehicle']); same('Lockout ride', ['LOTO ride', 'Lock out ride', 'Isolate ride power', 'Remove locks before cycling ride']); same('Lockout ride before track access', ['Lock and tag out ride before entering ride track']);
  same('Adjust ride vehicle wheels', ['Change ride vehicle wheels', 'Remove and replace ride vehicle wheels', 'Inspect ride vehicle', 'Install seats on ride vehicle', 'Chock ride vehicle', 'Tie down ride vehicle', 'Jack up ride vehicle', 'Release brakes on ride vehicle', 'Secure ride vehicle', 'Torque wheel bolts on ride vehicle']); same('Adjust sensors on ride track', ['Inspect and adjust sensors on ride track', 'Replace prox switch on ride track']);
  ['Install track before testing', 'Install lift hill track'].forEach(t => step('n', t, {def: 'BT-017 BT-014', not: DRYWALL, off: 'RT-001'})); }

/* ---------- words that only look like ride testing change nothing ---------- */
['Install drywall track', 'Install metal stud track', 'Install track', 'Inspect track', 'Install ride track', 'Inspect ride track', 'Weld ride track supports', 'Weld lift hill supports', 'Set lift hill steel', 'Paint ride building', 'Test ride track welds', 'Torque test ride track bolts', 'Install track lighting and test', 'Test crane trolley track', 'Move train', 'Push vehicle out of mud', 'Recover stuck truck', 'Load sandbags on roof',
 'Load test crane with water bags', 'Barricade area for pressure testing', 'Lockout conveyor', 'Test elevator', 'Ride elevator to floor 3', 'Ride in basket', 'Block brakes on truck', 'Bleed brakes on truck', 'Test lift chain', 'Launch bridge girder', 'Launch test balloon', 'Move vehicles out of ride area', 'Unload ride vehicle from truck', 'Check clearance to power lines near ride', 'Test animatronics', 'Clean up after ride testing', 'Train new hires on ride site']
  .forEach(t => { const h = t === 'Set lift hill steel' ? E.silHazards12(t) : t === 'Lockout conveyor' ? E.silHazards13(t) /* Package 014 reads it, checked in sil-pkg014.js */ : E.getSuggestions('hazard', t, {}), b = E.silHazardsLib(t); /* Package 013 reads the lift hill steel */ check('"' + t + '" shows no ride testing line', !run(t).ids.some(x => /^H-RT/.test(x)), run(t).ids.join(' ')); check('"' + t + '" is read as before', E.silP9Read(t) === null && (t === 'Install track lighting and test' || h.join() === b.join())); }); /* track lighting is Package 011 work (Architect review of `470973e`) */

/* ---------- each part of a mixed step keeps its own lines, certainty and controls ---------- */
{ const memo = {}, notes = t => Object.assign({}, E.silMethodConfirmNotes(t), E.silP6ConfirmNotes(t), E.silP7ConfirmNotes(t), E.silP8ConfirmNotes(t), E.silP9ConfirmNotes(t), E.silP11ConfirmNotes(t), E.silP13ConfirmNotes(t), E.silP15ConfirmNotes(t)), get = t => memo[t] || (memo[t] = (() => { if(t === 'Apply lockout'){ const g = E.silHazards13(t); return {h: g, n: notes(t), c: E.silControls13(g.join('\n'), t)}; } /* Package 014 changes a plain lockout and leaves a step with ride work as it was, so the lines it had before are the ones to keep */ const h = E.getSuggestions('hazard', t, {}); return {h, n: notes(t), c: E.getSuggestions('control', h.join('\n'), {task: t})}; })()), lc = s => s[0].toLowerCase() + s.slice(1);
  const keeps = (t, b) => { const m = get(t), x = get(b), lost = x.h.filter(z => !m.h.includes(z)).concat(x.c.filter(z => !m.c.includes(z)), x.h.filter(z => !x.n[z] && m.n[z]).map(z => 'less certain: ' + z)); check('"' + t + '" keeps all of "' + b + '"', !lost.length, lost.join(' | ')); };
  const RIDE = S32.map(x => x[0]), OTHER = ['Weld embeds', 'Demo old wall', 'Dig trench', 'Set wall forms', 'Tie rebar', 'Set steel column with crane', 'Install conduit', 'Grind steel', 'Set up scaffold', 'Work from boom lift', 'Install metal decking', 'Drill piers', 'Drive form stakes', 'Install drywall track', 'Install ride track', 'Apply lockout', 'Roof with torch', 'Unload steel'];
  RIDE.forEach(a => OTHER.forEach(o => [a + ' and ' + lc(o), o + ', ' + lc(a)].forEach(t => { keeps(t, a); keeps(t, o); })));
  RIDE.forEach((a, i) => RIDE.forEach((o, j) => { if(i < j){ const t = a + ' and ' + lc(o); keeps(t, a); keeps(t, o); } }));
  /* the word "remove" on other work during a test is still removal (Codex review of 5f9fd09), and other work keeps every line it has in the live app */
  ['Remove steel bracing', 'Remove concrete wall', 'Carry material', 'Install handrail', 'Grind steel', 'Paint handrail', 'Set steel column with crane', 'Unload steel', 'Set up scaffold', 'Demo old wall', 'Install drywall track', 'Install conduit', 'Pour slab'].forEach(a => ['during ride testing', 'while ride is tested', 'during coaster test runs'].forEach(x => { const t = a + ' ' + x; keeps(t, a); step('m', t, {def: 'RT-001 RT-004', sure: [UNAUTH]}); }));
  step('m', 'Weld bracket on ride track during ride testing', {def: 'RT-001 RT-003 HW-001 BT-031 FP-001 BT-018', sure: [ENERG, UNAUTH]}); step('m', 'Remove steel bracing during ride testing', {def: 'BT-013'}); step('m', 'Remove steel bracing from ride track before testing', {def: 'BT-013 RT-001'}); ['Remove ride vehicle wheels', 'Remove sandbags from ride vehicle', 'Remove tools from track before testing'].forEach(t => step('m', t, {not: DEMO, off: 'BT-013'}));
  ['Carry material on ride track before testing', 'Remove material from ride track after test run'].forEach(t => check('"' + t + '" keeps the hand material lines', E.silHazardsLib(t).filter(h => HANDLING.some(x => x.test(h))).every(h => get(t).h.includes(h))));
  step('m', 'Bolt track and test ride', {def: 'RT-001 BT-001', not: DRYWALL}); /* a line the live app shows as definite never drops to Confirm first because the ride is named (E-5) */
  ['Cycle ride vehicle on ride track', 'Test ride brakes on ride track', 'Load sandbags in ride vehicle on ride track', 'Barricade ride track for testing'].forEach(t => step('m', t, {def: 'FP-001 BT-018'}));
  /* what the step names stays: an open edge at ground level (Codex review of 55c7e63), a hanging load, material, a block wall */
  step('m', 'Adjust sensors on ride track at ground level beside an unprotected edge', {def: 'FP-001', c: '557'}); step('m', 'Inspect ride vehicle at ground level near open pit', {cond: 'BT-017'}); step('m', 'Adjust sensors on ride track at ground level', {off: 'FP-001 BT-017', def: 'RT-003'});
  ['Pull ride vehicle along track with come-along under suspended load', 'Push ride vehicle carrying material', 'Push coaster train past block wall', 'Adjust sensors on ride track at ground level near trench', 'Lockout ride and check grounding on panel'].forEach(t => { const h = get(t).h, lost = E.silHazardsLib(t).filter(x => !h.includes(x) && !OVER.test(x) && !(HANDLING.some(y => y.test(x)) && !/material/.test(t))); check('"' + t + '" loses no line the live app shows', !lost.length, lost.join(' | ')); });
  /* two things that share one action keep it (Codex review of f500b67) */
  [['Remove ride vehicle, steel bracing and handrail', ['Remove ride vehicle', 'Remove steel bracing', 'Remove handrail']], ['Set ride vehicle and steel beam with crane', ['Set ride vehicle', 'Set steel beam with crane']], ['Remove ride vehicle and pump with crane', ['Remove ride vehicle with crane', 'Remove pump with crane']], ['Load, secure and test ride vehicle', ['Secure ride vehicle', 'Test ride vehicle']], ['Clear track, stand by, and cycle ride', ['Clear track before testing', 'Cycle ride']], ['Load sandbags and water dummies in ride vehicle', ['Load water dummies in ride vehicle']],
   ['Test ride brakes and block brakes', ['Test block brakes']], ['Weld ride track and brackets after test', ['Weld brackets after test']], ['Adjust sensors and brakes on ride track', ['Adjust brakes on ride track']], ['Demo old wall and concrete slab, test ride', ['Demo old wall', 'Demo concrete slab', 'Test ride']]].forEach(([t, l]) => l.forEach(b => keeps(t, b)));
  { const m = get('Remove ride vehicle and steel bracing from track').h; check('shared removal keeps every hazard of both', get('Remove ride vehicle').h.concat(get('Remove steel bracing').h).every(x => m.includes(x))); } step('m', 'Remove ride vehicle and steel bracing from track', {def: 'BT-013 RT-002', c: '234 235 236'});
  step('m', 'Remove track and test ride', {def: 'BT-013 RT-001'}); step('m', 'Install drywall track and test ride', {def: 'RT-001', txt: DRYWALL}); step('m', 'Set block brakes with crane', {def: 'RH-029 BT-014 RT-003', not: [/jackhammer/i, /wet cement/i]}); step('m', 'Send coaster train to block 2', {def: 'RT-001', not: [/jackhammer/i]});
  step('m', 'Inspect slings and set ride vehicle on track with crane', {def: 'RT-002 RT-003 RH-029'}); step('m', 'Clear track and test ride', {def: 'RT-001 RT-004 BT-017', not: DRYWALL}); step('m', 'Test ride and inspect track', {def: 'RT-001 RT-003 BT-017', not: DRYWALL}); step('m', 'Inspect track from boom lift before cycling', {def: 'RT-001 FP-015', not: DRYWALL});
  step('m', 'Weld ride track after test', {def: 'HW-001 RT-003 FP-001', sure: [ENERG]}); step('m', 'Carry sandbags to ride vehicle', {sure: HANDLING}); step('m', 'Test ride wiring and lockout conveyor', {off: 'RT-001'});
  check('one isolation instruction on ride lines', !get('Lockout ride before track access').c.includes(E.SIL_DATA.controls['C-000242'])); }

/* ---------- the Architect's review of 07d2876, and the everyday wording beside each finding ---------- */
{ const GOT = {}, get = t => GOT[t] || (GOT[t] = (() => { const h = E.getSuggestions('hazard', t, {}); return {h, c: E.getSuggestions('control', h.join('\n'), {task: t})}; })());
  const own = (t, h) => E.getSuggestions('control', /^[A-Z]+-\d/.test(h) ? E.SIL_HZ['H-' + h].t : h, {task: t}).map(x => (ctlId[norm(x)] || '').slice(-3)), en = 'Unexpected energization', un = 'Unauthorized access during live system testing';
  const has = (t, h, yes, no) => { const c = own(t, h), y = yes.split(' ').filter(k => k && !c.includes(k)), n = (no || '').split(' ').filter(k => k && c.includes(k)); check('R2 ' + t + ': controls of ' + h, !y.length && !n.length, 'missing ' + y.join(' ') + ' extra ' + n.join(' ')); };
  /* 1. stopping the ride is not isolation */
  const STOPPED = {cond: 'RT-001 RT-002', sure: [ENERG], c: '674 680 677 675', notC: '242', off: 'RT-004', not: N9.concat(DRYWALL)};
  ['Stop ride for track access', 'Shut down ride before track access', 'Turn off ride before entering track', 'Power down ride for track access', 'Stop ride before going on track', 'Kill power to ride before track access', 'Stop ride testing for track access', 'Access track after ride is stopped', 'Stop coaster train before track access'].forEach(t => { step('R2', t, but(STOPPED, {def: 'RT-003 FP-001 BT-018'})); has(t, en, '674 680'); has(t, 'RT-003', '677 674 675'); });
  ['Shut down ride before adjusting sensors', 'Shut ride down before adjusting sensors', 'Turn off power to ride before adjusting prox switches', 'Stop ride and adjust sensors', 'Shut down ride before changing brake pads', 'Shut down ride and change brake pads', 'Stop ride and adjust brakes', 'Shut down ride before greasing chain'].forEach(t => { step('R2', t, but(STOPPED, {def: 'RT-003', cond: 'RT-001 RT-002 BT-017 BT-018'})); has(t, en, '674 680'); });
  step('R2', 'Shut down ride before climbing lift hill', but(STOPPED, {def: 'RT-003 BT-017 BT-018'})); step('R2', 'Shut down ride', but(STOPPED, {def: '', cond: 'RT-001 RT-002 RT-003 BT-017 BT-018'})); step('R2', 'Shut down ride before loading test weights', {def: 'RT-002 RT-003 RT-004', sure: [ENERG, STRAIN]});
  step('R2', 'Shut down and lock out ride before track access', {def: 'RT-003 FP-001', sure: [ENERG, SHOCK]}); step('R2', 'Power off ride control panel before wiring', {sure: [ENERG, SHOCK], off: 'RT-004', cond: 'RT-001'}); step('R2', 'Stop ride before unloading steel', {sure: [ENERG, /^steel rolling, tipping/i, /^strains and sprains from improper lifting$/i, /^slip and trip from material in path$/i]});
  ['Turn off ride lights', 'Stop truck by ride', 'Stop water leak on ride', 'Shut down ride area'].forEach(t => step('R2', t, {off: 'RT-001 RT-003', not: [ENERG]}));
  ['Adjust brake pads on coaster', 'Adjust ride brake pads', 'Change brake pads on ride', 'Adjust brake calipers on ride', 'Inspect brake pads on coaster', 'Check brake system on ride', 'Bleed brake lines on ride', 'Adjust chain on ride', 'Adjust ride', 'Adjust ride controls'].forEach(t => { step('R2', t, {def: 'RT-003', cond: 'RT-001 RT-002 BT-017 BT-018', sure: [ENERG], c: '674 680 677 675', not: N9}); has(t, en, '674 680'); has(t, 'RT-003', '677 674 675'); });
  check('R2 brake pads read as brakes', ['h', 'c'].every(k => get('Adjust brake pads on coaster')[k].join('|') === get('Adjust brakes on coaster')[k].join('|')));
  ['Adjust wheels on coaster', 'Adjust restraints on ride', 'Grease wheel bearings on coaster'].forEach(t => step('R2', t, {def: 'RT-002 RT-003', cond: 'RT-001', sure: [ENERG], c: '674 675 677 680'}));
  ['Set brakes on truck near ride', 'Check truck brakes near coaster', 'Adjust forklift brakes near ride'].forEach(t => step('R2', t, {off: 'RT-001 RT-002 RT-003', not: [ENERG]}));
  /* 2. a run that the step names is not a question */
  ['Check ride clearances during test run', 'Check clearances during ride test', 'Measure ride clearances during testing', 'Cycle ride to check clearances', 'Pull clearance gauge through ride during test run'].forEach(t => { step('R2', t, {def: 'RT-001 RT-003 RT-004', cond: 'RT-002 BT-019', sure: [UNAUTH, ENERG], c: '672 673 678 674 677'}); has(t, 'RT-001', '672 673 678'); has(t, 'RT-004', '678 672'); has(t, un, '672 673'); has(t, en, '674'); });
  ['Check ride vehicle clearances while cycling', 'Check ride vehicle clearance with test run', 'Cycle ride vehicle to check clearances', 'Check clearances as ride vehicle runs'].forEach(t => { step('R2', t, {def: 'RT-001 RT-002 RT-003 RT-004', cond: 'BT-019', sure: [UNAUTH, ENERG], c: '672 673 674 675 677 678'}); has(t, 'RT-001', '672 673 678'); });
  ['Check ride clearances', 'Check ride clearances with ride stopped', 'Check ride clearances before test run', 'Check ride clearance after test run'].forEach(t => step('R2', t, but(CLEAR, {cond: 'RT-001 RT-002 RT-004 BT-019 BT-017 BT-018'})));
  ['Test brake system on ride', 'Test ride brake system', 'Test braking system on coaster'].forEach(t => { step('R2', t, ROLL); has(t, 'RT-002', '675 674'); has(t, 'RT-003', '677 674 675'); });
  check('R2 brake system reads as brakes', ['h', 'c'].every(k => get('Test brake system on ride')[k].join('|') === get('Test ride brakes')[k].join('|')));
  /* 3. what is lifted, not what it lands on, decides the landing control */
  const LAND = '472 473 474', STEELC = '037 032 034 035 036';
  ['Set ride vehicle on track', 'Set ride vehicle on track with crane', 'Remove ride vehicle from track with crane', 'Lift clearance gauge onto ride track', 'Lift clearance gauge onto ride track with crane', 'Install brake units on ride track with crane'].concat(['Load water dummies in ride vehicle with crane', 'Load sandbags in ride vehicle with crane', 'Unload sandbags from ride vehicle with crane', 'Lift water dummies into ride vehicle with crane', 'Place test weights in coaster train using boom truck', 'Load water dummies in ride vehicle with chain fall']).forEach(t => { has(t, 'BT-015', LAND, STEELC); has(t, 'BT-014', '033 457', STEELC); has(t, 'RH-018', '471 470 457 473', '545'); check('R2 ' + t + ': no member connection control', !get(t).c.includes(E.SIL_DATA.controls['C-000037'])); });
  ['Load water dummies in ride vehicle with crane', 'Load sandbags in ride vehicle with crane', 'Unload sandbags from ride vehicle with crane'].forEach(t => step('R2', t, {def: 'RT-002 RT-003 RT-004 RH-029 RH-030 RH-020 ' + LIFT, sure: [STRAIN], cf: [ENERG], c: '471 472 679 678 675 677', not: N9}));
  ['Load water dummies in ride vehicle', 'Load sandbags in ride vehicle', 'Load sandbags in ride vehicle by hand', 'Lift sandbags into ride vehicle by hand', 'Load water dummies in ride vehicle by hand'].forEach(t => step('R2', t, {def: 'RT-002 RT-003 RT-004', sure: [STRAIN], off: LIFT + ' RH-029 RH-030', notC: '037 471 472'}));
  has('Set steel column with crane', 'BT-015', '037 032 473 474', '472'); has('Set steel column with crane', 'RH-018', '471 470 545', '457'); { const t = 'Set ride vehicle on track and set steel column with crane', c = get(t).c; ['C-000037', 'C-000472', 'C-000545', 'C-000457'].forEach(k => check('R2 both landings on ' + t + ': ' + k, c.includes(E.SIL_DATA.controls[k]))); }
  has('Set ride track section with crane', 'BT-015', '037 032', '472'); has('Set water tank on slab with crane', 'BT-015', '472', '037');
  /* a ride vehicle or part named as the place doesn't change what is removed (Codex reviews of c92dd19 and f238913) */
  ['under', 'near', 'behind', 'above', 'next to', 'supporting', 'holding', 'that supports'].forEach(w => ['ride vehicle', 'ride track', 'coaster train', 'test weights', 'ride brakes'].forEach(x => { const t = 'Remove steel bracing ' + w + ' ' + x, base = get('Remove steel bracing'), m = get(t); check('R2 ' + t + ' keeps the removal lines and controls', E.SIL_HZ['H-BT-013'] && m.h.includes(E.SIL_HZ['H-BT-013'].t) && ['C-000234', 'C-000235', 'C-000236'].every(k => m.c.includes(E.SIL_DATA.controls[k])) && base.h.every(y => m.h.includes(y))); }));
  has('Set steel column supporting ride vehicle with crane', 'BT-015', '037 032', '472'); step('R2', 'Remove existing ride vehicle from track', {off: 'BT-013', not: DEMO}); step('R2', 'Remove steel test weights from ride vehicle', {def: 'RT-002 RT-004', off: 'BT-013', not: DEMO});
  ['Remove ride vehicle bracing', 'Remove ride vehicle support steel', 'Remove coaster train support beam', 'Remove ride vehicle stand', 'Remove sensor bracket on ride', 'Remove test weight rack from ride'].forEach(t => step('R2', t, {txt: DEMO}));
  ['ride vehicle', 'coaster train'].forEach(x => check('R2 pump under ' + x + ' keeps its own isolation instruction', get('Remove existing pump under ' + x).c.includes(E.SIL_DATA.controls['C-000242']))); step('R2', 'Remove ride vehicle from track', {off: 'BT-013', not: DEMO});
  /* other work done on a stopped ride keeps every line and control of its own */
  [['Stop ride before setting steel column with crane', 'Setting steel column with crane'], ['Shut down ride to core drill concrete slab', 'Core drill concrete slab'], ['Turn off ride for installing metal decking', 'Installing metal decking'], ['Shut down ride to weld bracket', 'Weld bracket'], ['Stop ride before unloading steel', 'Unloading steel'], ['Shut down ride to remove steel bracing', 'Remove steel bracing']].forEach(([t, o]) => { const m = get(t), g = get(o); check('R2 ' + t + ' keeps the other work', g.h.every(x => m.h.includes(x)) && g.c.every(x => m.c.includes(x))); step('R2', t, {sure: [ENERG], c: '674 680'}); });
  /* two actions on one thing are two jobs (Codex review of 9d9a0a8) */
  [['Install and test ride vehicle on track with crane', ['Install ride vehicle on track with crane', 'Test ride vehicle on track']], ['Set and test ride vehicle', ['Set ride vehicle', 'Test ride vehicle']], ['Load and secure sandbags in ride vehicle with crane', ['Load sandbags in ride vehicle with crane']], ['Test and adjust ride brakes', ['Test ride brakes', 'Adjust ride brakes']], ['Load, secure and test ride vehicle', ['Test ride vehicle']], ['Weld and grind ride track after test', ['Weld ride track after test', 'Grind ride track after test']], ['Remove and set ride vehicle on track with crane', ['Remove ride vehicle on track with crane', 'Set ride vehicle on track with crane']]].forEach(([t, L]) => { const m = get(t), mn = E.silP9ConfirmNotes(t); L.forEach(o => { const g = get(o), n = E.silP9ConfirmNotes(o); check('R2 ' + t + ' keeps ' + o, g.h.every(x => m.h.includes(x) && (n[x] || !mn[x])) && g.c.every(x => m.c.includes(x) || /glove|face shield/i.test(x)), g.h.concat(g.c).filter(x => !m.h.concat(m.c).includes(x)).join(' | ')); }); });
  has('Install and test ride vehicle on track with crane', 'BT-015', LAND, STEELC); step('R2', 'Lock and tag out ride before track access', {def: 'FP-001', sure: [ENERG, SHOCK]}); ['Remove and replace ride brakes', 'Remove and replace brake pads on ride', 'Remove and replace lift hill chain'].forEach(t => step('R2', t, {def: 'RT-003', sure: [ENERG], not: DEMO}));
  /* paired steps keep the lines, the certainty and the controls of each part, for the whole step and for every line picked alone */
  const NEW = ['Stop ride for track access', 'Shut down ride before adjusting sensors', 'Adjust brake pads on coaster', 'Check ride clearances during test run', 'Test brake system on ride', 'Load water dummies in ride vehicle with crane', 'Load sandbags in ride vehicle with crane', 'Lift clearance gauge onto ride track', 'Set ride vehicle on track'], WITH = ['Set steel column with crane', 'Weld bracket', 'Dig trench', 'Install handrail', 'Set pump on slab with crane', 'Set ride vehicle on track with crane'], lc = t => t[0].toLowerCase() + t.slice(1);
  NEW.forEach(a => WITH.forEach(b => [a + ' and ' + lc(b), b + ', then ' + lc(a)].forEach(t => { const m = get(t), mn = E.silP9ConfirmNotes(t); [a, b].forEach(o => { const g = get(o), n = E.silP9ConfirmNotes(o);
    check('R2 pair ' + t + ' keeps ' + o, g.h.every(x => m.h.includes(x) && (n[x] || !mn[x])) && g.c.every(x => m.c.includes(x)));
    if(b !== WITH[0] && b !== WITH[2] && a !== NEW[8] || t.indexOf(a) !== 0) return;
    const lost = g.h.filter(h => { const all = E.getSuggestions('control', h, {task: t}); return E.getSuggestions('control', h, {task: o}).some(x => !all.includes(x) && !/glove|face shield/i.test(x)); }); check('R2 pair ' + t + ': every line of ' + o + ' picked alone', !lost.length, lost.join(' | ')); }); }))); }

/* ---------- a ride hazard entered on another step keeps its controls ---------- */
E.SIL_DATA.hazards.filter(h => /^H-RT-/.test(h.id)).forEach(h => ['Prepare work area', ''].forEach(t => { const got = E.getSuggestions('control', h.t, {task: t}).map(x => ctlId[norm(x)]), want = [...new Set(h.c.map(r => r[0]))]; check(h.id + ' entered on "' + t + '" keeps its controls', got.join() === want.join(), got.join()); }));

/* ---------- each note states its own condition ---------- */
{ const T = i => E.SIL_HZ[i].t, is = (t, k, want) => { const n = (E.silP9ConfirmNotes(t)[/^H-/.test(k) ? T(k) : k] || '').replace('Confirm first: only if ', ''); check('note on ' + k + ' for ' + t, n === want, n); }, en = 'Unexpected energization';
  is('Cycle ride vehicle', 'H-RT-003', 'people work near moving ride parts'); is('Cycle ride vehicle', 'H-RT-002', 'a vehicle could roll or roll back'); is('Cycle ride vehicle', en, 'someone goes onto the track or adjusts the ride'); is('Cycle ride vehicle', 'H-BT-019', 'the run is loud'); is('Cycle ride vehicle', 'H-BT-017', 'the crew works where they could fall to a lower level');
  is('Set ride vehicle on track', en, 'the ride has power'); is('Remove ride vehicle from track', 'H-BT-014', 'the vehicle is lifted off'); is('Push coaster train through station', 'H-RH-023', 'a winch, come-along or tugger is used'); is('Check ride clearances', 'H-RT-002', 'a vehicle is on the track');
  is('Check ride clearances', 'H-RT-001', 'a ride vehicle moves during the check, under power or by gravity'); is('Barricade ride area for testing', en, 'someone has to go onto the track'); is('Clear track before testing', 'H-RT-003', 'a vehicle is on the track'); is('Test ride system', 'Pyrotechnic and fire hazard', 'show equipment is part of the test');
  is('Launch test', 'H-RT-001', 'a ride vehicle or train is launched'); is('Inspect lift hill', 'H-RT-001', 'the ride could still be cycled'); is('Recover stalled ride vehicle', 'H-RH-023', 'the vehicle is pulled'); is('Recover stalled ride vehicle', 'H-BT-014', 'the vehicle is lifted');
  check('ride notes reach the drawer', html.includes('silP9ConfirmNotes(sourceText)')); }

/* ---------- odd word orders never stop the app ---------- */
{ const W = 'ride vehicle track train test testing cycle and then , before after during push pull lift hill chain block brakes clear lockout launch coaster gauge clearance water dummies : drill trench weld sensors on in the crane come-along stalled'.split(' '); let s = 9, bad = ''; const r = n => { s = (s * 1103515245 + 12345) % 2147483648; return Math.floor(s / 65536) % n; };
  for(let i = 0; i < 400 && !bad; i++){ const t = Array.from({length: 1 + r(9)}, () => W[r(W.length)]).join(' '); try { const h = E.getSuggestions('hazard', t, {}); E.silP9ConfirmNotes(t); E.getSuggestions('control', h.join('\n'), {task: t}); if(new Set(h.map(norm)).size !== h.length) bad = t + ' :: a line shows twice'; } catch(e){ bad = t + ' :: ' + e.message; } }
  check('400 odd word orders all return suggestions once, without an error', !bad, bad); }

/* ---------- the app's words, records and conditions are the approved ones (§2, §3) ---------- */
const C = k => E.SIL_DATA.controls[k] || '', NEWC = Object.keys(E.SIL_DATA.controls).filter(k => k >= 'C-000672' && k <= 'C-000682'), NEWH = E.SIL_DATA.hazards.filter(h => /^H-RT-/.test(h.id));
check('216 hazards, 4 of them H-RT', E.SIL_DATA.hazards.length === 216 && NEWH.length === 4); check('766 controls, 11 of them new', Object.keys(E.SIL_DATA.controls).length === 766 && NEWC.length === 11);
{ const spec = fs.readFileSync(path.join(__dirname, '..', 'SIL-PKG-009-RECONCILED.md'), 'utf8');
  NEWC.forEach(k => check('approved wording ' + k, spec.includes('| ' + k + ' | ' + C(k) + ' |')));
  NEWH.forEach(h => { const row = spec.split('\n').find(l => l.startsWith('| ' + h.id + ' | ' + h.t + ' |')) || '', want = [];
    row.split('|')[3].trim().split('; ').forEach(x => { const m = /^(C-\d+(?: and C-\d+)*)(?: \*\(if (.*)\)\*)?$/.exec(x); m[1].split(' and ').forEach(c => want.push(c + '|p9:' + (m[2] ? 'if ' + m[2] : ''))); });
    check('approved record and conditions ' + h.id, h.c.map(r => r.join('|')).join(';') === want.join(';'), h.c.map(r => r.join('|')).join(';')); });
  const src = String(E.silP9Cond); NEWH.forEach(h => h.c.forEach(r => { if(/^p9:if /.test(r[1])) check('known condition ' + r[1], src.includes("case '" + r[1].slice(6) + "':")); }));
  const lib = new Set([].concat(...E.TASK_TO_HAZARD.map(e => e.haz))), oldc = new Set([].concat(...E.HAZ_TO_CONTROL.map(e => e.controls)));
  [E.SIL_P9_UNAUTH, E.SIL_P9_ENERG, E.SIL_P9_SIM, E.SIL_P9_STRAIN, E.SIL_P9_TRIP, E.SIL_P9_SHOW].concat(E.SIL_P9_HANDLING, E.SIL_P9_TRENCH.map(x => x[0])).forEach(k => check('old line exists: ' + k, lib.has(k))); E.SIL_P9_TRENCH.forEach(x => x[2].forEach(k => check('old control exists: ' + k, oldc.has(k))));
  check('no citation in crew text', !NEWC.some(k => /\b19(26|10)\b|\bCFR\b|\bOSHA\b|\bANSI\b|\bASTM\b|\bNIOSH\b|§/.test(C(k))) && !NEWH.some(h => /OSHA|CFR|ASTM/.test(h.t))); }
{ const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8'), v = (html.match(/var APP_VERSION = '([\d.]+)'/) || [])[1], p = (html.match(/var APP_BUILD\s*=\s*'(\w+)'/) || [])[1];
  check('version, build and cache name agree', sw.includes("'adena-jsa-v" + v + '-' + p + "'"), v + '-' + p); }

console.log('SIL Package 009 — ride testing and trench controls');
console.log('PASS ' + pass + ' FAIL ' + fail);
if(fail){ console.log(fails.join('\n')); process.exit(1); }
