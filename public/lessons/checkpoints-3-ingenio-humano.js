/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Cold open",
    "words": [
      [
        "Ingenio humano",
        "Theme 3: how creativity, media, art and science reshape Hispanic societies",
        "es-ES"
      ],
      [
        "la reseña",
        "critical review of a film, book or exhibition; never spoil the ending",
        "es-ES"
      ],
      [
        "pintado por",
        "passive agent preposition is always por, never para or de",
        "es-ES"
      ],
      [
        "se invitó a",
        "se impersonal stays singular when a human object follows personal a",
        "es-ES"
      ],
      [
        "de ahí que sea",
        "hence it is; C1 connector that always demands the subjunctive",
        "es-ES"
      ],
      [
        "Criterion C",
        "IB Paper 1 Conceptual Understanding: audience, context, purpose, register and text type"
      ]
    ],
    "qs": [
      {
        "q": "Sofía opens a Paper 1 editorial with '¡Hola seguidores!' and gives away the ending of El laberinto del fauno. Which TWO rules did she break?",
        "o": [
          "Editorial requires an informal blog voice, and a reseña requires a full plot spoiler",
          "Editorial requires unsigned institutional nosotros voice, and a reseña must avoid plot spoilers",
          "Editorial requires tú/vosotros pronouns, and a reseña is written only in the future tense",
          "Editorial must use Q&A turns, and a reseña cannot mention historical context"
        ],
        "a": 1,
        "e": "An editorial represents the publication's official stance in institutional nosotros with no personal signature, while a reseña avoids spoiling the ending (no destripar el final)."
      },
      {
        "q": "Which correction fixes ALL THREE grammar mistakes in Sofía's cold-open draft ('pintado para Diego Rivera', 'se invitaron a doscientas científicas', 'de ahí que es necesario')?",
        "o": [
          "pintado por … se invitó a … de ahí que sea",
          "pintado de … se invitaron a … de ahí que sea",
          "pintado por … se invitaron a … de ahí que es",
          "pintado para … se invitó a … de ahí que es"
        ],
        "a": 0,
        "e": "Passive agents always take 'por', personal 'a' forces singular se impersonal ('se invitó a'), and 'de ahí que' always triggers the subjunctive ('sea')."
      }
    ]
  },
  "artes": {
    "title": "3.1 Arte, cine y reseña cultural",
    "words": [
      [
        "la biomímesis",
        "biomimicry: architectural design imitating nature's organic structures, pioneered by Antoni Gaudí",
        "es-ES"
      ],
      [
        "la puesta en escena",
        "staging or mise-en-scène; precise technical metalanguage for a Paper 1 reseña",
        "es-ES"
      ],
      [
        "el desenlace",
        "ending or denouement of a film or story; avoid spoiling it",
        "es-ES"
      ],
      [
        "cautivador / sobrecogedor",
        "captivating or breathtaking; Band 10–12 upgrades for vague adjectives like bueno",
        "es-ES"
      ],
      [
        "Resulta admirable que logre",
        "evaluative emotional trigger demanding present subjunctive in a critical review",
        "es-ES"
      ],
      [
        "F-A-V-O-R",
        "Reseña blueprint: Ficha técnica, Argumento breve, Valoración técnica, Objeción matizada, Recomendación"
      ]
    ],
    "qs": [
      {
        "q": "According to the F-A-V-O-R blueprint for a Band 10–12 IB Paper 1 reseña, roughly how much space should be spent on brief plot synopsis versus critical technical analysis?",
        "o": [
          "80% chronological plot synopsis and 20% star rating",
          "~20% brief present-tense synopsis without spoilers and ~60% technical analysis plus balanced critique",
          "50% director biography and 50% spoiler breakdown of the ending",
          "100% personal narrative in the preterite tense"
        ],
        "a": 1,
        "e": "A high-scoring IB reseña devotes ~20% to context/synopsis (present tense, no spoilers), ~60% to technical analysis and balanced nuance, and ~20% to a recommendation for a target audience."
      },
      {
        "q": "Complete the evaluative subjunctive sentence for a reseña using lograr: 'Resulta admirable que la directora ________ equilibrar el humor con la crítica social.'",
        "o": [
          "logra",
          "lograr",
          "logre",
          "logró"
        ],
        "a": 2,
        "e": "'Resulta admirable que' is an impersonal emotional evaluation, triggering the 3rd-person singular present subjunctive of lograr → 'logre'."
      }
    ]
  },
  "medios": {
    "title": "3.2 Medios, redes y tipos de texto",
    "words": [
      [
        "el bulo",
        "deliberately fabricated viral hoax or piece of fake news",
        "es-ES"
      ],
      [
        "el ciberanzuelo",
        "clickbait: sensationalist headline designed to provoke clicks without accurate journalism",
        "es-ES"
      ],
      [
        "la cámara de eco",
        "algorithmic echo chamber reinforcing opinions a user already holds",
        "es-ES"
      ],
      [
        "la huella digital",
        "permanent trace of personal data and activity left online",
        "es-ES"
      ],
      [
        "la alfabetización mediática",
        "media literacy: critical skill of verifying sources and detecting digital bias",
        "es-ES"
      ],
      [
        "contrastar las fuentes",
        "to cross-check and verify sources before publishing or sharing information",
        "es-ES"
      ]
    ],
    "qs": [
      {
        "q": "A Paper 1 prompt asks you, as editor-in-chief of the school paper, to present the editorial board's official stance on banning smartphones. Which text type and voice fit Criterion C?",
        "o": [
          "Blog personal using yo → tú with #etiquetas and a comment prompt",
          "Entrevista alternating P: and R: turns with a teacher",
          "Editorial using formal institutional nosotros with zero personal signature",
          "Informe signed casually with '¡Hola amigos!'"
        ],
        "a": 2,
        "e": "An editorial expresses the publication's official institutional stance ('Desde esta redacción consideramos...') in first-person plural nosotros without a personal signature."
      },
      {
        "q": "In the Universidad de Navarra Paper 2 Reading extract, 'seis de cada diez comparten titulares llamativos sin abrir el enlace completo' proves 'La mayoría lee la noticia entera' is Falso. What must you copy as justification?",
        "o": [
          "An English paraphrase explaining that 60% do not click links",
          "The entire three-sentence paragraph to be completely safe",
          "Only the exact minimal Spanish clause proving the contradiction",
          "Just the single word 'Falso' with no quotation"
        ],
        "a": 2,
        "e": "On IB Paper 2 Reading Verdadero/Falso + Justificación items, copy ONLY the shortest exact Spanish phrase from the text proving your verdict; extra unrelated sentences can cost the mark."
      }
    ]
  },
  "ciencia": {
    "title": "3.3 Tecnología, ciencia y brecha digital",
    "words": [
      [
        "la brecha digital",
        "digital divide: inequality in access to high-speed internet, devices and skills",
        "es-ES"
      ],
      [
        "la obsolescencia programada",
        "planned obsolescence: engineering devices to fail or become outdated prematurely",
        "es-ES"
      ],
      [
        "el avance científico / el hallazgo",
        "scientific breakthrough or research finding in biotechnology, energy or AI",
        "es-ES"
      ],
      [
        "la transición energética",
        "shift toward renewable energy grids across Spain, Costa Rica and Chile",
        "es-ES"
      ],
      [
        "en realidad / apoyar",
        "correct Spanish for actually and support (avoid false friends actualmente and soportar)",
        "es-ES"
      ],
      [
        "Margarita Salas (Phi29)",
        "Spanish CSIC molecular biologist whose Phi29 DNA enzyme became Spain's top public patent"
      ]
    ],
    "qs": [
      {
        "q": "Which combination accurately pairs Hispanic scientific and renewable-energy case studies from Theme 3?",
        "o": [
          "Atacama (Chile): Cerro Dominador solar tower & ALMA; Costa Rica: ~98% renewable electricity; Margarita Salas: Phi29 DNA enzyme",
          "Atacama (Spain): Phi29 enzyme; Costa Rica: ALMA observatory; Margarita Salas: La Sagrada Família",
          "Bogotá: Cerro Dominador; Madrid: ~98% geothermal power; Diego Rivera: Phi29 patent",
          "Barcelona: ALMA radio observatory; Chile: zero solar energy; Antoni Gaudí: planned obsolescence"
        ],
        "a": 0,
        "e": "Chile's Atacama Desert hosts Cerro Dominador and ALMA, Costa Rica generates ~98% renewable electricity, and Spanish CSIC scientist Margarita Salas discovered the Phi29 DNA polymerase enzyme."
      },
      {
        "q": "Which sentence avoids ALL Theme 3 Spanish false-friend and accent-mark traps?",
        "o": [
          "Actualmente, debemos soportar las nuevas sobre el algorítmo y la brecha digital.",
          "En realidad, debemos apoyar las noticias verificadas sobre el algoritmo y la brecha digital.",
          "En realidad, debemos soportar las noticias sobre el algorítmo y la brecha digital.",
          "Actualmente, debemos apoyar las nuevas sobre el algoritmo y la brecha digital."
        ],
        "a": 1,
        "e": "'En realidad' = actually ('actualmente' = currently), 'apoyar' = support ('soportar' = endure), 'las noticias' = news (never 'las nuevas'), and 'algoritmo' takes NO accent mark."
      }
    ]
  },
  "pasivas": {
    "title": "3.3 Las cuatro pasivas (P-A-S-E)",
    "words": [
      [
        "pasiva perifrástica",
        "ser + agreeing participle + por + named agent for an action",
        "es-ES"
      ],
      [
        "pasiva refleja",
        "se + 3rd singular or plural verb agreeing with an inanimate noun",
        "es-ES"
      ],
      [
        "se impersonal",
        "se + ALWAYS 3rd person singular verb, required with human personal a",
        "es-ES"
      ],
      [
        "pasiva de resultado",
        "estar + agreeing participle describing a resulting state, not an action",
        "es-ES"
      ],
      [
        "P-A-S-E",
        "Passive check: Por (ser), A personal (se sing.), Sujeto cosa (se), Estado (estar)"
      ]
    ],
    "qs": [
      {
        "q": "Why must 'Se invitó a doscientas investigadoras' stay SINGULAR ('invitó'), while 'Se diseñaron tres plantas solares' is PLURAL ('diseñaron')?",
        "o": [
          "Because 'investigadoras' is feminine while 'plantas' is masculine",
          "Because personal 'a' marks a human direct object and blocks subject agreement (se impersonal), whereas inanimate 'tres plantas' is the subject of pasiva refleja",
          "Because preterite verbs with 'se' can only be plural when referring to solar energy",
          "Because 'se invitó' is a resulting state with estar"
        ],
        "a": 1,
        "e": "A human noun preceded by personal 'a' is a direct object, never a subject, forcing 3rd-person singular se impersonal ('se invitó a'). Inanimate 'tres plantas solares' is the subject of pasiva refleja ('se diseñaron')."
      },
      {
        "q": "Convert 'Los hospitales utilizan algoritmos para detectar tumores' into natural pasiva refleja (present tense, omitting the agent).",
        "o": [
          "Se utiliza algoritmos para detectar tumores.",
          "Los algoritmos están utilizados para detectar tumores.",
          "Se utilizan algoritmos para detectar tumores.",
          "Algoritmos son utilizados para los hospitales."
        ],
        "a": 2,
        "e": "'Algoritmos' is an inanimate plural noun with no named agent, so pasiva refleja uses 3rd-person plural present: 'Se utilizan algoritmos para detectar tumores.'"
      }
    ]
  },
  "eticahl": {
    "title": "3.4 [HL] Ética de IA, sesgo y censura",
    "words": [
      [
        "el sesgo algorítmico",
        "[HL] systematic prejudice in AI outputs from unrepresentative training data",
        "es-ES"
      ],
      [
        "los derechos de autor",
        "[HL] copyright and intellectual property threatened by unconsented AI scraping",
        "es-ES"
      ],
      [
        "la moderación opaca",
        "[HL] contemporary shadow-banning and opaque algorithmic censorship on digital platforms",
        "es-ES"
      ],
      [
        "comillas irónicas",
        "[HL] scare quotes signalling authorial distance or scepticism toward a euphemism",
        "es-ES"
      ],
      [
        "de ahí que (+ subjuntivo)",
        "[HL] hence; C1 consequence connector always demanding the subjunctive",
        "es-ES"
      ],
      [
        "T-E-S-T",
        "[HL] Bias detector: Tono, Eufemismos/comillas, Sujeto oculto, Titular vs datos"
      ]
    ],
    "qs": [
      {
        "q": "[HL] An editorial writes that a tech platform called deleting critical accounts a '«limpieza rutinaria»', adding 'resulta revelador que dichas anomalías afecten siempre al mismo espectro político.' What do these choices reveal?",
        "o": [
          "Genuine praise for the platform's efficient technical maintenance",
          "Scare quotes expose a corporate euphemism hiding censorship, and 'resulta revelador que... siempre' implies systematic bias in a sceptical, ironic tone",
          "Purely neutral objective news reporting with zero authorial stance",
          "A grammar error because 'resulta revelador que' should take indicative"
        ],
        "a": 1,
        "e": "Comillas de distanciamiento expose 'limpieza rutinaria' as a corporate euphemism, while 'resulta revelador que' + subjunctive ('afecten') + 'siempre' conveys a sharp, sceptical, ironic critique."
      },
      {
        "q": "[HL] Complete the C1 consequence clause accurately: 'Los algoritmos opacos reproducen prejuicios históricos; de ahí que ________ (ser) imprescindible auditar sus datos.'",
        "o": [
          "es",
          "fue",
          "sea",
          "será"
        ],
        "a": 2,
        "e": "'De ahí que' ALWAYS requires the subjunctive in C1 Spanish—never the indicative ('es'). Present subjunctive 3rd-person singular of ser → 'sea'."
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
