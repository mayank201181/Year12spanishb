/* Scene 6: Save yourself some marks (4 high-yield Theme 2 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const banner = ibspbCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Theme 2 memory hooks + six high-yield IB examiner traps',
    { w: 710, size: 28, stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const hk1 = ibspbCard(d.fg, '**B-A-W-H vs C-I-S:** Imperfecto (Backdrop, Age, Weather, Habits) vs Indefinido (Completed, Interruptions, Sequence)', { w: 715, size: 17, icon: 'tick', stroke: IBSPB.sky, boldFill: '#7DD3FC' });
  const hk2 = ibspbCard(d.fg, '**R-V-T Triangle:** Ritual (20%) → Valor cultural (40%) → Tensión moderna (40%)', { w: 715, size: 18.5, icon: 'tick', stroke: IBSPB.gold, boldFill: '#FFE45C' });
  const hk3 = ibspbCard(d.fg, '**REVV MAC PHDD:** roto, escrito, visto, vuelto, muerto, abierto, cubierto, puesto, hecho, dicho, descubierto', { w: 715, size: 16.5, icon: 'tick', stroke: IBSPB.emerald, boldFill: '#56D69B' });
  const hk4 = ibspbCard(d.fg, '**[HL] Ellos − ron + ra:** tuvieran, pudieran + mandatory **nosotros** tilde (**pudiéramos**)!', { w: 715, size: 18, icon: 'tick', stroke: IBSPB.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · REGISTER & TEXT TYPE', '✗  IGCSE holiday recount («comí paella») or formal **informe** for peers\n✓  Match audience (**blog/diario** vs **artículo**) · Use **el vecindario local**, not la gente!'],
    ['t2', 'TRAP 2 · DURATION & TILDES', '✗  «Vivía cinco años en Perú» or dropping accents (**hablo** vs **habló**)\n✓  Bounded duration → **Vivió cinco años** · Guard accents (**llegué, viajó, nació**)!'],
    ['t3', 'TRAP 3 · CULTURAL DEPTH (IO)', '✗  Calling **Día de los Muertos** Mexican Halloween or surface-only photo summary\n✓  Always connect **Ritual → Valor → Tensión** (memory vs **mercantilización**)!'],
    ['t4', 'TRAP 4 · SOLER & PASIVA REFLEJA', '✗  Preterite **solieron**, using **usar** for habits, or «se quema cientos de ninots»\n✓  **Solían** (imperfect only) + plural **se queman los ninots / se celebran las quinceañeras**!'],
    ['t5', 'TRAP 5 · MIGRATION & COMPOUNDS', '✗  Splitting «había ya vuelto», mixing **emigrar / inmigrar**, or literal **perder**\n✓  Keep **ya** before **había** (**ya había vuelto**) · Say **echar de menos / extrañar**!'],
    ['t6', 'TRAP 6 · [HL] IMP. SUBJUNCTIVE', '✗  Present subjunctive after past triggers, indicative after **como si**, or missing tilde\n✓  **Me sorprendió que pudieran** · **como si vivieran** · **pudiéramos / tuviéramos**!'],
  ].map(([id, tab, text]) => [id, ibspbCard(d.fg, text, { w: 710, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBSPB.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'registro', cast: { registro: { x: 235, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'modo', cast: { modo: { x: 235, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'cultura', cast: { cultura: { x: 235, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'modo', cast: { modo: { x: 235, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 235, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'sofia', cast: { sofia: { x: 235, y: 455, s: 0.98, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
