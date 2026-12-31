/* SIL Package 017 (final library package) regression suite — the approved words and tables, every line picked alone, the 192 everyday steps,
   the take-offs, the pairs the Architect named, and older steps compared with the layer under this package. Read from SIL-PKG-017-RECONCILED.md.
   Usage: node tests/sil-pkg017.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), html = fs.readFileSync(path.join(root, 'adena-jsa.html'), 'utf8');
const a = html.indexOf('const TASK_TO_HAZARD = ['), b = html.indexOf('];', html.indexOf('const HAZ_TO_CONTROL = [')) + 2;
const e1 = html.indexOf('/* ============================================================\n   SAFETY INTELLIGENCE LIBRARY (SIL)');
const e2 = html.indexOf('/* Track how many suggestions are currently visible per drawer');
const E = {}; vm.createContext(E);
vm.runInContext(html.slice(a, b).replace('const TASK', 'var TASK').replace('const HAZ', 'var HAZ') + '\n' + html.slice(e1, e2), E);
const norm = s => (s || '').trim().replace(/\.\s*$/, '').toLowerCase(), hzId = {}, ctlId = {};
E.SIL_DATA.hazards.forEach(h => { hzId[norm(h.t)] = h.id; }); Object.keys(E.SIL_DATA.controls).forEach(k => { ctlId[norm(E.SIL_DATA.controls[k])] = k; });
let pass = 0, fail = 0; const fails = [];
function check(name, cond, info){ if(cond) pass++; else { fail++; fails.push('  ✗ ' + name + (info ? ' :: ' + info : '')); } }

/* ---------- the app as the drawer shows it ---------- */
const noters = Object.keys(E).filter(k => /ConfirmNotes$/.test(k)), memo = {};
const notes = t => Object.assign({}, ...noters.map(k => E[k](t) || {})), get = t => memo[t] || (memo[t] = {h: E.getSuggestions('hazard', t, {}), n: notes(t)});
const alone = (t, h) => E.getSuggestions('control', h, {task: t}), id = x => ctlId[norm(x)] || x;
const H = i => { if(!E.SIL_HZ[i]) throw new Error('no hazard ' + i); return E.SIL_HZ[i].t; }, POWER = ['H-SW-004', 'H-RH-044', 'H-FP-019', 'H-DR-003'].map(H);
const has = (t, h) => get(t).h.includes(h), power = t => get(t).h.filter(x => POWER.includes(x));

/* ---------- the approved file ---------- */
const spec = fs.readFileSync(path.join(root, 'SIL-PKG-017-RECONCILED.md'), 'utf8');
const sec = (x, y) => { const p = spec.split(x); if(p.length < 2) throw new Error('no section ' + x); return p[1].split(y)[0]; };
const rows = (t, n) => t.split('\n').filter(l => /^\| /.test(l)).map(l => l.slice(2, -2).split(' | ').map(x => x.trim())).filter(r => r.length === n && !/^(ID|Line|#)$/.test(r[0]));
const unq = x => x[0] === '"' ? x.slice(1, -1) : x, list = x => x.split('; ').map(unq), line = x => { const m = x.match(/^(H-[A-Z]+-\d{3})(?: (.+))?$/); if(!m) return unq(x); if(m[2]) check(m[1] + ' is quoted as in the app', H(m[1]) === unq(m[2]), m[2]); return H(m[1]); };
const NEWH = rows(sec('## 2. New hazards', '## 3. '), 3), NEWC = rows(sec('## 3. New controls', '## 4. '), 3);
check('two new hazards and seven new controls', NEWH.length === 2 && NEWC.length === 7);
NEWH.forEach(r => { check(r[0] + ' is worded as approved', H(r[0]) === r[1]); check(r[0] + ' has the approved controls', E.SIL_HZ[r[0]].c.map(x => x[0]).join('; ') === r[2]); check(r[0] + ' with no step still brings its controls', alone('', r[1]).map(id).join('; ') === r[2], alone('', r[1]).map(id).join('; ')); });
NEWC.forEach(r => { check(r[0] + ' is worded as approved', E.SIL_DATA.controls[r[0]] === r[1]); check(r[0] + ' names no regulation', !/\b19\d\d\b|OSHA|CFR|MSHA|\bfit.?test/i.test(r[1])); });
{ const cand = fs.readFileSync(path.join(root, 'SIL-PKG-017.md'), 'utf8'); NEWC.forEach(r => check(r[0] + ' is the candidate\'s text', cand.includes('): ' + r[1]))); NEWH.forEach(r => check(r[0] + ' is the candidate\'s text', cand.includes('**: ' + r[1] + '.'))); }
check('library counts', E.SIL_DATA.hazards.length === 211 && Object.keys(E.SIL_DATA.controls).length === 759);

/* ---------- §4, Part A: every step of every row, all its lines in order, each note, each line picked alone ---------- */
function shows(t, want, whole){ const g = get(t), at = want.map(w => g.h.indexOf(w[0]));
  if(whole) check('"' + t + '" shows its lines in order and nothing else', g.h.join('\n') === want.map(w => w[0]).join('\n'), g.h.join(' | ')); else check('"' + t + '" shows its lines', at.every(i => i >= 0), want.filter((w, i) => at[i] < 0).map(w => w[0]).join(' | '));
  want.forEach(w => { const n = g.n[w[0]] || ''; check('"' + t + '" note on ' + w[0], n === (w[1] === 'Definite' ? '' : 'Confirm first: ' + w[1]), n); const c = alone(t, w[0]).map(id); check('"' + t + '" controls of ' + w[0], c.join('; ') === w[2].join('; '), c.join('; ')); }); }
const partA = sec('## 4. Part A', '## 5. ').split('**Row ').slice(1); check('the rows of Part A', partA.length === 20, partA.length);
partA.forEach(p => { const steps = p.split('\n')[0].match(/"[^"]+"/g).map(unq), want = rows(p, 3).map(r => [line(r[0]), r[1], list(r[2])]); steps.forEach(t => { shows(t, want, true); if(!/^(Move|Relocate) transformer$/.test(t)) check('"' + t + '" showed nothing before', E.silHazards16(t).length === 0); }); });
{ const p = sec('gains (T-3)**', '## 7. '); ['Install fireproofing', 'Spray fireproofing'].forEach(t => shows(t, rows(p, 3).map(r => [line(r[0]), r[1], list(r[2])]))); }

/* ---------- §5, Part B ---------- */
const partB = rows(sec('### Part B', '### Part C'), 4); let nB = 0; check('the rows of Part B', partB.length === 6);
partB.forEach(r => r[3].split('; ').forEach(t => { nB++; const p = power(t); check('"' + t + '" shows one power line', p.length === 1 && p[0] === H(r[0]), p.join(' | ')); check('"' + t + '" power line is Confirm first', get(t).n[H(r[0])] === 'Confirm first: ' + r[1]); check('"' + t + '" power line controls', alone(t, H(r[0])).map(id).join('; ') === r[2], alone(t, H(r[0])).map(id).join('; '));
  check('"' + t + '" power line is on the first page', get(t).h.indexOf(H(r[0])) < 15, get(t).h.indexOf(H(r[0]))); check('"' + t + '" had none before', /transformer/.test(t) || !E.silHazards16(t).some(x => POWER.includes(x)));
  /* the same step with the line named: Package 016 decides, and nothing changes */
  const x = t + ' near power lines', was = E.silHazards16(x).filter(h => POWER.includes(h)), old = E.silP17OldNotes(x); check('"' + x + '" keeps its own power line', was.length > 0 && power(x).join() === was.join(), power(x).join(' | ')); was.forEach(h => check('"' + x + '" keeps its note and controls', (get(x).n[h] || '') === (old[h] || '') && alone(x, h).join() === E.silControls16(h, x).join())); }));
check('Part B covers the machines, the digging, the lifts and the long material', nB > 70, nB);
['Park excavator', 'Fuel loader', 'Inspect forklift', 'Repair dozer', 'Grease loader', 'Dig by hand', 'Unload truck by hand', 'Hang drywall', 'Pour concrete slab', 'Sweep floor', 'Grade lumber', 'Install steel doors', 'Set anchor bolts', 'Set door frames', 'Install elevator', 'Tile floor', 'Install stage lighting'].forEach(t => check('"' + t + '" gains no power line', power(t).join() === E.silHazards16(t).filter(h => POWER.includes(h)).join(), power(t).join(' | ')));

[['Set HVAC unit with forklift', 'H-SW-004', '706 478 480'], ['Install metal decking with forklift', 'H-SW-004', '706 478 480 585'], ['Install solar panels with telehandler', 'H-SW-004', '706 478 480 585'], ['Install solar panels with crane', 'H-RH-044', '476 477 529 478 479 480 516 585'], ['Set RTU', 'H-RH-044', '476 477 478 479 480 516'], ['Install roofing and unload truck with forklift', 'H-SW-004', '706 478 480 585'], ['Work from ladder and set HVAC unit', 'H-RH-044', '476 477 478 479 480 516 585 584']].forEach(([t, h, c]) => { const p = power(t); check('"' + t + '" picks ' + h, p.length === 1 && p[0] === H(h) && (!get(t).n[H(h)] || alone(t, H(h)).map(id).join(' ').replace(/C-000/g, '') === c), p.map(x => hzId[norm(x)] + ' ' + alone(t, x).map(id).join(' ')).join()); });

/* ---------- §5, Part C ---------- */
const partC = rows(sec('### Part C', '## 6. '), 3); check('the lines of Part C', new Set(partC.map(r => r[0])).size === 41, new Set(partC.map(r => r[0])).size);
partC.forEach(r => r[2].split('; ').forEach(t => { const h = unq(r[0].replace(/^H-[A-Z]+-\d{3} /, '')), n = '"' + t + '" ' + h; check(n + ' was there and brought nothing', E.silHazards16(t).includes(h) && !E.silControls16(h, t).length);
  if(/^Comes off/.test(r[1])) check(n + ' comes off', !has(t, h)); else { check(n + ' stays', has(t, h)); check(n + ' brings its controls', alone(t, h).map(id).join('; ') === list(r[1]).join('; '), alone(t, h).map(id).join('; ')); } }));
/* no fallback: a line that isn't in the table still brings nothing */
check('no fallback', alone('Sweep floor', 'Power line contact').length === 0 && alone('Sweep floor', 'Something the crew typed').length === E.silControls16('Something the crew typed', 'Sweep floor').length);

/* ---------- the 192 everyday steps and "Move transformer" ---------- */
const DAILY = `
Apply epoxy coating; Backfill trench; Blast rock; Bolt up connections; Bolt up steel; Carve rockwork; Change conveyor belt; Change crusher liners; Change filter; Chip concrete; Clean tank; Clean up work area; Clean vessel; Clear trees;
Compact soil; Confined space entry; Connect beams; Core drill slab; Cut and remove steel; Cut and thread pipe; Cut concrete; Cut plywood; Cut tree; Demo ceiling; Demo concrete slab; Demo structure with excavator; Demo wall; Dewater
excavation; Dig footings; Dig trench; Dismantle scaffold; Drive forklift; Drive haul truck; Drive piles; Drive truck to site; Enter vessel; Erect columns; Erect scaffold; Finish concrete; Finish drywall; Fit up pipe; Frame walls; Fuel
equipment; Grade site; Grease bearings; Grind welds; Grout base plates; Hang ceiling grid; Hang drywall; Hang lighting truss; Haul dirt; Housekeeping; Hydro test; Inspect equipment; Inspect scaffold; Inspect work; Install anchor bolts;
Install animatronic figure; Install brick; Install bridging; Install caulking; Install chute liners; Install conduit; Install doors; Install drywall; Install ductwork; Install elevator; Install elevator rails; Install fence; Install
fireproofing; Install flashing; Install generator; Install grating; Install handrail; Install heat exchanger; Install insulation; Install light fixtures; Install metal decking; Install perimeter cable; Install pipe in trench; Install
racking; Install ride control cabinet; Install ride platform; Install ride track; Install ride vehicle; Install roof insulation; Install roofing; Install scaffold planks; Install scenic facade; Install show set; Install signs; Install silt
fence; Install skylight; Install solar panels; Install speakers; Install sprinkler pipe; Install stairs; Install stairs and handrail; Install theatrical lighting; Install trench box; Install windows; Insulate pipe; Land deck bundles; Lay
TPO; Lay block; Lay flooring; Lay underground pipe; Load out demo debris; Load truck; Lock out and tag out conveyor; Lock out pump; Lockout equipment; Mix chemicals; Mobilize equipment; Move equipment with trailer; Move materials by hand;
Move rolling scaffold; Mow grass; Operate boom lift; Operate dozer; Operate excavator; Operate loader; Operate skid steer; Operate telehandler; Paint structural steel; Paint walls; Pave road; Plumb and align steel; Pour concrete slab;
Pressure test pipe; Pressure wash; Pressure wash equipment; Pull wire; Pump concrete; Rebuild pump; Refuel equipment; Remove door; Remove lockout; Remove old equipment; Remove roofing; Repair acid line; Replace bearing; Replace conveyor
belt; Replace conveyor idlers; Replace conveyor rollers; Replace motor; Replace pump; Rig truss; Sandblast tank; Set anchor bolts; Set beams; Set cabinets; Set joists; Set precast panels; Set steel with crane; Set up barricades; Shake out
steel; Shoot pins with powder actuated tool; Shovel material; Site walk; Spray foam insulation; Spray paint steel; Strip forms; Survey layout; Tension cables; Terminate panel; Test animated figure; Test turntable; Tie rebar; Tile floor;
Torch cut steel; Traffic control on road; Try out equipment after lockout; Unload material with forklift; Unload steel; Unload truck; Unload truck with forklift; Use table saw; Vibrate concrete; Weld beam connections; Weld handrail; Weld
pipe; Work at night; Work from ladder; Work from scaffold; Work from scissor lift; Work in elevator shaft; Work in heat; Work near live traffic; Work on dragline; Work on energized panel; Work over water`.split(';').map(x => x.trim().replace(/\s+/g, ' ')).concat('Move transformer'); check('192 everyday steps and one more', new Set(DAILY).size === 193);
const OFF = rows(sec('## 6. Take-offs', '**What "Install'), 4), offs = {}; OFF.forEach(r => list(r[2]).filter(t => !/^Concrete/.test(t)).forEach(t => { offs[t] = r[1].split('; ').map(unq); }));
check('six take-offs', OFF.length === 6); const JACK = 'Vibration exposure from jackhammer', WARM = [H('H-HW-021'), 'Dehydration from heat exposure'];
function kept(t){ const g = get(t), was = E.silHazards16(t), old = E.silP17OldNotes(t), gone = was.filter(h => !g.h.includes(h) && !(offs[t] || []).includes(h) && !(h === JACK && !/jack|break|chip|hammer|ram\b|demo|remov/i.test(t)));
  check('"' + t + '" keeps what it showed', !gone.length, gone.join(' | '));
  const nt = was.filter(h => g.h.includes(h) && (g.n[h] || '') !== (old[h] || '') && !(/heat exchanger/i.test(t) && WARM.includes(h)) && g.n[h]); check('"' + t + '" keeps its notes', !nt.length, nt.join(' | '));
  const ct = was.filter(h => { if(!g.h.includes(h)) return false; const c = E.silControls16(h, t); return c.length && c.join('\n') !== alone(t, h).slice(0, c.length).join('\n'); }); check('"' + t + '" keeps its controls', !ct.length, ct.join(' | ')); }
DAILY.forEach(t => { const g = get(t); check('"' + t + '" shows something', g.h.length > 0); const z = g.h.filter(h => !alone(t, h).length); check('"' + t + '" has no empty line', !z.length, z.join(' | ')); check('"' + t + '" repeats no line', new Set(g.h.map(norm)).size === g.h.length); kept(t); });

/* ---------- §6 ---------- */
Object.keys(offs).forEach(t => { offs[t].forEach(h => check('"' + t + '" no longer shows ' + h, !has(t, h) && (E.silHazards16(t).includes(h) || t === 'Spray fireproofing' || t === 'Remove racking'), String(E.silHazards16(t).includes(h)))); });
['Jackhammer concrete', 'Break concrete', 'Chip concrete', 'Remove concrete with breaker', 'Demo slab with hoe ram'].forEach(t => check('"' + t + '" keeps the jackhammer line if it had it', has(t, JACK) === E.silHazards16(t).includes(JACK)));
['Cut concrete', 'Vibrate concrete'].forEach(t => check('"' + t + '" has hand-arm vibration', alone(t, H('H-BT-020')).map(id).join(' ') === 'C-000020 C-000050 C-000051 C-000381' && has(t, H('H-BT-020'))));
offs['Pump concrete'].forEach(h => { check('"Rebuild pump" keeps ' + h, has('Rebuild pump', h)); check('"Repair concrete pump" keeps ' + h, has('Repair concrete pump', h) === E.silHazards16('Repair concrete pump').includes(h)); });
['Stored pressure release injury', 'Struck-by from concrete pump hose', H('H-BT-025'), H('H-DF-022')].forEach(h => check('"Pump concrete" keeps ' + h, has('Pump concrete', h)));
offs['Install fireproofing'].forEach(h => check('"Install roofing" keeps ' + h, has('Install roofing', h))); check('a roof named with fireproofing keeps the roof edge', has('Install fireproofing on roof', H('H-FP-002')) === E.silHazards16('Install fireproofing on roof').includes(H('H-FP-002')));
WARM.forEach(h => check('"Install heat exchanger" asks first: ' + h, get('Install heat exchanger').n[h] === 'Confirm first: only if the area or the equipment is hot')); offs['Install heat exchanger'].forEach(h => check('"Work in heat" keeps ' + h, has('Work in heat', h) === E.silHazards16('Work in heat').includes(h)));
check('a storm named with a heat exchanger keeps the weather', E.silHazards16('Install heat exchanger in rain').filter(h => E.silHazards16('Install exchanger in rain').includes(h)).every(h => has('Install heat exchanger in rain', h)));
[['Use table saw and operate jackhammer', 'Fatigue from prolonged vibration'], ['Pump concrete and rebuild slurry pump', 'Heat from pump motor and bearings'], ['Install racking and set glass', 'Glare from reflective panels']].forEach(([t, h]) => { const rest = t.split(' and ')[1]; check('"' + t + '" keeps what the second job brings', !E.silHazards16(rest).includes(h) || has(t, h)); });
['Install solar panels', 'Install solar panel racking'].forEach(t => check('"' + t + '" keeps the glare', has(t, 'Glare from reflective panels') === E.silHazards16(t).includes('Glare from reflective panels'))); check('the table saw keeps its other lines', E.silHazards16('Use table saw').filter(h => !has('Use table saw', h)).join() === 'Fatigue from prolonged vibration');

/* ---------- the pairs ---------- */
const cs = (t, h) => alone(t, h).map(id).join(' ');
{ const slung = cs('Set pipe with excavator', H('H-RH-044')); check('an excavator used as a crane is not a crane', !/529/.test(slung) && /706/.test(slung)); check('forks and a hung load', power('Unload truck with forklift')[0] === H('H-SW-004') && power('Lift pipe with excavator')[0] === H('H-RH-044')); }
['Set beams with crane', 'Set HVAC unit with crane', 'Set beams with forklift jib'].forEach(t => check('"' + t + '" keeps its own power line', power(t).length === 1 && !get(t).n[H('H-RH-044')])); 
{ const live = H('H-SH-001'), start = 'Unexpected energization during maintenance'; ['Test turntable', 'Test animated figure'].forEach(t => { check('"' + t + '" doesn\'t lock out what it runs', cs(t, live) === 'C-000764' && cs(t, 'Unauthorized access during live system testing') === 'C-000764'); check('"' + t + '" locks out for hands-on work', /only if you set it up/.test(get(t).n[start]) && cs(t, start) === 'C-000732 C-000734 C-000733'); }); }
check('installing near a live test locks out too', /732/.test(cs('Install show set', 'Unauthorized access during live system testing'))); check('an escalator has no shaft or car', !has('Install escalator', H('H-EL-001')) && !has('Install escalator', H('H-FP-022')));
check('a loose frame needs bracing', /769/.test(cs('Frame walls', 'Struck-by from shifting material')) && !/641/.test(cs('Frame walls', 'Struck-by from shifting material'))); check('a ladder brings the step-off rule', /616/.test(cs('Install elevator from ladder', H('H-FP-022'))) && !/616/.test(cs('Install elevator', H('H-FP-022'))));
['Install cabinets from scissor lift', 'Hang speakers from boom lift', 'Install facade from scissor lift'].forEach(t => check('"' + t + '" uses the lift rule', has(t, H('H-FP-015')) && !has(t, H('H-BT-017')) && alone(t, H('H-FP-015')).join() === E.silControls16(H('H-FP-015'), t).join()));
check('sheet metal gloves only with metal', /286/.test(cs('Frame walls with steel studs', 'Cuts and lacerations')) && !/286/.test(cs('Frame walls', 'Cuts and lacerations'))); check('epoxy anchors bring the cure', /345/.test(cs('Install speakers with epoxy anchors', H('H-DF-024'))));
check('two of the new jobs in one step bring both sets of controls', /702.*766|766.*702/.test(cs('Install caulking and spray foam insulation', 'Chemical exposure through skin or inhalation')) && !get('Install caulking and spray foam insulation').n['Chemical exposure through skin or inhalation']);
check('moving a transformer is not electrical work', !get('Move transformer').h.some(h => /shock|arc flash/i.test(h)) && get('Set transformer').h.join() === E.silHazards16('Set transformer').join()); check('wall tile adds the fall, floor tile doesn\'t', has('Tile walls', H('H-BT-017')) && !has('Tile floor', H('H-BT-017')));
/* words that only look like a listed step */
['Install wall forms', 'Build scaffold wall', 'Install concrete wall panels', 'Set steel studs in concrete', 'Install elevator shaft doors', 'Install roof insulation', 'Insulate pipe', 'Install drywall', 'Install control panel', 'Install scenic panels', 'Install ceiling tile', 'Install drain tile', 'Install metal flooring', 'Install vinyl fence', 'Install lights in elevator', 'Tension conveyor belt', 'Install fire hose cabinet', 'Set bundles of studs on floor', 'Set pallets of tile on floor'].forEach(kept);

/* ---------- older steps: the words of the approved packages, compared with the layer under this one ---------- */
{ const pool = new Set(); for(let p = 4; p <= 16; p++){ const f = path.join(root, 'SIL-PKG-0' + (p < 10 ? '0' : '') + p + '-RECONCILED.md'); if(fs.existsSync(f)) (fs.readFileSync(f, 'utf8').match(/"[A-Z][a-z]+(?: [A-Za-z-]+){1,5}"/g) || []).forEach(x => pool.add(x.slice(1, -1))); }
  /* words in quotes that are lines, not steps, are left out */
  const lines = new Set([].concat(...DAILY.map(t => E.silHazards16(t)), ...[...pool].map(t => E.silHazards16(t)))), all = [...pool].filter(t => !lines.has(t) && E.silHazards16(t).length); let n = 0; all.forEach((t, i) => { if(i % 3) return; n++; kept(t); }); check('older steps compared', n > 100, n); }
/* two jobs in one step */
['Frame walls and install drywall', 'Tile floor and grout tile', 'Install elevator and weld rails', 'Lay flooring and paint walls', 'Set cabinets and install conduit', 'Dig trench and set pipe with excavator', 'Pump concrete and finish concrete', 'Hang speakers and pull wire', 'Carve rockwork and frame walls', 'Set cabinets and set steel with crane', 'Move transformer and install ductwork', 'Pump concrete and test turntable'].forEach(t => { const p = t.split(' and '); offs[t] = offs[p[0]]; kept(t); p.forEach(x => check('"' + t + '" keeps the lines of "' + x + '"', get(x[0].toUpperCase() + x.slice(1)).h.every(h => get(t).h.includes(h) || POWER.includes(h) || h === H('H-BT-017')), get(x[0].toUpperCase() + x.slice(1)).h.filter(h => !get(t).h.includes(h)).join(' | '))); check('"' + t + '" shows one power line at most', power(t).length < 2);
  p.map(x => x[0].toUpperCase() + x.slice(1)).forEach(s => { const r = E.silP17All(s); if(r) Object.keys(r.mine).forEach(k => { const h = get(s).h.find(x => norm(x) === k); if(POWER.includes(h) || !has(t, h)) return; check('"' + t + '" keeps the controls of "' + s + '" on ' + h, alone(s, h).every(c => alone(t, h).includes(c))); check('"' + t + '" is as sure of ' + h + ' as "' + s + '"', get(s).n[h] || !get(t).n[h]); }); }); });

/* ---------- the drawer, the versions, saved wording ---------- */
check('an empty step stays empty', get('').h.length === 0 && get('   ').h.length === 0);
check('the notes reach the drawer', html.includes('silP16ConfirmNotes(sourceText), silP17ConfirmNotes(sourceText)) : {};'));
{ const t = 'Frame walls', two = get(t).h.slice(0, 2), both = alone(t, two.join('\n')); check('two lines together bring the controls of both, once', two.every(h => alone(t, h).every(c => both.includes(c))) && new Set(both).size === both.length); }
{ const v = (html.match(/var APP_VERSION = '([^']+)'/) || [])[1], bl = (html.match(/var APP_BUILD\s*= '([^']+)'/) || [])[1], sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8'); check('version, meta tag and cache name agree', v && html.includes('<meta name="application-version" content="' + v + '">') && sw.includes("var CACHE_NAME = 'adena-jsa-v" + v + '-' + bl + "';")); }
console.log(fails.slice(0, 200).join('\n')); console.log('PASS ' + pass + ' FAIL ' + fail); process.exit(fail ? 1 : 0);
