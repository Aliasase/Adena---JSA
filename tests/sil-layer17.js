/* The suites of Packages 003 to 017 keep their approved expectations while Package 018 changes the app. Every call they make goes to the finished app.
   This file works out what the finished app has to show: the answer of v1.5.5 (the layer under Package 018) plus and minus exactly what SIL-PKG-018-PLAN.md lists for that step.
   The steps, words, lines, notes, controls and take-offs are read from the tables of that file, never from the app's own Package 018 code.
   - The finished app gives the answer of v1.5.5: the suite gets it as it is.
   - It differs, and every line, note, control and place in the list is the one worked out here: a listed difference. It is set aside, so the older expectation can be checked.
   - Anything else is missing, added, moved or worded another way: the suite fails, and it sees the finished app's own answer.
   tests/sil-pkg018.js proves with made-up faults that the check fails when it should. Load this file before sil-layer16.js. */
const fs = require('fs'), path = require('path');
const doc = fs.readFileSync(path.join(__dirname, '..', 'SIL-PKG-018-PLAN.md'), 'utf8');
const sec = (a, b) => { const p = doc.split(a); if(p.length !== 2) throw new Error('section ' + a); return p[1].split(b)[0]; };
const table = (t, n, head) => t.split('\n').filter(l => /^\| /.test(l)).map(l => l.slice(2, -2).split(' | ').map(x => x.trim())).filter(r => r.length === n && r[0] !== head);
const words = x => x === '—' ? [] : x.split(', ');
const ING = {set:'setting',strip:'stripping',run:'running',mop:'mopping',tap:'tapping',fit:'fitting',drill:'drilling',unclog:'unclogging',mud:'mudding',shut:'shutting',trim:'trimming','pressure wash':'pressure washing','power wash':'power washing',tie:'tying','tie in':'tying in','tie down':'tying down'}, ing = v => { if(ING[v]) return ING[v]; const p = v.split(' '); p[0] = ING[p[0]] || (/[^aeiou]e$/.test(p[0]) ? p[0].slice(0, -1) : p[0]) + 'ing'; return p.join(' '); };
const STOP = 'of|in|on|at|near|by|from|to|with|for|inside|under|over|around|and';
const thing = x => { const last = / \(last word\)$/.test(x); x = x.replace(/ \(last word\)$/, ''); const r = x === 'topsoil' ? 'top ?soil' : x === 'fireproofing' ? 'fire[ -]?proofing' : x.replace(/ /g, '[ -]?').replace(/([^aeiou])y$/, '$1(?:y|ies)'); return r + (/[^aeiou]y$/.test(x) ? '' : /(?:x|ss|sh|ch)$/.test(x) ? '(?:es)?' : 's?') + '(?=\\W|$)' + (last ? '(?=\\s*(?:$|[,;&]|(?:and|then|' + AFTER.join('|') + ')\\b))' : ''); };
const AFTER = words(sec('A thing marked "last word" also counts when one of these words follows it: ', '.'));
const TOOLS = words(sec('After these words a machine is the tool and not the thing repaired: ', '.'));
const PLACES = words(sec('A "repair" row with words in its last column needs the thing to be the last word, or to be followed by a place (', ').'));
function matcher(r){ const doing = words(r[1].replace(/ \(first words?\)$/, '')), before = words(r[3]), after = words(r[4]);
  if(r[2] === '—') return new RegExp('(?:^|[,;&]|\\band|\\bthen)\\s*(?:' + doing.map(x => x.replace(/^(\w+ (?:on|in|near|over|from|at|around|under)) (.*?)s?$/, '$1 (?:the |an? )?$2s?')).join('|') + ')(?=\\W|$)' + (r[4] !== '—' ? '(?! (?:' + words(r[4]).join('|') + ')s?\\b)' : ''), 'i');
  return new RegExp('\\b(?:' + doing.concat(doing.map(ing)).join('|') + ')\\s+(?:(?!(?:' + STOP + (before.length ? '|' + before.join('|') : '') + ')\\b)[\\w-]+\\s+){0,3}?(?:' + words(r[2]).map(thing).join('|') + ')' + (after.length && r[1] === 'repair' ? '(?=\\s*(?:$|[,;&]|(?:and|then)\\b|(?:' + TOOLS.join('|') + ')\\b|(?:' + PLACES.filter(x => !TOOLS.includes(x)).join('|') + ')\\b(?![^,;&]*\\b(?:' + after.join('|') + ')s?\\b)))' : after.length ? '(?!\\s(?:' + after.join('|') + ')s?\\b)' : ''), 'i'); }
const ACCESS = ['Words that can stand in front of "access panel": ', 'Places a plain access panel can be in: '].map(a => { const p = doc.split(a); if(p.length !== 2) throw new Error('list ' + a); return p[1].split('.')[0].trim().split(', '); });
/* one word for two things, as §5 says: the word goes with each thing, unless the next part starts a job of its own */
const quoted = (a, b) => { const p = doc.split(a); if(p.length !== 2) throw new Error('list ' + a); return p[1].split(b)[0].trim().split(', '); };
const JOBS = new Set(quoted('Words that start a job of their own: ', '.').flatMap(v => [v, ing(v), v + v.slice(-1) + 'ing'])), PLACE = quoted('Words that start a place or a way: ', '.'), THINGS = quoted('Words that look like a job but name a thing: ', '.');
function split(t){ const out = []; let verb = null; for(const p of t.toLowerCase().split(/[,;&+]|\band\b|\bthen\b/).map(x => x.trim().replace(/\s+/g, ' ')).filter(Boolean)){
  const w = p.split(' '); if(JOBS.has(w[0]) && w.length > 1 && !THINGS.some(x => p.startsWith(x))){ verb = w.slice(1, -1).some(x => PLACE.includes(x)) ? null : ['up', 'out', 'down'].includes(w[1]) && w.length > 2 ? w[0] + ' ' + w[1] : w[0]; out.push(p); } else if(verb && w.length <= 5) out.push(verb + ' ' + p); else { verb = null; out.push(p); } }
  return out.length > 1 ? out : []; }
module.exports = function(E, quiet){
  const H = i => { if(!E.SIL_HZ[i]) throw new Error('no hazard ' + i); return E.SIL_HZ[i].t; }, name = x => { const m = x.match(/^(H-[A-Z]+-\d{3})/); return m ? H(m[1]) : x.replace(/^"|"$/g, ''); };
  const OLD = {}; table(sec('## 8. Controls of the old library', '## 9. '), 2, 'No.').forEach(r => { OLD[r[0]] = r[1]; });
  const ctl = x => x.split('; ').map(c => { const v = OLD[c] || E.SIL_DATA.controls[c]; if(!v) throw new Error('no control ' + c); return v; }), CF = 'Confirm first: ', cf = x => x === 'Definite' ? '' : CF + x;
  const ROWS = {}; sec('## 4. The lines, row by row', '## 5. ').split('**Row ').slice(1).forEach(p => { ROWS[p.split('.')[0]] = table(p, 3, 'Line').filter(r => !/^-+$/.test(r[0])).map(r => ({h: name(r[0]), note: cf(r[1]), c: ctl(r[2])})); });
  const WORK = table(sec('## 5. Steps that count as the same work', '## 6. '), 5, 'Row').filter(r => /^\d+$/.test(r[0])).map(r => ({row: r[0], mend: /\brepair\b/.test(r[1]) && matcher([r[0], 'repair'].concat(r.slice(2))), out: words(r[1]).includes('remove'), rx: matcher(r)})), PLAIN = Object.keys(ROWS).find(k => !WORK.some(w => w.row === k));
  const OWN = {}; table(sec('## 2. New hazards', '## 3. '), 3, 'ID').filter(r => /^H-/.test(r[0])).forEach(r => { OWN[H(r[0])] = ctl(r[2]); });
  const BARE = {}; table(sec('| Old line with no controls in Package 017 | Controls |', '## 8. '), 2, '').filter(r => /^"/.test(r[0])).forEach(r => { BARE[E.silNorm(name(r[0]))] = ctl(r[1]); });
  const TAKE = table(sec('## 6. Lines that come off', '## 7. '), 4, '#').filter(r => /^T-/.test(r[0])).map(r => ({id: r[0], lines: r[2].split('; ').map(name)}));
  /* an older check set blanks out the notes of its own layer. The finished app is always asked with its own note functions in place */
  const NOTES = Object.keys(E).filter(k => /^sil.*Notes\d*$/.test(k) && typeof E[k] === 'function').map(k => [k, E[k]]), real = f => (...a) => { const now = NOTES.map(x => E[x[0]]); NOTES.forEach(x => { E[x[0]] = x[1]; }); try{ return f(...a); } finally{ NOTES.forEach((x, i) => { E[x[0]] = now[i]; }); } };
  const keep = f => { const m = {}; return x => m['$' + x] || (m['$' + x] = f(x)); }, before = keep(real(E.silHazards17)), notes17 = keep(real(E.silP17Notes)), controls17 = real(E.silControls17), parts = real(E.silP15Build), POWER = ['H-SW-004', 'H-RH-044', 'H-FP-019', 'H-DR-003'].map(H), FALL = H('H-BT-017');
  /* the misread word, and the same step without it */
  const pipe = sec('The "repair" rows of §5, except row ', '. "Repair roof"'), MEND = WORK.filter(w => w.mend && w.row !== pipe).map(w => new RegExp(w.mend.source, 'gi')), near = '((?:[\\w-]+\\s+){0,2}?)';
  const swap = (a, b) => t => t.replace(new RegExp(a, 'gi'), b), WORD = {
    'T-1': swap('\\bremov(?:e|ing)\\b', 'handle'),
    'T-2': t => MEND.reduce((x, rx) => x.replace(rx, m => 'patch' + m.replace(/^repair(?:ing)?/i, '')), t),
    'T-3': t => swap('\\b(div(?:e|ing)\\s+(?:[\\w-]+\\s+){0,2}?)cold\\b', '$1')(swap('\\bradiant heat\\b', 'radiant')(swap('\\bstorm(?= ?(?:drain|sewer|pipe|line)s?\\b| ?water\\b)', '')(t))),
    'T-4': swap('\\b(remov(?:e|ing)\\s+)' + near + 'sealants?\\b', '$1$2joint filler'),
    'T-5': swap('\\b(appl(?:y|ying)\\s+)' + near + 'sealants?\\b', '$1$2coating'),
    'T-6': t => swap('\\bsandblast(?:ing)?(?=\\s+(?:[\\w-]+\\s+){0,2}?(?:steel|beams?|columns?)\\b)', 'clean')(swap('\\b(install(?:ing)?\\s+)' + near + 'bench(?:es)?\\b', '$1$2seats')(t)),
    'T-7': swap('\\b(install(?:ing)?\\s+)' + near + 'blocking\\b', '$1$2backing'),
    'T-8': t => t.split(/(\s*(?:[,;&]|\b(?:and|then)\b)\s*)/i).map(p => { const m = p.match(/^(\s*[a-z]+ +)((?:[\w-]+ +)*?)access panels?( +.*)?$/i); if(!m) return p;
      const first = m[2].toLowerCase().replace(/fire rated/g, 'fire-rated').trim().split(/ +/).filter(Boolean), rest = (m[3] || '').trim().toLowerCase().split(/ +/).filter(Boolean); if(first.length > 3 || !first.every(w => ACCESS[0].includes(w))) return p;
      if(rest.length){ if(!['in', 'on', 'at', 'to', 'for'].includes(rest.shift())) return p; if(['the', 'a', 'an'].includes(rest[0])) rest.shift(); if(!rest.length || !ACCESS[1].some(w => rest[0] === w || rest[0] === w + 's')) return p; }
      return p.replace(/access panels?/i, 'access hatch'); }).join(''),
    'T-9': swap('\\b(repair(?:ing)?\\s+)' + near + 'ladders?(?= *(?:$|[,;&]|(?:and|then|on|in|at|near|by)\\b))', '$1$2rack')};
  /* §5: lines that go by what the step says, a step put together on the ground, and the power line by how the piece is moved */
  const PL = '\\b(?:on|at|from|to|near|along|over) (?:(?:the|an?) )?(?:[\\w-]+ )?', SAYS = {height: new RegExp(PL + '(?:(?:roof|rooftop|mezzanine|tower|platform|catwalk|height)s?|(?:second|third|fourth|fifth|upper|top|2nd|3rd|4th|5th) (?:floors?|story|level))\\b'), roof: new RegExp(PL + '(?:roof|rooftop)s?\\b'), opening: /\b(?:opening|hole|shaft|stairwell)s?\b/, rain: /\b(?:rain|rainy|raining|runoff|floods?|flooding|flooded|downpour|thunderstorms?|storms?(?! ?(?:drain|sewer|pipe|line|water)s?\b))\b/, cold: /\bcold\b/, ground: /\b(?:on|at) (?:the )?(?:ground|grade)(?: level)?\b/};
  const WHEN = table(sec('**Lines that go by what the step says.**', '**On the ground.**'), 3, 'Row').filter(r => /^\d+$/.test(r[0])).map(r => ({row: r[0], lines: r[1].split('; ').map(name), says: SAYS[r[2]]})), flat = t => t.toLowerCase().replace(/\s+/g, ' ');
  const WAY = '\\b(?:with|using|by|from|on) (?:(?:the|an?) )?(?:[\\w-]+ ){0,2}?', LIFT = new RegExp(WAY + '(?:(?:crane|boom truck|derrick|hoist|chain fall|sling|hook|choker)s?|rigging)\\b'), FORK = new RegExp(WAY + '(?:forklift|telehandler|lull|fork)s?\\b'), FORKS = new RegExp(WAY + 'forks?\\b'), codes = l => l.map(c => E.SIL_DATA.controls['C-000' + c]);
  function says(id, r, text){ const t = flat(text); if(!r.note) return r; if(WHEN.some(w => w.row === id && w.lines.includes(r.h) && w.says.test(t))) return {h: r.h, note: '', c: r.c}; const lift = LIFT.test(t), fork = !lift && FORK.test(t); if(fork && FORKS.test(t) && r.h === H('H-BT-014')) return null;
    if((lift || fork) && POWER.slice(0, 3).includes(r.h)) return lift ? {h: H('H-RH-044'), note: CF + 'only if it is lifted or hung and overhead power lines are near', c: codes(['476', '477', '478', '479', '480', '516'])} : {h: H('H-SW-004'), note: CF + 'only if overhead power lines are near the work or the route', c: codes(['706', '478', '480'])}; return r; }
  const memo = {};
  function listed(text){ const t = (text || '').trim(); if(memo['$' + t]) return memo['$' + t]; const was = before(t), old = notes17(t);
    let gone = []; TAKE.forEach(o => { const rest = WORD[o.id](t); if(rest === t) return; const still = before(rest); let g = was.filter(h => o.lines.includes(h) && !still.includes(h)); if(o.id === 'T-1' && !g.includes('Unstable structure during phased demo')) g = []; if(o.id === 'T-1' && g.length) gone.whole = true; if(o.id === 'T-1' && /\b(?:lead|asbestos)\b/i.test(t)) g = g.filter(h => h !== 'Lead or asbestos in older structures'); if(o.id === 'T-1' && /\bsilica\b/i.test(t)) g = g.filter(h => h !== 'Silica and dust exposure'); gone.push(...g); });
    const rows = [], two = split(t), pulls = two.filter(x => /^remov/.test(x)); WORK.forEach(w => { if([t].concat(two).some(x => w.rx.test(x)) && !rows.includes(w.row)) rows.push(w.row); }); const out18 = WORK.some(w => w.out && rows.includes(w.row)); if(gone.whole && (!out18 || pulls.some(x => before(x).includes('Unstable structure during phased demo') && !WORK.some(w => w.out && w.rx.test(x))))) rows.push(PLAIN);
    if(!rows.length && gone.length === was.length) gone = [];
    const list = was.filter(h => !gone.includes(h)).map(h => ({h: h, note: old[h] || ''})), fresh = {}, extra = {}; if(!rows.length && !gone.length) return memo['$' + t] = {same: true, list: list, fresh: fresh, extra: extra};
    /* two removals in one step: what one of them shows as a step of its own, without the old list, stays, as it is there */
    const both = []; if(gone.whole){ const p = parts(t); [...new Set(pulls.concat((p ? p.f.jobs : []).map(j => j.raw)))].forEach(x => { const l = before(x), n = notes17(x); if(!l.includes('Unstable structure during phased demo')) gone.forEach(h => { if(l.includes(h)) both.push({h: h, note: n[h] || '', c: controls17(h, x)}); }); }); }
    /* the other words: what another thing in the step brings by itself stays */
    two.forEach(p => gone.forEach(h => { if(before(p).includes(h) && TAKE.some(o => o.id !== 'T-1' && o.lines.includes(h) && WORD[o.id](p) === p)){ const c = controls17(h, p); both.push({h: h, note: notes17(p)[h] || '', c: c.length ? c : bare(h, p)}); } }));
    /* the thing the word was carried to shows all it shows as a step of its own */
    const said = t.toLowerCase().replace(/\s+/g, ' '), carried = []; two.forEach(p => { if(!said.includes(p)) listed(p).list.forEach(r => carried.push({h: r.h, note: r.note, c: controls(r.h, p)})); });
    /* two jobs joined by any word, where the old demolition list came off: each shows all it shows as a step of its own */
    if(gone.whole){ const each = []; let run = []; said.split(/\bprior to\b|[,;&+]/).forEach(z => { z.trim().split(' ').concat('and').forEach(w => { if(['and', 'then', 'to', 'before', 'after', 'while', 'for', 'so'].includes(w)){ if(run.length && !/^(?:we|you|they) can /.test(run.join(' '))) each.push(run.join(' ')); else if(run.length) each.push(run.slice(2).join(' ')); run = []; } else if(w) run.push(w); }); });
      const own = [...new Set(each.filter(x => / /.test(x) && JOBS.has(x.split(' ')[0]) && !THINGS.some(y => x.startsWith(y))))]; if(own.length > 1) own.forEach(p => listed(p).list.forEach(r => carried.push({h: r.h, note: r.note, c: controls(r.h, p)}))); }
    const access = ['H-FP-007', 'H-FP-011', 'H-FP-015'].some(i => list.some(r => r.h === H(i)));
    const job = id => { if(!two.length || id === PLAIN) return t; return two.filter(x => WORK.some(w => w.row === id && w.rx.test(x))).join(', ') || t; };
    [both].concat(rows.map(id => ROWS[id].map(r => says(id, r, job(id))).filter(Boolean)), [carried]).forEach(R => R.forEach(r => { if(access && r.h === FALL && r.note === CF + 'only if you could fall to a lower level') return; const at = list.find(x => x.h === r.h); if(!at && !two.length && POWER.includes(r.h) && POWER.some(p => list.some(x => x.h === p))) return;
      if(at){ if(!r.note) at.note = ''; } else list.push({h: r.h, note: r.note}); const c = fresh[r.h] || extra[r.h] || (at ? extra[r.h] = [] : fresh[r.h] = []); r.c.forEach(x => { if(!c.includes(x)) c.push(x); }); }));
    if(rows.length && !two.length && SAYS.ground.test(flat(t)) && !SAYS.height.test(flat(t))) list.forEach(r => { const k = {'H-BT-017': 'only if you could fall to a lower level', 'H-FP-001': 'only if you work near an open edge', 'H-FP-002': 'only if you work on a roof or near its edge'}; Object.keys(k).forEach(i => { if(!r.note && r.h === H(i)) r.note = CF + k[i]; }); });
    const sorted = list.filter(r => !r.note).concat(list.filter(r => r.note)), at = sorted.findIndex(r => r.note && fresh[r.h] && POWER.includes(r.h)); if(at >= 0){ const line = sorted.splice(at, 1)[0]; sorted.splice(Math.min(sorted.filter(r => !r.note).length, 9), 0, line); }
    return memo['$' + t] = {list: sorted, fresh: fresh, extra: extra}; }
  const uniq = l => { const seen = {}; return l.filter(x => { const k = E.silNorm(x); return k && !seen[k] && (seen[k] = true); }); };
  const gains = x => (x || '').split('\n').some(l => bare(l, '').length), bare = (l, t) => { const c = E.SIL_P17_EMPTY_BY[E.silNorm(l)]; return c ? E.silP17Ctl(E.silP17Val(c, (t || '').trim())) : BARE[E.silNorm(l)] || []; };
  /* the controls of one line, or null when Package 018 adds nothing to it */
  function one(l, t){ const a = listed(t), h = Object.keys(a.fresh).concat(Object.keys(a.extra)).find(x => E.silNorm(x) === E.silNorm(l)); if(h && a.fresh[h]) return a.fresh[h]; const mine = Object.keys(OWN).find(x => E.silNorm(x) === E.silNorm(l)); if(mine) return OWN[mine]; const was = controls17(l, t); if(h) return uniq(was.concat(a.extra[h]));
    return !was.length && bare(l, t).length && a.list.some(r => E.silNorm(r.h) === E.silNorm(l)) ? bare(l, t) : null; }
  function controls(text, t){ const out = []; let run = []; const flush = () => { if(run.length) out.push(...controls17(run.join('\n'), t)); run = []; }; (text || '').split('\n').forEach(l => { if(!E.silNorm(l)) return; const c = one(l, t); if(c){ flush(); out.push(...c); } else run.push(l); }); flush(); return uniq(out); }
  const now = real(E.getSuggestions), p18 = real(E.silP18ConfirmNotes), bad = [], seen = {}; let n = 0, equal = 0;
  const diff = (is, want, what) => { const lost = want.filter(x => !is.includes(x)), more = is.filter(x => !want.includes(x)), why = lost.map(x => 'lost ' + what + ' ' + x).concat(more.map(x => 'shows ' + what + ' ' + x + ', not listed')); if(!why.length && is.join('\n') !== want.join('\n')) why.push('shows its ' + what + 's in another order or twice'); return why; };
  function verdict(kind, text, t, is){ if(kind !== 'hazard') return diff(is, controls(text, t), 'control'); const a = listed(text), own = p18(text), old = notes17(text || ''), why = diff(is, a.list.map(r => r.h), 'line'); a.list.forEach(r => { const has = (r.h in own ? own[r.h] : old[r.h]) || ''; if(is.includes(r.h) && has !== r.note) why.push('note on ' + r.h + ' is "' + has + '", listed "' + r.note + '"'); }); return why; }
  E.getSuggestions = (kind, text, o) => { const t = (o || {}).task, k = kind + '|' + text + '|' + t; if(seen[k]) return seen[k].slice(); n++;
    const is = now(kind, text, o), was = kind === 'hazard' ? before(text || '') : (text || '').trim() ? controls17(text, t) : [], own = kind === 'hazard' ? p18(text) : {}, old = kind === 'hazard' ? notes17(text || '') : {}; let out = is;
    /* the finished app is held to the list on every call, also where it still gives the old answer */
    const same = is.join('\n') === was.join('\n') && Object.keys(own).every(h => (own[h] || '') === (old[h] || '')), none = listed(kind === 'hazard' ? text : t).same && !Object.keys(OWN).some(h => (text || '').includes(h)) && !(kind === 'control' && gains(text));
    const why = same && none ? [] : verdict(kind, text, t, is); if(why.length) bad.push((t === undefined || kind === 'hazard' ? text : t + ' > ' + text) + ' :: ' + why.join('; ')); else { if(same) equal++; out = was; }
    seen[k] = out; return out.slice(); };
  E.silP18ConfirmNotes = () => ({});
  const plain = x => x.replace(/ \((?:first|last) words?\)$/, ''), steps = () => [...new Set([].concat(...table(sec('## 5. Steps that count as the same work', '## 6. '), 5, 'Row').filter(r => /^\d+$/.test(r[0])).map(r => r[2] === '—' ? words(r[1]).map(plain) : [].concat(...words(r[1]).map(d => words(r[2]).map(x => plain(d) + ' ' + plain(x)))))).map(x => x[0].toUpperCase() + x.slice(1)))];
  const api = {steps: steps, bad: bad, listed: listed, controls: controls, verdict: verdict, ROWS: ROWS, TAKE: TAKE, stats: () => ({n: n, equal: equal})}; if(quiet) return api;
  process.on('exit', () => { console.log('Package 018 against v1.5.5: ' + n + ' steps and lines, ' + equal + ' the same, ' + (n - equal - bad.length) + ' listed differences, ' + bad.length + ' not listed'); bad.slice(0, 40).forEach(x => console.log('  ✗ ' + x)); if(bad.length) process.exitCode = 1; });
  return api;
};
