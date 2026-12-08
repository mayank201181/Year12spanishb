/* Scene 4: IB Text Types & Register Conventions (SL).
   5 Conceptual Understandings (A-C-P-M-V) + Paper 1 mark/word split -> Showpiece 1: 3-Category IB
   Text-Type Blueprint Grid (Personal / Professional / Mass Media — all 13 formats!) -> Propuesta vs
   Informe duel (Youth Library Mayor prompt) -> Editorial vs Artículo vs Blog press split -> Reseña,
   Discurso, Folleto & Entrevista worked cards -> Showpiece 2: Live Register Transformer (Hola alcalde ->
   Estimado Sr. Alcalde: Band 6/6) -> Spanish Colon (:) & Pan-Hispanic Variation guard. */
scene('textos', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('registro'); d.who('profe_gil'); d.who('cultura'); d.who('sofia');

  // 1. 5 Conceptual Understandings A-C-P-M-V ('critc')
  const c5G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, c5G);
  T(c5G, 0, -186, 'CRITERION C (6 MARKS) · 5 CONCEPTUAL UNDERSTANDINGS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const acpmv = [
    ['A', 'Audience', 'Destinatario · tú vs usted vs nosotros', '#FB7185'],
    ['C', 'Context', 'Contexto · newsletter, town hall, press, assembly', '#F5B731'],
    ['P', 'Purpose', 'Propósito · inform, persuade, propose, critique', '#56D69B'],
    ['M', 'Meaning', 'Significado · tone, lexis & rhetorical structure', '#38BDF8'],
    ['V', 'Variation', 'Variación · pan-Hispanic register with ZERO drift', '#A78BFA'],
  ].map(([lt, nm, desc, col], i) => {
    const yy = -126 + i * 56, rg = G(c5G); tr(rg, 0, yy);
    E('rect', { x: -326, y: -22, width: 42, height: 42, rx: 10, fill: col }, rg);
    T(rg, -305, 7, lt, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -268, 7, nm + ':', { size: 17.5, weight: 800, fill: col });
    T(rg, -138, 7, desc, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });
  c5G.step = n => acpmv.forEach((rg, i) => op(rg, clamp(n - i)));

  E('rect', { x: -326, y: 146, width: 652, height: 64, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, c5G);
  T(c5G, 0, 173, '3 Paper 1 choices: 1 OPTIMAL · 1 semi-acceptable · 1 inappropriate', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(c5G, 0, 198, 'Target length:  SL 250–400 words   |   HL 450–600 words   (Paper 1 = 30 marks)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Showpiece 1: 3-Category IB Text-Type Blueprint Grid ('grid')
  const gridG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -186, 'ALL 13 IB PAPER 1 TEXT TYPES · 3 CATEGORIES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cats = [
    ['1. PERSONAL', 'Informal · tú', '#FB923C', -224,
      ['• Diario personal', '• Carta informal', '• Correo electrónico', '• Blog (interactive)', '  (date, warm voice,', '   comments / tags)']],
    ['2. PROFESSIONAL', 'Formal · usted', '#14B8A6', 0,
      ['• Carta formal', '• Informe (findings)', '• Propuesta (plan)', '• Correo formal', '  (De/Para/Asunto,', '   subheadings, colon)']],
    ['3. MASS MEDIA', 'Public · engaging', '#A78BFA', 224,
      ['• Folleto / Guía', '• Artículo (byline)', '• Editorial (nosotros)', '• Entrevista (Q&A)', '• Discurso (spoken)', '• Reseña (verdict)']],
  ].map(([hd, reg, col, cx, items]) => {
    const cg = G(gridG); tr(cg, cx, 12);
    E('rect', { x: -106, y: -168, width: 212, height: 364, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, cg);
    E('rect', { x: -106, y: -168, width: 212, height: 44, rx: 14, fill: col }, cg);
    T(cg, 0, -138, hd, { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(cg, 0, -100, reg, { size: 14.5, weight: 800, anchor: 'middle', fill: col, font: FB });
    items.forEach((it, j) => T(cg, -92, -62 + j * 40, it, { size: 15, weight: 700, fill: j >= 4 && cx !== 224 ? '#CBD5E1' : '#FFFFFF', font: FB }));
    return cg;
  });

  // 3. Professional Duel: Propuesta vs Informe ('prof')
  const profG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, profG);
  T(profG, 0, -180, 'MAYOR CLOSING YOUTH LIBRARY · PROPUESTA vs INFORME', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Prompt outcome strip
  E('rect', { x: -326, y: -152, width: 652, height: 58, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2 }, profG);
  T(profG, 0, -116, '✓ PROPUESTA (Best!)   ·   ~ Blog (Public)   ·   ✗ Diario (1–2/6!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Two comparison cards
  E('rect', { x: -326, y: -74, width: 314, height: 274, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, profG);
  T(profG, -169, -40, 'PROPUESTA (PERSUASIVE)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(profG, -308, -2, '• Formal **usted** to authority\n• Action-focused title\n• Objective + problem analysis\n• **Numbered feasible plan**\n  (steps & budget)\n• Persuasive benefits closing', { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 30 });

  E('rect', { x: 12, y: -74, width: 314, height: 274, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, profG);
  T(profG, 169, -40, 'INFORME (OBJECTIVE)', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(profG, 30, -2, '• Formal, objective, neutral\n• **Para / De / Fecha** header\n• Aim & data/survey source\n• **Numbered subheadings**\n  (1. Intro · 2. Hallazgos)\n• Concise conclusions', { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB, lh: 30 });

  // 4. Press 3-Way Split: Editorial vs Artículo vs Blog ('media1')
  const pressG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, pressG);
  T(pressG, 0, -180, 'PRESS GENRES: EDITORIAL vs ARTÍCULO vs BLOG', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const prCols = [
    ['EDITORIAL', 'El País · La Nación', '#FB7185', -224,
      '• Formal, authoritative\n• **Institutional** voice\n  (**nosotros / este diario**)\n• **NO byline**, NO "I think"\n• Clear stance on issue'],
    ['ARTÍCULO', 'Journalistic', '#38BDF8', 0,
      '• Engaging **headline**\n• Author **byline** (**Por…**)\n• Punchy lead paragraph\n• 2–3 subheadings\n• Balanced evidence/quotes'],
    ['BLOG', 'Personal Public', '#56D69B', 224,
      '• Catchy title + date\n• Warm, direct **tú/ustedes**\n• Conversational hook\n• **Call for comments!**\n• Hashtags (#Sostenibilidad)'],
  ];
  prCols.forEach(([hd, sub, col, cx, body]) => {
    E('rect', { x: cx - 106, y: -146, width: 212, height: 344, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, pressG);
    T(pressG, cx, -112, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(pressG, cx, -84, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(pressG, cx - 94, -44, body, { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 29 });
  });

  // 5. Reseña, Discurso, Folleto & Entrevista ('media2')
  const m2G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, m2G);
  T(m2G, 0, -180, 'PUBLIC & EVALUATIVE MASS MEDIA FORMATS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const m2Cards = [
    ['RESEÑA (Film / Book Critique)', 'Evaluative title · fact-box (director/year)\nSpoiler-free synopsis · balanced verdict (4,5/5)', '#56D69B', -168, -68],
    ['DISCURSO (Live Assembly)', 'Vocative greeting · rhetorical questions\nTricolon · inclusive **nosotros** · closing thanks', '#FFE45C', 168, -68],
    ['FOLLETO / GUÍA (Brochure)', 'Eye-catching title & slogan · scannable\nBullets/tips · imperatives · practical contact', '#38BDF8', -168, 100],
    ['ENTREVISTA (Interview)', 'Headline · brief contextual intro\nFormatted Q&A (**P:** / **R:**) · brief wrap-up', '#FB7185', 168, 100],
  ].map(([hd, bd, col, cx, yy]) => {
    const cg = G(m2G); tr(cg, cx, yy);
    E('rect', { x: -158, y: -66, width: 316, height: 142, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -34, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 2, bd, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 25 });
    return cg;
  });

  // 6. Showpiece 2: Live Register Transformer ('transform')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, trG);
  T(trG, 0, -180, 'LIVE REGISTER TRANSFORMER · CARTA FORMAL (BAND 6/6)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -146, width: 652, height: 96, rx: 14, fill: 'rgba(239,68,68,0.15)', stroke: '#EF4444', 'stroke-width': 2.5 }, trG);
  T(trG, -304, -116, '✗  INFORMAL REGISTER CLASH (Criterion C ≤ 2/6):', { size: 15, weight: 800, fill: '#FCA5A5' });
  T(trG, -304, -80, '«Hola alcalde, te escribo porque quiero que pongas carriles bici. ¡Un abrazo!»', { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
  const trStrk = strike(trG, -304, -86, 290, '#EF4444');

  const trArr = arrow(trG, 0, -44, 0, -2, { color: '#56D69B', width: 5, head: 14 });

  const trGood = G(trG); tr(trGood, 0, 102);
  E('rect', { x: -326, y: -96, width: 652, height: 198, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3.5 }, trGood);
  T(trGood, -304, -64, '✓  BAND 6/6 CARTA FORMAL:', { size: 16.5, weight: 800, fill: '#56D69B' });
  T(trGood, -304, -32, 'Madrid, 12 de noviembre de 2026', { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });
  T(trGood, -304, -4, '**Estimado Sr. Alcalde:**  (MANDATORY COLON!)', { size: 17.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(trGood, -304, 28, 'Me dirijo a **usted** con el fin de **solicitarle que considere** la ampliación', { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(trGood, -304, 54, 'de la red de carriles bici en el centro urbano.', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
  T(trGood, -304, 84, '**Atentamente,** / Reciba un cordial saludo,  [Nombre completo]', { size: 16, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 7. Colon & Pan-Hispanic Variation ('colon')
  const colG = ibspbCompare(d.fg,
    { title: 'SPANISH COLON (:) RULE', col: '#FFE45C',
      body: 'EVERY Spanish greeting ends in a **colon (:)** — NEVER an English comma!\n\n✓ **Estimado Sr. Director:**\n✓ **Querida Ana:**\n✗ Estimado Sr. Director,' },
    { title: 'VARIATION & ZERO DRIFT', col: '#56D69B',
      body: '• Spain: **tú / vosotros**\n• LatAm: **ustedes** (plural)\n• Argentina / Uruguay: **vos**\n• Colombia: frequent **usted**\n\nPick ONE register — NEVER mix **tú** & **usted**!' },
    { w: 724 });

  d.shot(0, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('grid') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('prof') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('media1') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('media2') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('transform') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('colon') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'smug' } } });

  d.pop(c5G, at('critc') + 0.06, end('critc') + 0.2, 780, 385);
  d.pop(gridG, at('grid') + 0.06, end('grid') + 0.2, 780, 385);
  d.pop(profG, at('prof') + 0.06, end('prof') + 0.2, 780, 385);
  d.pop(pressG, at('media1') + 0.06, end('media1') + 0.2, 780, 385);
  d.pop(m2G, at('media2') + 0.06, end('media2') + 0.2, 780, 385);
  d.pop(trG, at('transform') + 0.06, end('transform') + 0.2, 780, 385);
  d.pop(colG, at('colon') + 0.06, end('colon') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('critc') && t <= end('critc') + 0.3) {
      c5G.step(1 + (t - at('critc')) / 0.85);
    }
    if (t >= at('grid') && t <= end('grid') + 0.3) {
      cats.forEach((cg, i) => op(cg, P(t, at('grid') + 0.2 + i * 1.4, 0.4, pop)));
    }
    if (t >= at('media2') && t <= end('media2') + 0.3) {
      m2Cards.forEach((cg, i) => op(cg, P(t, at('media2') + 0.2 + i * 1.1, 0.38, pop)));
    }
    if (t >= at('transform') && t <= end('transform') + 0.3) {
      trStrk.set(P(t, at('transform') + 0.4, 0.6, ease));
      trArr.set(P(t, mid('transform', 0.28), 0.45, easeOut));
      op(trGood, P(t, mid('transform', 0.36), 0.42, pop));
    }
  };
});
