/* Scene 6: Save yourself some marks (4 Theme 3 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const banner = ibspbCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Theme 3 memory hooks + six high-yield IB examiner traps',
    { w: 720, size: 28, stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const hk1 = ibspbCard(d.fg, '**F-A-V-O-R:** Ficha · Argumento (sin spoilers) · Valoración · Objeción · Recom.', { w: 720, size: 17.5, icon: 'tick', stroke: IBSPB.emerald, boldFill: '#56D69B' });
  const hk2 = ibspbCard(d.fg, '**B-U-L-O:** Buscar fuente · Ubicar fecha · Leer más allá · Observar sesgo', { w: 720, size: 17.5, icon: 'tick', stroke: IBSPB.sky, boldFill: '#38BDF8' });
  const hk3 = ibspbCard(d.fg, '**P-A-S-E:** Por (ser) · A personal (se sing.) · Sujeto cosa (se) · Estado (estar)', { w: 720, size: 17.5, icon: 'tick', stroke: IBSPB.gold, boldFill: '#FFE45C' });
  const hk4 = ibspbCard(d.fg, '**[HL] T-E-S-T:** Tono · Eufemismos/comillas · Sujeto oculto · Titular vs datos', { w: 720, size: 17.5, icon: 'tick', stroke: IBSPB.rose, boldFill: '#FB7185' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SE IMPERSONAL & AGENT POR', '✗  «Se invitaron a doscientas investigadoras» or «pintado para Diego Rivera»\n✓  Personal **a** → ALWAYS singular (**se invitó a**) · Passive agent = **por**!'],
    ['t2', 'TRAP 2 · CLUNKY SER & AGREEMENT', '✗  «Muchas apps son creadas» (no agent) or «las películas fueron dirigido»\n✓  Use natural **pasiva refleja** (**se crean**) · Agree participles (**dirigidas**)!'],
    ['t3', 'TRAP 3 · MEDIA TEXT TYPES & SPOILERS', '✗  Signing an **editorial** with casual **yo**, or spoiling the ending in a **reseña**\n✓  Editorial = unsigned **nosotros** · Blog = **yo → tú + #etiquetas** · No spoilers!'],
    ['t4', 'TRAP 4 · FALSE FRIENDS, TILDES & PAPER 2', '✗  Actualmente ≠ actually · Soportar ≠ support · Bloated 30-word quotes\n✓  **En realidad · Apoyar · Las noticias** · ZERO accent on **algoritmo** · Minimal quote!'],
    ['t5', 'TRAP 5 · ONE-SIDED RANTS & WORD COUNT', '✗  «Las redes son malas» rants or missing SL (**250–400w**) / HL (**450–600w**)\n✓  Weigh innovation against **la brecha digital** & **obsolescencia programada**!'],
    ['t6', 'TRAP 6 · [HL] DE AHÍ QUE & IRONY', '✗  «De ahí que es necesario», reading scare quotes literally, or device-spotting\n✓  **De ahí que** ALWAYS takes **subjunctive** (**sea**) · Explain HOW bias works!'],
  ].map(([id, tab, text]) => [id, ibspbCard(d.fg, text, { w: 716, size: 21, tab, tabCol: '#B91C1C', stroke: IBSPB.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 245, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'cultura', cast: { cultura: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'sofia', cast: { sofia: { x: 245, y: 455, s: 0.98, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 200);
  d.pop(hk2, mid('hooks', 0.24), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.48), end('hooks') + 0.25, 775, 410);
  d.pop(hk4, mid('hooks', 0.72), end('hooks') + 0.25, 775, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
