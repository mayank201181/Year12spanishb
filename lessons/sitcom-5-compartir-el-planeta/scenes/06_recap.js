/* Scene 6: Save yourself some marks (3 Theme 5 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const banner = ibspbCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree Theme 5 memory hooks + six high-yield IB examiner traps',
    { w: 720, size: 27, stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const hk1 = ibspbCard(d.fg, '**F-I / I-S:** **FACT = INDICATIVE** («even though») · **IF = SUBJUNCTIVE** («even if»)', { w: 720, size: 18, icon: 'tick', stroke: IBSPB.emerald, boldFill: '#56D69B' });
  const hk2 = ibspbCard(d.fg, '**Pese a / A pesar de:** **Sin QUE → Nombre/Infinitivo** · **Con QUE → Verbo Conjugado**', { w: 720, size: 18, icon: 'tick', stroke: IBSPB.sky, boldFill: '#38BDF8' });
  const hk3 = ibspbCard(d.fg, '**[HL] C-R-E-S:** **C**oncedo → **R**efuto → **E**videncio → **S**intetizo (**de ahí que + subj.**)', { w: 720, size: 18, icon: 'tick', stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · AUNQUE & BARE PESE A', '✗  Assuming **aunque** ALWAYS takes subjunctive, or «pese a tenemos leyes»\n✓  Verified facts → **indicative** · Bare **pese a / a pesar de** takes **noun/infinitive**!'],
    ['t2', 'TRAP 2 · SPELLING-CHANGE SUBJUNCTIVES', '✗  Writing «protega», «garantize», or «reducea» inside advocacy clauses\n✓  Guard consonant shifts: **proteja**, **garantice**, **reduzca**, **exija**!'],
    ['t3', 'TRAP 3 · FALSE FRIENDS & LA GENTE', '✗  Preservativos ≠ preservation · Actualmente ≠ actually · «La gente son»\n✓  **Conservación** · **En realidad** · **La gente** = **SINGULAR** (**las personas** = plural)!'],
    ['t4', 'TRAP 4 · REGISTER & PAPER 2 QUOTES', '✗  Using **tú** or emojis to **el alcalde**, or copying 35 words on Paper 2 T/F\n✓  Formal **usted** in a **propuesta** · Copy ONLY the **exact minimal phrase**!'],
    ['t5', 'TRAP 5 · [HL] DE AHÍ QUE & SINO QUE', '✗  Writing «de ahí que es urgente» or «No es que falten leyes, pero…»\n✓  **De ahí que** ALWAYS + **subjunctive** (**sea/resulte**) · Pair **no es que** with **sino que**!'],
    ['t6', 'TRAP 6 · IGCSE LISTS & DROPPED TILDES', '✗  Generic «apagar las luces» lists and missing orthographic accents\n✓  Cite **Amazonia, Doñana, Costa Rica, Atacama, España vaciada, Medellín** + guard **tildes**!'],
  ].map(([id, tab, text]) => [id, ibspbCard(d.fg, text, { w: 716, size: 20.5, tab, tabCol: '#B91C1C', stroke: IBSPB.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'cultura', cast: { cultura: { x: 245, y: 440, s: 0.98, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 220);
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.25, 775, 375);
  d.pop(hk3, mid('hooks', 0.60), end('hooks') + 0.25, 775, 530);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
