/* SIL Package 012 (Site work and general steps) regression suite — the 29 steps, the wordings under them, the tree steps, every line of §4
   picked alone and the pairs of SIL-PKG-012-RECONCILED.md r6 (§4 to §7), the steps that must not change, and the approved words.
   Usage: node tests/sil-pkg012.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'adena-jsa.html'), 'utf8');
const a = html.indexOf('const TASK_TO_HAZARD = ['), b = html.indexOf('];', html.indexOf('const HAZ_TO_CONTROL = [')) + 2;
const e1 = html.indexOf('/* ============================================================\n   SAFETY INTELLIGENCE LIBRARY (SIL)');
const e2 = html.indexOf('/* Track how many suggestions are currently visible per drawer');
const E = {}; vm.createContext(E);
vm.runInContext(html.slice(a, b).replace('const TASK', 'var TASK').replace('const HAZ', 'var HAZ') + '\n' + html.slice(e1, e2), E);
const norm = s => (s || '').trim().replace(/\.\s*$/, '').toLowerCase();
const hzId = {}, ctlId = {};
E.SIL_DATA.hazards.forEach(h => { hzId[norm(h.t)] = h.id; });
Object.keys(E.SIL_DATA.controls).forEach(k => { ctlId[norm(E.SIL_DATA.controls[k])] = k; });
let pass = 0, fail = 0; const fails = [];
function check(name, cond, info){ if(cond) pass++; else { fail++; fails.push('  ✗ ' + name + (info ? ' :: ' + info : '')); } }
const split = s => (s || '').split(' ').filter(Boolean);
const spec = fs.readFileSync(path.join(__dirname, '..', 'SIL-PKG-012-RECONCILED.md'), 'utf8'), H = i => E.SIL_HZ[i].t;
/* the short names of §4, read from the approved table, not from the app */
const L = {Tree: H('H-SW-001'), Saw: H('H-SW-002'), Chipper: H('H-SW-003'), Line: H('H-SW-004'), Plants: H('H-SW-005'), Crash: H('H-SW-006')};
spec.split('## 4. ')[1].split('## 5. ')[0].split('\n').forEach(l => { const m = l.match(/^\| ([A-Z][A-Za-z ]+) \| (?:"([^"]+)"|(H-[A-Z]{2}-\d{3})) \|/); if(m) L[m[1].replace(/ (.)/g, (x, c) => c.toUpperCase())] = m[2] || H(m[3]); });
check('every short name of §4 is read', Object.keys(L).length === 40, Object.keys(L).length + ': ' + Object.keys(L).join());
const line = k => { if(!L[k]) throw new Error('unknown name ' + k); return L[k]; };
const older = t => Object.assign({}, E.silMethodConfirmNotes(t), E.silP6ConfirmNotes(t), E.silP7ConfirmNotes(t), E.silP8ConfirmNotes(t), E.silP9ConfirmNotes(t), E.silP10ConfirmNotes(t), E.silP11ConfirmNotes(t));
const notesOf = t => Object.assign(older(t), E.silP12ConfirmNotes(t)), memo = {}, get = t => memo[t] || (memo[t] = {h: E.getSuggestions('hazard', t, {}), n: notesOf(t)});
const alone = (t, k) => E.getSuggestions('control', L[k] || k, {task: t}).map(x => ctlId[norm(x)] || x);
const pretty = r => r.h.map(x => (r.n[x] ? '?' : '') + x).join(' | ');
/* the conditions of §5 */
const W = {rideon: 'you use a ride-on roller', plate: 'you use a plate or jumping jack', dry: 'it is dry and dusty', silica: 'the material could contain silica', foot: 'you work on foot', hot: 'it is hot out', bed: 'you raise the bed', traffic: 'you work near public traffic', backsite: 'you back up on site', lifts: 'you lift chains or straps by hand', climbload: 'you climb on the load or trailer',
  propane: 'it runs on propane', riding: 'you use a riding mower', tall: 'there is tall grass or brush', saw: 'you use a chainsaw', line: 'a power line is close', machine: 'you use a machine', ground: 'you leave the ground', power: 'you use power tools', drag: 'you drag limbs by hand', limbs: 'limbs are bent or hung up', cutter: 'you use a power cutter', hotasphalt: 'you use hot asphalt', hotmix: 'you use hot mix',
  nearby: 'equipment is working nearby', vehicles: 'you walk near moving vehicles', above: 'people are working above you', edge: 'you go near an open edge or hole', moving: 'a machine is moving or working nearby', driven: 'you drive it or haul it', under: 'it passes under a power line', hauled: 'you haul it on a trailer', byhand: 'you move it by hand', climbtruck: 'you climb on the truck or trailer', roads: 'you drive on public roads',
  dark: 'it is dark while you set up', plug: 'you plug in or wire it', metal: 'you handle metal', stakes: 'posts or stakes go in the ground', holes: 'you leave post holes open', driver: 'you use a post driver or long posts near a line', drivehand: 'you drive them by hand', posts: 'posts go in the ground', floor: 'you work off the floor', climb: 'you climb on it'};
/* want: "Name" is definite, "Name?why" is Confirm first with that condition ("a+b" = both). Nothing else may show */
function show(t, want){
  const r = get(t), names = [];
  split(want).forEach(x => { const q = x.split('?'), h = line(q[0]), note = q[1] ? 'Confirm first: only if ' + q[1].split('+').map(w => { if(!W[w]) throw new Error('unknown condition ' + w); return W[w]; }).join(', or ') : ''; names.push(h);
    check(t + ' shows ' + x, r.h.includes(h) && (r.n[h] || '') === note, r.h.includes(h) ? 'note: ' + (r.n[h] || 'none') : 'not shown'); });
  check(t + ' shows nothing else', r.h.length === names.length && r.h.every(h => names.includes(h)), r.h.filter(h => !names.includes(h)).join(' | '));
  const first = r.h.findIndex(h => r.n[h]); check(t + ' lists definite lines first', first === -1 || r.h.slice(first).every(h => r.n[h]), pretty(r));
}
/* ---------- the 29 steps (§5) ---------- */
const DS = ' Dust?dry Silica?silica', GRASS = ' Plants?tall Heat?hot', PEOPLE = ' Equipment?nearby Traffic?traffic';
const S = {
  'Compact soil': 'Equipment Feet Noise Trips Tip?rideon Vibration?plate' + DS,
  'Compact with roller': 'Equipment Between Backing Tip Noise Trips?foot' + DS,
  'Shovel material': 'Strain Trips Heat?hot' + DS,
  'Haul dirt': 'Equipment Backing Tip Load Line?bed Traffic?traffic' + DS,
  'Drive truck to site': 'Crash Backing?backsite', 'Back up truck': 'Backing Between', 'Hook up trailer': 'Backing Between Pinch Strain',
  'Strap load': 'Load Release Pinch Strain?lifts TruckFall?climbload',
  'Refuel equipment': 'Fuel Spill FuelContact Propane?propane', 'Fill gas cans': 'Fuel Spill FuelContact',
  'Mow grass': 'Feet Flying Noise Trips Tip?riding' + GRASS, 'Weed eat': 'Feet Flying Noise Vibration Trips' + GRASS,
  'Clear trees': 'Tree Plants Flying Noise Strain Trips Saw?saw Line?line Equipment?machine Fall?ground Heat?hot',
  'Trim trees': 'Tree Flying Trips Noise?power Saw?saw Line?line Equipment?machine Fall?ground Strain?drag' + GRASS,
  'Clear brush': 'Plants Cuts Strain Trips Tree?limbs Saw?saw Flying?cutter Equipment?machine Heat?hot', 'Chip brush': 'Chipper Flying Noise Strain Trips' + GRASS,
  'Pave road': 'Traffic Equipment Between Backing Noise Strain Trips AsphaltBurn?hotasphalt AsphaltFumes?hotasphalt Line?bed Heat?hot',
  'Lay asphalt': 'AsphaltBurn AsphaltFumes Equipment Between Backing Noise Strain Trips Traffic?traffic Line?bed Heat?hot',
  'Site walk': 'Trips Equipment?nearby Traffic?vehicles Overhead?above Edge?edge' + GRASS, 'Inspect work': 'Trips Equipment?nearby Traffic?vehicles Overhead?above Edge?edge' + GRASS,
  'Mobilize equipment': 'Equipment?moving Between?driven Backing?driven Tip?driven Line?under Load?hauled Strain?byhand Trips?foot TruckFall?climbtruck Crash?roads',
  'Move equipment': 'Equipment?moving Between?driven Backing?driven Tip?driven Line?under Load?hauled Strain?byhand Trips?foot',
  'Set up barricades': 'Strain Pinch Trips' + PEOPLE, 'Work at night': 'Night Trips' + PEOPLE, 'Set up light tower': 'Line Tip Strain Pinch Trips Night?dark Shock?plug',
  'Install fence': 'Cuts MetalCuts?metal Strain Pinch Trips BuriedLines?stakes OpenHole?holes Line?driver Equipment?machine Traffic?traffic Heat?hot',
  'Drive fence posts': 'BuriedLines Cuts MetalCuts?metal Noise Strain Pinch Trips Hammer?drivehand Line?line Equipment?machine Heat?hot',
  'Install signs': 'Cuts MetalCuts?metal Strain Trips BuriedLines?posts Fall?floor Traffic?traffic',
  'Load dumpster': 'Cuts Load Strain Pinch Trips MetalCuts?metal Equipment?machine TruckFall?climb'
};
check('29 steps', Object.keys(S).length === 29); Object.keys(S).forEach(t => { check(t + ' is a step of §5', new RegExp('^\\| \\d+ \\| ' + t + ' \\|', 'm').test(spec)); check(t + ' shows nothing without this package', E.silHazards11(t).length === 0); show(t, S[t]); });
/* a step with one line swapped: but(step, {from: to}) */
const but = (t, o) => split(S[t]).map(x => { const k = x.split('?')[0]; return k in o ? o[k] : x; }).concat(o.add || []).filter(Boolean).join(' ');
/* ---------- the other ways a crew writes them (§5) ---------- */
const FENCE = 'Install fence', POSTS = 'Drive fence posts', SIGNS = 'Install signs', TRASH = 'Cuts MetalCuts?metal Strain Pinch Trips', ROLLASPH = 'AsphaltBurn AsphaltFumes Equipment Between Backing Tip Noise Strain Trips Traffic?traffic Line?bed Heat?hot' + DS;
const same = {'Compact fill': S['Compact soil'], 'Run jumping jack': 'Equipment Feet Noise Trips Vibration' + DS, 'Run roller': S['Compact with roller'], 'Roll asphalt': ROLLASPH,
  'Shovel dirt': S['Shovel material'], 'Rake gravel': S['Shovel material'], 'Spread gravel': S['Shovel material'] + ' Equipment?machine', 'Haul fill': S['Haul dirt'], 'Haul gravel': S['Haul dirt'],
  'Drive to site': S['Drive truck to site'], 'Travel to site': S['Drive truck to site'], 'Unhook trailer': S['Hook up trailer'], 'Tie down load': S['Strap load'],
  'Haul equipment on trailer': 'Equipment Between Backing Tip Load Release Pinch Line?under+bed Strain?byhand+lifts Trips?foot TruckFall?climbload+climbtruck Traffic?traffic Crash?roads' + DS,
  'Refuel lift': S['Refuel equipment'], 'Refuel mower': S['Fill gas cans'], 'String trim weeds': S['Weed eat'], 'Fell trees': S['Clear trees'], 'Take down trees': S['Clear trees'], 'Tree removal': S['Clear trees'], 'Clear fallen trees': S['Clear trees'],
  'Prune trees': S['Trim trees'], 'Tree trimming': S['Trim trees'], 'Trim limbs': S['Trim trees'], 'Trim branches': S['Trim trees'], 'Clear and grub': but('Clear brush', {Equipment: 'Equipment'}), 'Grub site': but('Clear brush', {Equipment: 'Equipment'}), 'Clear lot': but('Clear brush', {Equipment: 'Equipment'}),
  'Patch asphalt': but('Lay asphalt', {AsphaltBurn: 'AsphaltBurn?hotmix', AsphaltFumes: 'AsphaltFumes?hotmix', Line: ''}), 'Job walk': S['Site walk'], 'Safety walk': S['Site walk'], 'Site visit': S['Site walk'], 'Inspect site': S['Inspect work'], 'Inspect work area': S['Inspect work'], 'Mobilize to site': S['Mobilize equipment'],
  'Install barricades': S['Set up barricades'], 'Set up cones': S['Set up barricades'], 'Set jersey barriers': S['Set up barricades'] + ' Load', 'Set up light plant': S['Set up light tower'], 'Move light tower': S['Set up light tower'],
  'Install chain link fence': but(FENCE, {Cuts: '', MetalCuts: 'MetalCuts'}), 'Install wood fence': but(FENCE, {MetalCuts: ''}), 'Install vinyl fence': but(FENCE, {MetalCuts: ''}), 'Install silt fence': but(FENCE, {MetalCuts: '', BuriedLines: 'BuriedLines'}),
  'Install sign posts': S[POSTS], 'Drive T-posts': but(POSTS, {Cuts: '', MetalCuts: 'MetalCuts'}), 'Set fence posts': S[POSTS] + ' OpenHole?holes', 'Hang sign': S[SIGNS], 'Install road signs': but(SIGNS, {Traffic: 'Traffic'}), 'Pick up trash': TRASH, 'Take out trash': TRASH};
Object.keys(same).forEach(t => { check(t + ' is named in §5', spec.includes('"' + t + '"')); show(t, same[t]); });
/* ---------- a word in the step makes its line definite (§5), and the other steps §7 names ---------- */
const LOADER = {Equipment: 'Equipment', Between: 'Between', Backing: 'Backing', Tip: 'Tip', Load: 'Load'};
const word = {'Mow grass with riding mower': but('Mow grass', {Tip: 'Tip'}), 'Mobilize equipment on trailer': but('Mobilize equipment', LOADER), 'Move equipment on trailer': but('Move equipment', LOADER), 'Haul equipment': but('Move equipment', LOADER), 'Move equipment by hand': but('Move equipment', {Strain: 'Strain'}), 'Move equipment under power lines': but('Move equipment', {Line: 'Line'}),
  'Trim trees near power lines': but('Trim trees', {Line: 'Line'}), 'Clear trees near power lines': but('Clear trees', {Line: 'Line'}), 'Set up light tower at night': but('Set up light tower', {Night: 'Night'}), 'Site walk at night': S['Site walk'] + ' Night', 'Mow grass at night': S['Mow grass'] + ' Night', 'Pave road at night': S['Pave road'] + ' Night',
  'Set up cones on road': but('Set up barricades', {Traffic: 'Traffic'}), 'Set up barricades on highway': but('Set up barricades', {Traffic: 'Traffic'}), 'Work at night near highway': but('Work at night', {Traffic: 'Traffic'}), 'Site walk near equipment': but('Site walk', {Equipment: 'Equipment'}), 'Set up barricades near equipment': but('Set up barricades', {Equipment: 'Equipment'}),
  'Shovel silica sand': but('Shovel material', {Silica: 'Silica'}), 'Drive T-posts by hand': but(POSTS, {Cuts: '', MetalCuts: 'MetalCuts', Hammer: 'Hammer'}), 'Install metal signs': but(SIGNS, {Cuts: '', MetalCuts: 'MetalCuts'}), 'Install aluminum signs': but(SIGNS, {Cuts: '', MetalCuts: 'MetalCuts'}), 'Install plastic signs': but(SIGNS, {MetalCuts: ''}),
  'Load dumpster with steel': but('Load dumpster', {Cuts: '', MetalCuts: 'MetalCuts'}), 'Load dumpster with wood': but('Load dumpster', {MetalCuts: ''}), 'Install signs at ground level': but(SIGNS, {Fall: ''}), 'Hang sign on wall': S[SIGNS], 'Hang safety signs in shop': S[SIGNS], 'Trim trees at ground level': but('Trim trees', {Fall: ''}),
  'Refuel lift with propane': 'Propane', 'Refuel equipment with propane': 'Propane', 'Refuel lift with diesel': S['Fill gas cans'], 'Refuel equipment with diesel': S['Fill gas cans'], 'Clear brush by hand': S['Clear brush'], 'Move empty gas cans': '', 'Move office equipment': '',
  /* ordinary names for the same steps */
  'Post safety signs': S[SIGNS], 'Mount sign on steel post': S[SIGNS], 'Install signs on new posts': S[SIGNS], 'Clear underbrush': S['Clear brush'], 'Work after dark': S['Work at night'], 'Work nights': S['Work at night'], 'Move machinery': S['Move equipment'], 'Relocate equipment': S['Move equipment'], 'Take trash to dumpster': 'Cuts MetalCuts?metal Strain Pinch Trips', 'Mow lawn with zero turn': but('Mow grass', {Tip: 'Tip'}),
  'Run plate tamper': 'Equipment Feet Noise Trips Tip?rideon Vibration' + DS, 'Chain down equipment': S['Strap load'], 'Hitch trailer to truck': S['Hook up trailer'], 'Put up fence': S['Install fence'], 'Set out cones': S['Set up barricades'], 'Gas up truck': S['Fill gas cans'], 'Place asphalt': S['Lay asphalt'], 'COMPACT SOIL.': S['Compact soil'], 'Trim Trees!': S['Trim trees'], 'Crew will set up barricades': S['Set up barricades'], 'Employees will shovel dirt': S['Shovel material'], 'We will mow grass': S['Mow grass'], 'Pave with asphalt': S['Lay asphalt'], 'Tour jobsite': S['Site walk'], 'Run chipper': S['Chip brush'], 'Put up light tower': S['Set up light tower']};
Object.keys(word).forEach(t => show(t, word[t]));
/* two jobs in one step: the lines of both, each once, definite over Confirm first */
const both = (x, y) => { const d = {}, o = []; split(x + ' ' + y).forEach(z => { const q = z.split('?'); if(!(q[0] in d)){ d[q[0]] = []; o.push(q[0]); } if(!q[1]) d[q[0]] = null; else if(d[q[0]] && !d[q[0]].includes(q[1])) d[q[0]].push(q[1]); }); return o.map(k => d[k] ? k + '?' + d[k].join('+') : k).join(' '); };
[['Compact soil and shovel gravel', 'Compact soil', 'Shovel material'], ['Clear trees and brush', 'Clear trees', 'Clear brush'], ['Mow grass and weed eat', 'Mow grass', 'Weed eat'], ['Set up cones and signs', 'Set up barricades', SIGNS], ['Set up barricades, then haul dirt', 'Set up barricades', 'Haul dirt'], ['Hook up trailer and drive to site', 'Hook up trailer', 'Drive truck to site'], ['Install fence and signs', FENCE, SIGNS]].forEach(a => show(a[0], both(S[a[1]], S[a[2]])));
show('Shovel and rake gravel', S['Shovel material']);
/* ---------- the tree steps keep every line, note and control of today, and gain the tree lines (E-20) ---------- */
const SAWN = /chain ?saw|pole saw/, TREES = ['Trim trees from bucket truck near power lines'].concat(spec.split('Checked in v1.4.9-p1, these show some lines today')[1].split('**Not tree steps:**')[0].match(/"[^"]+"/g).map(x => x.slice(1, -1))).filter((x, i, a) => a.indexOf(x) === i);
check('24 tree steps are read from §5', TREES.length === 24, String(TREES.length));
const ctls = (h, t) => E.getSuggestions('control', h, {task: t}).join('|'), was = (h, t) => E.silControls11(h, t).join('|');
function kept(t){ const r = get(t), o = E.silHazards11(t), n = older(t), P = t + ' keeps ';
  check(P + 'its lines in order', o.length > 0 && r.h.filter(h => o.includes(h)).join('|') === o.join('|'), pretty(r)); check(P + 'its notes', o.every(h => (r.n[h] || '') === (n[h] || '')));
  o.forEach(h => check(P + 'the controls of "' + h + '"', ctls(h, t) === was(h, t))); check(P + 'the controls of its lines together', ctls(o.join('\n'), t) === was(o.join('\n'), t)); return {r, o}; }
TREES.forEach(t => { const {r, o} = kept(t), add = r.h.filter(h => !o.includes(h)), low = t.toLowerCase();
  check(t + ' gains the three tree lines and nothing else', add.length === 3 && ['Tree', 'Saw', 'Line'].every(k => add.includes(L[k])), add.join(' | '));
  check(t + ' tree line is definite', !r.n[L.Tree]); check(t + ' saw line', (r.n[L.Saw] || '') === (SAWN.test(low) ? '' : 'Confirm first: only if ' + W.saw), r.n[L.Saw]); check(t + ' power line', (r.n[L.Line] || '') === (/power line/.test(low) ? '' : 'Confirm first: only if ' + W.line), r.n[L.Line]);
  check(t + ' controls: tree', alone(t, 'Tree').join() === 'C-000707,C-000047'); check(t + ' controls: power line', alone(t, 'Line').join() === 'C-000706'); check(t + ' controls: saw', alone(t, 'Saw').join() === (/pole saw/.test(low) ? 'C-000721' : 'C-000708') + ',C-000054,C-000055,C-000049');
  const all = E.getSuggestions('control', r.h.join('\n'), {task: t}); check(t + ' every control of today is still there with all lines picked', E.silControls11(o.join('\n'), t).every(c => all.includes(c) || (E.SIL_CTRL_EQ[c] && all.includes(E.SIL_DATA.controls[E.SIL_CTRL_EQ[c]])))); });
/* ---------- steps that show any line today do not change (§6) ---------- */
const unchanged = ['Compact soil with plate compactor', 'Haul dirt with dump truck', 'Refuel excavator', 'Refuel chainsaw', 'Mow grass near pond', 'Clear brush with chainsaw', 'Clear brush with skid steer', 'Pave road with hot mix', 'Lay hot asphalt', 'Cold patch asphalt', 'Site walk near open edge', 'Move equipment with forklift', 'Set up barricades in traffic', 'Install fence near trench', 'Install silt fence with trencher', 'Install signs from ladder', 'Install steel fence', 'Install steel signs', 'Load dumpster with loader'];
unchanged.forEach(t => check(t + ' is named in §6', spec.includes('"' + t + '"')));
unchanged.concat(['Grade site', 'Survey site', 'Operate loader', 'Auger post holes', 'Hand dig', 'Compact backfill', 'Saw cut asphalt', 'Erect column trees', 'Weld column trees', 'Cut column tree splice', 'Cut branch pipe', 'Cut branch line', 'Grind stumps', 'Remove stumps', 'Remove brush', 'Remove fence', 'Remove barricades', 'Fuel equipment', 'Refuel generator', 'Refuel forklift', 'Change propane tank on forklift', 'Demobilize', 'Put up caution tape', 'Install temporary fence panels', 'Final inspection', 'Safety inspection', 'Dig post holes', 'Load equipment on trailer', 'Unload equipment from trailer', 'Set up traffic control', 'Clean up site', 'Run plate compactor',
  'Clear branches from roof drain', 'Remove branch circuit', 'Remove tree stump', 'Cut christmas tree', 'Set steel trees', 'Cut show tree branches', 'Operate forklift', 'Pour concrete slab', 'Erect steel columns', 'Weld handrail', 'Install duct', 'Pull wire in conduit', 'Paint handrail', 'Set ride vehicle on track']).forEach(t => { const {r, o} = kept(t); check(t + ' gains nothing', r.h.length === o.length, pretty(r)); });
/* ---------- steps this package leaves alone: they show nothing before and after ---------- */
['Plant trees', 'Plant grass', 'Trim door', 'Trim baseboard', 'Install trim', 'Roll out carpet', 'Compact trash', 'Sign permits', 'Sign in at gate', 'Post sign in sheet', 'Install vapor barrier', 'Install air barrier', 'Fill water barriers', 'Safety meeting', 'Move furniture', 'Secure tools', 'Tie down tarp', 'Trim tree lights', 'Clear branch line', 'Back up computer files', 'Drive piles', 'Erect steel tree'].forEach(t => check(t + ' shows nothing', get(t).h.length === 0 && E.silHazards11(t).length === 0, pretty(get(t))));
/* ---------- every line of §4 picked alone ---------- */
const old7 = E.SIL_P12_VEHICLE, GAP = 'Do not place any body part between a moving load and a fixed object', SEC = 'Secure tools, materials, and loads to prevent falling or shifting', BAR = 'Establish barricades and exclusion zones around equipment and work areas', FIRE = 'Position body out of the direct line of fire', GLOVE = 'Wear proper cut-resistant gloves appropriate for the task';
const nips = ['Keep hands and body clear of all pinch points and nip points', 'Use tag lines, push sticks, or tools instead of hands where practical', 'Maintain clear communication during load or equipment movement'], cut = 'Keep hands out of line of cut at all times', chem = ['Wear chemical-resistant gloves appropriate for the chemical', 'Wear eye and face protection for splash or mist exposure', 'C-000670', 'C-000716', 'C-000334'];
const today = (t, k) => E.silControls11(L[k], t).map(x => ctlId[norm(x)] || x), K = {
  Equipment: old7.concat(GAP), Backing: old7, Between: [GAP].concat(old7), Traffic: ['C-000711'].concat(old7), Tip: ['C-000704'], Load: [SEC, BAR], Release: ['C-000714', FIRE], Pinch: nips, Strain: ['C-000655'], Feet: ['C-000717'], Flying: ['C-000054', 'C-000055', FIRE], MetalCuts: ['C-000654', 'C-000006', GLOVE], Cuts: ['C-000654', GLOVE, cut],
  Vibration: ['C-000050', 'C-000051', 'C-000381', 'C-000382'], Trips: ['Keep all walkways and access routes clear of debris, cords, and materials', 'Wear proper slip-resistant footwear for conditions', 'Maintain adequate lighting in all work areas'], Dust: ['C-000320', 'C-000396', 'C-000164'], Silica: ['C-000319', 'C-000396', 'C-000164'], Night: ['C-000712'], Fuel: ['C-000670', 'C-000716'],
  Propane: ['C-000719', 'C-000198', 'Maintain charged fire extinguisher in the work area at all times'], Spill: ['C-000716', 'Clean spills promptly and mark wet areas', 'Have spill containment and cleanup materials immediately available'], FuelContact: chem, AsphaltBurn: ['C-000710', 'C-000147'], AsphaltFumes: ['C-000710', 'C-000334', 'C-000164'],
  OpenHole: ['Protect floor holes and openings with secured and marked covers', 'Use guardrails, covers, or barricades at open sides and holes'], Hammer: ['C-000656'], TruckFall: ['C-000610', 'C-000611', 'C-000612'], Overhead: ['C-000047', SEC], Shock: ['C-000628', 'Inspect all cords and tools for damage before use'],
  Tree: ['C-000707', 'C-000047'], Saw: ['C-000708', 'C-000054', 'C-000055', 'C-000049'], Chipper: ['C-000709', 'C-000054', 'C-000055', 'C-000049'], Line: ['C-000706'], Plants: ['C-000715'], Crash: ['C-000718']};
const strap = ['C-000714', SEC, BAR], only = { /* a step's own list, where §4 gives a condition */
  'Hook up trailer': {Between: ['C-000713', GAP].concat(old7), Pinch: ['C-000713'].concat(nips)}, 'Unhook trailer': {Between: ['C-000713', GAP].concat(old7), Pinch: ['C-000713'].concat(nips)}, 'Set up light tower': {Tip: ['C-000720']}, 'Move light tower': {Tip: ['C-000720']}, 'Set up light plant': {Tip: ['C-000720']},
  'Strap load': {Load: strap}, 'Tie down load': {Load: strap}, 'Load dumpster': {Load: ['C-000047', SEC, BAR]}, 'Load dumpster with steel': {Load: ['C-000047', SEC, BAR], MetalCuts: ['C-000004'].concat(K.MetalCuts)}, 'Load dumpster with wood': {Load: ['C-000047', SEC, BAR]}, 'Shovel material': {Strain: ['C-000671']}, 'Shovel dirt': {Strain: ['C-000671']}, 'Rake gravel': {Strain: ['C-000671']}, 'Spread gravel': {Strain: ['C-000671']}, 'Shovel silica sand': {Strain: ['C-000671']}, 'Employees will shovel dirt': {Strain: ['C-000671']},
  'Mow grass': {Flying: ['C-000054', 'C-000055', 'C-000717', FIRE]}, 'Install chain link fence': {MetalCuts: ['C-000004'].concat(K.MetalCuts)}, 'Drive T-posts': {MetalCuts: ['C-000004'].concat(K.MetalCuts)}, 'Drive T-posts by hand': {MetalCuts: ['C-000004'].concat(K.MetalCuts)}, 'Install aluminum signs': {MetalCuts: ['C-000286'].concat(K.MetalCuts)}};
['Weed eat', 'String trim weeds', 'Mow grass with riding mower', 'Mow grass at night'].forEach(t => { only[t] = only['Mow grass']; });
['Mobilize equipment', 'Move equipment', 'Mobilize to site', 'Move equipment by hand', 'Move equipment under power lines', 'Haul equipment', 'Move machinery', 'Relocate equipment'].forEach(t => { only[t] = {Load: strap, Line: ['C-000706', 'C-000530']}; });
['Mobilize equipment on trailer', 'Move equipment on trailer', 'Haul equipment on trailer'].forEach(t => { only[t] = {Load: strap, Line: ['C-000706', 'C-000530'], Tip: ['C-000704', 'C-000705']}; });
['Clear brush', 'Clear brush by hand', 'Clear and grub', 'Grub site', 'Clear lot', 'Clear underbrush'].forEach(t => { only[t] = {Cuts: K.Cuts.concat('C-000054')}; }); only['Set up light tower at night'] = only['Put up light tower'] = only['Set up light tower']; only['Chain down equipment'] = only['Strap load']; only['Mount sign on steel post'] = only['Install chain link fence']; only['Hitch trailer to truck'] = only['Hook up trailer']; only['Mow lawn with zero turn'] = only['We will mow grass'] = only['Mow grass'];
Object.entries(Object.assign({}, S, same, word)).forEach(([t, want]) => split(want).forEach(x => { const k = x.split('?')[0], w = (only[t] || {})[k] || K[k] || (k === 'Fall' ? today(t, k).concat('C-000582') : today(t, k)), g = alone(t, k); check(t + ', ' + k + ' alone', w.length > 0 && g.join('|') === w.join('|'), g.join(' | ')); }));
/* a line of this package entered by hand on another step brings its controls, and never a conditional one it can't confirm */
check('tree line on another step', alone('Pour concrete slab', 'Tree').join() === K.Tree.join()); check('power line on another step', alone('Pour concrete slab', 'Line').join() === 'C-000706');
/* the reused lines keep today's controls on every other step (E-2) */
['Equipment', 'Backing', 'Between', 'Traffic', 'Tip', 'Load', 'Release', 'Pinch', 'Strain', 'Feet', 'Cuts', 'Trips', 'Dust', 'Night', 'Fuel', 'Spill', 'Shock', 'Overhead', 'Flying'].forEach(k => ['Operate loader', 'Operate forklift', 'Demobilize', 'Remove brush', 'Refuel generator', 'Saw cut asphalt', 'Trim trees from ladder'].forEach(t => check(t + ', ' + k + ' alone is unchanged', ctls(L[k], t) === was(L[k], t))));
/* ---------- the pairs of §7 that are about a control or a line not showing ---------- */
const no = (t, k, c) => check(t + ', ' + k + ' alone does not bring ' + c, !alone(t, k).includes(c)), hides = (t, k) => check(t + ' does not show ' + k, !get(t).h.includes(L[k]));
no('Compact soil', 'Feet', 'C-000698'); no('Set up barricades', 'Strain', 'C-000671'); no('Strap load', 'Pinch', 'C-000713'); no('Mobilize equipment', 'Tip', 'C-000705'); no('Haul dirt', 'Load', 'C-000714'); no('Set up light tower', 'Tip', 'C-000704'); no('Load dumpster', 'Cuts', 'C-000004'); no('Install aluminum signs', 'MetalCuts', 'C-000004'); no('Install metal signs', 'MetalCuts', 'C-000004'); no('Install metal signs', 'MetalCuts', 'C-000286'); no('Trim trees with chainsaw', 'Saw', 'C-000721'); no('Trim trees with pole saw', 'Saw', 'C-000708');
hides('Run jumping jack', 'Tip'); hides('Compact with roller', 'Vibration'); hides('Compact with roller', 'Line'); hides('Back up truck', 'Crash'); hides('Hook up trailer', 'Release'); hides('Clear brush by hand', 'Chipper'); hides('Pave road', 'Plants'); hides('Pick up trash', 'Load'); hides('Install wood fence', 'MetalCuts'); hides('Clear brush with skid steer', 'Tree'); hides('Remove fence', 'Tree'); hides('Mow grass near pond', 'Feet'); hides('Weed eat', 'Tip');
check('Refuel equipment shows no arc flash or equipment line', !get('Refuel equipment').h.some(h => /arc flash|struck-by/i.test(h))); check('Set up light tower shows no arc flash line', !get('Set up light tower').h.some(h => /arc flash/i.test(h)));
check('Refuel equipment, fuel contact alone brings no H2S or air monitoring controls', !E.getSuggestions('control', L.FuelContact, {task: 'Refuel equipment'}).some(c => /H2S|hydrogen sulfide|monitor/i.test(c))); check('Mow grass, flying alone brings no spark or extinguisher controls', !E.getSuggestions('control', L.Flying, {task: 'Mow grass'}).some(c => /spark|extinguisher/i.test(c))); check('Compact soil, dust alone brings no grinder or saw controls', !E.getSuggestions('control', L.Dust, {task: 'Compact soil'}).some(c => /grind|saw/i.test(c)));
check('Mow grass near pond shows the water line only', get('Mow grass near pond').h.map(h => hzId[norm(h)]).join() === 'H-FP-021'); check('Operate loader, tip alone brings nothing, as today', alone('Operate loader', 'Tip').length === 0);
/* all lines picked together: every control once, and none lost */
Object.keys(S).forEach(t => { const r = get(t), all = E.getSuggestions('control', r.h.join('\n'), {task: t}); check(t + ' together: each control once', new Set(all.map(norm)).size === all.length); check(t + ' together: nothing lost', r.h.every(h => E.getSuggestions('control', h, {task: t}).every(c => all.includes(c) || (E.SIL_CTRL_EQ[c] && all.includes(E.SIL_DATA.controls[E.SIL_CTRL_EQ[c]]))))); });
check('the notes reach the drawer', html.includes('silP11ConfirmNotes(sourceText), silP12ConfirmNotes(sourceText)) : {};'));
/* ---------- odd word orders never stop the app ---------- */
{ const WD = 'cut trim clear trees tree limbs brush chainsaw mow grass haul dirt trailer strap load refuel propane lift pave asphalt roller compact soil install fence posts signs steel road night walk site equipment move and then , near power line the on from by hand dumpster with'.split(' '); let s = 12, bad = ''; const r = n => { s = (s * 1103515245 + 12345) % 2147483648; return Math.floor(s / 65536) % n; };
  for(let i = 0; i < 600 && !bad; i++){ const t = Array.from({length: 1 + r(9)}, () => WD[r(WD.length)]).join(' '); try { const h = E.getSuggestions('hazard', t, {}), o = E.silHazards11(t), n = notesOf(t); E.getSuggestions('control', h.join('\n'), {task: t}); if(new Set(h.map(norm)).size !== h.length) bad = t + ' :: a line shows twice'; if(o.length && h.filter(x => o.includes(x)).join() !== o.join()) bad = t + ' :: a line of today changed'; if(o.length && h.some(x => !o.includes(x) && ![L.Tree, L.Saw, L.Line].includes(x))) bad = t + ' :: another line was added'; if(Object.values(n).some(x => /undefined/.test(x))) bad = t + ' :: broken note'; } catch(e){ bad = t + ' :: ' + e.message; } }
  check('600 odd word orders all return suggestions once, without an error, and never change a line of today', !bad, bad); }
/* ---------- the app's words, records and conditions are the approved ones (§2, §3, §5) ---------- */
const CT = k => E.SIL_DATA.controls[k] || '', NEWC = Object.keys(E.SIL_DATA.controls).filter(k => k >= 'C-000704' && k <= 'C-000721'), NEWH = E.SIL_DATA.hazards.filter(h => /^H-SW-/.test(h.id));
check('195 hazards, 6 of them H-SW', E.SIL_DATA.hazards.length === 195 && NEWH.length === 6); check('711 controls, 18 of them new', Object.keys(E.SIL_DATA.controls).length === 711 && NEWC.length === 18);
NEWC.forEach(k => check('approved wording ' + k, spec.includes('| ' + k + ' | ' + CT(k) + ' |')));
NEWH.forEach(h => { const row = h.c.map(r => r[0] + (r[1] === 'p12:' ? '' : ' *(' + r[1].slice(4) + ')*')).join('; '); check('approved record ' + h.id, spec.includes('| ' + h.id + ' | ' + h.t + ' | ' + row + ' |'), row); });
Object.values(E.SIL_P12_NOTE).forEach(n => check('approved note condition: ' + n, spec.includes('only if ' + n), n)); check('the suite and the app hold the same conditions', Object.keys(W).every(k => W[k] === E.SIL_P12_NOTE[k]) && Object.keys(W).length === Object.keys(E.SIL_P12_NOTE).length);
{ const lib = new Set([].concat(...E.TASK_TO_HAZARD.map(e => e.haz))); Object.values(E.SIL_P12).filter(x => !hzId[norm(x)]).forEach(k => check('old line exists: ' + k, lib.has(k)));
  const oldc = new Set([].concat(...E.HAZ_TO_CONTROL.map(e => e.controls))); Object.values(K).concat(old7).flat().filter(x => !/^C-\d{6}$/.test(x)).filter((x, i, a) => a.indexOf(x) === i).forEach(x => check('old control exists: ' + x, oldc.has(x)));
  check('no citation in crew text', !NEWC.some(k => /\b19(26|10)\b|\bCFR\b|\bOSHA\b|\bANSI\b|\bNFPA\b|§/.test(CT(k))) && !NEWH.some(h => /OSHA|CFR/.test(h.t)) && !Object.values(E.SIL_P12_NOTE).some(x => /OSHA|CFR|1926/.test(x))); }
{ const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8'), v = (html.match(/var APP_VERSION = '([\d.]+)'/) || [])[1], p = (html.match(/var APP_BUILD\s*=\s*'(\w+)'/) || [])[1];
  check('version, build and cache name agree', sw.includes("'adena-jsa-v" + v + '-' + p + "'") && v === '1.5.0', v + '-' + p); }

console.log('SIL Package 012 — site work and general steps');
console.log('PASS ' + pass + ' FAIL ' + fail);
if(fail){ console.log(fails.join('\n')); process.exit(1); }
