/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["la propuesta", "formal persuasive proposal pitching a feasible action plan to an authority", "es-ES"],
        ["Estimado Sr. Alcalde:", "formal Spanish salutation ending in a mandatory colon, never a comma", "es-ES"],
        ["si tuviera", "Type 2 hypothetical si-clause using imperfect subjunctive, never si tendría", "es-ES"],
        ["de ahí que sea", "HL C1 consecutive connector always requiring the subjunctive mood", "es-ES"],
        ["Paper 1 Criteria", "30 marks total: Criterion A Language (12), B Message (12), C Conceptual (6)"]
      ],
      qs: [
        {
          q: "Sofía opens a Paper 1 proposal to the mayor with 'Hola alcalde,' and closes with '¡Un abrazo!'. Which Paper 1 criterion is hit immediately?",
          o: ["Criterion A: Language only", "Criterion B: Message only", "Criterion C: Conceptual Understanding (Audience, Register & Conventions)", "Paper 2 Reading comprehension"],
          a: 2,
          e: "Matching formal usted register, salutation colon and text-type conventions to an official audience is assessed directly under Criterion C (6 marks)."
        },
        {
          q: "Which fix corrects BOTH grammar errors in Sofía's cold-open line ('si tendría dinero… de ahí que es guay')?",
          o: ["si tendría … de ahí que es", "si tuviera … de ahí que sea", "si tenga … de ahí que es", "si tuviera … de ahí que es"],
          a: 1,
          e: "Never put the conditional right after 'si' (use imperfect subjunctive 'si tuviera'), and 'de ahí que' always demands the subjunctive ('sea')."
        }
      ]
    },
    subjuntivo: {
      title: "Present Subjunctive: WEIRDO & ESCAPA",
      words: [
        ["el modo subjuntivo", "grammatical mood expressing wishes, emotions, doubt, or uncompleted events", "es-ES"],
        ["durmamos", "present subjunctive nosotros of dormir (-ir verbs shift o to u)", "es-ES"],
        ["a menos que", "unless; one of the six ESCAPA adverbials always taking subjunctive", "es-ES"],
        ["cuando llegues", "when you arrive; future time clause always takes present subjunctive", "es-ES"],
        ["WEIRDO & DISHES", "Wishes, Emotions, Impersonal, Recs, Doubt, Ojalá; dé, vaya, sea, haya, esté, sepa"]
      ],
      qs: [
        {
          q: "Complete all three accurately: (a) 'No creo que la medida _____ (resolver) la brecha.' (b) 'Cuando _____ (terminar, nosotros), viajaremos.' (c) 'Es evidente que _____ (usar) las redes.'",
          o: ["resuelve · terminaremos · usen", "resuelva · terminemos · usan", "resuelva · terminaremos · usan", "resuelve · terminemos · usen"],
          a: 1,
          e: "'No creo que' (doubt) takes subjunctive 'resuelva'; future 'cuando' takes subjunctive 'terminemos'; certainty 'es evidente que' stays indicative 'usan'."
        },
        {
          q: "Which verb correctly completes 'El médico recomienda que _____ (dormir, nosotros) al menos ocho horas'?",
          o: ["dormamos", "duermamos", "durmamos", "dormimos"],
          a: 2,
          e: "In the present subjunctive, -ir stem-changing verbs also shift in nosotros/vosotros (o → u): dormir → durmamos."
        }
      ]
    },
    tiempos: {
      title: "Past Subjunctive & Si-Clause Machine",
      words: [
        ["habláramos", "imperfect subjunctive nosotros of hablar (mandatory written accent before -ramos)", "es-ES"],
        ["redujera", "imperfect subjunctive of reducir (from ellos preterite redujeron minus -ron)", "es-ES"],
        ["hubiéramos protegido", "pluperfect subjunctive used in Type 3 counterfactual past si-clauses", "es-ES"],
        ["como si existiera", "as if it existed; como si always demands past subjunctive", "es-ES"],
        ["Concordancia temporal", "sequence of tenses matching Present vs Past/Conditional main triggers"]
      ],
      qs: [
        {
          q: "Complete the Type 2 hypothetical si-clause: 'Si los ciudadanos _____ (poder) votar a los dieciséis años, participaría más gente joven.'",
          o: ["podrían", "pueden", "pudieran", "hayan podido"],
          a: 2,
          e: "Type 2 hypothetical si-clauses pair 'Si + imperfecto de subjuntivo' ('pudieran' or 'pudiesen', from ellos preterite 'pudieron') with the conditional — never 'podrían' after 'si'."
        },
        {
          q: "Choose the exact mood after 'como si' in: 'Actúan como si no _____ (existir) la crisis climática.'",
          o: ["existe", "exista", "existiera", "existirá"],
          a: 2,
          e: "'Como si' ('as if') always triggers the imperfect or pluperfect subjunctive ('existiera' or 'existiese'), even when the main verb is present tense."
        }
      ]
    },
    contrastes: {
      title: "Por/Para, Ser/Estar, Past & Perífrasis",
      words: [
        ["por / para", "por = cause, price, duration, through; para = goal, recipient, deadline", "es-ES"],
        ["ser listo / estar listo", "ser listo means clever; estar listo means ready", "es-ES"],
        ["supe / conocí", "preterite shifts: supe means I found out; conocí means I met", "es-ES"],
        ["llevar + gerundio", "idiomatic perífrasis meaning to have been doing for a period", "es-ES"],
        ["pasiva refleja", "se + 3rd-person verb agreeing in number with a plural patient noun", "es-ES"]
      ],
      qs: [
        {
          q: "Which sentence fixes ALL THREE errors in 'La conferencia está en el auditorio; entregar la propuesta por el lunes para 30 euros'?",
          o: ["La conferencia es en el auditorio; entregar la propuesta para el lunes por 30 euros.", "La conferencia está en el auditorio; entregar la propuesta para el lunes por 30 euros.", "La conferencia es en el auditorio; entregar la propuesta por el lunes para 30 euros.", "La conferencia es en el auditorio; entregar la propuesta para el lunes para 30 euros."],
          a: 0,
          e: "Events always take 'ser' ('es'), deadlines take 'para' ('para el lunes'), and monetary prices/exchanges take 'por' ('por 30 euros')."
        },
        {
          q: "Which sentence uses a natural Spanish perífrasis verbal AND correct pasiva refleja agreement?",
          o: ["Hemos estado organizando por cuatro años y se necesita voluntarios.", "Llevamos cuatro años organizando este festival y se necesitan voluntarios.", "Llevamos cuatro años organizar este festival y se necesitan voluntarios.", "Acabamos de organizando este festival y se necesita voluntarios."],
          a: 1,
          e: "'Llevar + time + gerundio' ('Llevamos cuatro años organizando') expresses ongoing duration, and pasiva refleja agrees with plural 'voluntarios' ('se necesitan')."
        }
      ]
    },
    textos: {
      title: "IB Text Types & Register Conventions",
      words: [
        ["el informe", "formal objective professional report presenting data and findings with subheadings", "es-ES"],
        ["el editorial", "formal newspaper piece in institutional nosotros voice with no author byline", "es-ES"],
        ["la reseña", "evaluative cultural review with fact-box, spoiler-free synopsis and final verdict", "es-ES"],
        ["el discurso", "live spoken speech with vocative greeting, rhetorical devices and closing thanks", "es-ES"],
        ["dos puntos (:)", "mandatory Spanish colon following every formal or informal letter salutation", "es-ES"],
        ["A-C-P-M-V", "5 Conceptual Understandings: Audience, Context, Purpose, Meaning, Variation"]
      ],
      qs: [
        {
          q: "A Paper 1 prompt asks you to write to the mayor explaining why the youth library matters and pitching three funded ways to keep it open. Which choice is MOST appropriate?",
          o: ["Diario personal", "Blog", "Propuesta", "Reseña"],
          a: 2,
          e: "A 'Propuesta' matches the official audience (usted), formal institutional context, and persuasive action-plan purpose, whereas a 'Diario personal' caps Criterion C at 1–2/6."
        },
        {
          q: "How do a newspaper 'Editorial' and an 'Artículo' differ in IB Mass Media conventions?",
          o: ["Both use informal tú and end with a call for blog comments.", "An editorial uses an institutional nosotros voice without a byline; an artículo carries an author byline (Por…).", "An editorial must include a Q&A transcript; an artículo cannot use subheadings.", "Both use an English comma after the opening salutation."],
          a: 1,
          e: "An 'Editorial' speaks for the newspaper institutionally (nosotros / este diario, no byline), while an 'Artículo' features an individual author's byline ('Por…'), lead, and subheadings."
        }
      ]
    },
    estilohl: {
      title: "[HL] C1 Relatives, Connectors & Style",
      words: [
        ["cuyo / cuya / cuyos / cuyas", "possessive relative meaning whose; agrees strictly with the following noun", "es-ES"],
        ["lo cual", "neuter clause-level relative meaning which, summarising a full preceding idea", "es-ES"],
        ["de ahí que", "hence / that is why; HL consecutive connector always demanding subjunctive", "es-ES"],
        ["si bien …, no obstante …", "concessive C1 frame pairing indicative concession with a nuanced pivot", "es-ES"],
        ["la nominalización", "condensing verb clauses into crisp abstract nouns like el envejecimiento", "es-ES"],
        ["un arma de doble filo", "a double-edged sword; formal/semi-formal idiom safe in IB essays", "es-ES"]
      ],
      qs: [
        {
          q: "[HL] Complete BOTH C1 blanks accurately: (1) 'Es un proyecto comunitario _____ iniciativas benefician a tres barrios.' (2) 'Las lluvias escasean; de ahí que el gobierno _____ (restringir) el riego.'",
          o: ["cuyo · restringe", "cuyas · restrinja", "cuyos · restrinja", "cuyas · restringe"],
          a: 1,
          e: "'Cuyo' agrees strictly with the noun immediately following it ('iniciativas' = fem. pl. → 'cuyas'), and 'de ahí que' always demands the subjunctive ('restrinja', g → j)."
        },
        {
          q: "[HL] Which idiom passes the 'El País / El Tiempo' Register Check for a formal IB Paper 1 editorial or informe?",
          o: ["tomar el pelo", "costar un ojo de la cara", "ponerse las pilas", "brillar por su ausencia"],
          a: 3,
          e: "'Brillar por su ausencia' ('be conspicuous by its absence') fits formal journalistic prose; colloquial idioms like 'tomar el pelo' belong strictly in informal blogs or letters."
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
