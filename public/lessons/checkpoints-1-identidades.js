/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["Identidades", "Theme 1: how lifestyles, beliefs, subcultures and language shape identity", "es-ES"],
        ["tú / usted", "informal versus formal 'you'; must match your text type consistently", "es-ES"],
        ["es innegable que", "it is undeniable that (affirmative certainty: takes indicative)", "es-ES"],
        ["vos tenés", "standard educated Rioplatense voseo form of tener (never tienés)", "es-ES"],
        ["Criterion C", "IB Paper 1 Conceptual Understanding: audience, register and text type"]
      ],
      qs: [
        {
          q: "Sofía writes 'Oye tío' at the start of a Paper 1 editorial. Which IB criterion is immediately damaged by this register clash?",
          o: ["Criterion A: Language only", "Criterion B: Message only", "Criterion C: Conceptual Understanding (Audience & Register)", "Paper 2 Listening comprehension"],
          a: 2,
          e: "Matching tú or usted and formal/informal tone to your Paper 1 text type and audience is assessed directly under Criterion C."
        },
        {
          q: "Which correction fixes BOTH verb-mood mistakes in Sofía's draft ('Es bueno que los colegios tienen comida sana, y es innegable que el estrés afecte')?",
          o: ["tienen … afecte", "tengan … afecta", "tengan … afecte", "tienen … afecta"],
          a: 1,
          e: "'Es bueno que' is a value judgment triggering present subjunctive ('tengan'), while affirmative certainty 'es innegable que' demands indicative ('afecta')."
        }
      ]
    },
    estilos: {
      title: "Estilos de vida, salud y bienestar",
      words: [
        ["la sobremesa", "unhurried post-meal conversation fostering Hispanic social cohesion and well-being", "es-ES"],
        ["los sellos de advertencia", "black octagonal nutrition warning labels pioneered in Chile and Mexico", "es-ES"],
        ["el agotamiento crónico", "chronic burnout; B2–C1 upgrade for estar muy cansado", "es-ES"],
        ["la Ciclovía", "Bogotá's car-free Sunday avenues promoting inclusive sport since 1974", "es-ES"],
        ["apoyar / respaldar", "to support (never false friend soportar, which means to endure)", "es-ES"],
        ["sensato", "sensible (never false friend sensible, which means sensitive)", "es-ES"]
      ],
      qs: [
        {
          q: "Which authentic Latin American public-health policy cut sugary beverage purchases by nearly 24% after its 2016 launch?",
          o: ["Spain's 024 mental-health helpline", "Chile's Ley de Etiquetado with black octagonal sellos de advertencia", "Bogotá's Sunday Ciclovía", "La dieta mediterránea school charter"],
          a: 1,
          e: "Chile's 2016 Ley de Etiquetado introduced black octagonal warning labels ('ALTO EN AZÚCARES') and banned cartoon mascots, cutting sugary drink purchases by nearly 24%."
        },
        {
          q: "Which sentence avoids ALL common Spanish false-friend traps in a health essay?",
          o: ["Actualmente, es sensible soportar a los jóvenes con ansiedad.", "En realidad, es sensato apoyar a los jóvenes con ansiedad.", "En realidad, es sensible respaldar a los jóvenes con ansiedad.", "Actualmente, es sensato soportar a los jóvenes con ansiedad."],
          a: 1,
          e: "'En realidad' = actually ('actualmente' = currently), 'sensato' = sensible ('sensible' = sensitive), and 'apoyar/respaldar' = support ('soportar' = endure)."
        }
      ]
    },
    subjuntivo: {
      title: "Impersonal subjunctive vs indicative",
      words: [
        ["es imprescindible que", "it is essential that (impersonal necessity trigger + subjunctive)", "es-ES"],
        ["conviene que", "it is advisable that (triggers present subjunctive with que + subject)", "es-ES"],
        ["reduzcamos", "present subjunctive nosotros of reducir (yo-stem reduzco + -amos)", "es-ES"],
        ["con el fin de que", "in order that (high-register purpose trigger + subjunctive)", "es-ES"],
        ["V-E-N vs C-O-V", "Value/Essentiality/Negated certainty → Subjunctive; Certainty/Obviousness/Verifiable → Indicative"]
      ],
      qs: [
        {
          q: "Complete BOTH blanks accurately: (1) 'Es innegable que el ejercicio _____ (mejorar) el ánimo.' (2) 'No es cierto que el deporte por sí solo _____ (bastar).'",
          o: ["mejore … basta", "mejora … basta", "mejore … baste", "mejora … baste"],
          a: 3,
          e: "'Es innegable que' expresses 100% affirmative certainty (indicative: 'mejora'), while negated 'No es cierto que' triggers subjunctive ('baste')."
        },
        {
          q: "Which sentence correctly uses the impersonal structure with 'reducir' (nosotros) without falling into the 'que + infinitive' trap?",
          o: ["Es urgente que reducir el consumo de azúcar.", "Es urgente que reducimos el consumo de azúcar.", "Es urgente que reduzcamos el consumo de azúcar.", "Es urgente reduzcamos el consumo de azúcar."],
          a: 2,
          e: "Never place an infinitive after 'que'. Derive the subjunctive from the yo present stem ('reduzco' → 'reduzc-' + '-amos' → 'reduzcamos')."
        }
      ]
    },
    creencias: {
      title: "Creencias, valores y subculturas",
      words: [
        ["el sincretismo religioso", "fusion of Catholic, indigenous and Afro-descendant spiritualities in Latin America", "es-ES"],
        ["el laicismo", "secularism; declining institutional role of religion in public life", "es-ES"],
        ["las tribus urbanas", "urban youth subcultures expressing identity via music, fashion and activism", "es-ES"],
        ["la emancipación tardía", "late departure from the parental home amid housing and employment pressures", "es-ES"],
        ["Lejos de + infinitivo", "far from doing something; sleek C1 frame for refuting stereotypes", "es-ES"],
        ["destruya", "present subjunctive of destruir (-uir inserts -y-) after no creo que", "es-ES"]
      ],
      qs: [
        {
          q: "In Spain, civil weddings exceed 80%, yet thousands of young people join Semana Santa processions. How should an IB candidate explain this?",
          o: ["All young Spaniards remain devout weekly churchgoers.", "Declining institutional religious practice does not erase shared cultural and community heritage.", "Semana Santa is only celebrated in Latin America, not Spain.", "Civil weddings are banned in Andalusia."],
          a: 1,
          e: "Distinguishing declining 'práctica religiosa institucional' from enduring 'patrimonio cultural y comunitario' demonstrates nuanced Band 10–12 intercultural depth."
        },
        {
          q: "Which sentence uses 'aunque' + subjunctive correctly for a HYPOTHETICAL concession ('even if')?",
          o: ["Aunque una familia no comprenda una tribu urbana, el diálogo fortalece los vínculos.", "Aunque una familia no comprende una tribu urbana, el diálogo fortalece los vínculos.", "Aunque existen brechas estéticas, la música expresa emociones.", "Creo que la secularización destruya la solidaridad comunitaria."],
          a: 0,
          e: "'Aunque' takes the subjunctive ('no comprenda') for a hypothetical 'even if' concession, and indicative ('existen') for a known observed fact."
        }
      ]
    },
    lengua: {
      title: "Lengua e identidad hispanohablante",
      words: [
        ["el seseo", "pronouncing z, ce, ci, s all as /s/ (>90% of Spanish speakers)", "es-ES"],
        ["el voseo", "standard vos pronoun and verbs in Argentina, Uruguay, Paraguay and parts of CA/Colombia", "es-ES"],
        ["el euskera", "Basque; Spain's co-official pre-Roman language isolate unrelated to Latin", "es-ES"],
        ["el guaraní", "indigenous language co-official nationwide in Paraguay alongside Spanish", "es-ES"],
        ["la alternancia de códigos", "rule-governed code-switching in Spanglish marking bicultural US Hispanic identity", "es-ES"],
        ["Pluricentric language", "a language with multiple equally valid standard regional varieties"]
      ],
      qs: [
        {
          q: "Convert 'tú puedes', 'tú eres' and '¡ven aquí!' into standard Rioplatense voseo.",
          o: ["vos puedés, vos eres, ¡ven aquí!", "vos podés, vos sos, ¡vení aquí!", "vos podés, vos es, ¡vené aquí!", "vos puedes, vos sos, ¡vení aquí!"],
          a: 1,
          e: "Voseo present drops stem diphthongs and stresses the final vowel ('podés', irregular 'ser → sos'); affirmative imperative drops -r + accent ('¡vení!')."
        },
        {
          q: "Which statement accurately describes Spain's constitutional co-official regional languages?",
          o: ["Catalán, gallego and euskera are regional dialects derived from Castilian.", "Catalán and gallego are distinct Romance languages; euskera is a pre-Roman language isolate.", "Euskera is closely related to Portuguese and Latin.", "Only catalán is recognised under Article 3 of Spain's 1978 Constitution."],
          a: 1,
          e: "Article 3 protects catalán/valenciano and gallego (distinct Romance languages) alongside euskera/vasco, Europe's oldest living non-Indo-European language isolate."
        }
      ]
    },
    registrohl: {
      title: "[HL] Critical identity & register",
      words: [
        ["de ahí que + subjuntivo", "hence / which is why; signature HL C1 connector always taking subjunctive", "es-ES"],
        ["el alumnado / la ciudadanía", "gender-neutral epicene collective nouns avoiding clunky los/as slashes", "es-ES"],
        ["la política panhispánica", "collaborative language policy of RAE plus 22 sister ASALE academies", "es-ES"],
        ["la identidad híbrida", "transcultural diaspora identity reframed as richness rather than deficit", "es-ES"],
        ["poner de relieve", "to highlight or throw into sharp relief (natural Band 10–12 idiom)", "es-ES"],
        ["S · N · D Engine", "Si bien (concession) → No obstante (pivot) → De ahí que + subjunctive"]
      ],
      qs: [
        {
          q: "[HL] Complete this C1 connector accurately: 'El lenguaje inclusivo suscita debates; de ahí que _____ necesario analizarlo con rigor.'",
          o: ["es", "sea", "era", "será"],
          a: 1,
          e: "The C1 consecutive connector 'de ahí que' ALWAYS requires the subjunctive ('sea' or 'resulte'); using indicative 'es' caps your Criterion A mark."
        },
        {
          q: "[HL] Which option replaces clunky 'los/as alumnos/as' AND swaps the English loanword 'el bullying' using FundéuRAE's Spanish equivalent?",
          o: ["el alumnado … el acoso escolar", "los alumnos … el feedback", "todes … el destripe", "la gente joven … el bullying"],
          a: 0,
          e: "'El alumnado' is a sleek gender-neutral collective (epicene) noun, and FundéuRAE recommends 'el acoso escolar' instead of 'el bullying'."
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
