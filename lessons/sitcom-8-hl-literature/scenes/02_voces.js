/* Scene 2: [HL] Voice, Time & Hispanic Craft.
   6-Tile Narrative Voice Radar -> El estilo indirecto libre spotlight ->
   Animated Time & Structure Bar (analepsis, prolepsis, presagio, desenlace) ->
   Ironía verbal vs dramática -> Showpiece: Hispanic Literary Modes & Example Works Map
   (explicitly stamped NOT IB SET TEXTS) -> False-Friend & Calque Guardrail. */
scene('voces', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('modo'); d.who('registro'); d.who('cultura'); d.who('sofia');

  // 1. 6-Tile Narrative Voice Radar ('voices')
  const voiceG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, voiceG);
  T(voiceG, 0, -182, 'NARRATIVE VOICE PRECISION · LAYER 1 TOOLKIT', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vTiles = [
    ['narrador omnisciente', 'All-knowing 3rd person\nSees all minds & times', -216, -86, '#FB7185'],
    ['narrador equisciente', 'Limited 3rd person\nFocalised via 1 mind', 0, -86, '#14B8A6'],
    ['narrador protagonista', '1st-person main actor\nSubjective (≠ author!)', 216, -86, '#38BDF8'],
    ['narrador testigo', '1st-person observer\nTells another’s story', -216, 48, '#A78BFA'],
    ['estilo indirecto libre', '3rd person absorbing\ncharacter’s inner voice', 0, 48, '#F5B731'],
    ['monólogo interior', 'Unfiltered private flow\nof associative thoughts', 216, 48, '#22C55E'],
  ];
  const vEls = vTiles.map(([es, en, cx, cy, col]) => {
    const tg = G(voiceG); tr(tg, cx, cy);
    E('rect', { x: -102, y: -54, width: 204, height: 108, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, tg);
    T(tg, 0, -20, es, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 10, en, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 20 });
    return tg;
  });
  E('rect', { x: -322, y: 126, width: 644, height: 56, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, voiceG);
  T(voiceG, 0, 160, '⚠ Exam Trap: NEVER mistake an unreliable **narrador protagonista** for the author!', { size: 16, weight: 800, anchor: 'middle', fill: '#FECACA', boldFill: '#FFE45C', font: FB });

  // 2. El estilo indirecto libre spotlight ('eil')
  const eilG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, eilG);
  T(eilG, 0, -170, 'SPOTLIGHT: EL ESTILO INDIRECTO LIBRE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eilG, 0, -138, 'Free Indirect Discourse — Band 10–12 Psychological Insight', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -318, y: -106, width: 636, height: 112, rx: 16, fill: 'rgba(244,63,94,0.16)', stroke: '#FB7185', 'stroke-width': 3 }, eilG);
  T(eilG, 0, -64, '«¿Y si jamás regresaba? Nadie en la plaza la perdonaría.»', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(eilG, 0, -24, '3rd-person verbs (regresaba, perdonaría) + character’s raw anxious question!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const eilPts = [
    ['ZERO QUOTES', 'No quotation marks\nor dialogue dash', -214],
    ['ZERO «PENSÓ QUE»', 'No reporting verb\nseparating mind', 0],
    ['EFFECT', 'Intimate empathy\nwithout 1st person', 214],
  ];
  eilPts.forEach(([hd, sub, cx]) => {
    E('rect', { x: cx - 98, y: 30, width: 196, height: 106, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, eilG);
    T(eilG, cx, 62, hd, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(eilG, cx, 90, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 19 });
  });
  T(eilG, 0, 176, 'Phrase: «**Mediante el estilo indirecto libre**, el lector percibe la angustia de…»', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 3. Animated Time & Structure Bar ('time')
  const timeG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, timeG);
  T(timeG, 0, -174, 'TIME & STRUCTURE: ANALEPSIS · PROLEPSIS · PRESAGIO', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Central horizontal story axis
  E('line', { x1: -290, y1: -22, x2: 290, y2: -22, stroke: '#94A3B8', 'stroke-width': 6, 'stroke-linecap': 'round' }, timeG);
  E('circle', { cx: -240, cy: -22, r: 10, fill: '#FB7185' }, timeG);
  E('circle', { cx: 0, cy: -22, r: 13, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, timeG);
  E('circle', { cx: 240, cy: -22, r: 10, fill: '#22C55E' }, timeG);
  T(timeG, -240, 12, 'PAST / TRAUMA', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(timeG, 0, 14, 'PRESENT EXTRACT', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(timeG, 240, 12, 'EL DESENLACE', { size: 13.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  // Curved backward arrow: Analepsis
  const anaArc = G(timeG);
  E('path', { d: 'M-12,-38 Q-126,-126 -236,-42', fill: 'none', stroke: '#FB7185', 'stroke-width': 5, 'stroke-dasharray': '10 6' }, anaArc);
  E('polygon', { points: '-244,-36 -226,-44 -234,-54', fill: '#FB7185' }, anaArc);
  T(anaArc, -128, -114, 'LA ANALEPSIS (Flashback)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FB7185' });

  // Curved forward arrow: Prolepsis
  const proArc = G(timeG);
  E('path', { d: 'M12,-38 Q126,-126 236,-42', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-dasharray': '10 6' }, proArc);
  E('polygon', { points: '244,-36 234,-54 226,-44', fill: '#38BDF8' }, proArc);
  T(proArc, 128, -114, 'LA PROLEPSIS (Flash-forward)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Bottom cards: Presagio + Desenlace
  E('rect', { x: -322, y: 46, width: 308, height: 128, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, timeG);
  T(timeG, -168, 80, 'EL PRESAGIO (Foreshadowing)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(timeG, -168, 110, 'Subtle early clue (weather, object)\nhinting at coming tragedy.', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 21 });
  T(timeG, -168, 158, '«Actúa como un presagio que prefigura…»', { size: 13, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: 14, y: 46, width: 308, height: 128, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, timeG);
  T(timeG, 168, 80, 'PUNTO DE INFLEXIÓN → DESENLACE', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(timeG, 168, 110, 'Turning point where mood/power shifts\ntoward the work’s resolution.', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 21 });
  T(timeG, 168, 158, 'Link extract → el desenlace!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  // 4. Ironía verbal vs dramática ('irony')
  const ironyG = ibspbCompare(d.fg,
    { title: 'IRONÍA VERBAL', col: '#38BDF8',
      body: 'Saying the **opposite** of what is truly meant (often sarcastic or mordant).\n\n• Exposes hypocrisy in dialogue\n• Builds a sharp **tono mordaz**' },
    { title: 'IRONÍA DRAMÁTICA', col: '#FFE45C',
      body: 'The **reader / audience** knows a crucial truth hidden from the character.\n\n• Intensifies tragedy & suspense\n• Pairs with **realismo mágico** for biting satire!' },
    { w: 720 });

  // 5. Showpiece: Hispanic Literary Modes & Example Works Map ('works')
  const worksG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, worksG);
  T(worksG, 0, -188, 'HISPANIC LITERARY MODES & ILLUSTRATIVE WORKS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const warnChip = chip(worksG, 'ALL TITLES BELOW ARE EXAMPLE WORKS — ZERO IB SET TEXTS!', { size: 15.5, fill: '#991B1B', stroke: '#FCA5A5', sw: 2, color: '#FFFFFF' });
  tr(warnChip, 0, -148);

  const wCards = [
    ['EL REALISMO MÁGICO', 'Extraordinary narrated calmly\nas everyday reality\n• Esquivel: Como agua para chocolate\n• García Márquez: Crónica de una muerte\n• Allende: La casa de los espíritus', -168, -2, '#FB7185'],
    ['DRAMA & SIMBOLISMO ESPACIAL', 'Stage directions (acotaciones),\nconfined walls & silence\n• Federico García Lorca:\n  La casa de Bernarda Alba\n  [Example work — not a set text]', 168, -2, '#A78BFA'],
    ['FRAGMENTACIÓN TEMPORAL', 'Non-linear memory & voices\n• Juan Rulfo: Pedro Páramo', -168, 146, '#38BDF8'],
    ['NOVELA DE POSGUERRA', 'Post-Civil War coming-of-age\n• Ana María Matute: Primera memoria', 168, 146, '#22C55E'],
  ];
  const wEls = wCards.map(([hd, body, cx, cy, col], idx) => {
    const cg = G(worksG); tr(cg, cx, cy);
    const h = idx < 2 ? 190 : 88;
    E('rect', { x: -158, y: -h / 2, width: 316, height: h, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -h / 2 + 26, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -h / 2 + 52, body, { size: 12.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 21 });
    return cg;
  });

  // 6. False-Friend & Calque Guardrail ('calques')
  const calqG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.bad, 'stroke-width': 4 }, calqG);
  T(calqG, 0, -168, 'LITERARY FALSE-FRIEND & CALQUE GUARDRAIL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cRows = [
    ['Character', '✗  el carácter (personality)', '✓  **el personaje**', -90],
    ['Plot', '✗  la parcela / la historia', '✓  **la trama / el argumento**', -8],
    ['Foreshadowing', '✗  «foreshadowamiento»', '✓  **el presagio**', 74],
    ['Ending', '✗  «el finamiento»', '✓  **el desenlace**', 156],
  ].map(([eng, bad, good, yy]) => {
    const rg = G(calqG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -28, width: 150, height: 56, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBSPB.gold, 'stroke-width': 2 }, rg);
    T(rg, -251, 7, eng, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('rect', { x: -164, y: -28, width: 238, height: 56, rx: 10, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2 }, rg);
    T(rg, -45, 6, bad, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
    E('rect', { x: 86, y: -28, width: 240, height: 56, rx: 10, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 2.5 }, rg);
    T(rg, 206, 6, good, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });

  d.shot(0, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('eil') - 0.05, { conf: 'modo', cast: { modo: { x: 235, y: 445, s: 0.96, mood: 'smug' } } })
    .shot(at('time') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('irony') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('works') - 0.05, { conf: 'cultura', cast: { cultura: { x: 235, y: 445, s: 0.96, mood: 'happy' } } })
    .shot(at('calques') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } });

  d.pop(voiceG, at('voices') + 0.06, end('voices') + 0.2, 780, 385);
  d.pop(eilG, at('eil') + 0.06, end('eil') + 0.2, 780, 385);
  d.pop(timeG, at('time') + 0.06, end('time') + 0.2, 780, 385);
  d.pop(ironyG, at('irony') + 0.06, end('irony') + 0.2, 780, 385);
  d.pop(worksG, at('works') + 0.06, end('works') + 0.2, 780, 385);
  d.pop(calqG, at('calques') + 0.06, end('calques') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('voices') && t <= end('voices') + 0.3) {
      vEls.forEach((el, i) => op(el, P(t, at('voices') + 0.1 + i * 0.35, 0.3, pop)));
    }
    if (t >= at('time') && t <= end('time') + 0.3) {
      op(anaArc, P(t, at('time') + 0.35, 0.45, ease));
      op(proArc, P(t, mid('time', 0.38), 0.45, ease));
    }
    if (t >= at('works') && t <= end('works') + 0.3) {
      wEls.forEach((el, i) => op(el, P(t, at('works') + 0.2 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('calques') && t <= end('calques') + 0.4) {
      cRows.forEach((rg, i) => op(rg, P(t, at('calques') + 0.15 + i * 0.45, 0.3, pop)));
    }
  };
});
