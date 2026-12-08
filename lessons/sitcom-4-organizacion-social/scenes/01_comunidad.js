/* Scene 1: 4.1 Comunidad, voluntariado y usted (SL).
   Theme 4 Civic Architecture Hub (6 sub-topics) -> El Tejido Asociativo & TECHO Spotlight ->
   Showpiece: 5-Layer Tú -> Usted Cascade (S-P-V-I-C) -> Formal Usted Imperatives Flip Board ->
   Worked Example 1 (Directora Gómez) -> Regional Plural & Ustedeo de Confianza ->
   Worked Example 2 (Paper 1 Folleto Decision Board). */
scene('comunidad', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('registro'); d.who('modo'); d.who('sofia');

  // 1. Theme 4 Civic Architecture Hub ('scope')
  const hubG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, hubG);
  T(hubG, 0, -186, 'THEME 4: ORGANIZACIÓN SOCIAL — 6 ARENAS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const domeRing = E('circle', { cx: 0, cy: 14, r: 128, fill: 'none', stroke: 'rgba(245,183,49,0.45)', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, hubG);
  E('circle', { cx: 0, cy: 14, r: 62, fill: '#311E42', stroke: IBSPB.gold, 'stroke-width': 4 }, hubG);
  T(hubG, 0, 6, 'THEME 4', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hubG, 0, 28, 'SOCIEDAD', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const arenas = [
    ['Relaciones sociales', -215, -102, '#FB7185', true],
    ['Comunidad', 215, -102, '#22C55E', true],
    ['Compromiso social', -222, 14, '#F5B731', true],
    ['Educación', 222, 14, '#38BDF8', false],
    ['El mundo laboral', -215, 130, '#A78BFA', false],
    ['Ley y orden', 215, 130, '#14B8A6', false],
  ].map(([lbl, x, y, col, active]) => {
    E('line', { x1: x * 0.28, y1: 14 + (y - 14) * 0.35, x2: x * 0.56, y2: y, stroke: col, 'stroke-width': active ? 3.5 : 2.2, opacity: active ? 1 : 0.65 }, hubG);
    const ng = G(hubG); tr(ng, x, y);
    E('rect', { x: -114, y: -26, width: 228, height: 52, rx: 14, fill: active ? 'rgba(34,197,94,0.16)' : 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': active ? 3.2 : 2.4 }, ng);
    T(ng, 0, 6, lbl, { size: 16, weight: 800, anchor: 'middle', fill: col });
    return ng;
  });
  T(hubG, 0, 200, 'Beyond IGCSE uniforms → **civic governance, work, justice & mobility**!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. El Tejido Asociativo & TECHO Spotlight ('ong')
  const ongG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, ongG);
  T(ongG, 0, -186, 'EL TEJIDO ASOCIATIVO & VOLUNTARIADO', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ongCards = [
    ['ONG HISPANOHABLANTES', '#38BDF8', 'rgba(56,189,248,0.12)', -116,
      '• **Cruz Roja**, **Cáritas**, **Médicos Sin Fronteras**, **centros cívicos**',
      '• **TECHO** (Chile, **1997**): youth building housing in **18** LatAm countries'],
    ['VOLUNTARIADO JUVENIL', '#22C55E', 'rgba(34,197,94,0.12)', 4,
      '• **Bancos de alimentos** & **apoyo escolar** for disadvantaged youth',
      '• **Convivencia intergeneracional** (Madrid/Valencia) vs **la soledad no deseada**'],
    ['IB NUANCE: SOLIDARIDAD vs ASISTENCIALISMO', '#F5B731', 'rgba(245,183,49,0.12)', 124,
      '• **Solidaridad**: mutual civic support & **empoderamiento comunitario**',
      '• **Asistencialismo**: short-term top-down handouts without structural change'],
  ].map(([head, col, fill, cy, l1, l2]) => {
    const cg = G(ongG); tr(cg, 0, cy);
    E('rect', { x: -326, y: -48, width: 652, height: 96, rx: 14, fill, stroke: col, 'stroke-width': 2.8 }, cg);
    T(cg, -304, -18, head, { size: 16.5, weight: 800, fill: col });
    T(cg, -304, 10, l1, { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(cg, -304, 34, l2, { size: 14.2, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
    return cg;
  });

  // 3. Showpiece: 5-Layer Tú -> Usted Cascade (S-P-V-I-C) ('cascade')
  const casG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, casG);
  T(casG, 0, -188, 'S-P-V-I-C: THE 5-LAYER «TÚ → USTED» CASCADE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const spvicRows = [
    ['S', 'Saludo (:)', 'Hola alcalde,  ✗', 'Estimado Sr. Alcalde:  ✓ (COLON!)', '#FB7185'],
    ['P', 'Pronombres', 'te escribo · tu apoyo', 'le escribo · se · su apoyo', '#38BDF8'],
    ['V', 'Verbos (3.ª)', 'ayudes · participas', 'ayude · participa · considerara', '#22C55E'],
    ['I', 'Imperativos', 'ayuda · lee · dime', 'ayude · lea · dígame · no dude', '#F5B731'],
    ['C', 'Cierre', 'Un abrazo, / ¡Nos vemos!', 'Atentamente, / Le saluda…', '#14B8A6'],
  ].map(([let_, name, bad, good, col], i) => {
    const rg = G(casG); tr(rg, 0, -124 + i * 72);
    E('rect', { x: -326, y: -27, width: 46, height: 54, rx: 10, fill: col }, rg);
    T(rg, -303, 9, let_, { size: 26, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -270, y: -27, width: 596, height: 54, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.2 }, rg);
    T(rg, -254, -2, name, { size: 15.5, weight: 800, fill: col });
    T(rg, -254, 19, '✗ ' + bad, { size: 13.5, weight: 700, fill: '#FCA5A5', font: FB });
    T(rg, 18, 6, '→  ' + good, { size: 15, weight: 800, fill: '#56D69B', font: FB });
    return rg;
  });
  T(casG, 0, 206, 'Golden Rule (Criterion C): NEVER mix **tú** and **usted** in a formal text!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Formal Usted Imperative Vowel-Flip Board ('imp')
  const impG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, impG);
  T(impG, 0, -180, 'FORMAL «USTED» IMPERATIVES = PRES. SUBJ. (3.ª SING.)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -144, width: 310, height: 112, rx: 14, fill: 'rgba(244,63,94,0.14)', stroke: '#FB7185', 'stroke-width': 2.8 }, impG);
  T(impG, -169, -112, '-AR VERBS  →  -E', { size: 18, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(impG, -169, -80, 'apoyar → **apoye**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(impG, -169, -50, 'no dudar → **no dude**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: 14, y: -144, width: 310, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.8 }, impG);
  T(impG, 169, -112, '-ER / -IR VERBS  →  -A', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(impG, 169, -80, 'leer → **lea** · escribir → **escriba**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(impG, 169, -50, 'Irreg: **haga · ponga · venga · sea**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -324, y: -12, width: 648, height: 82, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, impG);
  T(impG, 0, 18, 'PRONOUN POSITION IN FORMAL COMMANDS:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(impG, 0, 50, 'Affirmative attaches: **díganos**  |  Negative precedes: **no nos olvide**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -324, y: 92, width: 648, height: 92, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, impG);
  T(impG, 0, 124, 'SPELLING SHIFTS (C → QU · G → GU · Z → C):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(impG, 0, 158, 'buscar → **busque**  ·  entregar → **entregue**  ·  organizar → **organice**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. Worked Example 1: Directora Gómez ('gomez')
  const gomG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, gomG);
  T(gomG, 0, -180, 'WORKED CONVERSION: DIRECTORA GÓMEZ (ONG)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -144, width: 648, height: 84, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, gomG);
  T(gomG, -304, -114, '✗ INFORMAL (TÚ):', { size: 14.5, weight: 800, fill: '#FCA5A5' });
  T(gomG, -304, -84, '«**Te** escribo para pedir**te** **tu** colaboración. **Ven** y **comparte** **tu** experiencia.»', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  const gom1 = G(gomG); tr(gom1, 0, 12);
  E('rect', { x: -324, y: -52, width: 648, height: 104, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, gom1);
  T(gom1, -304, -22, '✓ DIRECT FORMAL (USTED):', { size: 14.5, weight: 800, fill: '#56D69B' });
  T(gom1, -304, 6, '«**Le** escribo para pedir**le** **su** colaboración. **Venga** a nuestro centro', { size: 15.8, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(gom1, -304, 34, 'cívico y **comparta** **su** experiencia con los jóvenes.»', { size: 15.8, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const gom2 = G(gomG); tr(gom2, 0, 134);
  E('rect', { x: -324, y: -48, width: 648, height: 96, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2.8 }, gom2);
  T(gom2, -304, -18, '★ DIPLOMATIC IB UPGRADE + YOUR TURN:', { size: 14.5, weight: 800, fill: '#5EEAD4' });
  T(gom2, -304, 10, '«Me dirijo a **usted** para **solicitar su** colaboración…»', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gom2, -304, 36, 'Negative imperative fix: «no dudes» → **«no dude en contactarnos»**!', { size: 15, weight: 800, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 6. Regional Plural & Ustedeo de Confianza ('region')
  const regG = ibspbCompare(d.fg,
    { title: 'ESPAÑA (SPAIN)', col: '#38BDF8',
      body: '• Informal plural: **vosotros**\n  (¿participáis? / vuestro)\n• Formal plural: **ustedes**\n  (¿participan? / su)\n\nPick ONE coherent regional norm in Paper 1!' },
    { title: 'LATINOAMÉRICA', col: '#F5B731',
      body: '• BOTH formal & informal plural: **ustedes** (¿participan?)\n\n• **Ustedeo de confianza** (Bogotá, Antioquia & Costa Rica): **usted** used warmly with close friends!' },
    { w: 720 });

  // 7. Worked Example 2: Paper 1 Folleto Decision Board ('folleto')
  const folG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, folG);
  T(folG, 0, -180, 'PAPER 1 STRATEGY: NEIGHBOURHOOD RECYCLING DRIVE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fOpts = [
    ['✗ DIARIO PERSONAL', 'Private & reflective — cannot mobilize local residents.', '#EF4444', 'rgba(239,68,68,0.12)', -108],
    ['✗ INFORME', 'Objective data analysis for an institution — not public persuasion.', '#EF4444', 'rgba(239,68,68,0.12)', -22],
    ['✓ FOLLETO (BROCHURE / LEAFLET)', 'Headings · Bullets · ¿Cuándo? ¿Dónde? ¿Cómo participar? · Call to action!', '#22C55E', 'rgba(34,197,94,0.18)', 76],
  ].map(([head, body, col, fill, cy]) => {
    const fg_ = G(folG); tr(fg_, 0, cy);
    const h = cy > 40 ? 96 : 68;
    E('rect', { x: -324, y: -h / 2, width: 648, height: h, rx: 14, fill, stroke: col, 'stroke-width': cy > 40 ? 3.5 : 2.2 }, fg_);
    T(fg_, -302, cy > 40 ? -16 : -6, head, { size: 17.5, weight: 800, fill: col });
    T(fg_, -302, cy > 40 ? 12 : 18, body, { size: 14.8, weight: 700, fill: '#F8FAFC', font: FB });
    if (cy > 40) T(fg_, -302, 36, 'Register: **ustedes** or inclusive **«¡Construyamos juntos un barrio solidario!»**', { size: 13.5, weight: 800, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
    return fg_;
  });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ong') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('cascade') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('imp') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('gomez') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('region') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('folleto') - 0.05, { set: 'room', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'smug' } } });

  d.pop(hubG, at('scope') + 0.06, end('scope') + 0.2, 780, 385);
  d.pop(ongG, at('ong') + 0.06, end('ong') + 0.2, 780, 385);
  d.pop(casG, at('cascade') + 0.06, end('cascade') + 0.2, 780, 385);
  d.pop(impG, at('imp') + 0.06, end('imp') + 0.2, 780, 385);
  d.pop(gomG, at('gomez') + 0.06, end('gomez') + 0.2, 780, 385);
  d.pop(regG, at('region') + 0.06, end('region') + 0.2, 780, 385);
  d.pop(folG, at('folleto') + 0.06, end('folleto') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('scope') && t <= end('scope') + 0.3) {
      if (!S.reduce) attr(domeRing, 'stroke-dashoffset', (t * 22) % 36);
      arenas.forEach((ng, i) => op(ng, P(t, at('scope') + 0.1 + i * 0.28, 0.35, pop)));
    }
    if (t >= at('ong') && t <= end('ong') + 0.3) {
      ongCards.forEach((cg, i) => op(cg, P(t, at('ong') + 0.1 + i * 0.55, 0.38, pop)));
    }
    if (t >= at('cascade') && t <= end('cascade') + 0.3) {
      spvicRows.forEach((rg, i) => op(rg, P(t, at('cascade') + 0.12 + i * 0.48, 0.35, pop)));
    }
    if (t >= at('gomez') && t <= end('gomez') + 0.3) {
      op(gom1, P(t, mid('gomez', 0.25), 0.4, pop));
      op(gom2, P(t, mid('gomez', 0.62), 0.4, pop));
    }
    if (t >= at('folleto') && t <= end('folleto') + 0.3) {
      fOpts.forEach((fg_, i) => op(fg_, P(t, at('folleto') + 0.12 + i * 0.5, 0.35, pop)));
    }
  };
});
