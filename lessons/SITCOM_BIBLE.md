# ¡En Registro! — IB DP Spanish B Sitcom Bible

## Show Premise
**¡En Registro!** is a mockumentary comedy set in **IB Spanish Seminar S1** (IB Diploma Spanish B Studio (5 Themes, Text Types, Individual Oral & Subjunctive), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **IB DP Spanish B** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `sofia` | SOFÍA TAN, 17 | `af_bella` | IB Spanish B student · Writes an informal WhatsApp when Paper 1 asks for an editorial. |
| `profe_gil` | PROFE GIL | `bf_emma` | IB Spanish B Examiner · Nails text-type conventions, register & IO depth. |
| `registro` | REGISTRO | `bm_george` | Text-type card · Enforces tú vs usted, headlines, blogs & speeches. |
| `modo` | MODO | `am_puck` | Subjunctive orb · Triggers imperfect subjunctive, si-clauses & connectors. |
| `cultura` | CULTURA | `af_sky` | Hispanophone shield · Links Hispanic cultural perspectives to all 5 themes. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "ibspb"]`.
6. **Spanish Kokoro rule:** Display exact Spanish with accents (`á, é, í, ó, ú, ñ, ¿, ¡`) in `cap` and SVG cards; speak clear English + readable Spanish in `say`.

## Visual Kit (`lessons/engine/ibspb.js`)
- `ibspbDirector(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `ibspbTitle(parent, epLine)` — Cold-open / title card for **¡EN REGISTRO!**.
- `ibspbRoom(parent)` & `ibspbStageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `ibspbCast(parent, kind, o)` — Animated cast puppets (`sofia, profe_gil, registro, modo, cultura`).
- `ibspbCard`, `ibspbSteps`, `ibspbCompare`, `ibspbStamp`, `ibspbQuizScene(S, o)`.
