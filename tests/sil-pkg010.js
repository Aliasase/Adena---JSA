/* SIL Package 010 (Confined space) regression suite — the 36 steps, the wordings under them, every line of §4 picked alone and the pairs of
   SIL-PKG-010-RECONCILED.md r2 (§4 to §7), ordinary names, steps with other work, notes, and the approved words.
   Usage: node tests/sil-pkg010.js */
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
const P15 = /^(?:Demolish concrete wall|Demolish tank|Install trash chute|Remove tank|Remove tank with crane|Remove manhole cover and vault walls|Remove debris and asbestos from tank|Remove vault lid and roof slab|Remove concrete from tank|Remove sludge, sand and debris from tank)$/i, was15 = t => !P15.off && P15.test(t || ''); { const g15 = E.getSuggestions; E.getSuggestions = (kind, text, o) => { const t = kind === 'hazard' ? text : (o || {}).task; return !was15(t) ? g15(kind, text, o) : kind === 'hazard' ? E.silHazards14(t) : E.silControls14(text, t); }; }
const norm = s => (s || '').trim().replace(/\.\s*$/, '').toLowerCase();
const hzId = {}, ctlId = {};
E.SIL_DATA.hazards.forEach(h => { hzId[norm(h.t)] = h.id; });
Object.keys(E.SIL_DATA.controls).forEach(k => { ctlId[norm(E.SIL_DATA.controls[k])] = k; });
let pass = 0, fail = 0; const fails = [];
function check(name, cond, info){ if(cond) pass++; else { fail++; fails.push('  ✗ ' + name + (info ? ' :: ' + info : '')); } }
function run(task){
  const hz = E.getSuggestions('hazard', task, {}), ctl = E.getSuggestions('control', hz.join('\n'), {task}), notes = Object.assign({}, E.silP6ConfirmNotes(task), E.silP7ConfirmNotes(task), E.silP8ConfirmNotes(task), E.silP9ConfirmNotes(task), E.silP10ConfirmNotes(task));
  const of = id => { const h = E.SIL_HZ[id]; return E.getSuggestions('control', h.t, {task}).map(x => ctlId[norm(x)] || x); };
  return {hz, notes, ids: hz.map(h => hzId[norm(h)]).filter(Boolean), cond: hz.filter(h => notes[h]).map(h => hzId[norm(h)]), ctl, cids: ctl.map(c => ctlId[norm(c)]).filter(Boolean), of};
}
const split = s => (s || '').split(' ').filter(Boolean), id = x => 'H-' + x;
/* short names for the lines of §4 to §6, taken from the approved text, not from the app */
const L = {OXY: 'Oxygen deficiency or enrichment', TOX: 'Toxic / hazardous atmosphere (H2S, CO, ammonia, methane)', FLAM: 'Flammable atmosphere / ignition risk', ACCESS: 'Limited access and egress', RESCUE: 'Rescue difficulty', COMM: 'Communication failure in confined space', HEAT: E.SIL_HZ['H-HW-021'].t,
  WALLS: 'Entrapment from converging walls', BULK: 'Engulfment from bulk material', LIQ: 'Engulfment by incoming water, sewage or other liquid', FALL: E.SIL_HZ['H-FP-003'].t,
  VOXY: 'Oxygen deficiency or toxic atmosphere inside vessel', VRES: 'Rescue difficulty in permit-required confined space', RESID: 'Engulfment from residual process material', VFIRE: 'Explosion or fire from flammable residue', STORED: 'Stored pressure or thermal energy', VFALL: 'Fall from vessel entry point or manway', AGIT: 'Agitator or mechanical hazard if not locked out', VCHEM: 'Chemical burns from contact with process residue',
  FLOW: 'Engulfment from material flow if chute or bin is not isolated', ABOVE: 'Stored material above that could release during entry', POOR: 'Poor access and egress in confined chute areas', PHEAT: 'Heat from process material', HFALL: 'Fall into open chute or hopper',
  ENERG: 'Unexpected energization', GROUND: 'Improper grounding', SHOCK: 'Electrical shock', NOISE: E.SIL_HZ['H-BT-019'].t, FLY: E.SIL_HZ['H-HW-029'].t, SILICA: E.SIL_HZ['H-DF-017'].t, WINCH: E.SIL_HZ['H-RH-023'].t, PULL: E.SIL_HZ['H-RH-060'].t, LAND: E.SIL_HZ['H-BT-015'].t};
const by = rx => E.TASK_TO_HAZARD.find(e => e.haz.some(h => rx.test(h))).haz;
const MINE = by(/^Blast flyrock exposure$/), DEMO = by(/^Falling debris from demolition$/).concat(by(/^Unstable structure during phased demolition$/)), HOUSE = by(/^Impalement from protruding objects$/);
const DEMO9 = E.silHazardsLib('Remove old wall').filter(h => DEMO.includes(h));
const list = s => split(s).map(k => { if(!L[k]) throw new Error('unknown name ' + k); return L[k]; });
const memo = {}, get = t => memo[t] || (memo[t] = (() => { const h = E.getSuggestions('hazard', t, {}); return {h, n: Object.assign({}, E.silMethodConfirmNotes(t), E.silP6ConfirmNotes(t), E.silP7ConfirmNotes(t), E.silP8ConfirmNotes(t), E.silP9ConfirmNotes(t), E.silP10ConfirmNotes(t), was15(t) ? {} : E.silP15ConfirmNotes(t))}; })());
/* E: definite; cf: {why: lines} possible, with that note; no: must not show; also: other lines that must show as today */
function show(n, t, s){
  const r = get(t), P = n + ' ' + t;
  list(s.E).forEach(h => check(P + ' shows "' + h + '" as definite', r.h.includes(h) && !r.n[h], r.h.map(x => (r.n[x] ? '?' : '') + x).join(' | ')));
  Object.entries(s.cf || {}).forEach(([why, l]) => list(l).forEach(h => check(P + ' shows "' + h + '" as possible: ' + why, r.h.includes(h) && r.n[h] === 'Confirm first: only if ' + why, r.h.includes(h) ? 'note: ' + r.n[h] : 'not shown')));
  list(s.no).concat(s.not || []).forEach(h => check(P + ' does not show "' + h + '"', !r.h.includes(h)));
  (s.also || []).forEach(h => check(P + ' keeps "' + h + '"', r.h.includes(h) && !r.n[h]));
}
const WATER = 'water, sewage or product could come in', SLOPE = 'the walls or floor slope or narrow', LOOSE = 'it holds loose material', IN = 'someone goes inside', STILL = 'someone is still inside', SPACE = 'it is a confined space', OFF = 'the cover is off', EDGE = 'the pit edge is open';
const SEVEN = 'OXY TOX FLAM ACCESS RESCUE COMM HEAT', SIX = 'OXY TOX FLAM RESCUE COMM HEAT', cf = (...a) => { const o = {}; for(let i = 0; i < a.length; i += 2) o[a[i]] = (o[a[i]] ? o[a[i]] + ' ' : '') + a[i + 1]; return o; };
const VES = 'RESID VFIRE VFALL STORED AGIT VCHEM', DUPV = 'VOXY VRES BULK', HOP = 'FLOW ABOVE POOR PHEAT HFALL';
const live = (t, rx) => E.silHazardsLib(t).filter(h => rx.test(h));
const HOLE = {E: SEVEN, cf: cf(WATER, 'LIQ', SLOPE, 'WALLS'), no: 'BULK FALL'}, TANK = {E: SEVEN + ' ' + VES, cf: cf(WATER, 'LIQ', SLOPE, 'WALLS'), no: DUPV}, CLEAN = {cf: cf(IN, SEVEN, LOOSE, 'BULK', WATER, 'LIQ', SLOPE, 'WALLS'), not: DEMO9.concat(MINE), no: DUPV.replace('BULK', '')},
  INTANK = {E: SEVEN, cf: cf(LOOSE, 'BULK', WATER, 'LIQ', SLOPE, 'WALLS'), no: 'VOXY VRES'}, MAYBE = {cf: cf(SPACE, SEVEN, SLOPE, 'WALLS'), no: 'BULK LIQ FALL'}, PIT = {cf: cf(SPACE, SEVEN, SLOPE, 'WALLS', WATER, 'LIQ', EDGE, 'FALL'), not: MINE, no: 'BULK'};
const but = (a, b) => Object.assign({}, a, b);

/* ---------- the 36 steps (§6) ---------- */
const S36 = [
  ['Confined space entry', {E: SEVEN, cf: cf(LOOSE, 'BULK', WATER, 'LIQ', SLOPE, 'WALLS')}],
  ['Enter manhole', HOLE], ['Enter vault', HOLE], ['Enter tank', TANK], ['Enter vessel', TANK], ['Clean tank', CLEAN], ['Inspect inside of tank', INTANK], ['Remove sludge from tank', CLEAN],
  ['Sandblast tank', but(CLEAN, {E: 'NOISE FLY', cf: Object.assign({'the blast media or the coating contains silica': 'SILICA'}, CLEAN.cf)})],
  ['Paint inside tank', but(INTANK, {also: live('Paint inside tank', /coating|splashing|fumes|sensitization/i)})], ['Weld inside tank', but(INTANK, {also: ['H-HW-001', 'H-HW-019', 'H-HW-011'].map(x => E.SIL_HZ[x].t)})], ['Grind inside tank', but(INTANK, {also: ['H-HW-027', 'H-HW-001', 'H-HW-028'].map(x => E.SIL_HZ[x].t)})],
  ['Repair agitator in tank', but(TANK, {also: live('Repair agitator in tank', /maintenance|lubricant|awkward access/i)})], ['Pull cable in manhole', but(HOLE, {also: live('Pull cable in manhole', /dropped material|shifting material|material handling|material in path|Hand injury|Poor body/)})],
  ['Pump water out of manhole', {cf: cf(IN, SEVEN, WATER, 'LIQ', SLOPE, 'WALLS', OFF, 'FALL'), no: 'BULK', also: live('Pump water out of manhole', /pump/i)}],
  ['Enter hopper', {E: SIX + ' WALLS ' + HOP, no: 'ACCESS BULK LIQ'}], ['Shovel material out of hopper', {E: 'WALLS ' + HOP, cf: cf(IN, SIX), no: 'ACCESS BULK LIQ'}], ['Enter silo', {E: SIX + ' FLOW ABOVE POOR', cf: cf(SLOPE, 'WALLS'), no: 'ACCESS BULK LIQ VFALL'}],
  ['Enter sump', but(HOLE, {not: MINE})], ['Enter lift station', HOLE], ['Work in crawl space', MAYBE], ['Work inside duct', MAYBE], ['Work inside box girder', MAYBE], ['Work in elevator pit', PIT], ['Install ride equipment in pit', PIT],
  ['Remove manhole cover', {E: 'FALL TOX', cf: cf(IN, 'OXY FLAM ACCESS RESCUE COMM HEAT', WATER, 'LIQ', SLOPE, 'WALLS'), no: 'BULK', not: DEMO9}],
  ['Open manway', {E: 'VOXY ' + VES, cf: cf(IN, 'VRES HEAT'), no: 'FALL BULK'}], ['Test air before entry', {cf: cf('it is for a confined space', 'OXY TOX FLAM'), no: 'RESCUE ACCESS'}],
  ['Set up blower at manhole', {E: 'OXY TOX FLAM', cf: cf(OFF, 'FALL', IN, 'ACCESS RESCUE COMM HEAT', WATER, 'LIQ', SLOPE, 'WALLS'), no: 'BULK'}],
  ['Set up tripod and winch at manhole', {E: 'RESCUE', cf: cf(OFF, 'FALL', IN, 'OXY TOX FLAM ACCESS COMM HEAT', WATER, 'LIQ', SLOPE, 'WALLS'), no: 'BULK WINCH PULL', not: HOUSE}],
  ['Lockout tank before entry', {E: 'STORED SHOCK ENERG', cf: cf(IN, SEVEN, WATER, 'LIQ'), no: 'GROUND', also: live('Lockout tank before entry', /^Arc flash|^Burns from electrical|^Fire from electrical|^Stored energy/)}],
  ['Blind lines before entry', {E: 'STORED', cf: cf('the line held a hazardous product', 'TOX'), no: 'RESCUE ACCESS OXY'}],
  ['Attendant at confined space', {E: 'RESCUE COMM TOX', cf: cf(IN, 'OXY FLAM ACCESS HEAT')}], ['Close out confined space permit', {E: 'COMM', cf: cf('the opening is not closed yet', 'FALL', STILL, 'OXY TOX FLAM ACCESS RESCUE HEAT')}],
  ['Set tank', {cf: cf(IN, SEVEN)}], ['Install manhole', {cf: cf(IN, SEVEN, 'the opening is uncovered', 'FALL'), no: 'BULK'}]
];
check('36 steps', S36.length === 36);
S36.forEach(([t, s], i) => show(String(i + 1), t, s));
check('demolition, mining and housekeeping lists are the nine, nine and seven of §5', DEMO9.length === 9 && MINE.filter(h => E.silHazardsLib('Blast rock in quarry').includes(h)).length === 9 && HOUSE.length === 7, [DEMO9.length, MINE.length, HOUSE.length].join(' '));

/* ---------- the wordings under the table (§6) ---------- */
show('w', 'Hole watch', {cf: cf('it is a confined space watch', SEVEN)}); show('w', 'Work inside boiler', HOLE); show('w', 'Work in wet well', HOLE); show('w', 'Enter culvert', but(MAYBE, {cf: cf(SPACE, SEVEN, WATER, 'LIQ'), no: 'BULK'})); show('w', 'Enter storm drain', {cf: cf(SPACE, 'OXY TOX FLAM ACCESS RESCUE COMM', WATER, 'LIQ'), no: 'BULK'});
show('w', 'Set precast vault', {cf: cf(IN, SEVEN, 'the opening is uncovered', 'FALL'), no: 'BULK'}); show('w', 'Enter bin', {E: SIX + ' ' + HOP, cf: cf(SLOPE, 'WALLS'), no: 'ACCESS BULK'}); show('w', 'Install vapor barrier in crawl space', MAYBE); show('w', 'Set tank with crane', {E: 'LAND', cf: cf(IN, SEVEN)});
['Paint outside tank', 'Replace tank nameplate', 'Install duct', 'Cut vapor barrier outside'].forEach(t => show('w', t, {no: SEVEN + ' BULK LIQ WALLS AGIT'})); show('w', 'Work in boiler room', {no: 'OXY TOX FLAM ACCESS RESCUE COMM LIQ WALLS'});

/* ---------- the pairs (§7) ---------- */
const alone = (t, h) => E.getSuggestions('control', L[h] || h, {task: t}).map(x => ctlId[norm(x)] || x), NINE = E.SIL_P10_OLD9;
const brings = (t, h, yes, no) => { const c = alone(t, h), y = yes.filter(x => !c.includes(x)), n = (no || []).filter(x => c.includes(x)); check('"' + (L[h] || h) + '" alone on "' + t + '"', !y.length && !n.length, 'missing ' + y.join(' | ') + ' extra ' + n.join(' | ')); }, C6 = s => split(s).map(x => 'C-000' + x);
{ const c = s => cf(IN, s);
  show('P', 'Install manhole cover', {E: 'FALL', cf: c(SEVEN)}); show('P', 'Work in gravel pit', {also: E.silHazardsLib('Work in gravel pit').filter(h => MINE.includes(h))}); show('P', 'Work in pit', {also: E.silHazardsLib('Work in pit').filter(h => MINE.includes(h)), cf: cf(SPACE, SEVEN)}); show('P', 'Blast rock in quarry', {also: E.silHazardsLib('Blast rock in quarry').filter(h => MINE.includes(h))});
  show('P', 'Demolish concrete wall', {also: DEMO9.filter(h => E.silHazardsLib('Demolish concrete wall').includes(h)).slice(0, 9)}); show('P', 'Demolish tank', {also: DEMO9}); show('P', 'Replace tank nameplate', {no: 'FALL ' + SEVEN}); show('P', 'Test air compressor', {no: 'OXY TOX FLAM'}); show('P', 'Pull pipe with winch', {E: 'WINCH PULL'});
  show('P', 'Enter wet well with incoming sewage', {E: 'LIQ ' + SEVEN, no: 'BULK'}); show('P', 'Enter dry hopper with loose material', {E: 'FLOW WALLS', no: 'LIQ'}); show('P', 'Enter silo with sloped floor', {E: 'WALLS FLOW'}); show('P', 'Shovel sand out of sump', {E: 'BULK', cf: c(SEVEN)}); show('P', 'Enter tank with agitator', {E: 'AGIT ' + SEVEN});
  show('P', 'Dig trench', {no: SEVEN, also: E.silHazardsLib('Dig trench')});
  brings('Enter wet well with incoming sewage', 'LIQ', C6('686 687 685 683 684')); check('no early warning control in a hopper', !E.getSuggestions('control', get('Enter dry hopper with loose material').h.join('\n'), {task: 'Enter dry hopper with loose material'}).includes(E.SIL_DATA.controls['C-000687']));
  brings('Open manway', 'VFALL', C6('113 551 554 559 039'), C6('552 553')); brings('Remove manway cover', 'VFALL', C6('113 551 554 552 553 559 039')); brings('Open manway', 'STORED', C6('242 243 686')); brings('Blind lines before entry', 'STORED', C6('242 243 686')); show('P', 'Enter manhole', {no: 'STORED VFALL'});
  brings('Shovel sand out of sump', 'BULK', C6('686 689 683 684')); check('agitator step brings C-000686', E.getSuggestions('control', get('Enter tank with agitator').h.join('\n'), {task: 'Enter tank with agitator'}).includes(E.SIL_DATA.controls['C-000686']));
  brings('Enter manhole', 'RESCUE', C6('683 684 692 688').concat(NINE[4], NINE[5]), [NINE[8], NINE[0]]); brings('Enter manhole', 'ACCESS', C6('688 684 683'), [NINE[4], NINE[5]]); brings('Enter tank', 'RESCUE', NINE.concat(C6('683 684 692 688'))); brings('Weld inside tank', 'FLAM', C6('135 690 691 685')); brings('Enter manhole', 'FLAM', C6('690 691 685'), C6('135')); }

/* ---------- what each line brings when picked alone (§4), on every step that shows it ---------- */
{ const T1 = 'Test atmosphere for oxygen, combustible gases, and toxic substances before and continuously during entry';
  check('the nine old entry controls are the app\'s', NINE.length === 9 && NINE.every(x => E.HAZ_TO_CONTROL.some(e => e.controls.includes(x))));
  const W = {ACCESS: C6('688 684 683'), POOR: C6('688 684 683'), BULK: C6('686 689 683 684'), WALLS: C6('689 686 688 683 684'), RESID: C6('686 689 242 243 683 684'), STORED: C6('242 243 686'), FLOW: C6('686 689 242 683 684'), ABOVE: C6('686 689 242 683 684')}, /* exactly these */
    H = {RESCUE: C6('683 684 692 688').concat(NINE[4], NINE[5]), PHEAT: C6('243 264 262 182 183 263 184 185'), FLAM: C6('690 691 685').concat(T1), VFIRE: C6('690 691 685').concat(T1), TOX: C6('685 691 692 683 684 270'), OXY: NINE.concat(C6('685 691 270')), COMM: NINE.concat(C6('685 692')), VRES: NINE.concat(C6('683 684 692')), VOXY: C6('685 691 270'), LIQ: C6('686 685 683 684')}; /* at least these */
  const ALL = S36.map(x => x[0]).concat('Hole watch', 'Work inside boiler', 'Work in wet well', 'Enter culvert', 'Enter storm drain', 'Set precast vault', 'Enter bin', 'Install vapor barrier in crawl space', 'Enter wet well with incoming sewage', 'Shovel sand out of sump', 'Enter silo with sloped floor');
  ALL.forEach(t => get(t).h.forEach(h => { const k = Object.keys(L).find(x => L[x] === h); if(W[k]) check('"' + h + '" alone on "' + t + '" brings the approved controls only', alone(t, k).join('|') === W[k].join('|'), alone(t, k).join(' ')); if(H[k]) brings(t, k, H[k]); if(k) check('"' + h + '" alone brings a control on "' + t + '"', alone(t, k).length > 0); }));
  ['Enter tank', 'Enter vessel', 'Repair agitator in tank'].forEach(t => brings(t, 'RESCUE', NINE)); brings('Lockout tank before entry', 'ENERG', C6('242 686'));
  /* the early warning control only where E-4 names it */
  ALL.forEach(t => { if(get(t).h.includes(L.LIQ)) check('C-000687 on "' + t + '"', alone(t, 'LIQ').includes('C-000687') === /manhole|sewer|storm drain|culvert|lift station|wet well|sump/i.test(t)); }); }

/* ---------- the same work in other words ---------- */
{ const same = (a, l) => l.forEach(t => { const x = get(a), y = get(t), miss = x.h.filter(h => !y.h.includes(h) || (!x.n[h] && y.n[h])); check('"' + t + '" shows what "' + a + '" shows', !miss.length, miss.join(' | ')); });
  same('Enter manhole', ['Climb into manhole', 'Go down in manhole', 'Exit manhole', 'Splice cable in manhole', 'Enter sewer', 'Test air, set blower and enter manhole']); same('Enter lift station', ['Work in lift station', 'Replace pump in lift station', 'Install float switches in wet well', 'Enter sump to repair pump']); same('Inspect inside of tank', ['Work inside tank', 'Build scaffold inside tank', 'Install rubber lining in tank']); same('Enter tank', ['Use ladder to enter tank', 'Enter tank to remove sludge', 'Work inside vessel', 'Entering tank', 'Entry into tank', 'Enter water tank', 'Enter fuel storage tank', 'Enter septic tank', 'Enter pressure vessel']);
  same('Remove manhole cover', ['Pull manhole lid', 'Open manhole', 'Remove vault lid', 'Open vault hatch', 'Remove grating over sump', 'Replace manhole cover', 'Remove manhole cover and set up blower']); same('Work in elevator pit', ['Pour concrete in elevator pit', 'Tie rebar in elevator pit', 'Work in ride pit', 'Install sump pump in elevator pit', 'Work in valve pit', 'Enter escalator pit']); same('Work inside duct', ['Clean inside ductwork', 'Crawl into duct to seal joints', 'Enter plenum']); same('Work inside box girder', ['Install stiffeners inside box column', 'Weld inside box beam']);
  same('Attendant at confined space', ['Rescue team on standby at confined space', 'Confined space rescue standby']); same('Hole watch', ['Stand by as hole watch', 'Hole attendant']); same('Set up blower at manhole', ['Ventilate manhole']); same('Blind lines before entry', ['Install blinds before entry', 'Isolate piping before entry']); same('Test air before entry', ['Check oxygen level before entry', 'Test atmosphere before entry', 'Monitor air before entry']); same('Sandblast tank', ['Abrasive blast tank']); same('Clean tank', ['Drain tank', 'Install tank', 'Fill tank with water']); }

/* ---------- words that only look like a confined space change nothing ---------- */
/* these five are Package 011 work too, so their check compares this package's layer with the one under it (Architect review of `470973e`) */
const P11 = ['Install air handler and duct', 'Insulate duct', 'Install sewer pipe in trench', 'Test gas line for leaks', 'Install lights inside show building'];
['Install trash chute', 'Empty trash bins', 'Install air handler and duct', 'Insulate duct', 'Install sump pump', 'Bypass pump sewer line', 'Install sewer pipe in trench', 'Set box girder with crane', 'Weld box girder', 'Climb silo ladder', 'Paint silo exterior', 'Install boiler feed pump', 'Work near open pit', 'Set up survey tripod', 'Set up exhaust fan', 'Close hot work permit', 'Calibrate gas monitor', 'Test gas line for leaks', 'Enter trench', 'Enter building', 'Safety orientation before entry', 'Check harness before entry to roof', 'Install window blinds', 'Install lights inside show building', 'Work inside elevator shaft', 'Install boiler tubes', 'Lift vessel using two cranes', 'Remove tank with crane', 'Sandblast steel', 'Attendant at gate', 'Pump water out of trench', 'Lower equipment into vault']
  .forEach(t => { const h = P11.includes(t) ? E.silHazards10(t) : t === 'Set box girder with crane' ? E.silHazards12(t) : get(t).h, b = E.silHazards9(t); /* Package 013 reads the box girder */ check('"' + t + '" is read as before', E.silP10All(t) === null && h.join() === b.join(), h.filter(x => !b.includes(x)).join(' | ')); });

/* ---------- other work in the step keeps its lines, and nothing weakens ---------- */
{ const lc = s => s[0].toLowerCase() + s.slice(1), O = ['Weld embeds', 'Demo old wall', 'Dig trench', 'Set steel column with crane', 'Install conduit', 'Set up scaffold', 'Drill piers', 'Remove steel bracing', 'Pull pipe with winch', 'Clean up debris', 'Test ride system'], A = ['Enter manhole', 'Enter tank', 'Clean tank', 'Sandblast tank', 'Remove manhole cover', 'Enter hopper', 'Work in elevator pit', 'Set up tripod and winch at manhole', 'Lockout tank before entry', 'Enter silo'];
  A.forEach(a => O.forEach(o => [a + ' and ' + lc(o), o + ', ' + lc(a)].forEach(t => { const m = get(t), x = get(o), y = get(a), before = E.silHazards9(t), lost = x.h.filter(h => before.includes(h) && !m.h.includes(h)).concat(x.h.filter(h => m.h.includes(h) && !x.n[h] && m.n[h])).concat(y.h.filter(h => !m.h.includes(h))); check('"' + t + '" keeps the lines of both', !lost.length, lost.join(' | ')); })));
  const hasDemo = t => DEMO9.every(h => get(t).h.includes(h));
  ['Remove sludge and tank insulation', 'Remove sludge and insulation from tank', 'Remove tank insulation', 'Remove water line from tank', 'Remove sludge and water lines from tank', 'Remove manhole cover and vault walls', 'Remove sludge and tank', 'Remove manhole cover and steel bracing', 'Remove manhole cover and frame', 'Remove tank sludge and tank liner', 'Remove debris and asbestos from tank', 'Remove sand and concrete from vault', 'Remove product piping from vessel', 'Remove vault lid and roof slab', 'Remove cover, insulation and piping from tank', 'Remove steel bracing and manhole cover', 'Demolish tank', 'Remove tank', 'Demo existing manhole', 'Remove asbestos material from tank', 'Remove concrete from tank'].forEach(t => check('"' + t + '" keeps the demolition lines', hasDemo(t)));
  ['Remove manhole cover', 'Remove sludge from tank', 'Remove sludge, sand and debris from tank', 'Remove covers from manholes and vaults', 'Remove manhole and vault covers', 'Remove manhole cover and vault lid', 'Remove manhole cover and enter manhole', 'Remove sludge from tank and haul off', 'Remove water from sump', 'Remove manhole cover to inspect', 'Remove manhole cover safely', 'Remove manway cover and enter vessel', 'Remove sludge and water from tanks, vessels and sumps', 'Remove grating over sump and set guardrail', 'Remove tank cover with crane', 'Remove sediment and standing water from lift station', 'Remove cover from vault using lift truck', 'Remove loose sand and mud from manhole then grout'].forEach(t => check('"' + t + '" shows no demolition line', !get(t).h.some(h => DEMO9.includes(h))));
  show('m', 'Set up tripod at manhole and pull pipe with winch', {E: 'RESCUE WINCH PULL'}); show('m', 'Paint outside tank and clean tank', {cf: cf(IN, SEVEN)}); show('m', 'Lockout tank and check grounding on panel', {E: 'GROUND STORED'}); show('m', 'Weld on outside of tank', {E: 'HEAT', no: 'OXY RESCUE'}); show('m', 'Enter tank from outside platform', {E: SEVEN}); show('m', 'Install restricted access signs', {cf: cf(IN, 'OXY RESCUE')}); }

/* ---------- work named inside the space stays definite beside a support job, and solids in the space count (Codex review of 56c61e1) ---------- */
['Clean inside tank with attendant', 'Work in tank and monitor air', 'Work in tank with hole watch', 'Monitor air while working in tank', 'Stand by while crew works in vault', 'After testing air enter tank', 'Set up attendant and enter vessel', 'Monitor air during tank entry'].forEach(t => show('c', t, {E: SEVEN}));
['Test atmosphere in tank', 'Ventilate tank after entry', 'Clean tank with blower running', 'Test air before crew enters tank'].forEach(t => show('c', t, {E: 'OXY TOX FLAM', cf: cf(IN, 'ACCESS RESCUE COMM HEAT')})); ['Attendant for vault entry', 'Entry attendant at tank'].forEach(t => show('c', t, {E: 'RESCUE COMM TOX', cf: cf(IN, 'OXY FLAM ACCESS HEAT')}));
['Enter manhole and remove sand from around pipe', 'Shovel mud out of manhole', 'Shovel sludge out of sump over to truck', 'Pump sludge out of manhole', 'Pump sand out of sump', 'Vac truck sludge from lift station', 'Haul mud from vault', 'Bucket grit out of wet well', 'Hydrovac sand from manhole', 'Shovel sand out of culvert', 'Shovel sand out of sewer', 'Remove sludge from storm drain', 'Clean mud out of box culvert', 'Remove dirt from crawl space', 'Vacuum sand out of duct', 'Remove soil from elevator pit'].forEach(t => { show('c', t, {E: 'BULK'}); brings(t, 'BULK', C6('689 686')); }); ['Remove soil from around manhole', 'Shovel sand near manhole', 'Place gravel around vault', 'Set manhole on gravel base'].forEach(t => show('c', t, {no: 'BULK', cf: cf(IN, SEVEN)}));
['Backfill culvert with soil', 'Backfill sewer line with sand', 'Remove soil from sewer trench', 'Haul sand for culvert'].forEach(t => check('"' + t + '" is read as before', E.silP10All(t) === null));

/* ---------- opening, isolating or closing a space from outside loses nothing (Codex review of 552ec06) ---------- */
[['Remove manhole cover from outside', 'Remove manhole cover'], ['Open manhole from outside', 'Open manhole'], ['Open manway from outside', 'Open manway'], ['Remove manway cover from outside', 'Remove manway cover'], ['Lockout tank from outside before entry', 'Lockout tank before entry'], ['Blind lines outside tank before entry', 'Blind lines at tank before entry'], ['Set up blower outside manhole', 'Set up blower at manhole'], ['Set up tripod outside manhole', 'Set up tripod at manhole'], ['Attendant outside tank', 'Attendant at tank'], ['Test air in tank from outside', 'Test air in tank']].forEach(([t, b]) => { const x = get(t), y = get(b), lost = y.h.filter(h => !x.h.includes(h) || (x.n[h] && !y.n[h])); check('"' + t + '" shows what "' + b + '" shows', !lost.length, lost.join(' | ')); });

['Open manway with rescue team', 'Open manway and ventilate', 'Open manway and test air'].forEach(t => show('o', t, {E: 'OXY TOX ' + VES}));

/* ---------- storage bins, and going into a trash chute or scrap bin (Codex review of 4e62a44) ---------- */
['Enter coal storage bin', 'Work inside storage bin', 'Enter storage bin', 'Climb into scrap bin', 'Enter trash chute to clear jam', 'Work inside debris chute'].forEach(t => { show('b', t, {E: SIX + ' FLOW POOR', cf: cf(SLOPE, 'WALLS'), no: 'ACCESS BULK'}); brings(t, 'FLOW', C6('686 689 242 683 684')); brings(t, 'POOR', C6('688 684 683')); });
['Sort bolts in bolt storage bins', 'Enter building to empty trash bins', 'Load debris into trash chute'].forEach(t => check('"' + t + '" is read as before', E.silP10All(t) === null));

/* ---------- the Architect's review of f1ea85f ---------- */
/* 1. a manway opened in the step keeps the opening controls, also when the crew then goes in */
['Remove manway cover', 'Remove manway cover and enter vessel', 'Enter vessel after removing manway cover'].forEach(t => brings(t, 'VFALL', C6('113 551 552 553 554 559 039'))); ['Open manway', 'Open manway and enter tank'].forEach(t => brings(t, 'VFALL', C6('113 551 554 559 039'), C6('552 553'))); show('R', 'Remove manway cover and enter vessel', {E: SEVEN + ' ' + VES}); brings('Enter vessel', 'VFALL', C6('039'), C6('113 551 554'));
/* 2. a sump pit is a building pit; a sump is a space to enter */
['Work in sump pit', 'Enter sump pit', 'Clean sump pit'].forEach(t => { show('R', t, PIT); brings(t, 'LIQ', C6('686 687 685 683 684')); }); show('R', 'Enter sump', HOLE); show('R', 'Work in sump', HOLE); show('R', 'Shovel sand out of sump pit', {E: 'BULK', cf: cf(SPACE, SEVEN, EDGE, 'FALL'), not: MINE});
/* 3. liquid named in a hopper, bin or silo */
['Enter hopper with incoming water', 'Enter hopper with water leaking into it', 'Enter silo with incoming slurry', 'Enter bin with water coming in'].forEach(t => { show('R', t, {E: 'LIQ FLOW ABOVE POOR ' + SIX}); check('liquid line alone on "' + t + '"', alone(t, 'LIQ').join(' ') === 'C-000686 C-000685 C-000683 C-000684', alone(t, 'LIQ').join(' ')); }); ['Enter hopper', 'Enter dry hopper with loose material', 'Enter hopper with incoming material'].forEach(t => show('R', t, {E: 'FLOW WALLS', no: 'LIQ'}));
/* 4. the spellings of lockout are one job */
{ const a = 'Lockout tank before entry', x = get(a), c = t => E.getSuggestions('control', get(t).h.join('\n'), {task: t}).slice().sort().join('|');
  ['Lock out tank before entry', 'Lock-out tank before entry', 'Lock out and tag out tank before entry', 'Lock and tag out tank before entry', 'Lockout and tagout tank before entry', 'Lockout/tagout tank before entry', 'LOTO tank before entry', 'Tag out tank before entry', 'Locked out tank before entry', 'De-energize tank before entry'].forEach(t => { const y = get(t); check('"' + t + '" shows the same lines and notes as "' + a + '"', x.h.slice().sort().join('|') === y.h.slice().sort().join('|') && x.h.every(h => x.n[h] === y.n[h]), y.h.join(' | ')); check('"' + t + '" brings the same controls', c(t) === c(a)); brings(t, 'ENERG', C6('242 686')); brings(t, 'STORED', C6('242 243 686')); });
  ['Lock out hopper before entry', 'Lock out vessel before entry'].forEach(t => show('R', t, {E: 'SHOCK ENERG', cf: cf(IN, 'OXY RESCUE'), no: 'GROUND'})); show('R', 'Lock out vessel and check grounding on panel', {E: 'GROUND ENERG STORED'}); }

/* ---------- controls: nothing a line brought before is lost, and a hazard entered on another step keeps its controls ---------- */
S36.forEach(([t]) => get(t).h.filter(h => E.silHazards9(t).includes(h)).forEach(h => { const now = E.getSuggestions('control', h, {task: t}), was = E.silControls9(h, t), lost = was.filter(x => !now.includes(x)); check('"' + h + '" on "' + t + '" keeps every control it had', !lost.length, lost.join(' | ')); }));
check('H-CS-001 on an unrelated step brings its five controls', E.getSuggestions('control', L.LIQ, {task: ''}).length === 5); check('"Rescue difficulty" on an unrelated step is as before', E.getSuggestions('control', L.RESCUE, {task: 'Pour slab'}).join() === E.silControls9(L.RESCUE, 'Pour slab').join());
{ const t = 'Enter tank', c = E.getSuggestions('control', get(t).h.join('\n'), {task: t}); check('no control shows twice', c.length === new Set(c.map(norm)).size); }
/* every note is the approved kind */
S36.forEach(([t]) => { const r = get(t); r.h.filter(h => E.silP10ConfirmNotes(t)[h]).forEach(h => check('note form ' + t + ': ' + h, /^Confirm first: only if [a-z][^.]*$/.test(r.n[h]), r.n[h])); });
check('the notes reach the drawer', html.includes('silP10ConfirmNotes(sourceText)'));

/* ---------- odd word orders never stop the app ---------- */
{ const W = 'enter tank manhole hopper and then , before after inside in the out of clean remove cover sludge blast tripod winch lockout permit attendant pit elevator duct air test blower crane weld trench water sand slope'.split(' '); let s = 10, bad = ''; const r = n => { s = (s * 1103515245 + 12345) % 2147483648; return Math.floor(s / 65536) % n; };
  for(let i = 0; i < 400 && !bad; i++){ const t = Array.from({length: 1 + r(9)}, () => W[r(W.length)]).join(' '); try { const h = E.getSuggestions('hazard', t, {}); E.silP10ConfirmNotes(t); E.getSuggestions('control', h.join('\n'), {task: t}); if(new Set(h.map(norm)).size !== h.length) bad = t + ' :: a line shows twice'; } catch(e){ bad = t + ' :: ' + e.message; } }
  check('400 odd word orders all return suggestions once, without an error', !bad, bad); }

/* ---------- the app's words, records and conditions are the approved ones (§2, §3) ---------- */
const C = k => E.SIL_DATA.controls[k] || '', NEWC = Object.keys(E.SIL_DATA.controls).filter(k => k >= 'C-000683' && k <= 'C-000692'), NEWH = E.SIL_DATA.hazards.filter(h => /^H-CS-/.test(h.id));
check('219 hazards, 1 of them H-CS', E.SIL_DATA.hazards.length === 219 && NEWH.length === 1); check('770 controls, 10 of them new', Object.keys(E.SIL_DATA.controls).length === 770 && NEWC.length === 10);
{ const spec = fs.readFileSync(path.join(__dirname, '..', 'SIL-PKG-010-RECONCILED.md'), 'utf8');
  NEWC.forEach(k => check('approved wording ' + k, spec.includes('| ' + k + ' | ' + C(k) + ' |')));
  NEWH.forEach(h => { const row = spec.split('\n').find(l => l.startsWith('| ' + h.id + ' | ' + h.t + ' |')) || '', want = row.split('|')[3].trim().split('; ').map(x => { const m = /^(C-\d+)(?: \*\((.*)\)\*)?$/.exec(x); return m[1] + '|p10:' + (m[2] ? 'if ' + m[2] : ''); }); check('approved record and conditions ' + h.id, h.c.map(r => r.join('|')).join(';') === want.join(';'), h.c.map(r => r.join('|')).join(';')); h.c.forEach(r => { if(/^p10:if /.test(r[1])) check('known condition ' + r[1], String(E.silP10Cond).includes("'" + r[1].slice(7) + "'")); }); });
  const lib = new Set([].concat(...E.TASK_TO_HAZARD.map(e => e.haz))); Object.values(E.SIL_P10).filter(x => !hzId[norm(x)]).forEach(k => check('old line exists: ' + k, lib.has(k)));
  check('no citation in crew text', !NEWC.some(k => /\b19(26|10)\b|\bCFR\b|\bOSHA\b|\bANSI\b|\bNFPA\b|§/.test(C(k))) && !NEWH.some(h => /OSHA|CFR/.test(h.t)) && !Object.values(E.SIL_P10_NOTE).some(x => /OSHA|CFR|1926/.test(x))); }
{ const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8'), v = (html.match(/var APP_VERSION = '([\d.]+)'/) || [])[1], p = (html.match(/var APP_BUILD\s*=\s*'(\w+)'/) || [])[1];
  check('version, build and cache name agree', sw.includes("'adena-jsa-v" + v + '-' + p + "'"), v + '-' + p); }

console.log('SIL Package 010 — confined space');
console.log('PASS ' + pass + ' FAIL ' + fail);
if(fail){ console.log(fails.join('\n')); process.exit(1); }
