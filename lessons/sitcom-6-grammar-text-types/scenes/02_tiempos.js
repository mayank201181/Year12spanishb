/* Scene 2: Past Subjunctive & Si-Clause Machine (SL).
   Showpiece 1: Imperfect Subjunctive -ra/-se Forge (ellos preterite - ron + -ra/-se + nosotros accent!) ->
   Compound Subjunctives (Present Perfect & Pluperfect) -> Sequence of Tenses (Concordancia temporal)
   2-Zone Router -> Showpiece 2: 3-Tier Si-Clause Time Machine (Type 1 Real, Type 2 Hypothetical with
   red ban on Si tendría, Type 3 Past Regret) -> Como si Lock -> Rapid Check (redujera, hubiéramos reducido,
   tuviera, pudieran). */
scene('tiempos', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('modo'); d.who('profe_gil'); d.who('registro'); d.who('sofia');

  // 1. Showpiece 1: Imperfect Subjunctive -ra / -se Forge ('impform')
  const forgeG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, forgeG);
  T(forgeG, 0, -186, 'IMPERFECT SUBJUNCTIVE FORGE (ZERO STEM EXCEPTIONS!)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3-step pipeline boxes
  const pipe = [
    ['STEP 1', 'ellos preterite', 'hablaron / tuvieron', -222, '#38BDF8'],
    ['STEP 2', 'drop -ron', 'habla- / tuvie-', 0, '#F5B731'],
    ['STEP 3', 'add -ra or -se', '-ra, -ras, -´ramos, -ran', 222, '#56D69B'],
  ];
  pipe.forEach(([st, hd, sub, cx, col]) => {
    E('rect', { x: cx - 98, y: -154, width: 196, height: 102, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, forgeG);
    T(forgeG, cx, -126, st, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(forgeG, cx, -98, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(forgeG, cx, -70, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  const ar1 = arrow(forgeG, -122, -102, -100, -102, { color: '#FFE45C', width: 4, head: 11 });
  const ar2 = arrow(forgeG, 100, -102, 122, -102, { color: '#56D69B', width: 4, head: 11 });

  // Irregular preterite stem conversions grid
  const convs = [
    ['hablaron → **habláramos**', -164, -8],
    ['tuvieron → **tuviéramos**', 164, -8],
    ['redujeron → **redujera**', -164, 52],
    ['durmieron → **durmieran**', 164, 52],
  ].map(([txt, cx, yy]) => {
    const cg = G(forgeG); tr(cg, cx, yy);
    E('rect', { x: -152, y: -22, width: 304, height: 46, rx: 10, fill: 'rgba(244,63,94,0.16)', stroke: IBSPB.rose, 'stroke-width': 2 }, cg);
    T(cg, 0, 7, txt, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return cg;
  });

  // Nosotros accent badge
  const accBox = G(forgeG); tr(accBox, 0, 146);
  E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: IBSPB.gold, 'stroke-width': 3 }, accBox);
  T(accBox, 0, -12, '★ NOSOTROS ACCENT: habláramos · tuviéramos · pudiéramos', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(accBox, 0, 20, 'Alternative -se endings (-se, -ses, -´semos, -sen) are 100% equivalent!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 2. Compound Subjunctives ('compound')
  const compG = ibspbCompare(d.fg,
    { title: 'PRESENT PERFECT SUBJ.', col: '#56D69B',
      body: '**haya / hayas / hayamos / hayan**\n+ past participle\n\nMain verb = Present / Future\nSubordinate = Already done!\n\n«Me alegra mucho que **hayas aprobado** el examen.»' },
    { title: 'PLUPERFECT SUBJ.', col: '#FB7185',
      body: '**hubiera / hubiese** (**hubiéramos**)\n+ past participle\n\nPast counterfactuals, Type 3 **si**,\n& past regrets with **Ojalá**!\n\n«Ojalá **hubiéramos reciclado** más durante la última década.»' },
    { w: 724 });

  // 3. Sequence of Tenses 2-Zone Router ('sequence')
  const seqG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, seqG);
  T(seqG, 0, -180, 'SEQUENCE OF TENSES (CONCORDANCIA TEMPORAL)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top row: Present Zone
  const pz = G(seqG); tr(pz, 0, -78);
  E('rect', { x: -326, y: -68, width: 256, height: 136, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, pz);
  T(pz, -198, -36, 'PRESENT ZONE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pz, -198, -8, 'Present · Future · Perf. · Imp.', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pz, -198, 28, '«El director **pide** que…»', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const sArr1 = arrow(pz, -66, 0, -14, 0, { color: '#56D69B', width: 5, head: 13 });
  E('rect', { x: -8, y: -68, width: 334, height: 136, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 2.5 }, pz);
  T(pz, 159, -36, 'PRESENT / PERFECT SUBJ.', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pz, 159, -2, '…que **respetemos** las normas.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(pz, 159, 34, '…que ya **hayan aprobado** la ley.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#5EEAD4', font: FB });

  // Bottom row: Past / Conditional Zone
  const pastz = G(seqG); tr(pastz, 0, 92);
  E('rect', { x: -326, y: -68, width: 256, height: 136, rx: 14, fill: 'rgba(167,139,250,0.18)', stroke: '#A78BFA', 'stroke-width': 2.5 }, pastz);
  T(pastz, -198, -36, 'PAST / CONDITIONAL', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(pastz, -198, -8, 'Preterite · Imperf. · Cond.', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pastz, -198, 28, '«**Pidió / Pediría** que…»', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#C4B5FD', font: FB });

  const sArr2 = arrow(pastz, -66, 0, -14, 0, { color: '#FB7185', width: 5, head: 13 });
  E('rect', { x: -8, y: -68, width: 334, height: 136, rx: 14, fill: 'rgba(244,63,94,0.16)', stroke: IBSPB.rose, 'stroke-width': 2.5 }, pastz);
  T(pastz, 159, -36, 'IMPERF. / PLUPERF. SUBJ.', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(pastz, 159, -2, '…que **respetáramos** las normas.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pastz, 159, 34, '…que no **hubieran consultado**.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FDA4AF', font: FB });

  // 4. Showpiece 2A: 3-Tier Si-Clause Time Machine (Tiers 1 & 2) ('si12')
  const si12G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, si12G);
  T(si12G, 0, -186, '3-TIER SI-CLAUSE TIME MACHINE (TYPES 1 & 2)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const t1Box = G(si12G); tr(t1Box, 0, -92);
  E('rect', { x: -326, y: -58, width: 652, height: 118, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, t1Box);
  T(t1Box, -304, -26, 'TYPE 1 · REAL / LIKELY', { size: 16.5, weight: 800, fill: '#56D69B' });
  T(t1Box, 304, -26, 'Si + Pres. Indicativo → Futuro / Pres.', { size: 15, weight: 800, anchor: 'end', fill: '#BBF7D0', font: FB });
  T(t1Box, -304, 18, '«Si **reducimos** el consumo eléctrico, **ahorraremos** energía.»', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const t2Box = G(si12G); tr(t2Box, 0, 48);
  E('rect', { x: -326, y: -60, width: 652, height: 122, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: IBSPB.gold, 'stroke-width': 3 }, t2Box);
  T(t2Box, -304, -28, 'TYPE 2 · HYPOTHETICAL NOW', { size: 16.5, weight: 800, fill: '#FFE45C' });
  T(t2Box, 304, -28, 'Si + Imperf. Subj. (-ra) → Condicional', { size: 15, weight: 800, anchor: 'end', fill: '#FDE68A', font: FB });
  T(t2Box, -304, 14, '«Si **tuviera** más financiación, **crearía** una biblioteca bilingüe.»', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(t2Box, -304, 44, '«Si los ayuntamientos **construyeran** carriles bici, **habría** menos atascos.»', { size: 15, weight: 700, fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  const banBox = G(si12G); tr(banBox, 0, 166);
  E('rect', { x: -326, y: -36, width: 652, height: 70, rx: 12, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3 }, banBox);
  T(banBox, 0, 7, '✗  NEVER put Condicional after «si»:  Si tendría · Si habría  = EXAM KILLER!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 5. Showpiece 2B: Type 3 Past Regret ('si3')
  const si3G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, si3G);
  T(si3G, 0, -168, 'TIME MACHINE · TIER 3: COUNTERFACTUAL PAST REGRET', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  E('rect', { x: -324, y: -130, width: 648, height: 84, rx: 14, fill: 'rgba(244,63,94,0.18)', stroke: IBSPB.rose, 'stroke-width': 3 }, si3G);
  T(si3G, 0, -96, 'Si + Pluscuamperfecto de Subjuntivo  →  Condicional Compuesto', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(si3G, 0, -64, 'hubiera / hubiese + participio   →   habría / habríamos + participio', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  const si3Ex = G(si3G); tr(si3Ex, 0, 62);
  E('rect', { x: -324, y: -74, width: 648, height: 152, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, si3Ex);
  T(si3Ex, 0, -34, '«Si **hubiéramos protegido** el humedal,', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(si3Ex, 0, 6, 'no se **habría perdido** la biodiversidad.»', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(si3Ex, 0, 50, 'Past condition that CANNOT be changed → instant Band 10–12 sophistication!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Bonus Como si Lock ('comosi')
  const comoG = ibspbCard(d.fg,
    '**COMO SI ("as if") — ALWAYS PAST SUBJUNCTIVE!**\nEven when the main verb is in the PRESENT tense:\n\n✓  «Actúan **como si no existiera** la crisis climática.»\n✗  NEVER «Actúan como si no existe» or «habla como si sabe»!',
    { w: 710, size: 22, tab: 'BONUS TRAP · COMO SI LOCK', tabCol: '#9F1239', stroke: IBSPB.gold, boldFill: '#56D69B' });

  // 7. Rapid Check ('check')
  const chkG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, chkG);
  T(chkG, 0, -174, 'WORKED CHECK · IMPERFECT & PLUPERFECT SUBJ.', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const chkRows = [
    ['RECOMMEND', 'El comité recomendó que **redujera** el plástico.', -108],
    ['PAST REGRET', 'Ojalá **hubiéramos reducido** más antes.', -24],
    ['CONDITIONAL', 'Sería ideal que cada barrio **tuviera** un centro.', 60],
    ['TYPE 2 SI', 'Si **pudieran** votar, participaría más gente joven.', 144],
  ].map(([tag, desc, yy]) => {
    const rg = G(chkG); tr(rg, 0, yy);
    E('rect', { x: -328, y: -26, width: 152, height: 52, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBSPB.gold, 'stroke-width': 2 }, rg);
    T(rg, -252, 6, tag, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -158, 6, desc, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });
  chkG.step = n => chkRows.forEach((rg, i) => op(rg, clamp(n - i)));

  d.shot(0, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('compound') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('sequence') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('si12') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('si3') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('comosi') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 240, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('check') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(forgeG, at('impform') + 0.06, end('impform') + 0.2, 780, 385);
  d.pop(compG, at('compound') + 0.06, end('compound') + 0.2, 780, 385);
  d.pop(seqG, at('sequence') + 0.06, end('sequence') + 0.2, 780, 385);
  d.pop(si12G, at('si12') + 0.06, end('si12') + 0.2, 780, 385);
  d.pop(si3G, at('si3') + 0.06, end('si3') + 0.2, 780, 385);
  d.pop(comoG, at('comosi') + 0.06, end('comosi') + 0.2, 780, 385);
  d.pop(chkG, at('check') + 0.06, end('check') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('impform') && t <= end('impform') + 0.3) {
      ar1.set(P(t, at('impform') + 0.35, 0.45, easeOut));
      ar2.set(P(t, mid('impform', 0.25), 0.45, easeOut));
      convs.forEach((cg, i) => op(cg, P(t, mid('impform', 0.42) + i * 0.25, 0.3, pop)));
      op(accBox, P(t, mid('impform', 0.65), 0.38, pop));
    }
    if (t >= at('sequence') && t <= end('sequence') + 0.3) {
      sArr1.set(P(t, at('sequence') + 0.35, 0.55, easeOut));
      op(pastz, P(t, mid('sequence', 0.44), 0.42, pop));
      sArr2.set(P(t, mid('sequence', 0.55), 0.55, easeOut));
    }
    if (t >= at('si12') && t <= end('si12') + 0.3) {
      op(t2Box, P(t, mid('si12', 0.38), 0.4, pop));
      op(banBox, P(t, mid('si12', 0.72), 0.35, pop));
    }
    if (t >= at('si3') && t <= end('si3') + 0.3) {
      op(si3Ex, P(t, mid('si3', 0.35), 0.42, pop));
    }
    if (t >= at('check') && t <= end('check') + 0.3) {
      chkG.step(1 + (t - at('check')) / 1.8);
    }
  };
});
