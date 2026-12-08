/* Scene 3: 4.3 Ley, orden y ciudadanía (SL).
   Justice Debate Compare (Punitive vs Restorative) -> Showpiece: Youth Civic Participation Map ->
   3 Legal Cousins (ley / derecho / justicia) -> Paper 2 Reading Minimal Justification Highlighter ->
   Concessive Balance Beam (Aunque + Indicativo vs Subjuntivo) -> Bridge to Si-Clauses. */
scene('leyorden', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('registro'); d.who('modo'); d.who('sofia');

  // 1. Justice Debate Compare ('justice')
  const justG = ibspbCompare(d.fg,
    { title: 'EL CASTIGO PUNITIVO', col: '#FB7185',
      body: '• Harsher prison sentences\n• Lowering **responsabilidad penal juvenil**\n• Question: Does punishment alone cut **la reincidencia**?' },
    { title: 'JUSTICIA RESTAURATIVA', col: '#56D69B',
      body: '• **La reinserción social** & prison education\n• **Trabajos en beneficio de la comunidad**\n• Grounded in **el estado de derecho** & **seguridad ciudadana**' },
    { w: 720 });

  // 2. Showpiece: Youth Civic Participation Map ('civic')
  const civG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, civG);
  T(civG, 0, -186, 'PARTICIPACIÓN CIUDADANA JUVENIL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const civRows = [
    ['VOTO JOVEN (AGE 16)', '#22C55E', 'rgba(34,197,94,0.14)', -116,
      '• **Argentina** & **Ecuador**: optional voting right from age **16**',
      '• Debates political literacy & school civic education'],
    ['PRESUPUESTOS PARTICIPATIVOS', '#38BDF8', 'rgba(56,189,248,0.14)', 4,
      '• **Decide Madrid** + municipalities in **Peru** & **Chile** (from age 16)',
      '• Residents propose & vote directly on neighbourhood spending'],
    ['DERECHOS, DEBERES Y ACCIÓN CÍVICA', '#F5B731', 'rgba(245,183,49,0.14)', 124,
      '• **Consejos de la juventud**, **manifestaciones pacíficas**, digital petitions',
      '• Balancing **libertad de expresión** vs **discursos de odio**'],
  ].map(([head, col, fill, cy, l1, l2]) => {
    const rg = G(civG); tr(rg, 0, cy);
    E('rect', { x: -326, y: -48, width: 652, height: 96, rx: 14, fill, stroke: col, 'stroke-width': 2.8 }, rg);
    T(rg, -304, -18, head, { size: 17, weight: 800, fill: col });
    T(rg, -304, 10, l1, { size: 14.8, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(rg, -304, 34, l2, { size: 14.2, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
    return rg;
  });

  // 3. Three Legal Cousins Precision Card ('lexis')
  const lexG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, lexG);
  T(lexG, 0, -158, 'DON’T BLUR THREE LEGAL COUSINS!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cousins = [
    ['LA LEY', 'A specific statute or piece of legislation', '«aprobar una ley educativa»', '#FB7185', -216],
    ['EL DERECHO', 'A legal right OR the field of law', '«derecho a la vivienda»', '#38BDF8', 0],
    ['LA JUSTICIA', 'The justice system or moral fairness', '«justicia restaurativa»', '#56D69B', 216],
  ].map(([term, def, ex, col, cx]) => {
    const cg = G(lexG); tr(cg, cx, 18);
    E('rect', { x: -100, y: -124, width: 200, height: 248, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -82, term, { size: 19, weight: 800, anchor: 'middle', fill: col });
    ibspbWrap(def, 15, 174, FB, 700).forEach((ln, k) => T(cg, 0, -34 + k * 24, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    T(cg, 0, 74, ex, { size: 13, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    return cg;
  });

  // 4. Paper 2 Reading Minimal-Justification Highlighter ('reading')
  const readG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, readG);
  T(readG, 0, -188, 'PAPER 2 READING: MINIMAL JUSTIFICATION QUOTE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -154, width: 652, height: 158, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#64748B', 'stroke-width': 2.2 }, readG);
  T(readG, -306, -124, '«Aunque muchos ciudadanos reclaman penas de prisión más severas', { size: 15.2, weight: 700, fill: '#94A3B8', font: FB });
  T(readG, -306, -98, 'ante el repunte de hurtos menores,', { size: 15.2, weight: 700, fill: '#94A3B8', font: FB });

  // Animated green highlight behind the exact minimal clause
  const hi1 = E('rect', { x: -310, y: -80, width: 620, height: 26, rx: 6, fill: 'rgba(34,197,94,0.28)' }, readG);
  const hi2 = E('rect', { x: -310, y: -52, width: 575, height: 26, rx: 6, fill: 'rgba(34,197,94,0.28)' }, readG);
  T(readG, -306, -61, '**los criminólogos subrayan que la educación laboral dentro de los**', { size: 15.2, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(readG, -306, -33, '**centros penitenciarios reduce la reincidencia en un cuarenta por ciento.**»', { size: 15.2, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -326, y: 24, width: 652, height: 68, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.2 }, readG);
  T(readG, -306, 52, 'STATEMENT: Criminologists believe harsher prison sentences work best.', { size: 15, weight: 700, fill: '#FEE2E2', font: FB });
  T(readG, -306, 78, 'WHO holds that view? Muchos ciudadanos — NOT the criminologists!', { size: 14, weight: 800, fill: '#FCA5A5', font: FB });

  const verdG = G(readG); tr(verdG, 0, 152);
  E('rect', { x: -326, y: -42, width: 652, height: 84, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3 }, verdG);
  T(verdG, 0, -10, '✓ VERDICT: FALSE', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(verdG, 0, 20, 'Copy ONLY the green exact Spanish clause — zero extra words!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Concessive Balance Beam: Aunque + Indicativo vs Subjuntivo ('concess')
  const conG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, conG);
  T(conG, 0, -176, 'CONCESSIVE SCALE: AUNQUE · SI BIEN · A PESAR DE QUE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const beam = G(conG); tr(beam, 0, -118);
  E('line', { x1: -230, y1: 0, x2: 230, y2: 0, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, beam);
  E('circle', { r: 10, fill: '#FFE45C' }, beam);
  E('polygon', { points: '-14,22 0,4 14,22', fill: '#64748B' }, conG); tr(conG.lastChild, 0, -118);

  E('rect', { x: -326, y: -76, width: 312, height: 196, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, conG);
  T(conG, -170, -44, 'AUNQUE + INDICATIVO', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(conG, -170, -14, '= KNOWN FACT ("even though")', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(conG, -170, 20, '«Aunque muchos ciudadanos', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(conG, -170, 44, '**reclaman** penas severas…»', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(conG, -170, 86, 'Fact they DO demand it!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 14, y: -76, width: 312, height: 196, rx: 16, fill: 'rgba(244,63,94,0.14)', stroke: '#FB7185', 'stroke-width': 3 }, conG);
  T(conG, 170, -44, 'AUNQUE + SUBJUNTIVO', { size: 17, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(conG, 170, -14, '= HYPOTHETICAL ("even if")', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(conG, 170, 20, '«Aunque el presupuesto', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(conG, 170, 44, '**sea** limitado, actuaremos.»', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FB7185', font: FB });
  T(conG, 170, 86, 'Uncertain / hypothetical!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(conG, 0, 168, 'Paper 2 tip: concessive clauses state the OPPOSING view before the real stance!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 6. Bridge card to Si-Clauses ('bridge')
  const brG = ibspbCard(d.fg,
    '**POLICY DEBATE = CONDITIONAL GRAMMAR**\n• What happens **if we act**? → **Tipo 1**\n• What **would** happen **if we reformed**? → **Tipo 2**\n• What **would have** happened **if we had acted**? → **Tipo 3**',
    { w: 700, size: 22, tab: 'NEXT: SI-CLAUSE ENGINE', tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('civic') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('lexis') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('reading') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('concess') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('bridge') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(justG, at('justice') + 0.06, end('justice') + 0.2, 780, 385);
  d.pop(civG, at('civic') + 0.06, end('civic') + 0.2, 780, 385);
  d.pop(lexG, at('lexis') + 0.06, end('lexis') + 0.2, 780, 385);
  d.pop(readG, at('reading') + 0.06, end('reading') + 0.2, 780, 385);
  d.pop(conG, at('concess') + 0.06, end('concess') + 0.2, 780, 385);
  d.pop(brG, at('bridge') + 0.06, end('bridge') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('civic') && t <= end('civic') + 0.3) {
      civRows.forEach((rg, i) => op(rg, P(t, at('civic') + 0.12 + i * 0.52, 0.38, pop)));
    }
    if (t >= at('lexis') && t <= end('lexis') + 0.3) {
      cousins.forEach((cg, i) => op(cg, P(t, at('lexis') + 0.1 + i * 0.4, 0.35, pop)));
    }
    if (t >= at('reading') && t <= end('reading') + 0.3) {
      const pHi = P(t, mid('reading', 0.35), 0.7, ease);
      attr(hi1, 'width', (620 * pHi).toFixed(1));
      attr(hi2, 'width', (575 * clamp((pHi - 0.25) / 0.75)).toFixed(1));
      op(verdG, P(t, mid('reading', 0.62), 0.35, pop));
    }
    if (t >= at('concess') && t <= end('concess') + 0.3 && !S.reduce) {
      tr(beam, 0, -118, 1, Math.sin((t - at('concess')) * 1.8) * 6);
    }
  };
});
