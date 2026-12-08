/* Scene 4: 3.3 Las cuatro pasivas (P-A-S-E) (SL).
   Showpiece 4: Animated P-A-S-E Passive Decision Machine -> 1. Pasiva perifrástica (ser + por) ->
   2. Pasiva refleja (sing./pl. inanimate) -> 3. Se impersonal Human-a Shield (ALWAYS 3rd sing.) ->
   4. Pasiva de resultado (ser vs estar) -> Worked Atacama Transform -> Irregular Participles. */
scene('pasivas', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('modo'); d.who('profe_gil'); d.who('registro'); d.who('sofia');

  // 1. Showpiece: Animated P-A-S-E Passive Decision Machine ('pase')
  const paseG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, paseG);
  T(paseG, 0, -186, 'P-A-S-E: DECISION MACHINE FOR SPANISH PASSIVES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const gates = [
    ['P', 'Por + agente?', 'Pasiva perifrástica: ser + participio + por', 'La vacuna fue diseñada por el CSIC', '#22C55E'],
    ['A', '«a» personal (persona)?', 'Se impersonal: se + verbo SIEMPRE 3.ª sing.', 'Se busca a expertos en IA (¡NO buscan!)', '#EF4444'],
    ['S', 'Sujeto inanimado (cosa)?', 'Pasiva refleja: se + verbo (sing. o pl.)', 'Se financian proyectos / Se diseña un chip', '#14B8A6'],
    ['E', 'Estado final (resultado)?', 'Pasiva de resultado: estar + participio', 'Los datos están protegidos / cifrados', '#F5B731'],
  ].map(([let_, q, rule, ex, col], i) => {
    const gg = G(paseG); tr(gg, 0, -112 + i * 88);
    E('rect', { x: -326, y: -36, width: 58, height: 72, rx: 14, fill: col }, gg);
    T(gg, -297, 11, let_, { size: 34, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -256, y: -36, width: 582, height: 72, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, gg);
    T(gg, -238, -12, q, { size: 16, weight: 800, fill: col });
    T(gg, -238, 10, rule, { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
    T(gg, -238, 29, ex, { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });
    return gg;
  });

  // 2. 1. Pasiva perifrástica ('perif')
  const perifG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, perifG);
  T(perifG, 0, -174, '1. PASIVA PERIFRÁSTICA (ACTION + NAMED AGENT)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -320, y: -136, width: 640, height: 64, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, perifG);
  T(perifG, 0, -96, 'Sujeto + **ser** + **participio (-o/-a/-os/-as)** + **por** + agente', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  E('rect', { x: -320, y: -46, width: 640, height: 112, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, perifG);
  T(perifG, 0, -12, '✓  La vacuna **fue diseñada por** investigadores españoles.', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(perifG, 0, 22, '✓  El mural **fue pintado por** Diego Rivera.', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(perifG, 0, 52, '(Feminine singular «vacuna» → «diseñada» · Masc. sing. «mural» → «pintado»)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -320, y: 92, width: 640, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, perifG);
  T(perifG, 0, 126, '✗  NEVER translate passive «by» as «para» or «de»!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(perifG, 0, 156, '✗ «pintado para Diego Rivera»  →  ✓ «pintado **por** Diego Rivera»', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 3. 2. Pasiva refleja ('refleja')
  const reflG = ibspbCompare(d.fg,
    { title: 'SINGULAR (INANIMATE)', col: '#38BDF8',
      body: '• **Se diseña** un chip.\n• **Se prohíbe** el plagio.\n• **Se prohíbe** el uso de móviles.\n\nNo agent named → **far more natural** than ser + participio!' },
    { title: 'PLURAL (INANIMATE)', col: '#56D69B',
      body: '• **Se desarrollan** nuevas vacunas.\n• **Se instalan** paneles solares.\n• **Se financian** proyectos renovables.\n• **Se utilizan** algoritmos.' },
    { w: 720 });

  // 4. 3. Se impersonal Human-'a' Shield ('impers')
  const impG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.bad, 'stroke-width': 4 }, impG);
  T(impG, 0, -180, '3. SE IMPERSONAL: THE PERSONAL «A» SHIELD!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated shield callout
  const shBadge = G(impG); tr(shBadge, 0, -96);
  E('rect', { x: -310, y: -42, width: 620, height: 84, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3.5 }, shBadge);
  T(shBadge, 0, -8, 'PERSONAL «a» + HUMAN OBJECT  →  BLOCKS PLURAL!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(shBadge, 0, 22, 'Verb stays **3rd PERSON SINGULAR ALWAYS** — even for 200 people!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Correct examples + red trap stamp
  E('rect', { x: -310, y: 10, width: 620, height: 122, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2.5 }, impG);
  T(impG, -288, 44, '✓  **Se entrevista** a los científicos en Madrid.', { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(impG, -288, 78, '✓  **Se busca** a expertos en IA · **Se premia** a las científicas.', { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(impG, -288, 112, '✓  **Se invitó** a doscientas investigadoras de Latinoamérica.', { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const badImp = G(impG); tr(badImp, 0, 174);
  E('rect', { x: -290, y: -26, width: 580, height: 52, rx: 12, fill: 'rgba(185,28,28,0.35)', stroke: '#EF4444', 'stroke-width': 2.5 }, badImp);
  T(badImp, 0, 8, '✗ NEVER: «Se invitaron a doscientas investigadoras»', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. 4. Pasiva de resultado: ser vs estar ('estado')
  const estG = ibspbCompare(d.fg,
    { title: 'SER + PARTICIPIO', col: '#38BDF8',
      body: '**ACTION / PROCESS:**\n\n«Los datos **fueron cifrados** por el equipo de Valencia.»\n\nFocus = **who did it / when it happened**' },
    { title: 'ESTAR + PARTICIPIO', col: '#F5B731',
      body: '**RESULTING STATE:**\n\n«Los datos **están protegidos** mediante cifrado.»\n«Los archivos **están cifrados** desde ayer.»' },
    { w: 720 });

  // 6. Worked Example: Atacama Active -> Perifrástica & Refleja ('atacama')
  const ataG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, ataG);
  T(ataG, 0, -180, 'WORKED TRANSFORM: ATACAMA SOLAR PLANTS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -144, width: 648, height: 74, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#94A3B8', 'stroke-width': 2.2 }, ataG);
  T(ataG, -304, -115, 'ACTIVE:', { size: 14, weight: 800, fill: '#94A3B8' });
  T(ataG, -304, -88, '«Los ingenieros chilenos diseñaron **tres plantas solares** en Atacama.»', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const ata1 = G(ataG); tr(ata1, 0, -8);
  E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.8 }, ata1);
  T(ata1, -304, -16, '(a) PASIVA PERIFRÁSTICA (keeping agent):', { size: 14.5, weight: 800, fill: '#56D69B' });
  T(ata1, -304, 12, '«Tres plantas solares **fueron diseñadas por** los ingenieros chilenos.»', { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(ata1, -304, 34, 'Feminine plural «plantas» → «fueron diseñadas» + «por»!', { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });

  const ata2 = G(ataG); tr(ata2, 0, 114);
  E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 12, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.8 }, ata2);
  T(ata2, -304, -16, '(b) PASIVA REFLEJA (omitting agent):', { size: 14.5, weight: 800, fill: '#5EEAD4' });
  T(ata2, -304, 12, '«**Se diseñaron** tres plantas solares en el desierto de Atacama.»', { size: 16.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ata2, -304, 34, 'Inanimate plural noun → 3rd person plural verb «diseñaron»!', { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });

  // 7. Irregular Participles & Objective Report Openers ('irreg')
  const irrG = ibspbSteps(d.fg, 'IRREGULAR PARTICIPLES & REPORT FRAMES', [
    ['AGREEMENT', '**abierto/a · escrito/a · hecho/a · puesto/a**'],
    ['AGREEMENT', '**resuelto/a · descubierto/a** (-o/-a/-os/-as)'],
    ['TRAP FIX', '✗ fueron dirigido  →  ✓ **fueron dirigidas**'],
    ['REPORT', '**Se observa** una brecha creciente…'],
    ['REPORT', '**Se recomienda** invertir en fibra rural…'],
  ], { w: 720, stroke: IBSPB.gold });

  d.shot(0, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('perif') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('refleja') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('impers') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'annoyed' } } })
    .shot(at('estado') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('atacama') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('irreg') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(paseG, at('pase') + 0.06, end('pase') + 0.2, 780, 385);
  d.pop(perifG, at('perif') + 0.06, end('perif') + 0.2, 780, 385);
  d.pop(reflG, at('refleja') + 0.06, end('refleja') + 0.2, 780, 385);
  d.pop(impG, at('impers') + 0.06, end('impers') + 0.2, 780, 385);
  d.pop(estG, at('estado') + 0.06, end('estado') + 0.2, 780, 385);
  d.pop(ataG, at('atacama') + 0.06, end('atacama') + 0.2, 780, 385);
  d.pop(irrG, at('irreg') + 0.06, end('irreg') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('pase') && t <= end('pase') + 0.3) {
      gates.forEach((gg, i) => op(gg, P(t, at('pase') + 0.2 + i * 1.1, 0.4, pop)));
    }
    if (t >= at('impers') && t <= end('impers') + 0.3) {
      const p = P(t, mid('impers', 0.55), 0.35, pop);
      op(badImp, p);
    }
    if (t >= at('atacama') && t <= end('atacama') + 0.3) {
      op(ata1, P(t, mid('atacama', 0.28), 0.4, pop));
      op(ata2, P(t, mid('atacama', 0.65), 0.4, pop));
    }
    if (t >= at('irreg') && t <= end('irreg') + 0.4) {
      irrG.step(1 + (t - at('irreg')) / 1.3);
    }
  };
});
