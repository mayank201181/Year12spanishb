/* Scene 6: Save yourself some marks (3 Theme 4 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const banner = ibspbCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree Theme 4 memory hooks + six high-yield IB examiner traps',
    { w: 720, size: 28, stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const hk1 = ibspbCard(d.fg, '**S-P-V-I-C:** Saludo (:) · Pronombres (le/se/su) · Verbos · Imperativos · Cierre', { w: 720, size: 16.5, icon: 'tick', stroke: IBSPB.emerald, boldFill: '#56D69B' });
  const hk2 = ibspbCard(d.fg, '**SI-RA → Í-A:** «Si invirtiera, bajaría» — NEVER cond. or pres. subj. after si!', { w: 720, size: 16.5, icon: 'tick', stroke: IBSPB.sky, boldFill: '#38BDF8' });
  const hk3 = ibspbCard(d.fg, '**[HL] E-D-M-V-C:** Encabezado · Diagnóstico · Medidas · Viabilidad · Cierre', { w: 720, size: 16.5, icon: 'tick', stroke: IBSPB.rose, boldFill: '#FB7185' });

  const TRAPS = [
    ['t1', 'TRAP 1 · MIXING TÚ / USTED & MISSING COLON', '✗  «Estimado Sr. Director, Te escribo para pedir tu ayuda…»\n✓  Use a **colon (:)** after formal greetings + **le / se / su** 100% throughout!'],
    ['t2', 'TRAP 2 · FORBIDDEN TENSES AFTER «SI»', '✗  «Si tendría…» · «Si habrían invertido…» · «Si apruebe…»\n✓  Tipo 1 **pres. ind.** · Tipo 2 **-ra/-se** · Tipo 3 **hubiera + participio**!'],
    ['t3', 'TRAP 3 · FALSE FRIENDS & LEGAL COUSINS', '✗  «aplicar para» · «me realicé» · «carrera» (= career) · blurring ley / derecho\n✓  **solicitar** · **darse cuenta de** · **trayectoria profesional** · **ley ≠ derecho ≠ justicia**!'],
    ['t4', 'TRAP 4 · WRONG TEXT TYPE & MISSING TILDES', '✗  Choosing an analytical **informe** to persuade residents publicly\n✓  Pick **folleto / artículo / discurso** · Keep accents on **tuviéramos** & **mejoraría**!'],
    ['t5', 'TRAP 5 · BLOATED PAPER 2 QUOTES & CONCESSIVES', '✗  Copying a full 3-line sentence in Paper 2 True/False justification\n✓  Isolate ONLY the minimal exact clause · Watch **aunque / si bien / a pesar de que**!'],
    ['t6', 'TRAP 6 · [HL] ONE-SIDED RANTS & DE AHÍ QUE', '✗  Zero counter-argument OR writing «de ahí que es urgente» (indicative!)\n✓  Concede with **Si bien es cierto…, no obstante…** · **De ahí que + SUBJUNTIVO** (**sea**)!'],
  ].map(([id, tab, text]) => [id, ibspbCard(d.fg, text, { w: 716, size: 20.5, tab, tabCol: '#B91C1C', stroke: IBSPB.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 245, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'cultura', cast: { cultura: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'sofia', cast: { sofia: { x: 245, y: 455, s: 0.98, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 225);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 775, 355);
  d.pop(hk3, mid('hooks', 0.66), end('hooks') + 0.25, 775, 485);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
