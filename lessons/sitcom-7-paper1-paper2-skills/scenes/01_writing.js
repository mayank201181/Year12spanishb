/* Scene 1: Paper 1 — T-A-P-R & Optimal Text Type (SL & HL).
   Showpiece 1: SL vs HL Paper 1 Exam Spec Dashboard with timers & animated Criteria A/B/C mark bars ->
   T-A-P-R Decoder + A-C-P-M-V 5 Pillars ->
   Showpiece 2: Animated 3-Option Paper 1 Text-Type Traffic Light (Most Appropriate / Acceptable / Inappropriate) ->
   Costa Rica Blog & Alcaldesa Carta Formal -> Criterion C Conventions Matrix ->
   SL 4-Block vs HL 5-Block Word & Time Budget -> Register Lock & Bullet Checklist. */
scene('writing', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('registro'); d.who('sofia'); d.who('modo');

  // 1. Showpiece 1: SL vs HL Paper 1 Exam Spec Dashboard ('specs')
  const specG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, specG);
  T(specG, 0, -186, 'PAPER 1 (WRITING) · 25% · 30 MARKS · SL vs HL DASHBOARD', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top two timer & word-count boxes (SL left, HL right)
  E('rect', { x: -326, y: -156, width: 312, height: 122, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, specG);
  T(specG, -170, -126, 'STANDARD LEVEL (SL)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(specG, -170, -94, '1h 15m  ·  250–400 words', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(specG, -170, -64, 'Sweet spot: **330–380 words**', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(specG, -170, -44, 'Choose 1 of 3 Prescribed Theme prompts', { size: 13.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 14, y: -156, width: 312, height: 122, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, specG);
  T(specG, 170, -126, 'HIGHER LEVEL (HL)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(specG, 170, -94, '1h 30m  ·  450–600 words', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(specG, 170, -64, 'Sweet spot: **510–570 words**', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(specG, 170, -44, 'Deeper critical nuance & C1 control', { size: 13.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom Criteria A / B / C animated mark bars
  T(specG, -322, -4, 'ASSESSMENT CRITERIA (30 MARKS TOTAL):', { size: 16.5, weight: 800, fill: '#FFE45C' });
  const critDefs = [
    ['A · Language', '12 marks (40%)', 1.0, '#FB7185', 22],
    ['B · Message', '12 marks (40%)', 1.0, '#14B8A6', 84],
    ['C · Conceptual Understanding', '6 marks (20%)', 0.5, '#A78BFA', 146],
  ];
  const critBars = critDefs.map(([label, pts, frac, col, yy]) => {
    T(specG, -322, yy + 4, label, { size: 16.5, weight: 800, fill: '#FFFFFF' });
    T(specG, 322, yy + 4, pts, { size: 16, weight: 800, anchor: 'end', fill: col, font: FB });
    E('rect', { x: -322, y: yy + 14, width: 644, height: 22, rx: 7, fill: '#1E293B' }, specG);
    const bar = E('rect', { x: -322, y: yy + 14, width: 10, height: 22, rx: 7, fill: col }, specG);
    return { bar, w: 644 * frac };
  });

  // 2. T-A-P-R Decoder + A-C-P-M-V 5 Pillars ('tapr')
  const taprG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, taprG);
  T(taprG, 0, -186, '4-MINUTE T-A-P-R DECODER & A-C-P-M-V PILLARS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const taprRows = [
    ['T', 'Theme (Tema prescrito)', 'Activate B2–C1 topic lexis: sostenibilidad, brecha digital', '#FB7185', -126],
    ['A', 'Audience (Destinatario)', 'Peer = tú / vosotros · Principal / Mayor = formal usted', '#38BDF8', -58],
    ['P', 'Purpose (Propósito)', 'Convencer, informar, proponer soluciones, reflexionar', '#22C55E', 10],
    ['R', 'Register & Genre', 'Match channel + authentic conventions (never mix tú/usted!)', '#F5B731', 78],
  ].map(([ltr, head, desc, col, yy]) => {
    const rg = G(taprG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -26, width: 54, height: 52, rx: 12, fill: col }, rg);
    T(rg, -299, 10, ltr, { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -258, y: -26, width: 584, height: 52, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -242, -3, head, { size: 17, weight: 800, fill: col });
    T(rg, -242, 19, desc, { size: 14.5, weight: 600, fill: '#F8FAFC', font: FB });
    return rg;
  });

  E('rect', { x: -326, y: 128, width: 652, height: 74, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, taprG);
  T(taprG, 0, 156, '5 IB CONCEPTUAL UNDERSTANDINGS (CRITERION C):', { size: 15, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(taprG, 0, 186, '**A**udience  ·  **C**ontext  ·  **P**urpose  ·  **M**eaning  ·  **V**ariation', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  // 3. Showpiece 2: 3-Option Paper 1 Text-Type Traffic Light ('traffic')
  const trafG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, trafG);
  T(trafG, 0, -188, '3-OPTION TEXT-TYPE TRAFFIC LIGHT · CYBERBULLYING PROMPT', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trafG, 0, -158, 'Goal: Persuade **la directora** (usted) to adopt a mandatory digital-citizenship plan', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#7DD3FC', font: FB });

  // Traffic light housing on left
  E('rect', { x: -326, y: -124, width: 118, height: 318, rx: 24, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 4 }, trafG);
  const lampRed = E('circle', { cx: -267, cy: -66, r: 34, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 3 }, trafG);
  const lampAmb = E('circle', { cx: -267, cy: 36, r: 34, fill: '#F59E0B', stroke: '#FDE68A', 'stroke-width': 3 }, trafG);
  const lampGrn = E('circle', { cx: -267, cy: 138, r: 34, fill: '#22C55E', stroke: '#86EFAC', 'stroke-width': 3 }, trafG);
  const haloGrn = E('circle', { cx: -267, cy: 138, r: 58, fill: glow('#22C55E'), opacity: 0 }, trafG);

  // Three verdict cards aligned with the 3 lamps
  const tierDefs = [
    ['✗ INAPPROPRIATE · 1–2 / 6', 'Un diario personal', 'Private diary cannot persuade a headteacher!', '#EF4444', 'rgba(239,68,68,0.16)', -66],
    ['~ ACCEPTABLE · 3–4 / 6', 'Un artículo', 'Public awareness only — not a direct pitch to la directora', '#F59E0B', 'rgba(245,158,11,0.16)', 36],
    ['✓ MOST APPROPRIATE · 5–6 / 6', 'Una propuesta formal', 'Formal usted + Objective, action plan & expected impact!', '#22C55E', 'rgba(34,197,94,0.20)', 138],
  ];
  const tierCards = tierDefs.map(([badge, genre, why, col, bg, yy]) => {
    const cg = G(trafG); tr(cg, 64, yy);
    E('rect', { x: -248, y: -42, width: 508, height: 84, rx: 14, fill: bg, stroke: col, 'stroke-width': 3 }, cg);
    T(cg, -228, -14, badge, { size: 15, weight: 800, fill: col });
    T(cg, 240, -14, genre, { size: 19, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    T(cg, -228, 18, why, { size: 15, weight: 700, fill: '#F8FAFC', font: FB });
    return cg;
  });

  // 4. Worked Examples: Costa Rica Blog vs Alcaldesa Carta Formal ('examples')
  const exG = ibspbCompare(d.fg,
    { title: '✓ PROMPT A · UN BLOG', col: '#38BDF8',
      body: '**Eco-volunteering in Costa Rica** for young online travellers:\n\n• **Un blog** wins (tú/vosotros)\n• Catchy title: ¡Pura vida y cero residuos!\n• Comments CTA at the end\n• Beats informe & carta formal' },
    { title: '✓ PROMPT B · CARTA FORMAL', col: '#56D69B',
      body: '**Library closure** — write directly to **la alcaldesa**:\n\n• **Una carta formal** wins (usted)\n• **Estimada Sra. Alcaldesa:**\n• Closing: **Atentamente,**\n• Beats folleto & diario personal' },
    { w: 720 });

  // 5. High-Value Criterion C Conventions 2x2 Grid ('conventions')
  const convG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, convG);
  T(convG, 0, -180, 'CRITERION C GENRE CONVENTIONS AT A GLANCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const convTiles = [
    ['CARTA / CORREO FORMAL', 'Sender/date · Estimado/a Sr./Sra.:\nFormal usted · Quedo a su disposición\nClosing: Atentamente,', '#22C55E', -168, -62],
    ['PROPUESTA / INFORME', 'Clear title + Objetivo\nSubheadings: Contexto, Medidas\nse recomienda que + subjuntivo', '#38BDF8', 168, -62],
    ['ARTÍCULO vs EDITORIAL', 'Artículo de opinión: signed byline\nEditorial: speaks for whole paper,\ninstitutional nosotros, UNSIGNED!', '#FB7185', -168, 108],
    ['BLOG vs DIARIO PERSONAL', 'Blog: date, title, reader questions,\ninvite comments online\nDiario: Querido diario, private only!', '#F5B731', 168, 108],
  ];
  convTiles.forEach(([title, body, col, cx, cy]) => {
    E('rect', { x: cx - 156, y: cy - 72, width: 312, height: 146, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, convG);
    T(convG, cx, cy - 42, title, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    body.split('\n').forEach((ln, k) => {
      T(convG, cx, cy - 8 + k * 27, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    });
  });

  // 6. SL 4-Block vs HL 5-Block Word & Time Budget ('budget')
  const budG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, budG);
  T(budG, 0, -180, 'PARAGRAPH & TIME BUDGET · NEVER SKIP PROOFREADING', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // SL track
  T(budG, -322, -126, 'SL · 75 MIN · ~350 WORDS (4 BLOCKS)', { size: 18, weight: 800, fill: '#56D69B' });
  const slSegs = [
    ['7m\nPlan', 72, '#38BDF8'],
    ['Intro\n60w', 98, '#14B8A6'],
    ['Body 1\n110w', 162, '#22C55E'],
    ['Body 2\n115w', 162, '#16A34A'],
    ['End\n65w', 76, '#0D9488'],
    ['8m\nEdit!', 74, '#F5B731'],
  ];
  let sx = -322;
  const slBars = slSegs.map(([lbl, w, col]) => {
    const g = G(budG);
    E('rect', { x: sx, y: -110, width: w - 4, height: 58, rx: 8, fill: col }, g);
    T(g, sx + (w - 4) / 2, -85, lbl, { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB, lh: 16 });
    sx += w;
    return g;
  });

  // HL track
  T(budG, -322, 16, 'HL · 90 MIN · ~540 WORDS (5 BLOCKS + COUNTER-ARGUMENT)', { size: 18, weight: 800, fill: '#C4B5FD' });
  const hlSegs = [
    ['10m\nPlan', 72, '#38BDF8'],
    ['Hook\n75w', 86, '#8B5CF6'],
    ['Arg 1\n140w', 114, '#7C3AED'],
    ['Nuance\n140w', 114, '#6D28D9'],
    ['Counter\n115w', 110, '#FB7185'],
    ['End\n70w', 74, '#A78BFA'],
    ['10m\nEdit!', 74, '#F5B731'],
  ];
  let hx = -322;
  const hlBars = hlSegs.map(([lbl, w, col]) => {
    const g = G(budG);
    E('rect', { x: hx, y: 32, width: w - 4, height: 58, rx: 8, fill: col }, g);
    T(g, hx + (w - 4) / 2, 57, lbl, { size: 13, weight: 800, anchor: 'middle', fill: col === '#F5B731' || col === '#38BDF8' ? '#0F172A' : '#FFFFFF', font: FB, lh: 16 });
    hx += w;
    return g;
  });

  E('rect', { x: -322, y: 126, width: 644, height: 64, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, budG);
  T(budG, 0, 152, 'Quick Word-Count Hack: Count 1 line (~10–12 words) × lines written!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(budG, 0, 176, 'Always guard 8–10 minutes at the end to fix accents, agreement & subjunctive!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 7. Register Lock & Bullet Checklist ('register')
  const regG = ibspbCard(d.fg,
    '**NON-NEGOTIABLE PAPER 1 RULES:**\n✗  «Estimado Sr. Director: … Espero **tu** respuesta» (register drift!)\n✓  100% consistent **usted** from greeting to **Atentamente,**!\n✓  Tick off **every prompt bullet** (e.g., explain issue + propose solutions) so Criterion B stays uncapped!',
    { w: 710, size: 22, tab: 'REGISTER & PROMPT LOCK', tabCol: '#B91C1C', stroke: IBSPB.gold, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tapr') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('traffic') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('examples') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('conventions') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('budget') - 0.05, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('register') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'annoyed' } } });

  d.pop(specG, at('specs') + 0.06, end('specs') + 0.2, 780, 385);
  d.pop(taprG, at('tapr') + 0.06, end('tapr') + 0.2, 780, 385);
  d.pop(trafG, at('traffic') + 0.06, end('traffic') + 0.2, 780, 385);
  d.pop(exG, at('examples') + 0.06, end('examples') + 0.2, 780, 385);
  d.pop(convG, at('conventions') + 0.06, end('conventions') + 0.2, 780, 385);
  d.pop(budG, at('budget') + 0.06, end('budget') + 0.2, 780, 385);
  d.pop(regG, at('register') + 0.06, end('register') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('specs') && t <= end('specs') + 0.3) {
      critBars.forEach((b, i) => {
        const p = P(t, at('specs') + 0.3 + i * 0.4, 0.75, easeOut);
        attr(b.bar, 'width', Math.max(10, b.w * p));
      });
    }
    if (t >= at('tapr') && t <= end('tapr') + 0.3) {
      taprRows.forEach((rg, i) => op(rg, P(t, at('tapr') + 0.18 + i * 0.5, 0.35, pop)));
    }
    if (t >= at('traffic') && t <= end('traffic') + 0.3) {
      const elapsed = t - at('traffic');
      const pR = P(t, at('traffic') + 0.2, 0.35, pop);
      const pA = P(t, mid('traffic', 0.32), 0.35, pop);
      const pG = P(t, mid('traffic', 0.56), 0.4, pop);
      op(tierCards[0], pR);
      op(tierCards[1], pA);
      op(tierCards[2], pG);
      op(lampRed, pR > 0.1 ? (pG > 0.5 ? 0.35 : 1) : 0.2);
      op(lampAmb, pA > 0.1 ? (pG > 0.5 ? 0.35 : 1) : 0.2);
      op(lampGrn, pG > 0.1 ? 1 : 0.2);
      op(haloGrn, pG * (0.75 + 0.25 * wave(elapsed, 1.1)));
    }
    if (t >= at('budget') && t <= end('budget') + 0.3) {
      slBars.forEach((g, i) => op(g, P(t, at('budget') + 0.15 + i * 0.22, 0.3, pop)));
      hlBars.forEach((g, i) => op(g, P(t, mid('budget', 0.42) + i * 0.22, 0.3, pop)));
    }
  };
});
