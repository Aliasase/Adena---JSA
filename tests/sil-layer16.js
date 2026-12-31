/* The suites of Packages 003 to 016 keep their approved expectations while Package 017 adds to the app. Every call they make goes to the finished app.
   If the finished app gives the answer of v1.5.4 (the layer under Package 017), the suite gets it as it is. If it differs, every difference must be one that
   SIL-PKG-017-RECONCILED.md approves, read from that file here and not from the app:
   - a line may be missing only if §6 takes it off;
   - a line may be new only if it is the one Confirm first power line of Part B, or a line of the approved tables on a step that names one of their jobs,
     or hand-arm vibration on cutting or vibrating concrete (T-1);
   - the old lines keep their order and their notes, and nothing shows twice;
   - old controls still lead the list, in order. More controls come only on a step that names one of the jobs, or on a Part C line that brought none.
   An approved difference is set aside, so the older expectation can be checked. Any other difference fails the suite, and the suite sees the finished app's own answer. */
const fs = require('fs'), path = require('path');
const JOB = /rock ?work|\bfram|\bbuild|partition|soffit|\bstuds?\b|caulk|\bseal|elevator|escalator|insulat|foam|cabinet|scen|facade|them(?:e|ing)|speaker|camera|projector|audio|floor|carpet|vinyl|\bvct\b|\blvt\b|casework|millwork|countertop|cable|wire rope|animat|turntable|\bshow\b|\btil(?:e|ing)|fire[ -]?proof|transformer/i, CUT = /\b(?:cut|cutting|vibrat\w*)\b.*(?:concrete|slab)/i;
const OFF = [[/^Vibration exposure from jackhammer$/, t => !/jack ?hammer|breaker|chip|hoe ?ram/i.test(t)], [/^(Stored pressure and process fluid release during disassembly|Chemical exposure from process fluid residue|Chemical burns from acid or slurry residue|Heat from pump motor and bearings|Ergonomic strain from heavy pump components)$/, t => /concrete pump|pump(?:ing)? concrete|pump truck/i.test(t)],
  [/^(Fall exposure at leading edge and roof perimeter|Heat stress and heat illness|Slips on membrane or wet surface|Unstable or wet substrate)$/, t => /fire[ -]?proof/i.test(t)], [/^(Lightning strike exposure|Reduced visibility from weather|Cold stress and hypothermia|Wind-blown materials and debris|Slippery surfaces from rain or ice|Sun exposure and UV damage)$/, t => /heat exchanger/i.test(t)],
  [/^Glare from reflective panels$/, t => /rack/i.test(t)], [/^Fatigue from prolonged vibration$/, t => /table saw/i.test(t)]];
module.exports = function(E){
  const spec = fs.readFileSync(path.join(__dirname, '..', 'SIL-PKG-017-RECONCILED.md'), 'utf8'), sec = (a, b) => spec.split(a)[1].split(b)[0];
  const lines = t => new Set(t.split('\n').filter(l => /^\| (?:H-|")/.test(l)).map(l => { const c = l.slice(2).split(' | ')[0].trim(), m = c.match(/^(H-[A-Z]+-\d{3})/); return m ? E.SIL_HZ[m[1]].t : c.slice(1, -1); }));
  const A = lines(sec('## 4. Part A', '## 5. ') + sec('gains (T-3)**', '## 7. ')), C = lines(sec('### Part C', '## 6. ')), POWER = new Set(['H-SW-004', 'H-RH-044', 'H-FP-019'].map(i => E.SIL_HZ[i].t)), ANY = new Set([...POWER, E.SIL_HZ['H-DR-003'].t]);
  const now = E.getSuggestions, p17 = E.silP17ConfirmNotes, bad = [], seen = {}; let n = 0, same = 0;
  const off = (x, t) => OFF.some(o => o[0].test(x) && o[1](t)), job = t => JOB.test(t) || CUT.test(t);
  function hazards(text, is, was){ const why = [], own = p17(text), old = E.silP17OldNotes(text), gone = was.filter(x => !is.includes(x)), more = is.filter(x => !was.includes(x));
    gone.forEach(x => { if(!off(x, text)) why.push('lost ' + x); });
    more.forEach(x => { const line = POWER.has(x) && !was.some(w => ANY.has(w)) && more.filter(y => ANY.has(y)).length === 1 && /^Confirm first: only if .*power lines/.test(own[x] || ''); if(!line && !(A.has(x) && job(text)) && !(x === E.SIL_HZ['H-BT-020'].t && CUT.test(text))) why.push('shows ' + x); });
    if(new Set(is).size !== is.length) why.push('shows a line twice');
    const note = x => (x in own ? own[x] : old[x]) || '', warm = x => /heat exchanger/i.test(text) && /^(Heat stress and heat illness|Dehydration from heat exposure)$/.test(x);
    was.forEach(x => { if(is.includes(x) && note(x) !== (old[x] || '') && !warm(x) && !(job(text) && A.has(x) && !note(x))) why.push('changed the note on ' + x); });
    [x => !note(x), x => !!note(x)].forEach(f => { const o = was.filter(x => is.includes(x) && f(x)).join('\n'), i = is.filter(x => was.includes(x) && f(x)).join('\n'); if(o !== i) why.push('changed the order'); });
    return why; }
  function controls(line, t, is, was){ const one = !/\n/.test(line);
    if(!one) return was.filter(x => !is.includes(x)).map(x => 'lost the control ' + x);
    if(!was.length) return is.length && !C.has(line) && !A.has(line) && !ANY.has(line) ? ['brings controls on a line that is not in the package'] : [];
    return was.join('\n') !== is.slice(0, was.length).join('\n') ? ['lost or moved controls'] : is.length > was.length && !job(t || '') ? ['brings more controls'] : []; }
  E.getSuggestions = (kind, text, o) => { const t = (o || {}).task, k = kind + '|' + text + '|' + t; if(seen[k]) return seen[k].slice(); n++;
    const is = now(kind, text, o), was = kind === 'hazard' ? E.silHazards16(text || '') : (text || '').trim() ? E.silControls16(text, t) : []; let out = is;
    if(is.join('\n') === was.join('\n')) same++; else { const why = kind === 'hazard' ? hazards(text, is, was) : controls(text, t, is, was); if(why.length) bad.push((t === undefined || kind === 'hazard' ? text : t + ' > ' + text) + ' :: ' + why.join('; ')); else out = was; }
    seen[k] = out; return out.slice(); };
  E.silP17ConfirmNotes = () => ({});
  process.on('exit', () => { console.log('Package 017 against v1.5.4: ' + n + ' steps and lines, ' + same + ' the same, ' + (n - same - bad.length) + ' approved differences, ' + bad.length + ' not approved'); bad.slice(0, 40).forEach(x => console.log('  ✗ ' + x)); if(bad.length) process.exitCode = 1; });
};
