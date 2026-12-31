/* Package 017 adds lines and controls on plain steps. The suites of Packages 003 to 016 check the approved layer under it (v1.5.4), so their expectations stay as approved.
   While they run, this file compares that layer with the finished app on every step and line they use: a line may be missing only if SIL-PKG-017-RECONCILED.md §6 takes it off,
   and controls that were there must be the same, in the same order. One difference fails the suite. */
const OFF = [[/^Vibration exposure from jackhammer$/, /./], [/^(Stored pressure and process fluid release during disassembly|Chemical exposure from process fluid residue|Chemical burns from acid or slurry residue|Heat from pump motor and bearings|Ergonomic strain from heavy pump components)$/, /pump/i],
  [/^(Fall exposure at leading edge and roof perimeter|Heat stress and heat illness|Slips on membrane or wet surface|Unstable or wet substrate)$/, /fire[ -]?proof/i], [/^(Lightning strike exposure|Reduced visibility from weather|Cold stress and hypothermia|Wind-blown materials and debris|Slippery surfaces from rain or ice|Sun exposure and UV damage)$/, /heat exchanger/i],
  [/^Glare from reflective panels$/, /rack/i], [/^Fatigue from prolonged vibration$/, /table saw/i]];
module.exports = function(E){
  if(!E.silHazards16) return;
  const now = E.getSuggestions, bad = [], seen = {}; let n = 0;
  const jack = t => /jack ?hammer|breaker|chip|hoe ?ram/i.test(t), off = (x, t) => OFF.some(o => o[0].test(x) && o[1].test(t)) && !(/jackhammer/.test(x) && jack(t));
  E.getSuggestions = (kind, text, o) => {
    const t = (o || {}).task, k = kind + '|' + text + '|' + t; let was;
    if(kind === 'hazard') was = E.silHazards16(text || ''); else was = (text || '').trim() ? E.silControls16(text, t) : [];
    if(!seen[k]){ seen[k] = 1; n++; const is = now(kind, text, o);
      if(kind === 'hazard') was.forEach(x => { if(!is.includes(x) && !off(x, text)) bad.push(text + ' lost ' + x); });
      else if(was.length && !/\n/.test(text) ? was.join('\n') !== is.join('\n') : was.some(x => !is.includes(x))) bad.push(text + ' for ' + t + ' lost controls'); }
    return was; };
  E.silP17ConfirmNotes = () => ({});
  process.on('exit', () => { console.log('Package 017 against v1.5.4: ' + n + ' steps and lines compared, ' + bad.length + ' differences'); bad.slice(0, 40).forEach(x => console.log('  ✗ ' + x)); if(bad.length) process.exitCode = 1; });
};
