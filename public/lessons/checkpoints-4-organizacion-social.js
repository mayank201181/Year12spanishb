/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Cold open",
    "words": [
      [
        "Organización social",
        "Theme 4: how Hispanic societies structure community, education, work and law",
        "es-ES"
      ],
      [
        "Estimado Sr. Alcalde:",
        "formal Spanish salutation always ending with a colon, never a comma",
        "es-ES"
      ],
      [
        "solicitar",
        "to apply for a job, grant or support; never use aplicar para",
        "es-ES"
      ],
      [
        "Si tuviera presupuesto, construiría",
        "Type 2 si-clause using imperfect subjunctive after si, never conditional",
        "es-ES"
      ],
      [
        "de ahí que sea",
        "hence it is; HL connector that always demands the subjunctive",
        "es-ES"
      ],
      [
        "Criterion C",
        "IB Paper 1 Conceptual Understanding: audience, context, purpose, register and text type"
      ]
    ],
    "qs": [
      {
        "q": "Sofía opens a formal letter to the Mayor with 'Hola alcalde, te escribo para aplicar para dinero'. Which THREE errors break Theme 4 IB standards?",
        "o": [
          "Informal tú salutation with a comma, informal pronoun 'te', and the Anglicism 'aplicar para'",
          "Formal colon punctuation, passive 'se', and too much formal courtesy",
          "Using 'usted' with a Mayor, omitting slang, and writing 'solicitar'",
          "Using the present tense, mentioning volunteering, and omitting hashtags"
        ],
        "a": 0,
        "e": "A formal Spanish letter requires 'Estimado Sr. Alcalde:' with a colon, formal 'usted' pronouns ('le escribo'), and authentic 'solicitar' instead of the Anglicism 'aplicar para'."
      },
      {
        "q": "Which sentence correctly fixes BOTH grammar alarms in Sofía's cold-open draft ('Si tendría presupuesto' and 'de ahí que es urgente')?",
        "o": [
          "Si tenga presupuesto, construiría un centro; de ahí que es urgente.",
          "Si tuviera presupuesto, construiría un centro; de ahí que sea urgente.",
          "Si tendría presupuesto, construya un centro; de ahí que sea urgente.",
          "Si tuve presupuesto, construiré un centro; de ahí que es urgente."
        ],
        "a": 1,
        "e": "Never place the conditional or present subjunctive directly after 'si' (use imperfect subjunctive 'tuviera' in Type 2), and 'de ahí que' always requires the subjunctive ('sea')."
      }
    ]
  },
  "comunidad": {
    "title": "4.1 Comunidad, voluntariado y usted",
    "words": [
      [
        "el tejido asociativo",
        "network of community associations sustaining local solidarity and civic participation",
        "es-ES"
      ],
      [
        "la soledad no deseada",
        "unwanted loneliness addressed by intergenerational housing schemes in Spain",
        "es-ES"
      ],
      [
        "el asistencialismo",
        "top-down charity handouts contrasted with mutual solidarity and community empowerment",
        "es-ES"
      ],
      [
        "no dude",
        "formal usted negative imperative of dudar using 3rd-person singular present subjunctive",
        "es-ES"
      ],
      [
        "el folleto",
        "brochure or leaflet persuading the public with headings and practical details",
        "es-ES"
      ],
      [
        "S-P-V-I-C",
        "Five-layer usted proofreading sweep: Saludo, Pronombres, Verbos, Imperativos, Cierre"
      ]
    ],
    "qs": [
      {
        "q": "Convert this informal outreach line for NGO Directora Gómez into formal usted: 'Te escribo para pedirte tu colaboración. Ven y comparte tu experiencia.'",
        "o": [
          "Te escribo para pedirle su colaboración. Ven y comparta tu experiencia.",
          "Le escribo para pedirle su colaboración. Venga y comparta su experiencia.",
          "Le escribo para pedirte tu colaboración. Venga y comparte su experiencia.",
          "Se escribo para pedir su colaboración. Viene y compartes su experiencia."
        ],
        "a": 1,
        "e": "Switching from tú to usted changes indirect pronouns (te → le), possessives (tu → su), and imperatives to 3rd-person singular present subjunctive (ven → venga, comparte → comparta)."
      },
      {
        "q": "A Paper 1 prompt asks you to persuade all-age neighbourhood residents to volunteer at a weekend recycling and food drive. Which text type and register fit best?",
        "o": [
          "Diario personal in informal tú",
          "Informe in purely objective third person",
          "Folleto with headings, practical details, and respectful ustedes or inclusive nosotros",
          "Carta formal addressed only to a private friend"
        ],
        "a": 2,
        "e": "A folleto informs and mobilizes the public with clear headings, practical details (¿Cuándo?, ¿Dónde?, ¿Cómo participar?), and an inclusive respectful register (ustedes / nosotros)."
      }
    ]
  },
  "trabajo": {
    "title": "4.2 Educación y el mundo laboral",
    "words": [
      [
        "el paro juvenil",
        "youth unemployment; standard term in Spain alongside pan-Hispanic el desempleo juvenil",
        "es-ES"
      ],
      [
        "la Formación Profesional Dual",
        "vocational training combining classroom study with paid company placements",
        "es-ES"
      ],
      [
        "la precariedad laboral",
        "job insecurity marked by short-term temporary contracts and unstable wages",
        "es-ES"
      ],
      [
        "la fuga de cerebros",
        "brain drain of highly qualified young graduates emigrating abroad",
        "es-ES"
      ],
      [
        "la conciliación laboral y familiar",
        "work-life balance harmonizing professional duties with family life",
        "es-ES"
      ],
      [
        "el derecho a la desconexión digital",
        "workers' legal right not to answer work messages outside hours",
        "es-ES"
      ]
    ],
    "qs": [
      {
        "q": "Spot the authentic IB Spanish fix for all three errors in: 'Quiero aplicar para unas prácticas porque no me realicé de que el desempleo de jóvenes era alto.'",
        "o": [
          "solicitar … me di cuenta de que … el paro juvenil",
          "aplicar a … me realicé que … el trabajo joven",
          "preguntar para … entendí de … los jóvenes parados",
          "solicitar para … me di cuenta que … la carrera juvenil"
        ],
        "a": 0,
        "e": "Use 'solicitar' with no 'para' (never 'aplicar para'), 'darse cuenta de que' (not false friend 'realizarse'), and the authentic collocation 'el paro juvenil' or 'el desempleo juvenil'."
      },
      {
        "q": "Which grammatical style best defines a Band 10–12 IB Paper 1 informe (official report) on youth employability and FP Dual?",
        "o": [
          "Chatty first-person 'creo que es muy malo' with exclamation marks",
          "Objective impersonal structures ('se constata que', 'se recomienda') and numbered subheadings",
          "Informal tú imperatives and personal hashtags",
          "Poetic metaphors without clear sections or recommendations"
        ],
        "a": 1,
        "e": "An IB informe requires an objective, institutional voice using se impersonal / pasiva refleja ('Se constata que...', 'Se recomienda impulsar la FP Dual...') and clear numbered sections."
      }
    ]
  },
  "leyorden": {
    "title": "4.3 Ley, orden y ciudadanía",
    "words": [
      [
        "el estado de derecho",
        "the rule of law where laws apply equally to citizens and institutions",
        "es-ES"
      ],
      [
        "la reinserción social",
        "social rehabilitation and reintegration of former offenders into society",
        "es-ES"
      ],
      [
        "la reincidencia",
        "reoffending or returning to crime after serving a sentence",
        "es-ES"
      ],
      [
        "los presupuestos participativos",
        "municipal budgets where residents vote directly on local public spending",
        "es-ES"
      ],
      [
        "aunque + indicativo",
        "concessive stating a known fact ('even though') before the main stance",
        "es-ES"
      ],
      [
        "Paper 2 minimal quote",
        "Shortest exact Spanish clause proving a True/False statement with no extra words"
      ]
    ],
    "qs": [
      {
        "q": "In Paper 2 Reading, the text says: 'Aunque muchos ciudadanos reclaman penas de prisión más severas..., los criminólogos subrayan que la educación laboral dentro de los centros penitenciarios reduce la reincidencia en un cuarenta por ciento.' Is 'Criminologists favour harsher prison sentences' True or False?",
        "o": [
          "True, because 'muchos ciudadanos' includes all criminologists",
          "True, because 'Aunque' introduces what criminologists support",
          "False; justify ONLY with 'los criminólogos subrayan que la educación laboral dentro de los centros penitenciarios reduce la reincidencia en un cuarenta por ciento.'",
          "False; copy the entire paragraph including the citizens' demand"
        ],
        "a": 2,
        "e": "'Aunque' + indicative ('reclaman') introduces a contrasting fact held by many citizens, whereas criminologists stress prison vocational education reduces reoffending by 40%. Copy only that minimal clause."
      },
      {
        "q": "Which pair correctly distinguishes the three legal cousins in Theme 4 AND names two Latin American countries granting optional voto joven at age 16?",
        "o": [
          "ley = statute, derecho = right/law field, justicia = justice system; Argentina and Ecuador",
          "ley = courtroom, derecho = police, justicia = tax; Spain and Mexico",
          "ley = legal right, derecho = specific statute, justicia = voting; Chile and Peru",
          "All three nouns are interchangeable synonyms; Uruguay and Colombia"
        ],
        "a": 0,
        "e": "'La ley' is a specific law, 'el derecho' is a legal right or the field of law, and 'la justicia' is the justice system; Argentina and Ecuador allow optional voting at 16."
      }
    ]
  },
  "siclause": {
    "title": "4.3 Oraciones condicionales con «si»",
    "words": [
      [
        "Si + presente → futuro",
        "Type 1 si-clause for real or likely civic plans",
        "es-ES"
      ],
      [
        "Si + imperfecto subj. → condicional",
        "Type 2 si-clause for hypothetical policy reforms",
        "es-ES"
      ],
      [
        "Si + hubiera → habría",
        "Type 3 si-clause for past counterfactual policy evaluation",
        "es-ES"
      ],
      [
        "tuvieran / tuviesen",
        "imperfect subjunctive of tener built from ellos preterite tuvieron",
        "es-ES"
      ],
      [
        "como si + imperfecto subj.",
        "C1 stylistic clause meaning 'as if' demanding imperfect or pluperfect subjunctive",
        "es-ES"
      ],
      [
        "SI-RA → Í-A",
        "Type 2 hook: put -ra/-se after si, and -ía conditional on the other side"
      ]
    ],
    "qs": [
      {
        "q": "Which TWO verb tenses are strictly FORBIDDEN directly after 'si' in Spanish conditional clauses?",
        "o": [
          "Present indicative and imperfect subjunctive",
          "Present subjunctive (si tenga / si apruebe) and conditional (si tendría / si habrían)",
          "Pluperfect subjunctive and imperfect indicative",
          "Simple future and preterite indicative only"
        ],
        "a": 1,
        "e": "Spanish NEVER allows the present subjunctive or the conditional directly after 'si'. Use present indicative (Type 1), imperfect subjunctive (Type 2), or pluperfect subjunctive (Type 3)."
      },
      {
        "q": "Complete this Type 2 hypothetical reform with tener: 'Si los municipios ________ más presupuestos participativos, los jóvenes confiarían más en las instituciones.'",
        "o": [
          "tendrían",
          "tengan",
          "tuvieran (o tuviesen)",
          "tienen"
        ],
        "a": 2,
        "e": "Type 2 pairs 'Si + imperfect subjunctive' with the simple conditional ('confiarían'). From 3rd-person plural preterite 'tuvieron', drop '-ron' and add '-ran' or '-sen' → 'tuvieran / tuviesen'."
      }
    ]
  },
  "propuestahl": {
    "title": "4.4 [HL] Desigualdad y propuesta formal",
    "words": [
      [
        "el ascensor social",
        "[HL] the social elevator: upward social mobility across generations",
        "es-ES"
      ],
      [
        "la economía sumergida",
        "[HL] undeclared informal economy lacking contracts or social security protection",
        "es-ES"
      ],
      [
        "De haber + participio",
        "[HL] C1 condensed past conditional replacing Si hubiera + participio",
        "es-ES"
      ],
      [
        "habría resuelto",
        "[HL] condicional compuesto of resolver using irregular past participle resuelto",
        "es-ES"
      ],
      [
        "Si bien es cierto que…, no obstante…",
        "[HL] diplomatic concessive frame acknowledging and refuting a counter-argument",
        "es-ES"
      ],
      [
        "E-D-M-V-C",
        "[HL] 450–600w propuesta blueprint: Encabezado, Diagnóstico, Medidas, Viabilidad, Cierre"
      ]
    ],
    "qs": [
      {
        "q": "[HL] Complete BOTH C1 blanks accurately: 'De haber dialogado con los sindicatos, el ministerio ________ (resolver) el conflicto; de ahí que ________ (resultar) imprescindible reformar la ley.'",
        "o": [
          "habría resolvido … resulta",
          "hubiera resuelto … resulta",
          "habría resuelto … resulte",
          "resolvería … resultará"
        ],
        "a": 2,
        "e": "'De haber + participio' pairs with the condicional compuesto using the irregular participle 'resuelto' ('habría resuelto'), and 'de ahí que' ALWAYS demands the subjunctive ('resulte')."
      },
      {
        "q": "[HL] Which pairing accurately matches two benchmark Hispanophone policy models from Theme 4?",
        "o": [
          "Uruguay's Plan Ceibal (2007) narrowed the brecha digital with student laptops; Medellín's urbanismo social linked hillside comunas via Metrocable and library parks",
          "Plan Ceibal built cable cars in Madrid; Medellín's urbanismo social distributed smartphones in Spain",
          "Both programmes focus exclusively on raising university tuition fees",
          "Neither programme addresses educational equity or social mobility"
        ],
        "a": 0,
        "e": "Uruguay's Plan Ceibal (launched 2007) provided a free laptop/tablet and internet to every public student, while Medellín's urbanismo social invested in Metrocable transit and Parques Biblioteca."
      }
    ]
  }
};

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
