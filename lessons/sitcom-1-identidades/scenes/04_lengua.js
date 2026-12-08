/* Scene 4: Lengua e identidad en el mundo hispanohablante (SL).
   Three-city pluricentric comparison + coger taboo -> Showpiece 1: 4-Quadrant Hispanophone
   Linguistic Perspectives Map -> Seseo vs Distinción vs Ceceo -> Showpiece 2: Animated Voseo
   Conjugator Machine -> Regional lexis matrix -> Spain's 3 co-official languages ->
   Latin America's indigenous languages (Quechua, Guaraní, Náhuatl) -> Spanglish code-switching. */
scene('lengua', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('cultura'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('sofia');

  // 1. Three-City Pluricentric Comparison ('cities')
  const citG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, citG);
  T(citG, 0, -180, '500M+ NATIVE SPEAKERS · 21 COUNTRIES · LENGUA POLICÉNTRICA', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cities = [
    ['MADRID (Spain)', '«¿**Vosotros tenéis** ganas de **coger** el **autobús** o ir en **coche**?»', '#FB7185', -106],
    ['CIUDAD DE MÉXICO', '«¿**Ustedes tienen** ganas de **tomar** el **camión** o ir en **carro**?»', '#38BDF8', -24],
    ['BUENOS AIRES (Arg)', '«¿**Vos tenés** ganas de **tomarte** el **colectivo** o ir en **auto**?»', '#56D69B', 58],
  ].map(([city, line, col, yy]) => {
    const cg = G(citG); tr(cg, 0, yy);
    E('rect', { x: -326, y: -32, width: 652, height: 68, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, -308, -6, city, { size: 16.5, weight: 800, fill: col });
    T(cg, -308, 22, line, { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return cg;
  });

  E('rect', { x: -326, y: 118, width: 652, height: 74, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, citG);
  T(citG, 0, 148, 'TABOO ALERT: Peninsular **coger** (take/catch) is vulgar in Latin America!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(citG, 0, 174, 'Use **tomar** or **agarrar** in Mexico, Argentina & across Latin America (+ 40M+ speakers in the US!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 2. Showpiece: 4-Quadrant Hispanophone Linguistic Perspectives Map ('map')
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -186, 'MAPA DE LA DIVERSIDAD LINGÜÍSTICA HISPANOHABLANTE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const quads = [
    ['1. ESPAÑA PENINSULAR', '• Distinción (/θ/ vs /s/) · vosotros\n• coche, ordenador, móvil\n• Cooficiales: catalán, gallego, euskera', -168, -68, '#FB7185'],
    ['2. RÍO DE LA PLATA (Arg/Uru)', '• Seseo · sheísmo (ll/y → sh) · ustedes\n• Voseo: vos hablás, tenés, sos, ¡vení!\n• Paraguay: bilingüismo guaraní', 168, -68, '#14B8A6'],
    ['3. MÉXICO, CARIBE Y ANDES', '• Seseo · universal plural ustedes\n• carro/camión (MX), guagua (Caribe)\n• Originarias: náhuatl, quechua, maya', -168, 92, '#38BDF8'],
    ['4. DIÁSPORA Y ESPANGLISH', '• Alternancia de códigos (code-switching)\n• 40M+ US Hispanic speakers\n• Marker of bicultural identity!', 168, 92, '#A78BFA'],
  ].map(([title, body, cx, cy, col]) => {
    const qg = G(mapG); tr(qg, cx, cy);
    E('rect', { x: -158, y: -72, width: 316, height: 144, rx: 14, fill: 'rgba(15,23,42,0.90)', stroke: col, 'stroke-width': 3 }, qg);
    T(qg, -142, -44, title, { size: 15.5, weight: 800, fill: col });
    body.split('\n').forEach((ln, k) => T(qg, -142, -12 + k * 28, ln, { size: 14, weight: 700, fill: '#F8FAFC', font: FB }));
    return qg;
  });
  T(mapG, 0, 198, 'Every standard variety is valid — Paper 2 Listening deliberately mixes global accents!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Phonology & Pronouns: Seseo vs Distinción vs Ceceo ('phonology')
  const phG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, phG);
  T(phG, 0, -174, 'PHONOLOGY & PLURAL PRONOUNS ACROSS THE WORLD', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Seseo hero bar (>90%)
  E('rect', { x: -326, y: -140, width: 652, height: 112, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, phG);
  T(phG, -304, -104, 'SESEO (>90% of speakers!) + universal plural USTEDES', { size: 18.5, weight: 800, fill: '#56D69B' });
  T(phG, -304, -74, 'All of Latin America + Canary Islands + parts of Andalusia', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(phG, -304, -48, 'z, ce, ci, s ALL pronounced /s/  →  caza = casa', { size: 16, weight: 800, fill: '#FFE45C', font: FB });

  // Distinción + Ceceo split
  E('rect', { x: -326, y: -10, width: 318, height: 124, rx: 14, fill: 'rgba(251,113,133,0.14)', stroke: '#FB7185', 'stroke-width': 2.5 }, phG);
  T(phG, -167, 22, 'DISTINCIÓN + VOSOTROS', { size: 17, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(phG, -167, 50, 'Northern & central Spain', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(phG, -167, 76, 'z, ce/ci = /θ/  ·  s = /s/', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(phG, -167, 100, '(caza ≠ casa)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 8, y: -10, width: 318, height: 124, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, phG);
  T(phG, 167, 22, 'CECEO & PAPER 2 AUDIO', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(phG, 167, 50, 'Ceceo: rural southern Andalusia', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(phG, 167, 76, 'Rioplatense sheísmo: ll / y → sh', { size: 14.5, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });
  T(phG, 167, 100, 'Caribbean: aspirated final -s', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(phG, 0, 166, 'Paper 2 Listening Tip: train your ear for **sheísmo**, **aspirated -s**, and **/θ/**!', { size: 17, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Showpiece: Animated Voseo Conjugator Machine ('voseo')
  const vosG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, vosG);
  T(vosG, 0, -180, 'RIOPLATENSE VOSEO IN 3 SECONDS (Arg · Uru · Par · CA · Col)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Formula strip
  E('rect', { x: -324, y: -148, width: 648, height: 54, rx: 12, fill: 'rgba(20,184,166,0.20)', stroke: '#14B8A6', 'stroke-width': 3 }, vosG);
  T(vosG, 0, -114, 'RULE:  Drop **-r**  →  Add **-s**  →  Accent the last  (**ZERO stem diphthongs!**)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const vRows = [
    ['hablar', 'hablás', '¡hablá!', -56],
    ['tener (NO tienés!)', 'tenés', '¡tené!', 2],
    ['poder (NO puedés!)', 'podés', '—', 60],
    ['vivir / venir', 'vivís', '¡vení!', 118],
  ].map(([inf, pres, imp, yy]) => {
    const rg = G(vosG); tr(rg, 0, yy);
    E('rect', { x: -324, y: -22, width: 648, height: 46, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(94,234,212,0.5)', 'stroke-width': 2 }, rg);
    T(rg, -304, 7, inf, { size: 16.5, weight: 700, fill: '#E2E8F0', font: FB });
    T(rg, 4, 7, 'vos ' + pres, { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(rg, 232, 7, 'Cmd: ' + imp, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return rg;
  });

  E('rect', { x: -324, y: 152, width: 648, height: 48, rx: 12, fill: 'rgba(244,63,94,0.18)', stroke: IBSPB.rose, 'stroke-width': 2.5 }, vosG);
  T(vosG, 0, 182, 'Only 2 irregulars:  **ser → vos sos**   ·   imperative **ir → ¡andá!**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Regional Lexis Matrix ('lexis')
  const lexG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, lexG);
  T(lexG, 0, -174, 'EL LÉXICO REGIONAL (PICK ONE VARIETY & STAY CONSISTENT!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lexRows = [
    ['Car', '**el coche** (Spain) · **el carro** (MX/CO/Carib) · **el auto** (Arg/Chi)', -98],
    ['Computer', '**el ordenador** (Spain) · **la computadora** (Latin America)', -24],
    ['Bus', '**autobús** (ES) · **camión** (MX) · **colectivo** (AR) · **guagua** (Carib)', 50],
    ['Mobile', '**el móvil** (Spain) · **el celular** (Latin America)', 124],
  ].map(([tag, desc, yy]) => {
    const rg = G(lexG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -26, width: 122, height: 52, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBSPB.gold, 'stroke-width': 2 }, rg);
    T(rg, -265, 7, tag, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -186, 6, desc, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });
  T(lexG, 0, 186, 'Paper 1 Rule: never mix **vosotros tenéis** with **vos sos** in the same text!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  lexG.step = n => lexRows.forEach((rg, i) => op(rg, clamp(n - i)));

  // 6. Spain's 3 Co-Official Languages ('spain')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, spG);
  T(spG, 0, -174, 'SPAIN: LAS LENGUAS COOFICIALES (1978 CONST. ART. 3)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 0, -142, 'Protected alongside el castellano — DISTINCT LANGUAGES, NEVER "dialects"!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const coof = [
    ['CATALÁN / VALENCIANO', 'Cataluña · Valencia · Baleares', '~10M speakers · Romance language', '#38BDF8', -72],
    ['GALLEGO', 'Galicia (NW Spain)', 'Romance · closely related to Portuguese', '#56D69B', 18],
    ['EUSKERA / VASCO', 'País Vasco & N. Navarra', "Europe's oldest living LANGUAGE ISOLATE!", '#F5B731', 108],
  ].map(([nm, reg, note, col, yy]) => {
    const cg = G(spG); tr(cg, 0, yy);
    E('rect', { x: -324, y: -34, width: 648, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, -304, -4, nm, { size: 18, weight: 800, fill: col });
    T(cg, -304, 22, reg + '  —  ' + note, { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
    return cg;
  });

  // 7. Latin America's Indigenous Languages ('indigenous')
  const indG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, indG);
  T(indG, 0, -180, 'LENGUAS ORIGINARIAS & ANCESTRAL COSMOVISIÓN', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const indItems = [
    ['QUECHUA (Andes · 8–10M)', 'Peru, Bolivia, Ecuador → cancha, papa, cóndor, carpa', '#38BDF8', -112],
    ['NÁHUATL (Mexico)', 'Aztec heritage → chocolate, aguacate, tomate, chicle, tiza', '#FB7185', -34],
    ['MAYA & AIMARA', 'Guatemala, Yucatán (Maya) · Bolivia, Peru (Aimara)', '#A78BFA', 44],
  ];
  indItems.forEach(([h, dsc, col, yy]) => {
    E('rect', { x: -324, y: yy - 30, width: 648, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, indG);
    T(indG, -304, yy - 4, h, { size: 17, weight: 800, fill: col });
    T(indG, -304, yy + 20, dsc, { size: 15, weight: 700, fill: '#F8FAFC', font: FB });
  });

  // Paraguay Guaraní star banner
  E('rect', { x: -324, y: 94, width: 648, height: 96, rx: 16, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3.5 }, indG);
  T(indG, 0, 128, 'PARAGUAY MODEL: EL GUARANÍ (Co-official Nationwide!)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(indG, 0, 158, 'Spoken by the majority (indigenous & non-indigenous) → bilingual **jopará**', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 8. Spanglish Sociolinguistic Card ('spanglish')
  const spgG = ibspbCard(d.fg,
    '**EL ESPANGLISH = ALTERNANCIA DE CÓDIGOS (CODE-SWITCHING)**\n«Vamos a parquear el carro y llamar para atrás.»\n\n• ✗ Myth: "broken Spanish" or lack of mastery\n• ✓ Sociolinguistics: rule-governed marker of **bicultural US Hispanic identity**!',
    { w: 716, size: 22, tab: 'US HISPANIC IDENTITY', tabCol: '#5B21B6', stroke: IBSPB.violet, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('map') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('phonology') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('voseo') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('lexis') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('spain') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('indigenous') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('spanglish') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(citG, at('cities') + 0.06, end('cities') + 0.2, 780, 385);
  d.pop(mapG, at('map') + 0.06, end('map') + 0.2, 780, 385);
  d.pop(phG, at('phonology') + 0.06, end('phonology') + 0.2, 780, 385);
  d.pop(vosG, at('voseo') + 0.06, end('voseo') + 0.2, 780, 385);
  d.pop(lexG, at('lexis') + 0.06, end('lexis') + 0.2, 780, 385);
  d.pop(spG, at('spain') + 0.06, end('spain') + 0.2, 780, 385);
  d.pop(indG, at('indigenous') + 0.06, end('indigenous') + 0.2, 780, 385);
  d.pop(spgG, at('spanglish') + 0.06, end('spanglish') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('cities') && t <= end('cities') + 0.3) {
      cities.forEach((cg, i) => op(cg, P(t, at('cities') + 0.25 + i * 0.7, 0.38, pop)));
    }
    if (t >= at('map') && t <= end('map') + 0.3) {
      quads.forEach((qg, i) => op(qg, P(t, at('map') + 0.15 + i * 0.45, 0.38, pop)));
    }
    if (t >= at('voseo') && t <= end('voseo') + 0.3) {
      vRows.forEach((rg, i) => op(rg, P(t, at('voseo') + 0.3 + i * 0.55, 0.38, pop)));
    }
    if (t >= at('lexis') && t <= end('lexis') + 0.3) {
      lexG.step(1 + (t - at('lexis')) / 1.4);
    }
    if (t >= at('spain') && t <= end('spain') + 0.3) {
      coof.forEach((cg, i) => op(cg, P(t, at('spain') + 0.2 + i * 0.65, 0.4, pop)));
    }
  };
});
