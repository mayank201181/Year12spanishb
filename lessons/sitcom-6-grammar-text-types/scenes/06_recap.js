/* Scene 6: Save yourself some marks (4 Episode 6 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const banner = ibspbCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Episode 6 memory hooks + six high-yield IB Paper 1 examiner traps',
    { w: 720, size: 27, stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const hk1 = ibspbCard(d.fg, '**WEIRDO (+ subject change + que):** Wishes · Emotions · Impersonal · Recs · Doubt · Ojalá', { w: 720, size: 17.5, icon: 'tick', stroke: IBSPB.emerald, boldFill: '#56D69B' });
  const hk2 = ibspbCard(d.fg, '**ESCAPA (100% Subj.):** En caso de · Sin · Con tal de · Antes de · Para · A menos que', { w: 720, size: 17.5, icon: 'tick', stroke: IBSPB.rose, boldFill: '#FDA4AF' });
  const hk3 = ibspbCard(d.fg, '**DISHES (Present Subj. Irregulars):** **dé · vaya · sea · haya · esté · sepa**', { w: 720, size: 17.5, icon: 'tick', stroke: IBSPB.sky, boldFill: '#7DD3FC' });
  const hk4 = ibspbCard(d.fg, '**A-C-P-M-V (Criterion C):** **Audience · Context · Purpose · Meaning · Variation**', { w: 720, size: 17.5, icon: 'tick', stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SI + CONDITIONAL & COMO SI', '✗  «Si tendría más tiempo…» or «habla como si sabe»\n✓  NEVER conditional after **si** → **Si tuviera…, haría** · **como si supiera**!'],
    ['t2', 'TRAP 2 · CUANDO FUTURE & CERTAINTY', '✗  «Cuando llegaré…» or «Es obvio que sea un problema»\n✓  Future after **cuando** → **Cuando llegue** · Certainty stays **indicative** (**es**)!'],
    ['t3', 'TRAP 3 · EVENT = SER & PRICE = POR', '✗  «El concierto está en el teatro» or «entradas para 30 euros»\n✓  Events ALWAYS take **ser** (**es**) · Price, duration & cause take **por**!'],
    ['t4', 'TRAP 4 · TEXT-TYPE FORMAT & COLON (:)', '✗  Writing a **diario/blog** to an official, wall of text, or comma after greeting\n✓  Pick the optimal text type, use layout, and ALWAYS use a Spanish **colon (:)**!'],
    ['t5', 'TRAP 5 · REGISTER DRIFT & ACCENTS', '✗  Mixing **tú** & **usted** mid-text, or dropping **nosotros** accents\n✓  Keep ONE register · Guard **habláramos, tuviéramos, pudiéramos** & **durmamos**!'],
    ['t6', 'TRAP 6 · [HL] CUYO & DE AHÍ QUE', '✗  «una escritora cuya libro», «de ahí que abandonan», or slang in an informe\n✓  **Cuyo** matches the **following noun** (**cuyo libro**) · **de ahí que + subj.** (**abandonen**)!'],
  ].map(([id, tab, text]) => [id, ibspbCard(d.fg, text, { w: 716, size: 21, tab, tabCol: '#B91C1C', stroke: IBSPB.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 245, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'cultura', cast: { cultura: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 196);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 316);
  d.pop(hk3, mid('hooks', 0.45), end('hooks') + 0.25, 775, 436);
  d.pop(hk4, mid('hooks', 0.68), end('hooks') + 0.25, 775, 556);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
