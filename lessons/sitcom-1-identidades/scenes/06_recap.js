/* Scene 6: Save yourself some marks (3 Theme 1 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const banner = ibspbCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree Theme 1 memory hooks + six high-yield IB examiner traps',
    { w: 720, size: 28, stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const hk1 = ibspbCard(d.fg, '**V-E-N = Subjuntivo  ·  C-O-V = Indicativo** (innegable = certainty!)', { w: 720, size: 19, icon: 'tick', stroke: IBSPB.emerald, boldFill: '#56D69B' });
  const hk2 = ibspbCard(d.fg, '**Voseo 3s:** Drop -r, add -s, accent last, ZERO diphthongs (**ser → sos**)', { w: 720, size: 18.5, icon: 'tick', stroke: IBSPB.sky, boldFill: '#38BDF8' });
  const hk3 = ibspbCard(d.fg, '**[HL] S · N · D:** **Si bien** → **No obstante** → **De ahí que + subjuntivo**', { w: 720, size: 18.5, icon: 'tick', stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · QUE + INFINITIVE & INNEGABLE', '✗  «Es imprescindible que reducir» or «Es innegable que afecte»\n✓  Drop **que** OR conjugate subjunctive · **Es innegable que** takes **indicative**!'],
    ['t2', 'TRAP 2 · REGISTER DRIFT & DE AHÍ QUE', '✗  Mixing **tú** & **usted** in one Paper 1 text, or «de ahí que es» at HL\n✓  Lock one register · **De ahí que** ALWAYS takes **subjunctive** (**sea**)!'],
    ['t3', 'TRAP 3 · VOSEO STEMS & COGER TABOO', '✗  Writing «vos tienes / vos puedés», or using **coger** in Latin America\n✓  No diphthongs (**tenés, podés**) · Use **tomar** or **agarrar** in LatAm!'],
    ['t4', 'TRAP 4 · LANGUAGES & CLICHÉS', '✗  Calling catalán, gallego or euskera "dialects", or stereotyping LatAm\n✓  **Euskera** = language isolate · Contrast secular **Uruguay** vs syncretic **Oaxaca**!'],
    ['t5', 'TRAP 5 · FALSE FRIENDS & TILDES', '✗  Soportar ≠ support · Sensible ≠ sensible · Actualmente ≠ actually\n✓  **Apoyar · Sensato · En realidad** · Guard **nutrición, hábito, bilingüismo, español**!'],
    ['t6', 'TRAP 6 · GENERIC IO CLICHÉS', '✗  «La cultura hispana es muy interesante» or forced idioms in an informe\n✓  Drop concrete anchors: **la sobremesa, sellos de advertencia, Ciclovía, guaraní**!'],
  ].map(([id, tab, text]) => [id, ibspbCard(d.fg, text, { w: 716, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBSPB.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'cultura', cast: { cultura: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 245, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'sofia', cast: { sofia: { x: 245, y: 455, s: 0.98, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 225);
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.25, 775, 375);
  d.pop(hk3, mid('hooks', 0.60), end('hooks') + 0.25, 775, 525);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
