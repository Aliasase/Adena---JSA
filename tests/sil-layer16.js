/* The suites of Packages 003 to 016 keep their approved expectations while Package 017 adds to the app. Every call they make goes to the finished app.
   This file works out what the finished app has to show: the answer of v1.5.4 (the layer under Package 017) plus exactly what SIL-PKG-017-RECONCILED.md approves
   for that step. The steps, lines, notes, controls and the words that count as the same work are read from the tables of that file, never from the app's own Package 017 code.
   - The finished app gives the answer of v1.5.4: the suite gets it as it is.
   - It differs, and every line, note, control and place in the list is the one worked out here: an approved difference. It is set aside, so the older expectation can be checked.
   - Anything else is missing, added, moved or worded another way: the suite fails, and it sees the finished app's own answer. Several lines picked together are held to the same rule.
   tests/sil-pkg017.js proves with made-up faults that the check fails when it should. */
const fs = require('fs'), path = require('path');
const doc = fs.readFileSync(path.join(__dirname, '..', 'SIL-PKG-017-RECONCILED.md'), 'utf8');
const sec = (a, b) => { const p = doc.split(a); if(p.length !== 2) throw new Error('section ' + a); return p[1].split(b)[0]; };
const table = (t, n) => t.split('\n').filter(l => /^\| /.test(l)).map(l => l.slice(2, -2).split(' | ').map(x => x.trim())).filter(r => r.length === n);
const words = x => x === '—' ? [] : x.replace(/ \((?!first|last)[^)]*\)/g, '').split(', ');

/* ---------- the words that count as the same work ---------- */
const ING = {set: 'setting', cut: 'cutting', run: 'running', program: 'programming', dig: 'digging', rig: 'rigging', chip: 'chipping', flag: 'flagging'};
const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[ -]/g, '[ -]?');
const ing = w => ING[w] || (/[^aeiou]e$/.test(w) ? w.slice(0, -1) : w) + 'ing';
const verb = v => { const p = v.split(' '), i = /^(?:saw|hand|core|spray|brush)$/.test(p[0]) && p.length > 1 ? 1 : 0, q = p.slice(); q[i] = ing(q[i]); return '(?:' + esc(v) + '|' + esc(q.join(' ')) + ')'; };
const thing = x => { const last = / \(last word\)$/.test(x); x = x.replace(/ \(last word\)$/, ''); return esc(x) + (/(?:x|ss|ch)$/.test(x) ? '(?:es)?' : /s$/.test(x) ? '' : 's?') + '(?=\\W|$)' + (last ? '(?=\\s*(?:$|[,;&]|and\\b|then\\b))' : ''); };
const SCAF = '(?:from |on |off )?(?:an? |the )?(?:(?:extension|portable|step|straight|a-frame|fiberglass) )?', re = x => new RegExp(x, 'i'), STOP = 'of|in|on|at|near|by|from|to|with|for|inside|under|over|around|and', START = '(?:^|[,;&]|\\band|\\bthen)\\s*', SPECIAL = {
  'pour concrete with a pump': /\bpour(?:ing)?\b.*\bwith\b.*\bpump\b/i, 'place concrete with a pump': /\bplac(?:e|ing)\b.*\bwith\b.*\bpump\b/i, 'cut with a saw': /\bcut(?:ting)?\b.*\bwith\b.*\bsaw\b/i,
  'work near traffic': /\bwork(?:ing)? near (?:[\w-]+ )?traffic\b/i, 'work in traffic': /\bwork(?:ing)? in (?:[\w-]+ )?traffic\b/i, 'work next to traffic': /\bwork(?:ing)? next to (?:[\w-]+ )?traffic\b/i, 'work beside traffic': /\bwork(?:ing)? beside (?:[\w-]+ )?traffic\b/i,
  'climb ladder': re('\\bclimb(?:ing)? ' + SCAF + 'ladders?\\b'), 'set up ladder': re('\\bset(?:ting)? up ' + SCAF + 'ladders?\\b'), 'move ladder': re('\\bmov(?:e|ing) ' + SCAF + 'ladders?\\b'), 'use ladder': re('\\bus(?:e|ing) ' + SCAF + 'ladders?\\b'), 'work from ladder': re('\\bwork(?:ing)? ' + SCAF + 'ladders?\\b'),
  'work from scaffold': re('\\bwork(?:ing)? (?:from|on|off) (?:an? |the )?(?:[\\w-]+ )?scaffold(?:s|ing)?\\b'), 'move scaffold': re('\\bmov(?:e|ing) (?:[\\w-]+ )?scaffold(?:s|ing)?\\b'), 'paint building exterior': /\bpaint(?:ing)? (?:the )?building exterior\b/i, 'paint exterior walls': /\bpaint(?:ing)? (?:the )?exterior walls?\b/i, 'tarp load': /\btarp(?:ing)? (?:the )?loads?\b/i,
  'load or unload a truck': re('\\b(?:un|off)?load(?:ing)? (?:[\\w-]+ ){0,2}?(?:trucks?|trailers?|flatbeds?|pipe)\\b'), 'load out debris': /\bload(?:ing)? out\b.*\bdebris\b/i, 'demo building': /\bdemo(?:lish|lition)?\w* (?:of )?(?:the )?building\b/i, 'demo structure': /\bdemo(?:lish|lition)?\w* (?:of )?(?:the )?structure\b/i,
  'work on dragline': /\bwork(?:ing)? on (?:the )?dragline\b/i, 'work in heat': /\bwork(?:ing)? in (?:the )?heat\b/i, 'work in cold': /\bwork(?:ing)? in (?:the )?cold\b/i, 'work in rain': /\bwork(?:ing)? in (?:the )?rain\b/i};
function matcher(doing, to, not, start){
  const first = / \(first word\)$/.test(doing), alone = words(doing.replace(/ \(first word\)$/, '')), begin = start || first ? START : '\\b', no = words(not);
  if(to === '—') return alone.map(a => SPECIAL[a] || new RegExp(begin + '(?:' + verb(a) + '|' + thing(a) + ')(?=\\W|$)', 'i'));
  const things = words(to).sort((a, b) => b.length - a.length).map(thing).join('|'), bar = no.length ? '|' + no.map(esc).join('|') : '';
  return [new RegExp(begin + '(?:' + alone.map(verb).join('|') + ')\\s+(?:(?!(?:' + STOP + bar + ')\\b)[\\w-]+\\s+){0,3}?(?=(' + things + '))\\1' + (no.length ? '(?!\\s+(?:' + no.map(esc).join('|') + ')s?\\b)' : ''), 'i')]; }
const any = (list, t) => list.some(r => r.test(t));

/* ---------- the power line of Part B ---------- */
const MACHINE = '(?:mini[ -]|track |wheel |front[ -]end |skid steer |compact |motor |smooth drum |vibratory )?(?:excavator|track ?hoe|back ?hoe|loader|skid ?steer|bobcat|fork ?lift|fork truck|hoe ?ram|dozer|bulldozer|grader|roller|telehandler|lull)s?', ART = '(?:the |a |an )?';
const B = {
  service: re('^\\s*(?:pre-?|daily )?(?:park|refuel|fuel|charge|inspect|check|grease|lubricate|lube|repair|service|maintain|wash|clean|change|replace|lock ?out|troubleshoot|warm)'), hand: /\bhand[- ]dig|\bby hand\b/i, crane: /\b(?:cranes?|boom trucks?)\b/i,
  jib: t => /\b(?:fork ?lift|telehandler)\b/i.test(t) && /\b(?:hook|jib|winch)\b/i.test(t), forks: re('\\b(?:with|using|by|use|operate|run|on|and) ' + ART + '(?:fork ?lift|fork truck|telehandler|lull|(?:pallet )?fork)s?\\b'),
  machine: re('\\b(?:with|using|by|use|operate|run|and) ' + ART + MACHINE + '\\b'), drive: re('\\b(?:operat|us|run|runn|driv)(?:e|ing)? ' + ART + MACHINE + '\\b|^\\s*(?:operat|run|runn)(?:e|ing)? (?:the )?(?:heavy |mobile )?equipment\\s*$')};
module.exports = function(E, quiet){
  /* The tables, with the app's own words for each ID */
  const name = x => { const m = x.match(/^(H-[A-Z]+-\d{3})/); return m ? E.SIL_HZ[m[1]].t : x.replace(/^"|"$/g, ''); }, ctl = x => x.split('; ').map(c => c[0] === '"' ? c.slice(1, -1) : E.SIL_DATA.controls[c]), cf = x => x === 'Definite' ? '' : 'Confirm first: ' + x;
  const H = i => E.SIL_HZ[i].t, C = s => s.split(' ').map(c => E.SIL_DATA.controls['C-000' + c]), POWER = ['H-SW-004', 'H-RH-044', 'H-FP-019', 'H-DR-003'].map(H);
  const lines3 = t => table(t, 3).filter(r => r[0] !== 'Line' && r[0] !== '---').map(r => ({h: name(r[0]), note: cf(r[1]), c: ctl(r[2])}));
  const partA = sec('## 4. Part A', '### Steps that count as the same work'), ROWS = {}; partA.split('**Row ').slice(1).forEach(p => { ROWS[p.split('.')[0]] = lines3(p).filter(r => !POWER.includes(r.h)); });
  ROWS['T-3'] = lines3(sec('gains (T-3)**', '## 7. ')); ROWS['T-1'] = [{h: H('H-BT-020'), note: '', c: C('020 050 051 381')}];
  const same = sec('### Steps that count as the same work', 'Some controls follow a word in the step.'), WORK = table(same, 4).filter(r => !/^(?:Row|---)$/.test(r[0])).map(r => ({row: r[0], rx: matcher(r[1], r[2], r[3])})), ORDER = [...new Set(WORK.map(w => w.row))];
  const when = x => re('\\b(?:' + words(x.replace(/ \(.*$/, '')).map(w => esc(w)).join('|') + ')'), SAYS = table(sec('Some controls follow a word in the step. This list then replaces the one in the row:', '## 5. '), 4).filter(r => !/^(?:Row|---)$/.test(r[0])).map(r => ({rows: r[0].split(', '), h: name(r[1]), rx: when(r[2]), c: ctl(r[3])}));
  const partC = sec('### Part C', '## 6. '), TABC = table(partC.split('**Which steps Part C covers.**')[0], 3).filter(r => !/^(?:Line|---)$/.test(r[0]) && !/^Comes off/.test(r[1])).map(r => ({h: name(r[0].replace(/^H-[A-Z]+-\d{3} /, '')), c: ctl(r[1]), steps: r[2].split('; ')}));
  const covers = partC.split('**Which steps Part C covers.**')[1], WORKC = table(covers, 4).filter(r => !/^(?:Work|---)$/.test(r[0])).map(r => ({w: r[0], rx: matcher(r[1], r[2], r[3], true)})), LINEC = {}, SAYC = [];
  table(covers, 2).filter(r => !/^(?:Line|---)$/.test(r[0])).forEach(r => r[0].split('; ').forEach(h => { LINEC[name(h)] = words(r[1]); }));
  table(covers, 3).filter(r => !/^(?:Line|---)$/.test(r[0])).forEach(r => r[0].split('; ').forEach(h => { const none = /^no /.test(r[1]), pump = /not with a concrete pump/.test(r[1]), rx = when(r[1].replace(/^no /, '').replace(' or ', ', ')); SAYC.push({h: name(h), on: t => none ? !rx.test(t) : rx.test(t) && !(pump && works(t).includes('concrete pump')), c: ctl(r[2])}); }));
  const works = t => [...new Set(WORKC.filter(w => any(w.rx, t)).map(w => w.w))];
  const keep = f => { const m = {}; return x => m['$' + x] || (m['$' + x] = f(x)); }, before = keep(E.silHazards16), notes16 = keep(E.silP17OldNotes), controls16 = E.silControls16, reads = (t, h) => before(t).includes(h);

  /* ---------- the take-offs of §6: the line goes only if v1.5.4 doesn't read it from the rest of the step ---------- */
  const TAKE = table(sec('## 6. Take-offs', '**What "Install'), 4).filter(r => /^T-/.test(r[0])).map(r => ({id: r[0], lines: r[1].split('; ').map(name)})), PUMP = /\bconcrete pump(?:s|ing)?\b|\bpump(?:ing)?\s+(?:(?:the|new)\s+)?(?:concrete|slabs?|footings?)\b|\b(?:pump truck|boom pump|line pump)\b|\b(?:concrete|slabs?|footings?|walls?) with (?:a |the )?pump\b/gi;
  const has = (rx, t) => new RegExp(rx.source, 'i').test(t), GOES = {
    'T-1': t => !/remov|jack ?hammer|breaker|break|chip|hoe ?ram|hammer|rivet|demo|bust|scarif|scabbl|chisel|pneumatic|needle|\bscal(?:e|ing)\b|\bsand(?:ing)?\b|polish|\brout(?:e|er|ing)?\b|\bmill(?:ing)?\b|\bchas(?:e|ing)\b|notch|\bplan(?:e|er|ing)\b|\btamp|groov|power|blast/i.test(t),
    'T-2': (t, h) => has(PUMP, t) && !/\b(?:repair|rebuild|replace|service|maintain|overhaul|troubleshoot|disassemble|tear ?down)/i.test(t) && !reads(t.replace(PUMP, 'concrete'), h),
    'T-3': (t, h) => /fire[ -]?proofing/i.test(t) && !/\broof/i.test(t) && !reads(t.replace(/fire[ -]?proofing/gi, 'material'), h), 'T-4': (t, h) => /heat exchanger/i.test(t) && !/\b(?:sun|sunlight|sunny|outdoors?|outside|wind|winds|windy|snow|ice|icy|cold|freezing|winter|storms?|stormy|lightning|fog|foggy|weather|rain|rainy|uv)\b/i.test(t) && !reads(t.replace(/heat (?=exchanger)/gi, ''), h),
    'T-5': (t, h) => /\brack(?:ing|s)?\b/i.test(t) && !/panel|module|solar/i.test(t) && !reads(t.replace(/\brack(?:ing|s)?\b/gi, 'shelf'), h), 'T-6': (t, h) => /\btable saw/i.test(t) && !reads(t.replace(/\btable saws?\b/gi, 'table'), h)};
  const HEAT = [H('H-HW-021'), 'Dehydration from heat exposure'], HOT = 'Confirm first: only if the area or the equipment is hot', saysHot = t => /\bheat\b(?! exchangers?\b)|\bhot\b(?! (?:work|tap))|\bhigh temp|\bsummer\b|\bheat ?wave\b/i.test(t);

  /* ---------- Part B, one job at a time ---------- */
  const WORKB = table(sec('**Which steps Part B covers.**', 'How the step is done then decides the line.'), 4).filter(r => !/^(?:Kind|---)$/.test(r[0])).map(r => ({k: r[0], rx: [].concat(...(r[2] === '—' ? words(r[1]) : [r[1]]).map(d => matcher(d, r[2], r[3])))}));
  const HOW = table(sec('How the step is done then decides the line.', '### Part C'), 3).filter(r => !/^(?:The step says|---)$/.test(r[0])).map(r => ({h: name(r[1]), c: ctl(r[2].split(', and ')[0])})), LINES = 'Confirm first: only if overhead power lines are near the work or the route', HUNG = 'Confirm first: only if it is lifted or hung and overhead power lines are near';
  const kind = (k, t) => WORKB.some(w => w.k === k && any(w.rx, t)), RIG = /\b(?:slings?|chains?|chokers?|shackles?|spreader|lifting (?:eyes?|beams?|lugs?)|suspended|hanging|hung)\b/i, BED = /\brais\w+\b.*\b(?:bed|trailer|truck)\b|\b(?:bed|trailer) (?:up|raised)\b|\b(?:tarp(?:ing)?|tarper) (?:machine|system|rack|arm)\b|\b(?:automatic|mechanical|powered)\b/i;
  const BUCKET = /\b(?:set|lift|lower|hoist|unload|install|plac)(?:e|t?ing)?\s+(?:[\w-]+\s+){1,4}?(?:with|using|by)\s+(?:the |a |an )?(?:mini |track )?(?:excavator|track ?hoe|back ?hoe)s?\b/i;
  const RIGWAY = /\b(?:with|using|by|and|on|from) (?:[\w-]+ ){0,2}?(?:slings?|chains?(?![ -]?(?:saws?|link))|chokers?|shackles?|rigging|spreaders?|lifting (?:eyes?|beams?|lugs?))\b/i;
  const STRAPS = /\b(?:with|using|by|and)\s+(?:[\w-]+\s+){0,2}?(?:straps?|wire ropes?|chain ?falls?|eye ?bolts?|tag ?lines?|hooks?|jibs?|winch(?:es)?)\b/i;
  function how(t){ const says = {crane: B.crane.test(t), jib: B.jib(t), bucket: BUCKET.test(t), forks: B.forks.test(t), way: RIGWAY.test(t)}, m = says.forks || B.machine.test(t); if(m && STRAPS.test(t) && !/\btarp/i.test(t)) says.way = true; const rig = says.way || m && RIG.test(t), ladder = /\bladder/i.test(t) ? '584' : '', pick = (i, add, note) => ({h: HOW[i].h, c: HOW[i].c.concat(add ? C(add.trim()) : []), note: note || LINES});
    const long = kind('long', t), lift = kind('lift', t), trafo = /\b(?:mov|relocat)(?:e|ing) (?:[\w-]+ ){0,3}?transformers?\b/i.test(t), end = long ? ' 585 ' + ladder : '', truck = m && !says.crane ? '706' : '';
    if(!long && (B.service.test(t) || B.hand.test(t))) return null;
    if((long || lift || trafo) && says.crane || says.jib) return pick(0, truck + end); if(says.bucket) return pick(1, end); if((long || lift) && rig && m || m && says.way) return pick(2, end); if((long || lift || trafo) && says.way) return pick(3, end);
    if(long) return /\btarp/i.test(t) && (m || BED.test(t)) ? pick(6) : pick(m ? 7 : 8, ladder);
    if(lift) return says.forks ? pick(4) : pick(5, truck, HUNG);
    return kind('ground', t) || m || trafo || B.drive.test(t) ? pick(9, B.drive.test(t) ? '530' : '') : null; }
  /* a piece made only of gear words is part of the job before it */
  const GEAR = /^(?:the|an?|two|nylon|synthetic|web|wire|rope|polyester|lifting|rigging|spreaders?|slings?|chains?|chainfalls?|falls?|ropes?|bolts?|eyebolts?|eye|chokers?|shackles?|straps?|bars?|eyes?|beams?|lugs?|hooks?|jibs?|winch(?:es)?|tag|(?:tag)?lines?|cranes?|forks|telehandlers?|lulls?)$/i, gear = p => p.split(/\s+/).every(w => GEAR.test(w)) || re('^' + ART + MACHINE + '$').test(p);
  const jobs = t => t.trim().split(/\s*(?:[,;&]|\band then\b|\band\b|\bthen\b)\s*/i).reduce((l, p) => { if(l.length && gear(p)) l[l.length - 1] += ' and ' + p; else l.push(p); return l; }, []);
  function power(t){ const got = jobs(t).map(how).filter(Boolean), first = ['H-RH-044', 'H-SW-004', 'H-FP-019'].map(H); if(got.length < 2) return got[0] || how(t);
    got.sort((a, b) => first.indexOf(a.h) - first.indexOf(b.h)); return {h: got[0].h, note: LINES, c: [...new Set([].concat(...got.map(g => g.c)))]}; }

  /* ---------- what the finished app has to show for a step ---------- */
  const memo = {};
  function approved(text){ const t = (text || '').trim(); if(memo['$' + t]) return memo['$' + t]; const was = before(t), old = notes16(t); let rows = ORDER.filter(r => WORK.some(w => w.row === r && any(w.rx, t)));
    [['1', '1b'], ['10b', '10'], ['16b', '16']].forEach(p => { if(rows.includes(p[0])) rows = rows.filter(r => r !== p[1]); });
    if(rows.includes('10') && /\b(?:hang|mount)/i.test(t)) rows = rows.map(r => r === '10' ? '10b' : r); if(rows.includes('1b') && /carv|shap|sculpt/i.test(t)) rows = rows.map(r => r === '1b' ? '1' : r);
    const adds = [].concat(...rows.map(id => ROWS[id].map(r => { const s = SAYS.find(x => x.h === r.h && x.rows.includes(id) && x.rx.test(t)); return {h: r.h, note: r.note, c: s ? s.c : r.c}; })));
    const out = [], extra = {}, fresh = {}; was.forEach(h => { if(TAKE.some(o => o.lines.includes(h) && GOES[o.id](t, h)) && !adds.some(a => a.h === h)) return; const warm = /heat exchanger/i.test(t) && HEAT.includes(h) && !old[h] && !saysHot(t); out.push({h: h, note: warm ? HOT : old[h] || ''}); });
    const access = ['H-FP-007', 'H-FP-011', 'H-FP-015'].some(i => was.includes(H(i)));
    const put = a => { if(access && a.h === H('H-BT-017')) return; const at = out.find(r => r.h === a.h), list = fresh[a.h] || extra[a.h] || (at ? extra[a.h] = [] : fresh[a.h] = []); a.c.forEach(c => { if(!list.includes(c)) list.push(c); }); if(!at) out.push({h: a.h, note: a.note}); else if(!a.note) at.note = ''; };
    adds.forEach(put); if(/\b(?:mov|relocat)(?:e|ing)\s+(?:(?!(?:of|in|on|at|near|by|from|to|with|for|inside|under|over|around|and)\b)[\w-]+\s+){0,3}?transformers?\b/i.test(t)) ROWS['17'].forEach(put);
    let list = out.filter(r => !r.note).concat(out.filter(r => r.note)); const pw = was.some(h => POWER.includes(h)) ? null : power(t);
    if(pw){ const sure = list.filter(r => !r.note).length; list.splice(Math.min(sure, 9), 0, {h: pw.h, note: pw.note}); fresh[pw.h] = pw.c; }
    if(!pw && !adds.length && !Object.keys(fresh).length && list.length === was.length && list.every(r => r.note === (old[r.h] || ''))) list = was.map(h => ({h: h, note: old[h] || ''}));
    return memo['$' + t] = {list: list, fresh: fresh, extra: extra}; }
  function scopedC(h, t){ const w = LINEC[h]; if(!w) return null; const mine = works(t).filter(x => w.includes(x)); if(!mine.length || !approved(t).list.some(r => r.h === h)) return null; const s = SAYC.find(x => x.h === h && x.on(t)); if(s) return s.c;
    const all = TABC.filter(r => r.h === h), hit = all.filter(r => mine.some(y => (all.find(q => q.steps.some(x => works(x).includes(y))) || all[all.length - 1]) === r)); return hit.length ? uniq([].concat(...hit.map(r => r.c))) : null; }
  const uniq = list => { const seen = {}; return list.filter(x => { const k = E.silNorm(x); return k && !seen[k] && (seen[k] = true); }); }, OWN = {[H('H-EL-001')]: C('765 732 734 733 469'), [H('H-SH-001')]: C('764')};
  /* the controls of one line, or null when Package 017 adds nothing to it */
  function one(line, t){ const a = approved(t), h = Object.keys(a.fresh).concat(Object.keys(a.extra), Object.keys(LINEC), Object.keys(OWN)).find(x => E.silNorm(x) === E.silNorm(line)); if(!h) return null;
    if(a.fresh[h]) return a.fresh[h]; const was = controls16(line, t); if(a.extra[h]) return uniq(was.concat(a.extra[h])); if(OWN[h]) return OWN[h]; return was.length ? null : scopedC(h, t); }
  function controls(text, t){ const out = []; let run = []; const flush = () => { if(run.length) out.push(...controls16(run.join('\n'), t)); run = []; }; (text || '').split('\n').forEach(l => { if(!E.silNorm(l)) return; const c = one(l, t || ''); if(c){ flush(); out.push(...c); } else run.push(l); }); flush(); return uniq(out); }

  /* ---------- the check ---------- */
  const now = E.getSuggestions, p17 = E.silP17ConfirmNotes, bad = [], seen = {}; let n = 0, equal = 0;
  const diff = (is, want, what) => { const lost = want.filter(x => !is.includes(x)), more = is.filter(x => !want.includes(x)), why = lost.map(x => 'lost ' + what + ' ' + x).concat(more.map(x => 'shows ' + what + ' ' + x + ', not approved')); if(!why.length && is.join('\n') !== want.join('\n')) why.push('shows its ' + what + 's in another order or twice'); return why; };
  function verdict(kind, text, t, is){ if(kind !== 'hazard') return diff(is, controls(text, t), 'control'); const a = approved(text), own = p17(text), old = notes16(text), why = diff(is, a.list.map(r => r.h), 'line'); a.list.forEach(r => { const has = (r.h in own ? own[r.h] : old[r.h]) || ''; if(is.includes(r.h) && has !== r.note) why.push('note on ' + r.h + ' is "' + has + '", approved "' + r.note + '"'); }); return why; }
  E.getSuggestions = (kind, text, o) => { const t = (o || {}).task, k = kind + '|' + text + '|' + t; if(seen[k]) return seen[k].slice(); n++;
    const is = now(kind, text, o), was = kind === 'hazard' ? before(text || '') : (text || '').trim() ? controls16(text, t) : [], own = kind === 'hazard' ? p17(text) : {}, old = kind === 'hazard' ? notes16(text || '') : {}; let out = is;
    if(is.join('\n') === was.join('\n') && Object.keys(own).every(h => (own[h] || '') === (old[h] || ''))) equal++; else { const why = verdict(kind, text, t, is); if(why.length) bad.push((t === undefined || kind === 'hazard' ? text : t + ' > ' + text) + ' :: ' + why.join('; ')); else out = was; }
    seen[k] = out; return out.slice(); };
  E.silP17ConfirmNotes = () => ({});
  /* every "Do" word with every "To" word of the three lists, as plain steps */
  const plain = x => x.replace(/ \((?:first|last) word\)$/, ''), made = rows => [].concat(...rows.map(r => r[2] === '—' ? words(r[1]).map(plain) : [].concat(...words(r[1]).map(d => words(r[2]).map(x => plain(d) + ' ' + plain(x)))))).map(x => x[0].toUpperCase() + x.slice(1));
  const steps = () => [...new Set(made(table(same, 4).concat(table(sec('**Which steps Part B covers.**', 'How the step is done'), 4), table(covers, 4)).filter(r => !/^(?:Row|Kind|Work|---)$/.test(r[0]))))];
  const api = {steps: steps, bad: bad, approved: approved, controls: controls, verdict: verdict, stats: () => ({n: n, equal: equal})}; if(quiet) return api;
  process.on('exit', () => { console.log('Package 017 against v1.5.4: ' + n + ' steps and lines, ' + equal + ' the same, ' + (n - equal - bad.length) + ' approved differences, ' + bad.length + ' not approved'); bad.slice(0, 40).forEach(x => console.log('  ✗ ' + x)); if(bad.length) process.exitCode = 1; });
  return api;
};
