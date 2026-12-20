/* Next-cycle corrections suite — A3-U1 and P3-U17 to P3-U19 (SIL-UNRESOLVED-REGISTER.md on revision-a4;
   Architect dispositions of PO-009 and PO-010 closure; acceptance evidence per the Architect's Package 004 r2.1
   review, findings 13 and 17). Runs against ../adena-jsa.html (no copy of the app code is kept here).
   Usage: node tests/sil-next-cycle.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'adena-jsa.html'), 'utf8');
let pass = 0, fail = 0; const fails = [];
function check(name, cond, info){ if(cond) pass++; else { fail++; fails.push('  ✗ ' + name + (info ? ' :: ' + info : '')); } }

/* ---------- engine (same extraction as sil-regression.js / sil-pkg003.js) ---------- */
const a = html.indexOf('const TASK_TO_HAZARD = [');
const b = html.indexOf('];', html.indexOf('const HAZ_TO_CONTROL = [')) + 2;
const e1 = html.indexOf('/* ============================================================\n   SAFETY INTELLIGENCE LIBRARY (SIL)');
const e2 = html.indexOf('/* Track how many suggestions are currently visible per drawer');
const E = {}; vm.createContext(E);
vm.runInContext(html.slice(a, b).replace('const TASK', 'var TASK').replace('const HAZ', 'var HAZ') + '\n' + html.slice(e1, e2), E);
const norm = s => (s || '').trim().replace(/\.\s*$/, '').toLowerCase();
const hzId = {}; E.SIL_DATA.hazards.forEach(h => { hzId[norm(h.t)] = h.id; });
function run(task){
  const hz = E.getSuggestions('hazard', task, {});
  const ctl = E.getSuggestions('control', hz.join('\n'), {task});
  return {hz, ctl, ids: hz.map(h => hzId[norm(h)]).filter(Boolean)};
}
function has(list, s){ return list.some(x => x.toLowerCase().indexOf(s.toLowerCase()) !== -1); }
/* PO decision of December 20, 2026, "Drop the feature": a torch or kettle exclusion has no effect on the suggestions */
/* the candidate's build tag (p12, or p12b after the PR #8 fix), as the harness reads it */
const CAND_BUILD = (fs.readFileSync(path.join(__dirname, '..', 'adena-jsa.html'), 'utf8').match(/var APP_BUILD\s*=\s*'([^']+)'/) || [])[1];
function sameAsWithout(id, t, base){
  const a = run(t), b = run(base), ca = JSON.stringify(E.silMethodConfirmNotes(t)), cb = JSON.stringify(E.silMethodConfirmNotes(base));
  check(id + ': "' + t + '" gives the same hazards, controls and confirm notes as "' + base + '"',
    JSON.stringify(a.hz) === JSON.stringify(b.hz) && JSON.stringify(a.ctl) === JSON.stringify(b.ctl) && ca === cb,
    JSON.stringify({hz: a.hz.filter(h => !b.hz.includes(h)), lost: b.hz.filter(h => !a.hz.includes(h)), ca, cb}));
}
function T(id, task, o){
  const r = run(task);
  (o.hz || []).forEach(s => check(id + ' hazard includes "' + s + '"', has(r.hz, s), task));
  (o.noHz || []).forEach(s => check(id + ' hazard excludes "' + s + '"', !has(r.hz, s), task));
  (o.ids || []).forEach(h => check(id + ' hazard ' + h, r.ids.includes(h), task));
  (o.noIds || []).forEach(h => check(id + ' no hazard ' + h, !r.ids.includes(h), task));
  (o.ctl || []).forEach(s => check(id + ' control includes "' + s + '"', has(r.ctl, s), task));
  (o.noCtl || []).forEach(s => check(id + ' control excludes "' + s + '"', !has(r.ctl, s), task));
  check(id + ' no duplicate hazards', new Set(r.hz.map(x => x.toLowerCase())).size === r.hz.length, task);
  check(id + ' no duplicate controls', new Set(r.ctl.map(x => x.toLowerCase())).size === r.ctl.length, task);
  return r;
}
const PROC_HZ = ['Chemical exposure from process fluid release', 'Thermal burns from hot process piping or steam',
  'Toxic atmosphere from process fluid vapor', 'Fire from flammable process fluids'];
const PRESS_HZ = ['Stored pressure release injury', 'Struck-by from pressurized line failure'];
const LINEBREAK_CTL = ['Depressurize, drain, and verify zero pressure', 'Double block and bleed or blind/blank lines',
  'Verify process fluid is purged', 'Obtain line break permit'];
const CUT_CTL = ['Keep hands out of line of cut', 'Secure material before cutting', 'Maintain sharp and properly seated blades',
  'Do not bypass or defeat safety devices on cutting tools', 'Keep bystanders out of the cutting zone', 'Use all tool guards as designed'];
const TORCH_HZ = ['Thermal burns from torch and hot kettle', 'Fume inhalation from asphalt and torch'];

/* ===== P3-U17 — pipe-spool fabrication vs. existing process piping ===== */
T('U17-1 new spool, shop', 'Fabricate pipe spool in shop', {noHz: PROC_HZ.concat(PRESS_HZ), noCtl: LINEBREAK_CTL,
  ids: ['H-BT-002'], hz: ['Pinch during flange assembly']});
T('U17-2 lift new spool (PKG-004 scenario 12 cue)', 'Lift pipe spool fabricated in shop', {noHz: PROC_HZ.concat(PRESS_HZ), noCtl: LINEBREAK_CTL});
T('U17-3 fit-up of new flanges', 'Fit up new flanges on pipe spool in fab shop', {noHz: PROC_HZ.concat(PRESS_HZ), noCtl: LINEBREAK_CTL});
T('U17-4b new spool pressurized with nitrogen', 'Pressurize new pipe spool with nitrogen', {hz: PRESS_HZ, noHz: PROC_HZ, noCtl: LINEBREAK_CTL});
T('U17-4c new spool air test', 'Air test new pipe spool to 100 psi', {hz: PRESS_HZ, noHz: PROC_HZ});
T('U17-4 new spool, pressure test keeps stored-pressure hazards', 'Hydro test new pipe spool', {hz: PRESS_HZ, noHz: PROC_HZ, noCtl: LINEBREAK_CTL});
/* cumulative: fabrication plus a break into an existing process line */
T('U17-5 mixed: fabricate + break existing process flange', 'Fabricate spool in shop, then break existing process flange on acid line',
  {hz: PROC_HZ.concat(PRESS_HZ), ctl: LINEBREAK_CTL});
T('U17-6 existing spool removal is in-service work', 'Pull spool from line and replace gasket', {hz: ['Chemical exposure from process fluid release'], ctl: ['Depressurize, drain, and verify zero pressure']});
T('U17-7 replace spool on existing line', 'Replace pipe spool on existing line', {hz: ['Chemical exposure from process fluid release'], ctl: ['Verify process fluid is purged']});
T('U17-8 process plant spool install', 'Install new pipe spool in the process plant', {hz: ['Chemical exposure from process fluid release']});
/* connecting a new spool to existing equipment, and flushing a new spool (ChatGPT findings on 0d29934, Engineer probe) */
T('U17-13 bolt new spool to pump discharge', 'Bolt new spool to the pump discharge flange', {hz: ['Chemical exposure from process fluid release'], ctl: ['Depressurize, drain, and verify zero pressure']});
T('U17-14 connect new spool to header', 'Fabricate new pipe spool and connect it to the header', {hz: ['Chemical exposure from process fluid release']});
T('U17-15 flush new spool keeps stored pressure', 'Flush new pipe spool with water', {hz: PRESS_HZ, noHz: PROC_HZ});
T('U17-16 cutting a bare spool with a torch keeps process hazards', 'Cut and bevel pipe spool with torch', {hz: ['Chemical exposure from process fluid release'], ctl: ['Depressurize, drain, and verify zero pressure']});
T('U17-17 welding a spool in the shop is new work', 'Weld pipe spool in shop', {noHz: PROC_HZ, noCtl: LINEBREAK_CTL});
/* positive new-work cue required; named residual contents keep process-fluid hazards (Codex review of 463ef76) */
T('U17-18 bare spool lift keeps process hazards (as p11)', 'Lift pipe spool', {hz: ['Chemical exposure from process fluid release']});
T('U17-19 spool with residual gasoline', 'Lift pipe spool containing residual gasoline', {hz: ['Chemical exposure from process fluid release', 'Fire from flammable process fluids', 'Toxic atmosphere from process fluid vapor']});
/* the new-work cue must belong to the piping (Codex review of c2ad634) */
T('U17-24 new brackets, existing spool', 'Fabricate steel brackets and lift pipe spool', {hz: ['Chemical exposure from process fluid release'], ctl: ['Depressurize, drain, and verify zero pressure']});
T('U17-25 new crane, existing spool', 'Lift pipe spool with new crane', {hz: ['Chemical exposure from process fluid release']});
T('U17-26 spool from the fab shop', 'Set pipe spool from the fab shop on temporary supports', {noHz: PROC_HZ});
T('U17-27 shop-built spool', 'Rig shop-built pipe spool for shipping', {noHz: PROC_HZ});
T('U17-28 welding a leaking spool is repair', 'Weld leaking pipe spool', {hz: PRESS_HZ.concat(['Chemical exposure from process fluid release']), ctl: ['Depressurize, drain, and verify zero pressure', 'Double block and bleed']});
T('U17-29 welding a spool alone is not new work', 'Weld pipe spool', {hz: ['Chemical exposure from process fluid release']});
T('U17-30 corroded spool', 'Patch corroded section of new pipe spool', {hz: ['Chemical exposure from process fluid release']});
T('U17-31 new spool on a running line', 'Install new pipe spool on the running line', {hz: ['Chemical exposure from process fluid release']});
T('U17-32 new spool at a refinery', 'Install new pipe spool at the refinery', {hz: ['Chemical exposure from process fluid release']});
/* each piping item needs its own new-work cue (Codex review of 7a3d078) */
T('U17-33 new and old spool in one task', 'Lift new pipe spool and lift old pipe spool', {hz: ['Chemical exposure from process fluid release']});
T('U17-34 new spool and a second unqualified spool', 'Set new pipe spool and then remove the spool beside it', {hz: ['Chemical exposure from process fluid release']});
T('U17-35 two new spools', 'Lift new pipe spool and new flange spool from the fab shop', {noHz: PROC_HZ});
/* Architect review of 59b0ec4, finding 1: repair, disconnect and contents cues belong to the piping clause */
/* descriptive phrases stay with their piping item (Codex review of a99332e) */
T('A59-19 comma-separated contents', 'Lift new pipe spool, filled with natural gas', {hz: ['Fire from flammable process fluids', 'Stored pressure release injury']});
T('A59-20 comma-separated pressure state', 'Set new pipe spool, still under pressure', {hz: PRESS_HZ});
T('A59-21 comma-separated prior contents', 'Rig new pipe spool, which previously held acid', {hz: ['Chemical exposure from process fluid release']});
T('A59-22 comma-separated leakage', 'Lift new pipe spool, leaking gasoline', {hz: PROC_HZ.concat(PRESS_HZ), ctl: ['Depressurize, drain, and verify zero pressure', 'Obtain line break permit']});
T('A59-23 comma-separated condition', 'Set new pipe spool, corroded inside', {hz: ['Chemical exposure from process fluid release']});
T('A59-24 second sentence about the spool', 'Lift new pipe spool. It is leaking at the flange', {hz: ['Chemical exposure from process fluid release']});
T('A59-25 comma-separated service state', 'Lift new pipe spool, hot from service', {hz: ['Thermal burns from hot process piping or steam']});
T('A59-26 follow-up step with no object of its own', 'Lift new pipe spool, drain contents', {hz: PROC_HZ.concat(PRESS_HZ)});
T('A59-27 follow-up vent and drain', 'Set new pipe spool and vent and drain', {hz: ['Chemical exposure from process fluid release']});
T('A59-31 follow-up step with a destination', 'Lift new pipe spool, drain contents into truck', {hz: PROC_HZ.concat(PRESS_HZ), ctl: ['Depressurize, drain, and verify zero pressure']});
T('A59-32 load the truck is about the truck', 'Fabricate new pipe spool in shop and load the truck', {noHz: PROC_HZ});
T('C49-47 new supports do not make the spool new', 'Install new supports for pipe spool', {hz: PROC_HZ.concat(PRESS_HZ)});
T('C49-48 new pipe spool on new supports is new work', 'Set new pipe spool on new supports', {noHz: PROC_HZ});
T('A59-1 new spool + disconnect the portable saw', 'Fabricate new pipe spool in shop and disconnect the portable saw', {noHz: PROC_HZ.concat(PRESS_HZ), noCtl: LINEBREAK_CTL});
T('A59-2 new spool + repair the shop table', 'Fabricate new pipe spool in shop and repair the shop table', {noHz: PROC_HZ.concat(PRESS_HZ), noCtl: LINEBREAK_CTL});
T('A59-3 new spool + drain the parts washer', 'Fabricate new pipe spool in shop, then drain the parts washer', {noHz: PROC_HZ, noCtl: LINEBREAK_CTL});
T('A59-4 new spool + fuel the forklift', 'Fabricate new pipe spool in shop and fuel the forklift', {noHz: PROC_HZ});
T('A59-5 mixed: new spool, disconnect existing line', 'Fabricate new pipe spool in shop and disconnect the existing line', {hz: ['Chemical exposure from process fluid release'], ctl: ['Depressurize, drain, and verify zero pressure']});
T('A59-6 mixed: new spool, connect it to the header', 'Fabricate new pipe spool in shop and connect it to the header', {hz: ['Chemical exposure from process fluid release']});
T('A59-7 new spool, then pressure test it', 'Fabricate new pipe spool in shop and pressure test it', {hz: PRESS_HZ, noHz: PROC_HZ});
T('A59-8 new spool + separate non-process machine removal', 'Fabricate new pipe spool in shop and remove the existing conveyor drive motor', {noHz: PROC_HZ,
  ctl: ['Identify ALL energy sources', 'Verify absence of energy', 'Block, support, or restrain equipment']});
T('U17-21 new spool filled with natural gas', 'Lift new pipe spool filled with natural gas', {hz: ['Fire from flammable process fluids', 'Toxic atmosphere from process fluid vapor', 'Stored pressure release injury']});
T('U17-22 new spool charged with propane', 'Move new pipe spool charged with propane', {hz: ['Fire from flammable process fluids']});
T('U17-23 nitrogen-pressurized new spool stays pressure-only', 'Pressurize new pipe spool with nitrogen', {hz: PRESS_HZ, noHz: PROC_HZ});
T('U17-20 new shop spool with residual contents', 'Lift new pipe spool from the shop with residual oil inside', {hz: ['Chemical exposure from process fluid release']});
/* in-service cues override the fabrication reading (Codex review of e95f066) */
T('U17-11 spool on a line under pressure', 'Disconnect pipe spool from line under pressure', {hz: PRESS_HZ, ctl: ['Depressurize, drain, and verify zero pressure', 'Obtain line break permit']});
T('U17-12 disconnect existing spool', 'Disconnect pipe spool and set it on the ground', {hz: ['Chemical exposure from process fluid release']});
/* Architect finding 13: energy isolation on an existing non-process machine is not gated on process context */
T('U17-9 existing non-process machine removal', 'Remove existing conveyor drive motor', {
  ctl: ['Identify ALL energy sources', 'Apply LOTO per site energy control', 'Verify absence of energy', 'Block, support, or restrain equipment'],
  noCtl: LINEBREAK_CTL});
T('U17-10 existing compressor removal', 'Disconnect and remove existing air compressor', {
  hz: ['Stored energy release'], ctl: ['Release or control all forms of stored energy', 'Verify zero energy state'], noCtl: LINEBREAK_CTL});

/* ===== P3-U18 — sharp-metal exposure vs. cutting-tool controls ===== */
T('U18-1 steel erection, no cutting', 'Erect structural steel beams and columns', {ids: ['H-BT-002'], noCtl: CUT_CTL,
  ctl: ['Wear work gloves when working with steel', 'Keep hands off unprotected plate', 'Wear proper cut-resistant gloves']});
T('U18-2 handle sharp-edged steel', 'Lift sharp-edged steel with roundslings', {noCtl: CUT_CTL});
T('U18-3 new spool lift, no cutting', 'Lift pipe spool fabricated in shop', {noCtl: CUT_CTL});
/* positive cutting cases (Architect finding 17) */
T('U18-4 band saw cutting', 'Cut steel plate with a band saw', {ctl: ['Keep hands out of line of cut', 'Keep bystanders out of the cutting zone', 'Maintain sharp and properly seated blades']});
T('U18-5 cutting steel with sharp edges', 'Cut and deburr steel angle with a portable band saw', {ids: ['H-BT-002'], ctl: ['Keep hands out of line of cut', 'Secure material before cutting']});
T('U18-6 knife work', 'Cut banding straps on steel bundles with a utility knife', {ctl: ['Keep hands out of line of cut']});
T('U18-7 snips on sheet metal', 'Cut sheet metal flashing with tin snips', {ids: ['H-BT-002'], ctl: ['Keep hands out of line of cut']});
T('U18-9 generic fabrication is not a cutting method', 'Fabricate pipe spool in shop', {noCtl: CUT_CTL});
T('U18-10 bevel pipe', 'Bevel pipe ends with a beveling machine', {ctl: ['Keep hands out of line of cut']});
T('U18-11 bolt-up only', 'Bolt up steel connections', {noCtl: CUT_CTL});
/* named cutting tools without the word "cut" (Codex review of 123568f): checked with H-BT-002 as the only hazard line */
(function(){
  const H2 = 'Cuts and punctures from sharp metal surfaces, burrs, swarf, pipe ends and flanges';
  ['Use a nibbler on sheet metal', 'Trim angle with a bandsaw', 'Size steel strap on the portaband', 'Use a cold saw on pipe', 'Use a reciprocating saw on the steel stud', 'Use a pipe cutter on the copper line'].forEach(function(task, i){
    const out = E.getSuggestions('control', H2, {task});
    check('U18-12.' + (i + 1) + ' named cutting tool keeps line-of-cut controls: ' + task, has(out, 'Keep hands out of line of cut') && has(out, 'Keep bystanders out of the cutting zone'));
  });
  const out = E.getSuggestions('control', H2, {task: 'Carry steel plate to the laydown yard'});
  check('U18-13 H-BT-002 only, no cutting: no cutting-tool lines', !CUT_CTL.some(s => has(out, s)) && has(out, 'Wear work gloves when working with steel'));
})();
(function(){
  const H2 = 'Cuts and punctures from sharp metal surfaces, burrs, swarf, pipe ends and flanges';
  ['Hacksaw the threaded rod', 'Use a jigsaw on the steel plate', 'Chop steel angle to length'].forEach(function(task, i){
    check('U18-14.' + (i + 1) + ' saw and chop verbs count as cutting: ' + task, has(E.getSuggestions('control', H2, {task}), 'Keep hands out of line of cut'));
  });
})();
/* Architect review of 59b0ec4, finding 2: actual cutting work, not generic fabrication or pre-cut stock */
T('A59-9 dry fit-up and bolting only', 'Prefabricate new pipe spool by dry fit-up and bolting only', {noCtl: CUT_CTL});
T('A59-10 pre-cut parts, no cutting', 'Fabricate steel frame by bolting pre-cut parts, no cutting', {noCtl: CUT_CTL});
T('A59-41 negated cutting, then a separate cutting operation', 'Bolt brackets without cutting and cut steel plate', {ctl: ['Keep hands out of line of cut'], hz: ['Cut-free material falling, swinging or springing']});
T('A59-42 no cutting and sawing on site stays negated', 'Bolt pre-cut parts with no cutting and sawing on site', {noCtl: CUT_CTL});
T('C49-20 comma after a negation, then a separate cutting operation', 'Bolt brackets without cutting, cut steel plate', {ctl: ['Keep hands out of line of cut'], hz: ['Cut-free material falling, swinging or springing']});
T('C49-21 comma after a negated torch, then a separate torch operation', 'Install self-adhered roofing without torch, torch apply cap sheet', {hz: TORCH_HZ, ids: ['H-HW-007']});
check('C49-22 comma list of excluded methods: nothing removed, torch and kettle lines and torch flame kept, marked to confirm (flag, do not remove)', (t => { const r = run(t), cd = E.silMethodConditionalHazards(t); return TORCH_HZ.every(h => has(r.hz, h) && has(cd, h)) && r.ids.includes('H-HW-007') && has(cd, 'Burns from direct torch flame'); })('Install modified bitumen roofing, no torch, kettle or open flame'));
T('C49-23 gerund actions split operations: torch cutting is not roofing', 'Installing TPO roofing and cutting steel with torch', {noHz: TORCH_HZ, hz: ['Flashback or sustained backfire', 'Inhalation of welding or cutting fume', 'Fuel gas leak and ignition']});
T('C49-24 gerund actions: removal then a separate cap sheet', 'Removing old roofing and installing modified bitumen cap sheet', {hz: TORCH_HZ});
T('C49-25 qualified cutting torch is not a roofing torch', 'Install TPO roofing and cut scrap with propane torch', {noHz: TORCH_HZ, hz: ['Burns from sparks, molten metal and slag', 'Inhalation of welding or cutting fume']});
T('C49-26 torch cutting step with no torch wording after it', 'Install TPO roofing; torch cut and remove scrap angle', {noHz: TORCH_HZ});
T('C49-27 tool-first torch for cutting is not a roofing torch', 'Install TPO roofing and use propane torch to cut scrap', {noHz: TORCH_HZ, hz: ['Burns from sparks, molten metal and slag', 'Inhalation of welding or cutting fume']});
T('C49-28 cutting roofing membrane keeps roofing context', 'Install modified bitumen cap sheet and cut membrane with torch at the drain', {hz: TORCH_HZ});
T('C49-29 torch cutting of metal flashing stays cutting', 'Install TPO roofing and use propane torch to cut metal flashing', {noHz: TORCH_HZ, hz: ['Burns from sparks, molten metal and slag', 'Inhalation of welding or cutting fume']});
T('C49-30 air charge on a new spool keeps stored-pressure hazards', 'Charge new pipe spool with air', {hz: PRESS_HZ});
T('C49-31 charge with nitrogen keeps stored-pressure hazards', 'Charge the new pipe spool with nitrogen to 50 psi', {hz: ['Stored pressure release injury']});
T('C49-32 roofing torch stays when a knife does the cutting', 'Install torch-applied modified bitumen roofing using knife to cut sheets', {hz: TORCH_HZ, ids: ['H-HW-007'], noHz: ['Inhalation of welding or cutting fume']});
T('C49-34 new shingles still have no torch method', 'Install asphalt shingles on roof', {noHz: TORCH_HZ, noIds: ['H-HW-007']});
T('C49-35 torch for cutting is a cutting torch', 'Install TPO roofing and use propane torch for cutting scrap', {noHz: TORCH_HZ, hz: ['Burns from sparks, molten metal and slag', 'Inhalation of welding or cutting fume']});
T('C49-36 a stripped deck under new roofing does not settle its method', 'Install modified bitumen roofing on stripped roof deck', {hz: TORCH_HZ, ids: ['H-HW-007']});
T('C49-37 primer beside a modified bitumen roof does not settle its method', 'Install modified bitumen roofing using asphalt primer', {hz: TORCH_HZ, ids: ['H-HW-007']});
T('C49-38 applying primer alone is not a torch method', 'Apply asphalt primer to roof deck', {noHz: TORCH_HZ, noIds: ['H-HW-007']});
T('C49-39 gauge pressure units keep stored-pressure hazards', 'Lift new pipe spool at 100 psig', {hz: PRESS_HZ});
T('C49-40 metric pressure units keep stored-pressure hazards', 'Set new pipe spool rated 10 bar', {hz: PRESS_HZ});
T('C49-41 a cold-applied primer does not settle the roofing method', 'Install modified bitumen roofing using cold-applied primer', {hz: TORCH_HZ, ids: ['H-HW-007']});
T('C49-42 cold-applied modified bitumen is cold', 'Install cold-applied modified bitumen roofing', {noHz: TORCH_HZ, noIds: ['H-HW-007']});
T('C49-43 self-adhered flashing does not settle the main roof method', 'Install modified bitumen roofing with self-adhered flashing near gasoline storage', {hz: TORCH_HZ, ids: ['H-HW-004', 'H-HW-007']});
T('C49-44 self-adhered underlayment beside modified bitumen', 'Install self-adhered underlayment and modified bitumen cap sheet', {hz: TORCH_HZ});
T('C49-45 cold cue stated on the product settles it', 'Install modified bitumen roofing that is self-adhered', {noHz: TORCH_HZ, noIds: ['H-HW-007']});
T('C49-46 non-use said of a flashing step stays with that step', 'Install self-adhered flashing without torch or kettle and install modified bitumen cap sheet near gasoline storage', {hz: TORCH_HZ, ids: ['H-HW-004', 'H-HW-007']});
T('A59-11 bevel keeps cutting controls', 'Fabricate pipe spool and bevel the pipe ends', {ctl: ['Keep hands out of line of cut']});
T('A59-12 band saw keeps cutting controls', 'Fabricate steel frame and cut the braces with a band saw', {ctl: ['Keep hands out of line of cut']});
T('A59-12b knife keeps cutting controls', 'Bolt pre-cut parts and cut the banding with a utility knife', {ctl: ['Keep hands out of line of cut']});
/* controls requested with no task text keep the previous behavior (nothing to judge) */
(function(){
  const out = E.getSuggestions('control', 'Cuts and punctures from sharp metal surfaces, burrs, swarf, pipe ends and flanges', {task: ''});
  check('U18-8 no task text: cutting-tool lines kept', has(out, 'Keep hands out of line of cut'));
})();

/* ===== P3-U19 — non-torch roofing vs. torch and kettle hazards ===== */
T('U19-1 TPO', 'Install TPO membrane on roof', {noHz: TORCH_HZ, noIds: ['H-HW-007', 'H-HW-001'], hz: ['Fall exposure at leading edge and roof perimeter']});
T('U19-2 mechanically fastened EPDM', 'Install mechanically fastened EPDM roofing', {noHz: TORCH_HZ, noIds: ['H-HW-007']});
T('U19-3 adhered single-ply', 'Install fully adhered single-ply roofing membrane', {noHz: TORCH_HZ, noIds: ['H-HW-007']});
T('U19-4 self-adhered mod bit', 'Install self-adhered modified bitumen roofing', {noHz: TORCH_HZ, noIds: ['H-HW-007']});
T('U19-5 torch-applied', 'Install torch-applied modified bitumen cap sheet', {hz: TORCH_HZ, ids: ['H-HW-007']});
T('U19-6 kettle / hot mop', 'Hot mop built-up roof using asphalt kettle', {hz: ['Thermal burns from torch and hot kettle']});
T('U19-7 mixed torch + TPO', 'Install torch-applied modified bitumen and TPO membrane on roof', {hz: TORCH_HZ, ids: ['H-HW-007']});
T('U19-9 sheet-metal flashing, no torch', 'Shear sheet metal flashing to length', {noHz: TORCH_HZ, noIds: ['H-HW-007']});
T('U19-10 mixed self-adhered base + torch cap sheet', 'Install self-adhered base sheet and modified bitumen cap sheet using a torch', {hz: TORCH_HZ, ids: ['H-HW-007', 'H-HW-001']});
T('U19-11 hot-air seam welding keeps a burn hazard', 'Heat weld TPO seams with hot air welder', {noHz: TORCH_HZ, noIds: ['H-HW-007'], ids: ['H-HW-008']});
T('U19-11b induction-welded TPO plates keep a burn hazard', 'Install TPO with induction welding plates', {noHz: TORCH_HZ, ids: ['H-HW-008']});
T('U19-12 TPO install without welding adds no heat burn', 'Install TPO membrane on roof', {noIds: ['H-HW-008']});
T('U19-13 molten asphalt', 'Apply molten asphalt roofing', {hz: ['Thermal burns from torch and hot kettle']});
T('U19-14 molten bitumen', 'Install roofing with molten bitumen', {hz: ['Thermal burns from torch and hot kettle']});
T('U19-15 mopping asphalt', 'Mop asphalt on built-up roof plies', {hz: ['Thermal burns from torch and hot kettle']});
T('U19-16 coal tar pitch roofing', 'Install coal tar pitch roofing', {hz: ['Thermal burns from torch and hot kettle']});
T('U19-17 asphalt shingles are not hot work', 'Install asphalt shingles on roof', {noHz: TORCH_HZ});
T('U19-18 cold-applied bitumen coating', 'Apply cold-applied bitumen coating to roof', {noHz: TORCH_HZ});
T('U19-19 open-flame roofing', 'Seal roofing membrane seams with an open flame burner', {hz: ['Thermal burns from torch and hot kettle']});
/* Architect review of 59b0ec4, finding 3: the heat source must belong to the roofing operation; explicit non-use is
   honored; a bituminous system with no named method is offered for confirmation (conditional, after the definite hazards) */
(function(){
  const r = run('Install modified bitumen roofing');
  const iFall = r.hz.findIndex(x => /Fall exposure at leading edge and roof perimeter/.test(x));
  const iTorch = r.hz.findIndex(x => /Thermal burns from torch and hot kettle/.test(x));
  check('U19-8 unspecified mod bit: torch/kettle offered for confirmation', iTorch !== -1 && has(r.hz, 'Fume inhalation from asphalt and torch'));
  check('U19-8b unspecified mod bit: offered after the definite roofing hazards', iFall !== -1 && iTorch > iFall, 'fall ' + iFall + ' torch ' + iTorch);
  check('U19-8c unspecified mod bit: torch flame conditional, not asserted', r.ids.includes('H-HW-007') && r.ids.indexOf('H-HW-007') > r.ids.indexOf('H-HW-021'));
  check('U19-8e unspecified mod bit: hot-work fire offered for confirmation, after the definite hazards', r.ids.includes('H-HW-001') && r.ids.indexOf('H-HW-001') > r.ids.indexOf('H-BT-018'));
  const t = run('Install torch-applied modified bitumen roofing');
  check('U19-8d torch-applied mod bit: torch flame asserted ahead of heat stress', t.ids.indexOf('H-HW-007') !== -1 && t.ids.indexOf('H-HW-007') < t.ids.indexOf('H-HW-021'));
})();
T('A59-28 cold operation does not settle a separate mod bit operation', 'Install self-adhered roofing and install modified bitumen cap sheet', {hz: TORCH_HZ, ids: ['H-HW-007', 'H-HW-001']});
T('A59-29 self-adhered base, unstated cap sheet method', 'Install self-adhered base sheet and modified bitumen cap sheet', {hz: TORCH_HZ});
T('A59-30 method stated after the product still counts', 'Install modified bitumen roofing, self-adhered', {noHz: TORCH_HZ, noIds: ['H-HW-007']});
T('A59-33 unspecified mod bit near flammables keeps the explosion hazard', 'Install modified bitumen roofing near gasoline storage', {hz: TORCH_HZ, ids: ['H-HW-004', 'H-HW-007'], noIds: ['H-HW-006', 'H-HW-038']});
T('A59-34 asphalt paving is not roofing', 'Install asphalt driveway', {noHz: TORCH_HZ, noIds: ['H-HW-007', 'H-HW-001', 'H-HW-036']});
T('A59-35 roof repair with asphalt stays roofing', 'Roof repair with asphalt', {hz: TORCH_HZ});
T('A59-36 fired kettle near flammables is hot work', 'Install modified bitumen roofing using propane-fired kettle near gasoline storage', {ids: ['H-HW-001', 'H-HW-004'], noIds: ['H-HW-007'], hz: ['Thermal burns from torch and hot kettle']});
T('A59-37 hot mop is hot work', 'Mop hot asphalt on roof', {ids: ['H-HW-001']});
T('A59-38 tearing off a built-up roof is not hot work', 'Tear off old built-up roof', {noIds: ['H-HW-001', 'H-HW-003', 'H-HW-007']});
T('A59-39 negated torch, then a separate torch operation', 'Install self-adhered roofing without torch and torch apply cap sheet', {hz: TORCH_HZ, ids: ['H-HW-007', 'H-HW-001']});
check('A59-40 without torch and kettle on site: nothing removed, torch and kettle lines and torch flame kept, marked to confirm (flag, do not remove)', (t => { const r = run(t), cd = E.silMethodConditionalHazards(t); return TORCH_HZ.every(h => has(r.hz, h) && has(cd, h)) && r.ids.includes('H-HW-007') && has(cd, 'Burns from direct torch flame'); })('Install modified bitumen roofing without torch and kettle on site'));
T('A59-43 non-use said of one operation does not cover a separate one', 'Install self-adhered roofing without torch or kettle and install modified bitumen cap sheet near gasoline storage', {hz: TORCH_HZ, ids: ['H-HW-004', 'H-HW-007']});
check('A59-44 a task-wide non-use statement: nothing removed, torch and kettle lines and torch flame kept, marked to confirm (flag, do not remove)', (t => { const r = run(t), cd = E.silMethodConditionalHazards(t); return TORCH_HZ.every(h => has(r.hz, h) && has(cd, h)) && r.ids.includes('H-HW-007') && has(cd, 'Burns from direct torch flame'); })('No torch or kettle on this job. Install modified bitumen roofing'));
check('A59-44 hot-work fire kept, marked to confirm', (t => run(t).ids.includes('H-HW-001') && has(E.silMethodConditionalHazards(t), 'Fire from hot work sparks'))('No torch or kettle on this job. Install modified bitumen roofing'));
T('A59-45 a hot-mopped operation does not state a separate cap sheet method', 'Hot mop built-up roof and install modified bitumen cap sheet', {hz: TORCH_HZ, ids: ['H-HW-007', 'H-HW-001'], ctl: ['Keep hands and body out of the flame path']});
T('A59-46 method stated after the product is the same operation', 'Install modified bitumen cap sheet, torch-applied', {hz: TORCH_HZ, ids: ['H-HW-007']});
T('A59-13 TPO with no torch or kettle', 'Install TPO roofing with no torch or kettle', {noHz: TORCH_HZ, noIds: ['H-HW-007']});
T('A59-14 TPO; torch-cut steel separately', 'Install TPO roofing; torch-cut steel separately', {noHz: TORCH_HZ, ids: ['H-HW-007', 'H-HW-006']});
T('A59-15 roofing plus torch-cutting pipe supports', 'Install EPDM roofing and torch cut the old pipe supports', {noHz: TORCH_HZ});
check('A59-16 mod bit without a torch: torch flame kept, marked to confirm (flag, do not remove)', (t => run(t).ids.includes('H-HW-007') && has(E.silMethodConditionalHazards(t), 'Burns from direct torch flame'))('Install modified bitumen roofing without a torch'));
check('A59-16b no torch or kettle on mod bit: nothing removed, torch and kettle lines and torch flame kept, marked to confirm (flag, do not remove)', (t => { const r = run(t), cd = E.silMethodConditionalHazards(t); return TORCH_HZ.every(h => has(r.hz, h) && has(cd, h)) && r.ids.includes('H-HW-007') && has(cd, 'Burns from direct torch flame'); })('Install modified bitumen roofing, no torch or kettle'));
T('A59-17 TPO and heat the seams with a torch', 'Install TPO membrane and heat the seams with a torch', {hz: TORCH_HZ, ids: ['H-HW-007']});
T('A59-18 genuine mixed hot and cold', 'Install self-adhered base sheet and torch-applied cap sheet', {hz: TORCH_HZ, ids: ['H-HW-007']});

/* ===== A3-U1 — legacy signed JSA document integrity ===== */
function grab(name){
  const i = html.indexOf('function ' + name + '(');
  if(i < 0) throw new Error('missing function ' + name);
  let d = 0, j = html.indexOf('{', i);
  for(; j < html.length; j++){ if(html[j] === '{') d++; else if(html[j] === '}'){ d--; if(d === 0) break; } }
  return html.slice(i, j + 1);
}
function grabVar(name){ const m = html.match(new RegExp('var ' + name + ' *=.*?;')); return m[0]; }
const APP_FNS = ['pad2', 'toDateStr', 'escapeHtml', 'nl2br', 'createNewState', 'loadState', 'persist', 'snapshotMaterialContent',
  'getAckStatus', 'getLegacySigners', 'getLegacyBaseline', 'establishLegacyBaseline', 'legacyBaselineText',
  'doSupervisorReack', 'doCrewReack', 'printPageConditionsSupervisor', 'printPagesCrew'];
function boot(stored){
  const store = {}; if(stored) store['adena_jsa_current'] = JSON.stringify(stored);
  const ctx = {
    localStorage: {getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }},
    genJsaId: () => 'JSA-TEST', fmtDT: iso => 'T[' + iso + ']', printHeader: () => '',
    onStateChanged: () => {}, console
  };
  vm.createContext(ctx);
  const src = [grabVar('APP_VERSION'), grabVar('APP_BUILD'), grabVar('ACK_STATEMENT'), grabVar('STORAGE_KEY')]
    .concat(APP_FNS.map(grab)).join('\n') +
    '\nvar state = loadState();\nestablishLegacyBaseline();';
  vm.runInContext(src, ctx);
  ctx.__store = store;
  return ctx;
}
check('A3U1-0 app establishes the baseline right after loadState', /var state = loadState\(\);\s*\nestablishLegacyBaseline\(\);/.test(html));
const today = (() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })();
/* a JSA signed in v1.2.0-p1 or earlier: signatures present, no snapshots field at all */
function legacyJsa(date){
  return {
    id: 'JSA-LEGACY', created: '2026-11-25T12:00:00.000Z', revised: '2026-11-25T12:30:00.000Z',
    job: {project: 'P', jobNumber: '1', location: 'L', date: date, startTime: '', finishTime: '', trade: '', crewSize: '', description: 'Set new pump'},
    hazards: {fall: true}, hazardsOther: '', ppe: {hardhat: true}, ppeOther: '', permits: {}, permitsOther: '',
    steps: [{id: 1, desc: 'Rig pump', hazard: 'Suspended load', control: 'Tag lines'}],
    conditions: {highHeat: null, coldStress: null, heatIndex: '', weather: '', notes: ''},
    supervisor: {name: 'Sup One', phone: '555', sig: 'data:image/png;base64,SUP', timestamp: '2026-11-25T12:10:00.000Z'},
    crew: [{id: 1, name: 'Crew A', sig: 'data:image/png;base64,AAA', timestamp: '2026-11-25T12:20:00.000Z'},
           {id: 2, name: 'Crew B', sig: 'data:image/png;base64,BBB', timestamp: '2026-11-25T12:21:00.000Z'}],
    nextStepId: 2, nextCrewId: 3
  };
}
(function(){
  const orig = legacyJsa(today);
  const C = boot(orig);
  const s = C.state;
  const base = s.snapshots.filter(x => x.event === 'legacy_baseline');
  check('A3U1-1 one prospective baseline recorded on recovery', base.length === 1 && s.snapshots.length === 1, JSON.stringify(s.snapshots.map(x => x.event)));
  const bl = base[0] || {};
  check('A3U1-2 baseline marked recovered and not verified', bl.recovered === true && bl.verified === false);
  check('A3U1-3 baseline is not an acknowledgment (no signer, no signature, no statement)', !('signerName' in bl) && !('sig' in bl) && !('ackStatement' in bl));
  check('A3U1-4 baseline names the legacy signers', bl.legacySupervisor === true && JSON.stringify(bl.legacyCrewIds) === '[1,2]');
  check('A3U1-5 no fabricated historical acknowledgment (no supervisor/crew events created)', !s.snapshots.some(x => /^(supervisor|crew)/.test(x.event)));
  check('A3U1-6 baseline content is the recovered material content', JSON.stringify(bl.content) === JSON.stringify(C.snapshotMaterialContent()));
  check('A3U1-7 original supervisor signature, name and timestamp unchanged', JSON.stringify(s.supervisor) === JSON.stringify(orig.supervisor));
  check('A3U1-8 original crew signatures, names and timestamps unchanged', JSON.stringify(s.crew) === JSON.stringify(orig.crew));
  check('A3U1-9 revised timestamp not touched by recovery', s.revised === orig.revised);
  check('A3U1-10 baseline persisted', JSON.parse(C.__store['adena_jsa_current']).snapshots.length === 1);
  let st = C.getAckStatus();
  check('A3U1-11 unchanged since baseline: legacy, not outstanding', st.supervisor.current === null && st.supervisor.legacy === true &&
    st.crew.every(e => e.current === null && e.legacy) && !st.anyOutstanding);
  /* reload: baseline recorded once only */
  C.establishLegacyBaseline();
  check('A3U1-12 baseline not duplicated on a later open', C.state.snapshots.filter(x => x.event === 'legacy_baseline').length === 1);
  /* administrative change: no re-acknowledgment */
  s.job.location = 'Other area'; s.job.crewSize = '5';
  st = C.getAckStatus();
  check('A3U1-13 administrative change does not require re-acknowledgment', !st.anyOutstanding && st.supervisor.current === null);
  /* material change after the baseline: individual re-acknowledgment required */
  s.steps[0].control = 'Tag lines and exclusion zone';
  st = C.getAckStatus();
  check('A3U1-14 material change requires supervisor re-acknowledgment', st.supervisor.current === false && st.anyOutstanding);
  check('A3U1-15 material change requires each legacy crew member to re-acknowledge', st.crew.every(e => e.current === false));
  C.doCrewReack(1);
  st = C.getAckStatus();
  const c1 = st.crew.find(e => e.member.id === 1), c2 = st.crew.find(e => e.member.id === 2);
  check('A3U1-16 re-acknowledgment is individual', c1.current === true && c1.legacy === true && c2.current === false && st.supervisor.current === false);
  const ra = C.state.snapshots[C.state.snapshots.length - 1];
  check('A3U1-17 re-acknowledgment recorded as a new electronic acknowledgment, no signature', ra.event === 'crew_reack' && ra.crewMemberId === 1 && !('sig' in ra) && ra.timestamp >= bl.timestamp);
  C.doSupervisorReack();
  st = C.getAckStatus();
  check('A3U1-18 supervisor re-acknowledgment current, still marked legacy', st.supervisor.current === true && st.supervisor.legacy === true && st.supervisor.snap.event === 'supervisor_reack');
  check('A3U1-19 signatures still unchanged after re-acknowledgments', JSON.stringify(C.state.supervisor) === JSON.stringify(orig.supervisor) && JSON.stringify(C.state.crew) === JSON.stringify(orig.crew));
  /* PDF / history */
  const sup = C.printPageConditionsSupervisor(), crew = C.printPagesCrew();
  check('A3U1-20 PDF states the supervisor signature was made before Revision A-3', sup.includes('Signed before Revision A-3'));
  check('A3U1-21 PDF identifies the baseline as recovered, not the original and not verified', sup.includes('document baseline was recorded on') && sup.includes('not the originally signed content') && sup.includes('not verified'));
  check('A3U1-22 PDF shows the supervisor electronic re-acknowledgment', sup.includes('Electronic Acknowledgment (Revised JSA)'));
  check('A3U1-23 PDF crew table: re-acknowledged legacy member marked current and initial sig pre-A3', /Crew A[\s\S]*?Current[\s\S]*?Initial sig pre-A3/.test(crew));
  check('A3U1-24 PDF crew table: legacy member still outstanding marked re-ack required', /Crew B[\s\S]*?Re-ack Required/.test(crew));
  check('A3U1-25 PDF crew page explains the baseline', crew.includes('Pre-A3: Signed before Revision A-3'));
  check('A3U1-26 history keeps every event in order', JSON.stringify(C.state.snapshots.map(x => x.event)) === '["legacy_baseline","crew_reack","supervisor_reack"]' &&
    C.state.snapshots.every((x, i) => x.revIndex === i));
})();
/* a legacy JSA where the supervisor signed after Revision A-3 and one crew member before it */
(function(){
  const j = legacyJsa(today);
  j.snapshots = [{event: 'supervisor', signerName: 'Sup One', sig: j.supervisor.sig, timestamp: j.supervisor.timestamp, revIndex: 0, content: null}];
  const C0 = boot(null); C0.state = j; j.snapshots[0].content = C0.snapshotMaterialContent();
  const C = boot(j);
  const bl = C.state.snapshots.find(x => x.event === 'legacy_baseline');
  check('A3U1-27 mixed JSA: baseline lists only the pre-A3 signers', bl && bl.legacySupervisor === false && JSON.stringify(bl.legacyCrewIds) === '[1,2]');
  const st = C.getAckStatus();
  check('A3U1-28 mixed JSA: A-3 supervisor signature not marked legacy', st.supervisor.legacy === false && st.supervisor.current === true);
})();
/* a JSA with every signature made after Revision A-3: no baseline */
(function(){
  const C0 = boot(null); const s = C0.state;
  s.supervisor = {name: 'S', phone: '', sig: 'x', timestamp: 't'};
  s.snapshots.push({event: 'supervisor', signerName: 'S', sig: 'x', timestamp: 't', revIndex: 0, content: C0.snapshotMaterialContent()});
  C0.persist();
  const C = boot(JSON.parse(C0.__store['adena_jsa_current']));
  check('A3U1-29 A-3 JSA: no baseline added', !C.state.snapshots.some(x => x.event === 'legacy_baseline'));
})();
/* the isolated upgrade test's pre-A-3 fixture (tests/build_upgrade_harness.py) produces the legacy recovery case */
(function(){
  const cp = require('child_process'), os = require('os');
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'upgtest-'));
  let ok = true;
  try{ cp.execFileSync('python3', [path.join(__dirname, 'build_upgrade_harness.py'), '--out', out], {stdio: 'pipe'}); }
  catch(e){ ok = false; }
  check('A3U1-33 upgrade test builds', ok);
  if(!ok) return;
  const idx = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
  const js = idx.match(/<script>([\s\S]*?)<\/script>/)[1];
  const store = {};
  const L = {localStorage: {getItem: k => store[k] || null, setItem: (k, v) => { store[k] = String(v); }},
    document: {getElementById: () => ({set textContent(v){}, set className(v){}})}, confirm: () => true, Date};
  vm.createContext(L); vm.runInContext(js + '\nseedLegacy();', L);
  const rec = JSON.parse(store['upgtest_jsa_current']);
  const C = boot(rec);
  const base = C.state.snapshots.filter(x => x.event === 'legacy_baseline');
  check('A3U1-34 pre-A-3 fixture is recovered with one baseline naming all three signers', base.length === 1 && base[0].legacySupervisor === true && JSON.stringify(base[0].legacyCrewIds) === '[1,2]');
  const names = fs.readdirSync(out), cp_ = names.find(f => /^cand-[0-9a-f]{10}\.html$/.test(f)), cw = names.find(f => /^sw-cand-[0-9a-f]{10}\.js$/.test(f));
  check('A3U1-35 upgrade test uses only its own storage keys', !!cp_ && ['p11.html', cp_].every(f => { const h = fs.readFileSync(path.join(out, f), 'utf8'); return h.indexOf("'adena_jsa_current'") === -1 && h.indexOf("'upgtest_jsa_current'") !== -1; }));
  check('A3U1-36 upgrade test workers never use the live cache prefix', !!cw && ['sw-p11.js', cw].every(f => /var CACHE_PREFIX = 'jsa-upgtest-';/.test(fs.readFileSync(path.join(out, f), 'utf8'))));
  const id = cp_ ? cp_.slice(5, 15) : 'x';
  check('A3U1-37 candidate page, worker, cache and launcher all carry the candidate id', !!cw && cw.indexOf(id) !== -1 &&
    fs.readFileSync(path.join(out, cw), 'utf8').indexOf("'jsa-upgtest-" + CAND_BUILD + "-" + id + "'") !== -1 && idx.indexOf('./' + cp_) !== -1 &&
    fs.readFileSync(path.join(out, cp_), 'utf8').indexOf("register('./" + cw + "')") !== -1);
  check('A3U1-38 test workers fetch the launcher from the network first', !!cw && ['sw-p11.js', cw].every(f => { const w = fs.readFileSync(path.join(out, f), 'utf8'); return /index\\\.html\)\?\$\/\.test\(url\.pathname\)/.test(w) && /fetch\(event\.request, \{cache: 'no-store'\}\)/.test(w) && w.indexOf("'./index.html'") === -1; }));
  check('A3U1-39 test workers parse', !!cw && ['sw-p11.js', cw].every(f => { try{ new Function(fs.readFileSync(path.join(out, f), 'utf8')); return true; }catch(e){ return false; } }));
  fs.rmSync(out, {recursive: true, force: true});
})();
/* Architect review of 6226dd5, finding 3: an installed app updates at the same addresses. The two stages of the
   installed-app test are built, then each stage's real worker is run against a simulated browser: install p11, sign a
   JSA with p11's own code, publish the candidate at the same page and worker address, let the browser's update check
   install the new worker, then go offline and reopen. Device results on iPad and phone are still required (gate 3). */
(function(){
  const cp = require('child_process'), os = require('os');
  const dirs = {}, ok = ['p11', 'candidate'].every(st => {
    dirs[st] = fs.mkdtempSync(path.join(os.tmpdir(), 'upginst-'));
    try{ cp.execFileSync('python3', [path.join(__dirname, 'build_upgrade_harness.py'), '--out', dirs[st], '--installed', st], {stdio: 'pipe'}); return true; }
    catch(e){ return false; }
  });
  check('A3U1-40 installed-app test builds in both stages', ok);
  if(!ok) return;
  const rd = (st, f) => fs.readFileSync(path.join(dirs[st], 'installed', f), 'utf8');
  const pg = {p11: rd('p11', 'adena-jsa.html'), candidate: rd('candidate', 'adena-jsa.html')};
  const wk = {p11: rd('p11', 'sw.js'), candidate: rd('candidate', 'sw.js')};
  const mf = {p11: rd('p11', 'manifest.json'), candidate: rd('candidate', 'manifest.json')};
  check('A3U1-41 both stages use the same page, worker and launch addresses',
    ['p11', 'candidate'].every(st => pg[st].indexOf("navigator.serviceWorker.register('./sw.js')") !== -1 && /'\.\/adena-jsa\.html',/.test(wk[st]) && JSON.parse(mf[st]).start_url === './adena-jsa.html') && mf.p11 === mf.candidate);
  check('A3U1-42 both stages share one test storage key and never the live one',
    ['p11', 'candidate'].every(st => pg[st].indexOf("var STORAGE_KEY = 'upginst_jsa_current';") !== -1 && pg[st].indexOf("'adena_jsa_current'") === -1));
  const cacheOf = w => (w.match(/var CACHE_NAME = '([^']*)'/) || [])[1];
  check('A3U1-43 stages have different test caches under one test prefix, never the live prefix',
    /^jsa-upginst-p11$/.test(cacheOf(wk.p11)) && new RegExp('^jsa-upginst-' + CAND_BUILD + '-[0-9a-f]{10}$').test(cacheOf(wk.candidate)) &&
    ['p11', 'candidate'].every(st => /var CACHE_PREFIX = 'jsa-upginst-';/.test(wk[st])));
  /* a minimal browser: one origin, Cache Storage, a network that can be switched to a stage or cut off */
  const ORIGIN = 'https://aliasase.github.io', DIR = '/Adena---JSA/upgrade-test/installed/';
  const net = {files: null, down: false};
  const publish = st => { net.files = {}; ['adena-jsa.html', 'sw.js', 'manifest.json'].forEach(f => { net.files[DIR + f] = rd(st, f); });
    ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png'].forEach(f => { net.files['/Adena---JSA/icons/' + f] = 'png'; }); };
  class Resp { constructor(body, status){ this.body = body; this.status = status || 200; this.type = 'basic'; } clone(){ return new Resp(this.body, this.status); } text(){ return Promise.resolve(this.body); } }
  class Req { constructor(u, o){ this.url = new URL(u, ORIGIN + DIR).href; this.method = 'GET'; this.cache = (o || {}).cache; } }
  const store = new Map();
  const key = r => (typeof r === 'string' ? new URL(r, ORIGIN + DIR).href : r.url);
  const cachesApi = {
    open: n => { if(!store.has(n)) store.set(n, new Map()); const m = store.get(n);
      return Promise.resolve({put: (r, res) => { m.set(key(r), res); return Promise.resolve(); },
        addAll: rs => Promise.all(rs.map(r => netFetch(r).then(res => { if(res.status !== 200) throw new Error('404 ' + key(r)); m.set(key(r), res); }))),
        match: r => Promise.resolve(m.get(key(r)))}); },
    match: r => { for(const m of store.values()){ if(m.has(key(r))) return Promise.resolve(m.get(key(r)).clone()); } return Promise.resolve(undefined); },
    keys: () => Promise.resolve([...store.keys()]),
    delete: n => Promise.resolve(store.delete(n))
  };
  function netFetch(r){
    if(net.down) return Promise.reject(new TypeError('offline'));
    const u = new URL(key(r)); const b = net.files[u.pathname];
    return Promise.resolve(b === undefined ? new Resp('not found', 404) : new Resp(b));
  }
  function runWorker(code){
    const L = {};
    const self = {addEventListener: (t, f) => { L[t] = f; }, skipWaiting: () => Promise.resolve(), clients: {claim: () => Promise.resolve()},
      registration: {scope: ORIGIN + DIR}};
    const ctx = {self, caches: cachesApi, fetch: netFetch, Request: Req, Response: Resp, URL, location: {origin: ORIGIN}, console: {log(){}, warn(){}, error(){}},
      addEventListener: self.addEventListener};
    vm.createContext(ctx); vm.runInContext(code, ctx);
    const ev = req => { const e = {request: req, p: null, waitUntil(p){ this.p = p; }, respondWith(p){ this.p = p; }}; return e; };
    return {
      install: () => { const e = ev(); L.install(e); return e.p; },
      activate: () => { const e = ev(); L.activate(e); return e.p; },
      get: u => { const e = ev(new Req(u)); L.fetch(e); return e.p.then(r => r.text()); }
    };
  }
  const LS = {};
  function page(st){ /* the app page's own load and save, with the stage's own code */
    const src = st === 'p11' ? pg.p11 : pg.candidate;
    const fns = ['pad2', 'toDateStr', 'escapeHtml', 'nl2br', 'createNewState', 'loadState', 'persist', 'snapshotMaterialContent', 'getAckStatus']
      .concat(st === 'p11' ? [] : ['getLegacySigners', 'getLegacyBaseline', 'establishLegacyBaseline']);
    const g = name => { const i = src.indexOf('function ' + name + '('); let d = 0, j = src.indexOf('{', i);
      for(; j < src.length; j++){ if(src[j] === '{') d++; else if(src[j] === '}'){ d--; if(d === 0) break; } } return src.slice(i, j + 1); };
    const gv = n => src.match(new RegExp('var ' + n + ' *=.*?;'))[0];
    const ctx = {localStorage: {getItem: k => (k in LS ? LS[k] : null), setItem: (k, v) => { LS[k] = String(v); }},
      genJsaId: () => 'JSA-INST', fmtDT: x => x, printHeader: () => '', onStateChanged: () => {}, console};
    vm.createContext(ctx);
    vm.runInContext([gv('APP_VERSION'), gv('APP_BUILD'), gv('ACK_STATEMENT'), gv('STORAGE_KEY')].concat(fns.map(g)).join('\n') +
      '\nvar state = loadState();' + (st === 'p11' ? '' : '\nestablishLegacyBaseline();'), ctx);
    return ctx;
  }
  const done = (async () => {
    /* stage 1: p11 published, installed and used */
    publish('p11');
    const w1 = runWorker(wk.p11);
    await w1.install(); await w1.activate();
    const first = await w1.get('adena-jsa.html');
    const P = page('p11');
    P.state.job.date = today; P.state.job.project = 'Install test';
    P.state.steps = [{id: 1, desc: 'Rig pump', hazard: 'Suspended load', control: 'Tag lines'}];
    P.state.supervisor = {name: 'Sup', phone: '', sig: 'data:image/png;base64,SUP', timestamp: new Date().toISOString()};
    P.state.snapshots.push({event: 'supervisor', signerName: 'Sup', sig: P.state.supervisor.sig, timestamp: P.state.supervisor.timestamp, revIndex: 0, content: P.snapshotMaterialContent()});
    P.state.crew = [{id: 1, name: 'Crew A', sig: 'data:image/png;base64,AAA', timestamp: new Date().toISOString()}];
    P.state.snapshots.push({event: 'crew', signerName: 'Crew A', crewMemberId: 1, sig: 'data:image/png;base64,AAA', timestamp: P.state.crew[0].timestamp, revIndex: 1, content: P.snapshotMaterialContent()});
    P.persist();
    const saved = LS['upginst_jsa_current'];
    /* the live app's worker (scope /Adena---JSA/) also covers the test folder and caches any page it fetches: put a copy
       of the stage-1 page in a live-prefixed cache, as a device with the live app installed can have (Codex review of
       fe27d2c), so the new worker must ignore it */
    await cachesApi.open('adena-jsa-v1.4.1-p11').then(c => c.put(new Req('adena-jsa.html'), new Resp(first)));
    /* stage 2: the candidate is published at the same addresses; the browser's update check fetches sw.js, finds it
       changed and installs it; skipWaiting and clients.claim make it take control */
    publish('candidate');
    const newWorker = await netFetch(new Req('sw.js')).then(r => r.text());
    const w2 = runWorker(newWorker);
    await w2.install(); await w2.activate();
    const keys = await cachesApi.keys();
    /* offline reopen from the Home Screen */
    net.down = true;
    const reopened = await w2.get('adena-jsa.html');
    const C = page('candidate');
    const ack = C.getAckStatus();
    return {first, newWorker, keys, reopened, saved, after: LS['upginst_jsa_current'], C, ack};
  })();
  global.__asyncChecks = (global.__asyncChecks || []).concat([done.then(r => {
    check('A3U1-44 stage 1 serves production p11 from its cache', /INSTALLED-APP STAGE 1: production p11/.test(r.first));
    check('A3U1-45 the update check sees a changed worker at the same address', r.newWorker === wk.candidate && r.newWorker !== wk.p11);
    check('A3U1-46 the new worker replaces the old test cache and leaves the live cache alone', r.keys.length === 2 && r.keys.indexOf(cacheOf(wk.candidate)) !== -1 && r.keys.indexOf('adena-jsa-v1.4.1-p11') !== -1 && r.keys.indexOf('jsa-upginst-p11') === -1, r.keys.join(','));
    check('A3U1-51 test workers read only their own cache', ['p11', 'candidate'].every(st => wk[st].indexOf('caches.match(') === -1 && wk[st].indexOf('caches.open(CACHE_NAME).then(function(own) { return own.match(event.request); })') !== -1));
    check('A3U1-47 reopened offline, the installed app is the candidate', new RegExp('INSTALLED-APP STAGE 2: candidate ' + CAND_BUILD + ' [0-9a-f]{10}').test(r.reopened) && r.reopened === pg.candidate);
    check('A3U1-48 the update leaves the signed JSA untouched in storage', r.after === r.saved);
    check('A3U1-49 the candidate opens the same signed JSA (same id, signatures and steps)', r.C.state.id === JSON.parse(r.saved).id &&
      r.C.state.supervisor.sig === 'data:image/png;base64,SUP' && r.C.state.crew.length === 1 && r.C.state.steps[0].desc === 'Rig pump');
    check('A3U1-50 a JSA signed in p11 needs no re-acknowledgment after the update', !r.ack.anyOutstanding && r.ack.supervisor.current === true &&
      r.ack.crew.every(m => m.current === true) && !r.C.state.snapshots.some(x => x.event === 'legacy_baseline'), JSON.stringify(r.ack));
  }).catch(e => check('A3U1-44 installed-app update simulation runs', false, e.stack)).finally(() => {
    Object.values(dirs).forEach(d => fs.rmSync(d, {recursive: true, force: true}));
  })]);
})();
/* unsigned JSA: no baseline */
check('A3U1-30 unsigned JSA: no baseline', boot(Object.assign(legacyJsa(today), {supervisor: null, crew: []})).state.snapshots.length === 0);
/* prior-day legacy JSA is still rejected and gets no baseline */
(function(){
  const C = boot(legacyJsa('2026-11-24'));
  check('A3U1-31 prior-day legacy JSA rejected on load', C.state.id === 'JSA-TEST' && C.state.supervisor === null && C.state.crew.length === 0);
  check('A3U1-32 prior-day JSA gets no baseline', C.state.snapshots.length === 0);
})();

/* ---------- Architect review of c49ea49 (PO decision Dec 19, 2026: when wording is unclear, keep the hazards) ---------- */
/* finding 1: a drain whose source is a non-piping object is about that object */
T('C49-1 drain water from the parts washer', 'Fabricate new pipe spool in shop; drain water from the parts washer', {noHz: PROC_HZ.concat(PRESS_HZ), noCtl: LINEBREAK_CTL});
T('C49-2 drain coolant from portable saw', 'Fabricate new pipe spool in shop; drain coolant from portable saw', {noHz: PROC_HZ.concat(PRESS_HZ), noCtl: LINEBREAK_CTL});
T('C49-3 drain contents from the spool stays positive', 'Lift new pipe spool, drain contents from it into truck', {hz: PROC_HZ});
T('C49-4 drain the line from the header stays positive', 'Fabricate new pipe spool in shop and drain the existing line from the header', {hz: ['Chemical exposure from process fluid release'], ctl: ['Depressurize, drain, and verify zero pressure']});
/* finding 2: what the foreman sees. Unstated method: hazards kept, each method-specific one carries the confirm note */
const COND = t => E.silMethodConditionalHazards(t);
(function(){
  const t = 'Install modified bitumen roofing', r = run(t), cd = COND(t);
  ['Burns from direct torch flame'].concat(TORCH_HZ).forEach(h => {
    check('C49-5 unstated method keeps "' + h + '"', has(r.hz, h), t);
    check('C49-5 unstated method marks "' + h + '" to confirm', has(cd, h), t);
  });
  check('C49-5 definite roofing hazards carry no confirm note', has(r.hz, 'Fall exposure at leading edge and roof perimeter') && !has(cd, 'Fall exposure at leading edge'), t);
  check('C49-5 hot-work fire kept and marked to confirm', has(r.hz, 'Fire from hot work sparks') && has(cd, 'Fire from hot work sparks'), t);
})();
(function(){
  const t = 'Install modified bitumen roofing; no torch', r = run(t), cd = COND(t);
  ['Burns from direct torch flame', 'Fume inhalation from asphalt and torch'].forEach(h => check('C49-6 no torch: "' + h + '" kept, marked to confirm (flag, do not remove)', has(r.hz, h) && has(cd, h), t));
  check('C49-6 no torch: kettle still possible, hot-work fire kept and marked to confirm', has(r.hz, 'Fire from hot work sparks') && has(cd, 'Fire from hot work sparks'), t);
})();
T('C49-7 torch for brazing copper is not a roofing torch', 'Install TPO roofing and torch braze copper on roof', {noHz: TORCH_HZ, ids: ['H-HW-007']});
check('C49-7 brazing torch flame is definite, no confirm note', COND('Install TPO roofing and torch braze copper on roof').length === 0);
T('C49-8 demolishing a built-up roof is not a hot method', 'Install TPO roofing and demolish built-up roof', {noHz: TORCH_HZ, noIds: ['H-HW-007', 'H-HW-001']});
(function(){
  const t = 'Install built-up roof', r = run(t), cd = COND(t);
  check('C49-9 built-up roof with no method: torch/kettle kept and marked to confirm', TORCH_HZ.every(h => has(r.hz, h) && has(cd, h)), t);
})();
(function(){
  ['Install torch-applied modified bitumen roofing', 'Mop hot asphalt on roof', 'Install self-adhered base sheet and torch-applied cap sheet'].forEach(t => {
    const r = run(t), cd = COND(t);
    check('C49-10 named hot method: hazards shown with no confirm note (' + t + ')', has(r.hz, 'Thermal burns from torch and hot kettle') && !has(cd, 'Thermal burns from torch and hot kettle'), t);
  });
  check('C49-11 cold roofing: nothing to confirm', COND('Install self-adhered modified bitumen roofing').length === 0 && COND('Install TPO membrane on roof').length === 0);
  check('C49-12 hot-air seam welding: contact burn shown, nothing to confirm', run('Heat weld TPO seams with hot air welder').ids.includes('H-HW-008') && COND('Heat weld TPO seams with hot air welder').length === 0);
})();
T('C49-15 built-up roof with the mop step stated separately', 'Install built-up roof, mop asphalt', {hz: ['Thermal burns from torch and hot kettle'], noIds: ['H-HW-007']});
check('C49-15 nothing to confirm when the mop step is stated', COND('Install built-up roof, mop asphalt').length === 0);
T('C49-16 existing built-up roof under new TPO is not applied', 'Re-roof with TPO over existing built-up roof', {noHz: TORCH_HZ, noIds: ['H-HW-007']});
T('C49-17 tear-off is not an application method', 'Tear off modified bitumen roofing', {noHz: TORCH_HZ, noIds: ['H-HW-007', 'H-HW-001']});
(function(){
  const t = 'Hot mop asphalt on garage roof and install built-up roof on shed', r = run(t), cd = COND(t);
  check('C49-18 a hot mop on one roof does not settle a built-up roof elsewhere', r.ids.includes('H-HW-007') && has(cd, 'Burns from direct torch flame'), t);
})();
T('C49-19 built-up roof with hot mop asphalt stated after it', 'Install built-up roof with hot mop asphalt', {noIds: ['H-HW-007'], hz: ['Thermal burns from torch and hot kettle']});
(function(){
  const t = 'Install modified bitumen roofing over old shingles', r = run(t), cd = COND(t);
  check('C49-33 old shingles under new modified bitumen do not settle its method', TORCH_HZ.every(h => has(r.hz, h) && has(cd, h)) && r.ids.includes('H-HW-007'), t);
})();
(function(){
  const t = 'Install modified bitumen roofing using hot-applied primer', r = run(t);
  check('C49-49 a hot-applied primer does not settle the roofing method: torch flame kept', r.ids.includes('H-HW-007') && has(COND(t), 'Burns from direct torch flame'), t);
})();
(function(){
  sameAsWithout('C49-50 torch ruled out (exclusion has no effect)', 'Install modified bitumen roofing without torch', 'Install modified bitumen roofing');
})();
/* the drawer itself: the confirm note is drawn under each method-specific suggestion only */
const EXCL_MORE = ['no propane torch or hot kettle', 'torch and kettle prohibited on this job', 'without any open flame or gas-fired kettle',
  'instead of a propane torch or kettle', 'propane torches and hot kettles are not allowed', 'the use of torches, kettles or hot mops is strictly prohibited',
  'do not use a propane torch or hot kettle', 'never use the roofing torch or the asphalt kettle', 'torch use is prohibited; kettle is banned',
  'no open-flame roofing torch, propane burner or asphalt kettle on Roof B', 'torches and kettles not permitted until the fire watch arrives'];
(function(){
  const src = ['silMethodConfirmNotes', 'lastConditional'].every(k => html.indexOf(k) !== -1);
  check('C49-13 drawer code present', src);
  const a = html.indexOf('function renderDrawerContent('), b = html.indexOf('\nfunction handleDrawerClick(');
  const el = {innerHTML: '', classList: {add(){}}, querySelector(){ return null; }};
  const D = {document: {getElementById: () => el}, escapeHtml: s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'),
    A2_PAGE_SIZE: 50, drawerShownCount: {}, lastConditional: {}};
  vm.createContext(D); vm.runInContext(html.slice(a, b), D);
  const draw = t => {
    D.lastConditional['1:hazard'] = E.silMethodConfirmNotes(t);
    D.renderDrawerContent(1, 'hazard', {hazard: ''}, run(t).hz);
    return el.innerHTML.split('<div class="drawer-item').slice(1);
  };
  const noteOf = (items, h) => { const x = items.find(i => i.indexOf('>' + D.escapeHtml(h)) !== -1 || i.indexOf('wrap">' + D.escapeHtml(h)) !== -1); const m = x && x.match(/<span class="drawer-cond">([^<]*)<\/span>/); return m ? m[1] : ''; };
  const TORCH = E.SIL_METHOD_CONFIRM_TORCH, KETTLE = E.SIL_METHOD_CONFIRM_KETTLE, BOTH = E.SIL_METHOD_CONFIRM_NOTE;
  let items = draw('Install modified bitumen roofing');
  check('C49-14 drawer: torch flame line asks about a torch only', noteOf(items, 'Burns from direct torch flame') === TORCH);
  check('C49-14 drawer: shared torch/kettle line asks about either method', noteOf(items, 'Thermal burns from torch and hot kettle') === BOTH);
  check('C49-14 drawer shows no confirm note on the fall line', noteOf(items, 'Fall exposure at leading edge and roof perimeter') === '');
  check('C49-14 confirm note count matches the conditional set', items.filter(x => x.indexOf('drawer-cond"') !== -1).length === COND('Install modified bitumen roofing').length);
  /* Architect review of 6226dd5, finding 1: the visible drawer names only the method still in play */
  /* PO decision of December 20, 2026, "Flag, don't remove": a "no torch" or "no kettle" note never removes a hazard,
     in any wording, place or time limit; the hazards stay, each with a confirm note. A method named for the work stays
     definite, with that method's wording. */
  const methodLine = x => /torch|kettle|asphalt|Fire from hot work|hot work sparks|ignition or smoldering|concealed or adjacent|melted or weakened by hot work/i.test(x);
  const flagged = items => {
    const has = h => items.some(x => x.indexOf(h) !== -1);
    return items.filter(methodLine).every(x => x.indexOf('drawer-cond"') !== -1) &&
      noteOf(items, 'Burns from direct torch flame') === TORCH &&
      (has('Thermal burns from torch and hot kettle') || has('Thermal burns from hot kettle')) &&
      (has('Fume inhalation from asphalt and torch') || has('Fume inhalation from hot asphalt')) &&
      noteOf(items, 'Fire from hot work sparks, slag, flame or heat') !== '';
  };
  const keepsAll = flagged, keepsNone = flagged;
  /* C62-4 to C62-7: an exclusion leaves the drawer as it is for the same task without it */
  [['C62-4', 'Install modified bitumen roofing; no kettle', 'Install modified bitumen roofing'],
   ['C62-5', 'Install modified bitumen roofing; no torch', 'Install modified bitumen roofing'],
   ['C62-6', 'Hot mop built-up roof with an asphalt kettle; no torch', 'Hot mop built-up roof with an asphalt kettle'],
   ['C62-7', 'Install torch-applied modified bitumen roofing; no kettle', 'Install torch-applied modified bitumen roofing']
  ].forEach(([id, t, base]) => check(id + ' drawer, exclusion has no effect: "' + t + '"', JSON.stringify(draw(t)) === JSON.stringify(draw(base)), draw(t).join('|')));
  [
    ['C63-1 different roof', 'Apply modified bitumen on upper roof; no torch or kettle on lower roof'],
    ['C63-2 different roof, torch only', 'Install modified bitumen roofing on the garage roof; no torch on the shed roof'],
    ['C63-3 same roof', 'Install modified bitumen roofing on the garage roof; no torch on the garage roof'],
    ['C63-4 same roof in a separate sentence', 'Apply modified bitumen on upper roof. No torch or kettle on the upper roof.'],
    ['C63-5 job-wide "this job"', 'Install modified bitumen roofing on the garage roof; no torch on this job'],
    ['C63-6 job-wide "anywhere on site"', 'No torch or kettle anywhere on site. Install modified bitumen roofing on the garage roof'],
    ['C63-7 different building', 'Install modified bitumen roofing on north building; no torch on south building'],
    ['C63-8 a roof the step does not name', 'Install modified bitumen roofing; no torch on the lower roof'],
    ['C63-9 "the roof"', 'Install modified bitumen roofing; no torch on the roof'],
    ['C63-10 "any roof"', 'Install modified bitumen roofing on all roofs; no torch on any roof'],
    ['C63-11 two places, restriction on one', 'Install TPO on upper roof and modified bitumen on lower roof; no torch on the lower roof']
  ].forEach(([id, t]) => { items = draw(t); check(id + ': nothing removed, every line marked to confirm', flagged(items), items.join('|')); });
  items = draw('Apply modified bitumen on Roof A; no torch or kettle on Roof B');
  check('C64-1 drawer, Roof B restriction: Roof A keeps every torch, kettle and hot-work fire line, marked to confirm', keepsAll(items), items.join('|'));
  items = draw('Apply modified bitumen on upper roof; no torch or kettle allowed on lower roof');
  check('C64-2 drawer, "allowed on lower roof": the upper roof keeps every line, marked to confirm', keepsAll(items), items.join('|'));
  items = draw('Apply modified bitumen on Roof A and Roof B; no torch or kettle on Roof A');
  check('C64-3 drawer, work on Roof A and Roof B, restriction on Roof A: Roof B keeps every line, marked to confirm', keepsAll(items), items.join('|'));
  items = draw('Apply modified bitumen on Roof A; no torch or kettle on Roof A');
  check('C64-4 drawer, matching Roof A restriction: no torch or kettle lines', keepsNone(items), items.join('|'));
  items = draw('Apply modified bitumen on Roof A; no torch or kettle anywhere on site');
  check('C64-5 drawer, explicit site-wide restriction: no torch or kettle lines', keepsNone(items), items.join('|'));
  items = draw('Apply modified bitumen on Roof A; no torch or kettle on the far side by the vents');
  check('C64-6 drawer, a place that cannot be read covers nothing: every line kept, marked to confirm', keepsAll(items), items.join('|'));
  items = draw('Apply modified bitumen on Roof A; no torch or kettle');
  check('C64-7 drawer, a restriction that names no place covers the job', keepsNone(items), items.join('|'));
  items = draw('Install modified bitumen roofing on building 2; no torch on building 3');
  check('C64-8 drawer, numbered building that does not match: torch lines kept', noteOf(items, 'Burns from direct torch flame') === TORCH, items.join('|'));
  items = draw('Install modified bitumen roofing on building 2; no torch on building 2');
  check('C64-9 drawer, numbered building that matches: nothing removed, every line marked to confirm', flagged(items), items.join('|'));
  items = draw('No torch or kettle on the roof. Install modified bitumen roofing');
  check('C64-10 drawer, "the roof" in a separate sentence covers the job', keepsNone(items), items.join('|'));
  items = draw('Apply modified bitumen on Roof A; no torch or kettle on the shed');
  check('C64-11 drawer, a bare named place ("the shed") is particular: Roof A keeps every line', keepsAll(items), items.join('|'));
  /* Codex review of ff524c1: a list of identifiers after one place name names each of them */
  items = draw('Apply modified bitumen on Roof A and B near gasoline storage; no torch or kettle on Roof A');
  check('C64-12 drawer, work on "Roof A and B", restriction on Roof A: every line kept, marked to confirm', keepsAll(items) &&
    noteOf(items, 'Explosion or fire when hot work ignites a flammable atmosphere') !== '', items.join('|'));
  items = draw('Apply modified bitumen on Roof A and B; no torch or kettle on Roof A and B');
  check('C64-13 drawer, two places in the job: a restriction naming both removes nothing, every line kept to confirm', keepsAll(items), items.join('|'));
  items = draw('Apply modified bitumen on buildings 2, 3 or 4; no torch on building 2');
  check('C64-14 drawer, work on buildings 2, 3 or 4, restriction on building 2: torch lines kept', noteOf(items, 'Burns from direct torch flame') === TORCH, items.join('|'));
  /* Architect review of 8343dd3, finding 1, and the PO's rule of Dec 20, 2026: a restriction that names a place removes
     hazards only when the job names one place and the restriction names that same place; otherwise it removes nothing */
  const C65 = [
    ['C65-1 "all roofs of Building B" with work on Building A roof', 'Apply modified bitumen on Building A roof; no torch or kettle on all roofs of Building B', keepsAll],
    ['C65-2 "all roofs except Roof A" with work on Roof A', 'Apply modified bitumen on Roof A; no torch or kettle on all roofs except Roof A', keepsAll],
    ['C65-3 work on Roof A and loading dock canopy, restriction on Roof A', 'Apply modified bitumen on Roof A and loading dock canopy; no torch or kettle on Roof A', keepsAll],
    ['C65-4 one place, the same place: Building A roof', 'Apply modified bitumen on Building A roof; no torch or kettle on Building A roof', keepsNone],
    ['C65-5 one place, the same place: Roof A', 'Apply modified bitumen on Roof A; no torch or kettle on Roof A', keepsNone],
    ['C65-6 genuinely job-wide: "on all roofs"', 'Apply modified bitumen on Roof A; no torch or kettle on all roofs', keepsNone],
    ['C65-7 genuinely job-wide: "on this job"', 'Apply modified bitumen on Roof A and Roof B; no torch or kettle on this job', keepsNone],
    ['C65-8 genuinely job-wide: "anywhere on site" with two roofs', 'Apply modified bitumen on Roof A and loading dock canopy. No torch or kettle anywhere on site.', keepsNone],
    ['C65-9 two roofs, restriction on one in a separate sentence', 'Apply modified bitumen on north roof and south roof. No torch or kettle on north roof.', keepsAll],
    ['C65-10 one place, a different place named', 'Apply modified bitumen on Building 3 roof; no torch or kettle on Building 4 roof', keepsAll],
    ['C65-11 a restriction with more than a place after it', 'Apply modified bitumen on Roof A; no torch or kettle on Roof A until the fire watch arrives', keepsAll],
    ['C65-12 a place the reader does not know', 'Apply modified bitumen on Roof A; no torch or kettle near the east stair', keepsAll],
    ['C65-13 three buildings, restriction on one', 'Apply modified bitumen on buildings 1, 2 and 3; no torch or kettle on building 2', keepsAll]
  ];
  C65.forEach(([id, t, f]) => { items = draw(t); check(id, f(items), items.join('|')); });
  /* Architect review of 7b1646c: the whole work location and the whole restriction must be read in full */
  [
    ['C66-1 Roof A and across the breezeway, restriction on Roof A', 'Apply modified bitumen on Roof A and across the breezeway; no torch or kettle on Roof A', keepsAll],
    ['C66-2 Roof A and the walkway, restriction on Roof A', 'Apply modified bitumen on Roof A and the walkway; no torch or kettle on Roof A', keepsAll],
    ['C66-3 a time limit is not a blanket exclusion', 'Apply modified bitumen on Roof A; no torch or kettle until the fire watch arrives', keepsAll],
    ['C66-4 an unknown second location without a preposition', 'Apply modified bitumen on Roof A, then the gatehouse; no torch or kettle on Roof A', keepsAll],
    ['C66-5 a condition after the restriction', 'Apply modified bitumen on Roof A; no torch or kettle during high winds', keepsAll],
    ['C66-6 a place and a time after the restriction', 'Apply modified bitumen on Roof A; no torch or kettle on Roof A after 3 PM', keepsAll],
    ['C66-7 single place read in full, same place: still removed', 'Apply modified bitumen on the Building A roof; no torch or kettle on the Building A roof', keepsNone],
    ['C66-8 restriction with nothing after it: still job-wide', 'Apply modified bitumen on Roof A and the walkway; no torch or kettle', keepsNone],
    ['C66-9 restriction followed by a separate step: still covers', 'Apply modified bitumen on Roof A. No torch or kettle, use self-adhered flashing only.', keepsNone],
    ['C66-10 explicitly job-wide with an unknown second location', 'Apply modified bitumen on Roof A and the walkway; no torch or kettle on this job', keepsNone]
  ].forEach(([id, t, f]) => { items = draw(t); check(id, f(items), items.join('|')); });
  /* Architect review of 0f9c0eb: words inside an exclusion are never evidence of use; with flag, don't remove, the
     lines and their confirm notes are kept for every wording */
  items = draw('Apply modified bitumen on Roof A; no torch or kettle use on Roof B');
  check('C67-1 drawer, "no torch or kettle use on Roof B": kettle not read as in use, every line kept and marked to confirm', flagged(items) &&
    noteOf(items, 'Thermal burns from torch and hot kettle') === BOTH && noteOf(items, 'Fume inhalation from asphalt and torch') === BOTH, items.join('|'));
  items = draw('Apply modified bitumen on Roof A; no torch or kettle use until the fire watch arrives');
  check('C67-2 drawer, "…use until the fire watch arrives": every line kept and marked to confirm', flagged(items) &&
    noteOf(items, 'Thermal burns from torch and hot kettle') === BOTH, items.join('|'));
  items = draw('Apply modified bitumen on Roof A; no torch or kettle');
  check('C67-3 drawer, plain exclusion (control): every line kept and marked to confirm', flagged(items), items.join('|'));
  items = draw('Torch-apply modified bitumen cap sheet on Roof A');
  check('C67-4 drawer, a genuinely named hot method (control): torch lines definite, no confirm notes',
    noteOf(items, 'Burns from direct torch flame') === '' && items.some(x => x.indexOf('Burns from direct torch flame') !== -1) &&
    !items.some(x => x.indexOf('drawer-cond"') !== -1), items.join('|'));
  items = draw('Mop hot asphalt on Roof A');
  check('C67-5 drawer, a genuinely named kettle method (control): kettle lines definite, no confirm notes',
    items.some(x => x.indexOf('Thermal burns from torch and hot kettle') !== -1) && !items.some(x => x.indexOf('drawer-cond"') !== -1), items.join('|'));
  items = draw('Apply modified bitumen on Roof A; no torch or hot mop');
  check('C67-6 drawer, "no torch or hot mop": hot mop not read as in use, every line kept and marked to confirm', flagged(items), items.join('|'));
  items = draw('Apply modified bitumen on Roof A; no torch nor kettle work allowed');
  check('C67-7 drawer, "no torch nor kettle work": every line kept and marked to confirm', flagged(items), items.join('|'));
  [['C68-1 drawer, "no propane torch or hot kettle" (Architect case 1)', 'Apply modified bitumen on Roof A; no propane torch or hot kettle'],
   ['C68-2 drawer, "torch and kettle prohibited on this job" (Architect case 2)', 'Apply modified bitumen on Roof A; torch and kettle prohibited on this job']
  ].forEach(([id, t]) => {
    items = draw(t);
    check(id + ': every line kept and marked to confirm', flagged(items) &&
      noteOf(items, 'Thermal burns from torch and hot kettle') === BOTH && noteOf(items, 'Fume inhalation from asphalt and torch') === BOTH &&
      noteOf(items, 'Burns from direct torch flame') === TORCH && noteOf(items, 'Fire from hot work sparks') === BOTH, items.join('|'));
  });
  EXCL_MORE.forEach((x, i) => {
    items = draw('Apply modified bitumen on Roof A; ' + x);
    check('C68-3.' + (i + 1) + ' drawer, "' + x + '": every line kept and marked to confirm', flagged(items), items.join('|'));
  });
  /* positive controls: a method named outside the negation stays certain */
  items = draw('Torch-apply modified bitumen cap sheet on Roof A; no hot kettle');
  check('C68-4 named torch with "no hot kettle" (control): torch flame burn stays certain', items.some(x => x.indexOf('Burns from direct torch flame') !== -1) && noteOf(items, 'Burns from direct torch flame') === '', items.join('|'));
  items = draw('Mop hot asphalt on Roof A; propane torches are not allowed');
  check('C68-5 named kettle with "propane torches are not allowed" (control): kettle burn stays certain', items.some(x => x.indexOf('Thermal burns from torch and hot kettle') !== -1) && noteOf(items, 'Thermal burns from torch and hot kettle') === '', items.join('|'));
  items = draw('No smoking on the roof, torch-apply modified bitumen cap sheet on Roof A');
  check('C68-6 a negation that ends before a named torch (control): torch flame burn stays certain', noteOf(items, 'Burns from direct torch flame') === '' && items.some(x => x.indexOf('Burns from direct torch flame') !== -1), items.join('|'));
})();
/* Architect review of e20c480: a method is certain only where the task names it outside any negation; modifiers and
   lists between the negation and the method, and prohibitions stated after the method, never count as evidence of use */
/* the general hot-work entry is matched only by a method named outside the exclusion: "no torch" alone no longer adds
   its lines, and a named torch still does */
T('C68-8 named torch keeps the general hot-work noise line (control)', 'Torch-apply modified bitumen cap sheet on Roof A; no kettle', {hz: ['Noise exposure']});
T('C68-9 "without a torch" adds nothing the task without it does not have', 'Install modified bitumen roofing without a torch', {noHz: ['Noise exposure']});
/* invariant: adding an exclusion alone never makes a line certain that was not certain without it */
(function(){
  const SIB = {'Thermal burns from hot kettle': 'Thermal burns from torch and hot kettle', 'Fume inhalation from hot asphalt': 'Fume inhalation from asphalt and torch'};
  const norm = h => SIB[h] || h;
  const certain = t => { const cd = new Set(E.silMethodConditionalHazards(t)); return new Set(run(t).hz.filter(h => !cd.has(h)).map(norm)); };
  const works = ['Apply modified bitumen on Roof A', 'Install modified bitumen roofing on the garage roof', 'Install built-up roof',
    'Apply modified bitumen on Roof A and Roof B', 'Install modified bitumen roofing near gasoline storage', 'Hot mop built-up roof with an asphalt kettle',
    'Install torch-applied modified bitumen roofing'];
  const excl = ['no torch', 'no kettle', 'no torch or kettle', 'no torch or kettle use on Roof B', 'no torch, kettle or open flame', 'no torch or hot mop'].concat(EXCL_MORE);
  works.forEach(w => {
    const base = certain(w);
    excl.forEach(x => {
      const t = w + '; ' + x, added = [...certain(t)].filter(h => !base.has(h));
      check('C68-7 "' + t + '" makes no line certain that "' + w + '" leaves to confirm', added.length === 0, added.join('|'));
    });
  });
})();
/* PO decision of December 20, 2026, "Flag, don't remove": for every wording, place and time limit, adding a "no torch"
   or "no kettle" statement never removes a hazard (a method-worded line counts as the line it comes from) */
(function(){
  const SIB = {'Thermal burns from hot kettle': 'Thermal burns from torch and hot kettle', 'Fume inhalation from hot asphalt': 'Fume inhalation from asphalt and torch'};
  const norm = h => SIB[h] || h;
  const works = ['Apply modified bitumen on Roof A', 'Install modified bitumen roofing on the garage roof', 'Install built-up roof',
    'Apply modified bitumen on Roof A and Roof B', 'Install modified bitumen roofing near gasoline storage', 'Hot mop built-up roof with an asphalt kettle',
    'Install torch-applied modified bitumen roofing'];
  const excl = ['no torch', 'no kettle', 'no torch or kettle', 'no torch or kettle use on Roof B', 'no torch or kettle until the fire watch arrives',
    'no torch or kettle on this job', 'no torch or kettle on all roofs of Building B', 'no torch or kettle on all roofs except Roof A',
    'no torch, kettle or open flame', 'without torch and kettle on site', 'no torch or hot mop', 'no torch or kettle allowed on lower roof'].concat(EXCL_MORE);
  works.forEach(w => {
    const base = new Set(run(w).hz.map(norm));
    excl.forEach(x => {
      const t = w + '; ' + x, got = new Set(run(t).hz.map(norm));
      const lost = [...base].filter(h => !got.has(h));
      check('C67-8 "' + t + '" removes no hazard of "' + w + '"', lost.length === 0, lost.join('|'));
    });
  });
})();
/* invariant for "Drop the feature": for every work description and exclusion wording, the exclusion changes no
   hazard, control or confirm note */
(function(){
  const works = ['Apply modified bitumen on Roof A', 'Install modified bitumen roofing on the garage roof', 'Install built-up roof',
    'Apply modified bitumen on Roof A and Roof B', 'Install modified bitumen roofing near gasoline storage', 'Hot mop built-up roof with an asphalt kettle',
    'Install torch-applied modified bitumen roofing', 'Mop hot asphalt on Roof A', 'Install TPO membrane roofing'];
  const excl = ['no torch', 'no kettle', 'no torch or kettle', 'no torch or kettle use on Roof B', 'no torch or kettle until the fire watch arrives',
    'no torch or kettle on this job', 'no torch, kettle or open flame', 'without torch and kettle on site', 'no torch or hot mop'].concat(EXCL_MORE);
  works.forEach(w => excl.forEach(x => sameAsWithout('C70-1', w + '; ' + x, w)));
})();
/* Codex review of f4903a4: an exclusion followed by an exposure or place keeps that context */
[['Install torch-applied roofing without kettle near gasoline storage', 'Install torch-applied roofing near gasoline storage'],
 ['Apply modified bitumen on Roof A without torch or kettle near the fuel tank', 'Apply modified bitumen on Roof A near the fuel tank'],
 ['Install built-up roof with hot mop, no torch inside the attic', 'Install built-up roof with hot mop'],
 ['Install modified bitumen roofing with no torch use near flammable vapors', 'Install modified bitumen roofing near flammable vapors'],
 ['Hot mop built-up roof with an asphalt kettle, no propane torch in the confined space', 'Hot mop built-up roof with an asphalt kettle']
].forEach(([t, base], i) => sameAsWithout('C70-2.' + (i + 1) + ' exposure after an exclusion is kept', t, base));
/* Codex review of a3abdc8: the method's own activity ("torch welding", "torch cutting") stays excluded */
[['Install TPO membrane roofing; no torch welding', 'Install TPO membrane roofing'],
 ['Install TPO membrane roofing; no torch cutting', 'Install TPO membrane roofing'],
 ['Install modified bitumen roofing; no torch-applied cap sheet work near the fuel tank', 'Install modified bitumen roofing'],
 ['Hot mop built-up roof with an asphalt kettle, no torch welding in the confined space', 'Hot mop built-up roof with an asphalt kettle']
].forEach(([t, base], i) => sameAsWithout('C70-3.' + (i + 1) + ' the excluded method\'s own activity stays excluded', t, base));
/* Architect review of a3abdc8: the exclusion ends with its own list, so a method word in the context after it
   ("boiler burner room") does not stretch it, and a prohibited activity in the list ("no torch or welding") is not
   read as work */
[['Install torch-applied roofing without kettle near gasoline storage in the boiler burner room', 'Install torch-applied roofing near gasoline storage in the boiler burner room'],
 ['Install roof membrane; no torch or welding', 'Install roof membrane'],
 ['Install roof membrane; no torch, welding or grinding near the fuel tank', 'Install roof membrane'],
 ['Install roof membrane; no torch or welding; weld the steel curb', 'Install roof membrane; weld the steel curb'],
 ['Install modified bitumen roofing; no propane torch or welding in the boiler burner room', 'Install modified bitumen roofing'],
 ['Install torch-applied roofing near gasoline storage where welding is prohibited', 'Install torch-applied roofing near gasoline storage'],
 ['Install torch-applied roofing near gasoline storage where torch cutting and grinding are not allowed', 'Install torch-applied roofing near gasoline storage'],
 ['Install roof membrane; no torch or operating a welder', 'Install roof membrane'],
 ['Install torch-applied roofing near gasoline storage and kettle not permitted', 'Install torch-applied roofing near gasoline storage'],
 ['Install torch-applied roofing near gasoline storage; no kettle', 'Install torch-applied roofing near gasoline storage']
].forEach(([t, base], i) => sameAsWithout('C70-4.' + (i + 1) + ' the exclusion ends with its own list', t, base));
sameAsWithout('C70-5.4 a negated condition keeps the work done under it (Codex review of b4f09fe)', 'Install roof membrane; no ventilation when welding steel curb', 'Install roof membrane; no ventilation when welding steel curb'.replace('no ventilation when ', ''));
check('C70-5.5 work after a negated condition is kept: welding hazards', has(run('Install roof membrane; no ventilation when welding steel curb').hz, 'Electrical shock from the welding circuit'));
/* Architect review of b4f09fe: a negated condition keeps the work done under it, and a restriction that stands as its
   own clause takes its place with it */
sameAsWithout('C70-6.1 restriction clause on Roof B adds nothing to Roof A work (confined space)', 'Install torch-applied roofing on Roof A; no kettle in the confined space on Roof B', 'Install torch-applied roofing on Roof A');
sameAsWithout('C70-6.2 restriction clause on Roof B adds nothing to Roof A work (gasoline storage)', 'Install torch-applied roofing on Roof A; no kettle near gasoline storage on Roof B', 'Install torch-applied roofing on Roof A');
check('C70-6.3 confined-space hazards not added by a Roof B restriction', !run('Install torch-applied roofing on Roof A; no kettle in the confined space on Roof B').hz.some(h => /confined|oxygen deficien|atmospher/i.test(h)) || JSON.stringify(run('Install torch-applied roofing on Roof A; no kettle in the confined space on Roof B').hz) === JSON.stringify(run('Install torch-applied roofing on Roof A').hz));
sameAsWithout('C70-6.4 context attached to the work is kept (inline exclusion)', 'Install torch-applied roofing without kettle near gasoline storage', 'Install torch-applied roofing near gasoline storage');
check('C70-6.5 "no ventilation when welding" keeps the welding hazards', ['Electrical shock from the welding circuit', 'Inhalation of welding or cutting fume'].every(h => has(run('Install roof membrane; no ventilation when welding steel curb').hz, h)));
sameAsWithout('C70-6.6 genuinely prohibited welding (opposite control)', 'Install roof membrane; no welding or torch work on the steel curb', 'Install roof membrane');
/* Architect review of 840a255: the object of excluded work stays excluded, and a restriction after a comma or "and"
   is its own clause */
sameAsWithout('C70-7.1 excluded activity\'s object stays excluded', 'Install TPO membrane roofing without torch cutting lead painted steel', 'Install TPO membrane roofing');
sameAsWithout('C70-7.2 excluded object, then a place that belongs to the work', 'Install torch-applied roofing without torch cutting lead painted steel near gasoline storage', 'Install torch-applied roofing near gasoline storage');
check('C70-7.3 affirmative context (control): lead painted steel being cut keeps its coating lines', run('Install TPO membrane roofing and torch cut lead painted steel').hz.some(h => /coating|lead/i.test(h)));
sameAsWithout('C70-7.4 restriction after a comma adds nothing to Roof A', 'Install torch-applied roofing on Roof A, no kettle near gasoline storage on Roof B', 'Install torch-applied roofing on Roof A');
sameAsWithout('C70-7.5 restriction after "and" adds nothing to Roof A', 'Install torch-applied roofing on Roof A and no kettle near gasoline storage on Roof B', 'Install torch-applied roofing on Roof A');
check('C70-7.6 true inline exposure kept (control)', has(run('Install torch-applied roofing without kettle near gasoline storage').hz, 'Explosion or fire when hot work ignites a flammable atmosphere'));
check('C70-7.7 a missing protective measure is not excluded work: "without heat stress controls" keeps the heat hazard (Codex review of e2be5b2)', has(run('Install roof membrane without heat stress controls').hz, 'Dehydration from heat exposure'));
sameAsWithout('C70-7.8 a place after an excluded object stays with the work (Codex review of 7829266)', 'Install torch-applied roofing without cutting sheet beside gasoline storage', 'Install torch-applied roofing beside gasoline storage');
check('C70-7.9 "beside gasoline storage" keeps the flammable-atmosphere hazard', has(run('Install torch-applied roofing without cutting sheet beside gasoline storage').hz, 'Explosion or fire when hot work ignites a flammable atmosphere'));
sameAsWithout('C70-7.10 a causal clause before a prohibited item stays work context (Codex review of 4f46348)', 'Install torch-applied roofing near gasoline storage because welding is prohibited', 'Install torch-applied roofing near gasoline storage');
sameAsWithout('C70-7.11 a place word before a prohibited item stays work context', 'Install torch-applied roofing beside gasoline storage since kettle use is not allowed', 'Install torch-applied roofing beside gasoline storage');
check('C70-5.3 affirmative "operate a welder" (control): welding hazards kept', has(run('Install roof membrane and operate a welder').hz, 'Electrical shock from the welding circuit'));
check('C70-5.1 affirmative welding (control): welding hazards kept', has(run('Install roof membrane; weld the steel curb').hz, 'Electrical shock from the welding circuit'));
check('C70-5.2 flammable atmosphere kept after "without kettle" (control)', has(run('Install torch-applied roofing without kettle near gasoline storage in the boiler burner room').hz, 'Explosion or fire when hot work ignites a flammable atmosphere'));
/* ---------- Architect review of 6226dd5 ---------- */
/* finding 1: an explicit exclusion is honored even when the other heat method is definite */
sameAsWithout('C62-1 kettle named, no torch', 'Hot mop built-up roof with an asphalt kettle; no torch', 'Hot mop built-up roof with an asphalt kettle');
sameAsWithout('C62-2 torch named, no kettle', 'Install torch-applied modified bitumen roofing; no kettle', 'Install torch-applied modified bitumen roofing');
sameAsWithout('C62-3 unstated method, no kettle', 'Install modified bitumen roofing; no kettle', 'Install modified bitumen roofing');
sameAsWithout('C62-8 exclusion stated inside the same step', 'Install built-up roof with hot mop, no torch', 'Install built-up roof with hot mop');
sameAsWithout('C62-9 kettle on one roof, no torch on the other roof', 'Mop hot asphalt on garage roof; install modified bitumen on shed without torch', 'Mop hot asphalt on garage roof; install modified bitumen on shed');
T('C62-10 an operation left open keeps the torch lines', 'Hot mop built-up roof; no torch on the shed; install modified bitumen on house', {hz: ['Fume inhalation from asphalt and torch'], ids: ['H-HW-007']});
T('C62-11 no exclusion: a named kettle keeps the shared lines (keep hazards)', 'Mop hot asphalt on roof', {hz: TORCH_HZ});
T('C62-12 no exclusion: a named torch keeps the shared lines (keep hazards)', 'Install torch-applied modified bitumen roofing', {hz: TORCH_HZ, ids: ['H-HW-007']});
T('C62-13 mixed hot and cold with a torch keeps the torch lines', 'Install self-adhered base sheet and torch-applied cap sheet; no kettle', {hz: ['Fume inhalation from asphalt and torch'], ids: ['H-HW-007']});
check('C62-14 both ruled out: nothing removed, torch and kettle lines and torch flame kept, marked to confirm (flag, do not remove)', (t => { const r = run(t), cd = E.silMethodConditionalHazards(t); return TORCH_HZ.every(h => has(r.hz, h) && has(cd, h)) && r.ids.includes('H-HW-007') && has(cd, 'Burns from direct torch flame'); })('Install modified bitumen roofing; no torch or kettle'));
(function(){
  const r = run('Hot mop built-up roof with an asphalt kettle; no torch');
  check('C62-15 kettle line keeps the hot-work and fire controls', has(r.ctl, 'hot work permit') && has(r.ctl, 'fire extinguisher'), r.ctl.join('|'));
})();
(function(){
  const t = 'Install modified bitumen roofing; no torch', ctl = h => JSON.stringify(E.getSuggestions('control', h, {task: t}));
  check('C62-21 kettle burn line keeps every control of the approved line it comes from', ctl('Thermal burns from hot kettle') === ctl('Thermal burns from torch and hot kettle'));
  check('C62-21 hot asphalt fume line keeps every control of the approved line it comes from', ctl('Fume inhalation from hot asphalt') === ctl('Fume inhalation from asphalt and torch'));
})();
/* finding 2: the drain's named source is found in either word order */
T('C62-16 drain source named after the destination', 'Fabricate new pipe spool in shop; drain coolant into a bucket from portable saw', {noHz: PROC_HZ.concat(PRESS_HZ), noCtl: LINEBREAK_CTL});
T('C62-17 drain source named before the destination', 'Fabricate new pipe spool in shop; drain coolant from portable saw into a bucket', {noHz: PROC_HZ.concat(PRESS_HZ), noCtl: LINEBREAK_CTL});
T('C62-18 drain contents with no other source stays conservative', 'Fabricate new pipe spool in shop; drain contents into truck', {hz: PROC_HZ});
T('C62-19 drain into a bucket from the existing line stays positive', 'Fabricate new pipe spool in shop; drain coolant into a bucket from the existing line', {hz: ['Chemical exposure from process fluid release']});
T('C62-20 pressure test still positive', 'Fabricate new pipe spool in shop and hydro test it to 150 psig', {hz: PRESS_HZ});

/* C71: owner decision (December 20, 2026): a step that names torch work or hot work gets the hot work fire hazard, the
   flammables and combustibles nearby hazard, the hot work permit, fire watch, extinguisher and the 35-foot control */
const HW_FIRE = ['Fire from hot work sparks, slag, flame or heat', 'Flammable or combustible materials near the hot work'];
const HW_CTL = ['hot work permit', 'fire watch', 'fire extinguisher', 'Remove flammable and combustible materials within 35 feet of hot work'];
['Torch work on the roof', 'Torch work', 'Hot work', 'Hot work on the roof', 'Hot work on level 4 deck', 'Torch roofing',
 'Install torch-applied roofing', 'Torch down modified bitumen roofing', 'Weld beam connections', 'Torch cut steel angle'].forEach((t, i) =>
  T('C71-1.' + (i + 1) + ' ' + t, t, {hz: HW_FIRE, ids: ['H-HW-001', 'H-HW-043'], ctl: HW_CTL}));
T('C71-2.1 the 35-foot control names flammable and combustible materials', 'Torch work on the roof', {noCtl: ['Remove combustible materials within 35 feet']});
check('C71-2.2 the flammables nearby hazard carries the permit, fire watch, extinguisher and 35-foot controls',
  (c => ['hot work permit', 'fire watch', 'fire extinguisher', 'within 35 feet'].every(s => has(c, s)))(E.getSuggestions('control', 'Flammable or combustible materials near the hot work', {task: 'Torch work'})));
T('C71-3.1 work with no heat source gets no hot work fire hazard', 'Install metal roof panels with screw gun', {noIds: ['H-HW-001', 'H-HW-043']});
T('C71-3.2 a torque wrench is not a torch', 'Torque anchor bolts with torque wrench', {noIds: ['H-HW-001', 'H-HW-043']});
T('C71-3.3 cold work only stays out of hot work', 'Cut pipe with band saw, cold work only', {noIds: ['H-HW-001', 'H-HW-043']});

/* C72: Architect review of a34db71. Finding 1: a reference to hot work paperwork or equipment, or a lighting torch, is not
   hot work; the bare positive steps stay positive. Finding 2: a cold-cut cue does not cancel a named hot work operation. */
['Clean hot work screens in the storage room', 'Review hot work permits in the site office', 'Fill out the hot work permit',
 'Inspect the attic with an LED torch', 'Check the roof drains with a flashlight torch', 'Pack torch lights for the night crew'].forEach((t, i) =>
  T('C72-1.' + (i + 1) + ' ' + t, t, {noIds: ['H-HW-001', 'H-HW-043'], noCtl: ['Obtain and review the required hot work permit']}));
['Hot work', 'Torch work', 'Obtain hot work permit then torch the base flashing', 'Set up hot work screens and weld the curb'].forEach((t, i) =>
  T('C72-2.' + (i + 1) + ' ' + t, t, {ids: ['H-HW-001', 'H-HW-043'], ctl: ['hot work permit']}));
(function(){
  const pos = run('Perform hot work near gasoline storage'), mix = run('Cold cut brackets then perform hot work near gasoline storage');
  ['H-HW-001', 'H-HW-043', 'H-HW-004'].forEach(id => {
    check('C72-3 ' + id + ' in the hot work step alone', pos.ids.includes(id), pos.ids.join(','));
    check('C72-3 ' + id + ' kept when a cold cut step comes first', mix.ids.includes(id), mix.ids.join(','));
  });
  ['Obtain and review the required hot work permit', 'Remove flammable and combustible materials within 35 feet', 'Identify flammable gas, vapor and fuel sources'].forEach(c => {
    check('C72-3 control "' + c + '" in the hot work step alone', has(pos.ctl, c));
    check('C72-3 control "' + c + '" kept when a cold cut step comes first', has(mix.ctl, c));
  });
})();
T('C72-4 cold cut alone stays out of hot work', 'Cold cut brackets with a band saw', {noIds: ['H-HW-001', 'H-HW-043']});

/* C73: Architect review of 1881c7d. Finding 1: handling or inspecting torch equipment is not torch work; using the torch
   is. Finding 2: a cold-cut step does not cancel a separately stated welding operation. */
['Inventory unlit torches in the tool room', 'Inspect disconnected torch hoses in the tool room', 'Store the torches in the gang box'].forEach((t, i) =>
  T('C73-1.' + (i + 1) + ' ' + t, t, {noIds: ['H-HW-001', 'H-HW-043', 'H-HW-003'], noCtl: ['Obtain and review the required hot work permit']}));
['Inspect torch hoses, then use the torch to heat the steel curb', 'Torch work', 'Torch roofing', 'Check the torch, then torch the base flashing'].forEach((t, i) =>
  T('C73-2.' + (i + 1) + ' ' + t, t, {ids: ['H-HW-001', 'H-HW-043'], ctl: ['hot work permit']}));
(function(){
  const pos = run('Weld the steel curb near gasoline storage'), mix = run('Cold cut brackets then weld the steel curb near gasoline storage');
  ['H-HW-001', 'H-HW-043', 'H-HW-004', 'H-HW-011'].forEach(id => {
    check('C73-3 ' + id + ' in the welding step alone', pos.ids.includes(id), pos.ids.join(','));
    check('C73-3 ' + id + ' kept when a cold cut step comes first', mix.ids.includes(id), mix.ids.join(','));
  });
  ['Obtain and review the required hot work permit', 'Identify flammable gas, vapor and fuel sources'].forEach(c => {
    check('C73-3 control "' + c + '" in the welding step alone', has(pos.ctl, c));
    check('C73-3 control "' + c + '" kept when a cold cut step comes first', has(mix.ctl, c));
  });
})();
T('C73-4 non-sparking cold cutting stays out of hot work', 'Cut steel using a non-sparking cold-cutting method', {noIds: ['H-HW-001', 'H-HW-043']});
T('C73-5 cold work only stays out even with welding named', 'Cold work only: fit up curb for welding next week', {noIds: ['H-HW-043']});

/* C74: Architect review of 6f532b8. Finding 1: more equipment-only wording is not torch work. Finding 2: a cold-cut or
   non-sparking cue covers the cutting only; grinding or welding stated in the same task keeps its fire hazards. */
['Inspect used torches in the tool room', 'Inspect and pressure test a disconnected torch hose'].forEach((t, i) =>
  T('C74-1.' + (i + 1) + ' ' + t, t, {noIds: ['H-HW-001', 'H-HW-043', 'H-HW-003'], noCtl: ['Obtain and review the required hot work permit']}));
['Torch work', 'Inspect torch hoses, then use the torch to heat the steel curb', 'Inspect torch hoses and use the torch to heat the steel curb'].forEach((t, i) =>
  T('C74-2.' + (i + 1) + ' ' + t, t, {ids: ['H-HW-001', 'H-HW-043'], ctl: ['hot work permit']}));
[['Grind the welds on the steel curb near gasoline storage', 'Cold cut brackets then grind the welds on the steel curb near gasoline storage'],
 ['Weld the steel curb near gasoline storage', 'Cut brackets with non-sparking tools then weld the steel curb near gasoline storage']].forEach(([alone, mixed], i) => {
  const pos = run(alone), mix = run(mixed);
  ['H-HW-001', 'H-HW-043', 'H-HW-004'].forEach(id => {
    check('C74-3.' + (i + 1) + ' ' + id + ' in "' + alone + '"', pos.ids.includes(id), pos.ids.join(','));
    check('C74-3.' + (i + 1) + ' ' + id + ' kept in "' + mixed + '"', mix.ids.includes(id), mix.ids.join(','));
  });
  ['Obtain and review the required hot work permit', 'Identify flammable gas, vapor and fuel sources'].forEach(c => {
    check('C74-3.' + (i + 1) + ' control "' + c + '" in "' + alone + '"', has(pos.ctl, c));
    check('C74-3.' + (i + 1) + ' control "' + c + '" kept in "' + mixed + '"', has(mix.ctl, c));
  });
});
['Cold cut brackets with a band saw', 'Cut brackets with non-sparking tools', 'Cut steel using a non-sparking cold-cutting method'].forEach((t, i) =>
  T('C74-4.' + (i + 1) + ' ' + t, t, {noIds: ['H-HW-001', 'H-HW-043']}));

/* C75: Architect review of d43f0ba. Finding 1: "torch" used as the verb after an equipment check is torch work. Finding 2:
   a cold-cut cue covers its own cutting only; abrasive cutting stated separately keeps its hot work hazards. */
[['Torch the steel curb near gasoline storage', 'Check the torch and torch the steel curb near gasoline storage'],
 ['Torch the steel curb near gasoline storage', 'Check the torch, then torch the steel curb near gasoline storage'],
 ['Cut steel with an abrasive saw near gasoline storage', 'Cold cut brackets with a band saw then cut steel with an abrasive saw near gasoline storage'],
 ['Cut steel with an abrasive saw near gasoline storage', 'Cold cut brackets with a band saw and cut steel with an abrasive saw near gasoline storage']].forEach(([alone, mixed], i) => {
  const pos = run(alone), mix = run(mixed);
  ['H-HW-001', 'H-HW-043', 'H-HW-004'].forEach(id => {
    check('C75-1.' + (i + 1) + ' ' + id + ' in "' + alone + '"', pos.ids.includes(id), pos.ids.join(','));
    check('C75-1.' + (i + 1) + ' ' + id + ' kept in "' + mixed + '"', mix.ids.includes(id), mix.ids.join(','));
  });
  ['Obtain and review the required hot work permit', 'Identify flammable gas, vapor and fuel sources'].forEach(c => {
    check('C75-1.' + (i + 1) + ' control "' + c + '" in "' + alone + '"', has(pos.ctl, c));
    check('C75-1.' + (i + 1) + ' control "' + c + '" kept in "' + mixed + '"', has(mix.ctl, c));
  });
});
['Cold cut brackets with a band saw', 'Inspect used torches in the tool room', 'Inspect and pressure test a disconnected torch hose',
 'Inventory unlit torches in the tool room', 'Store the torches in the gang box'].forEach((t, i) =>
  T('C75-2.' + (i + 1) + ' ' + t, t, {noIds: ['H-HW-001', 'H-HW-043']}));
/* C75-3: a "non-" prefix (non-sparking) is part of the word, not a "no" that rules out the work after it */
[['Torch the curb near gasoline storage', 'Cut brackets with non-sparking tools and torch the curb near gasoline storage'],
 ['Torch cut the angle near gasoline storage', 'Cut brackets with non-sparking tools, torch cut the angle near gasoline storage']].forEach(([alone, mixed], i) => {
  const pos = run(alone), mix = run(mixed);
  ['H-HW-001', 'H-HW-043', 'H-HW-004'].forEach(id => check('C75-3.' + (i + 1) + ' ' + id + ' kept in "' + mixed + '"', pos.ids.includes(id) && mix.ids.includes(id), mix.ids.join(',')));
});
/* C76: Architect review of 1a50906. Finding 1: torch use read from the action ("and torch steel"), not from an article after
   it; equipment-only wording stays negative. Finding 2: the separate abrasive part has to cut. Also equipment-only "hot
   work kit" handling. */
(function(){
  const pos = run('Torch steel near gasoline storage'), mix = run('Check the torch and torch steel near gasoline storage');
  ['H-HW-001', 'H-HW-043', 'H-HW-004'].forEach(id => {
    check('C76-1 ' + id + ' in "Torch steel near gasoline storage"', pos.ids.includes(id), pos.ids.join(','));
    check('C76-1 ' + id + ' kept in "Check the torch and torch steel near gasoline storage"', mix.ids.includes(id), mix.ids.join(','));
  });
  ['Obtain and review the required hot work permit', 'Identify flammable gas, vapor and fuel sources'].forEach(c =>
    check('C76-1 control "' + c + '" kept when the torch is checked first', has(mix.ctl, c)));
})();
['Inspect torches all morning in the tool room', 'Cold cut brackets with a band saw and inspect the abrasive saw',
 'Inspect the hot work kit in the tool room', 'Inventory the hot work kit', 'Check torch hoses for the crew'].forEach((t, i) =>
  T('C76-2.' + (i + 1) + ' ' + t, t, {noIds: ['H-HW-001', 'H-HW-043', 'H-HW-003'], noCtl: ['Obtain and review the required hot work permit']}));
T('C76-3 cold cut then a real abrasive cut keeps hot work', 'Cold cut brackets with a band saw then cut steel with an abrasive saw near gasoline storage', {ids: ['H-HW-001', 'H-HW-043', 'H-HW-004']});
/* C76-4: Codex review of 0cb6a67: a purpose stated with hot work keeps it hot work */
['Hot work to repair the steel curb near gasoline storage', 'Hot work to replace the damaged stair stringer', 'Torch work to repair the roof flashing'].forEach((t, i) =>
  T('C76-4.' + (i + 1) + ' ' + t, t, {ids: ['H-HW-001', 'H-HW-043'], ctl: ['hot work permit', 'fire watch', 'Remove flammable and combustible materials within 35 feet']}));
/* C77: Architect review of 4b4dc2d. Finding 1: a second item in an equipment list is not an action; a coordinated action
   is. Finding 2: the abrasive-saw action is found from what is done with the saw. */
['Inspect regulators and torches in the tool room', 'Inventory hoses, regulators and torches', 'Cold cut brackets with a band saw and inspect the abrasive cutting saw'].forEach((t, i) =>
  T('C77-1.' + (i + 1) + ' ' + t, t, {noIds: ['H-HW-001', 'H-HW-043', 'H-HW-003'], noCtl: ['Obtain and review the required hot work permit']}));
[['Torch steel near gasoline storage', 'Check the torch and torch steel near gasoline storage'],
 ['Use an abrasive saw to trim steel near gasoline storage', 'Cold cut brackets with a band saw then use an abrasive saw to trim steel near gasoline storage'],
 ['Cut steel with an abrasive saw near gasoline storage', 'Cold cut brackets with a band saw then cut steel with an abrasive saw near gasoline storage']].forEach(([alone, mixed], i) => {
  const pos = run(alone), mix = run(mixed);
  ['H-HW-001', 'H-HW-043', 'H-HW-004'].forEach(id => {
    check('C77-2.' + (i + 1) + ' ' + id + ' in "' + alone + '"', pos.ids.includes(id), pos.ids.join(','));
    check('C77-2.' + (i + 1) + ' ' + id + ' kept in "' + mixed + '"', mix.ids.includes(id), mix.ids.join(','));
  });
  ['Obtain and review the required hot work permit', 'Identify flammable gas, vapor and fuel sources'].forEach(c =>
    check('C77-2.' + (i + 1) + ' control "' + c + '" kept in "' + mixed + '"', has(mix.ctl, c)));
});
T('C77-3 a bare torch step at the start is the action', 'Torch and check the seams', {ids: ['H-HW-001', 'H-HW-043']});

Promise.all(global.__asyncChecks || []).then(() => {
  console.log('SIL next-cycle corrections (A3-U1, P3-U17 to P3-U19)');
  if(fails.length) console.log(fails.join('\n'));
  console.log('PASS ' + pass + ' FAIL ' + fail);
  if(fail) process.exitCode = 1;
});
