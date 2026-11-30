import test from "node:test";
import assert from "node:assert/strict";
import { checkAnswer, checkWithTraps } from "../lib/answerCheck.ts";
import type { AnswerSpec } from "../lib/types.ts";
import { practice as identidades } from "../lib/topics/1-identidades/practice.ts";
import { practice as organizacion } from "../lib/topics/4-organizacion-social/practice.ts";
import { practice as skills } from "../lib/topics/7-paper1-paper2-skills/practice.ts";

type Q = { id?: string; question?: string; answer?: AnswerSpec };

function find(node: unknown, match: (q: Q) => boolean): Q | undefined {
  if (!node || typeof node !== "object") return undefined;
  if ((node as Q).answer && match(node as Q)) return node as Q;
  for (const child of Object.values(node as Record<string, unknown>)) {
    const hit = find(child, match);
    if (hit) return hit;
  }
  return undefined;
}

function specOf(source: unknown, id: string): AnswerSpec {
  const q = find(source, (x) => x.id === id);
  assert.ok(q?.answer, `question ${id} not found`);
  return q.answer;
}

function assertExact(spec: AnswerSpec, label: string, right: string, wrong: string[]) {
  assert.equal(spec.type === "text" && spec.exact, true, `${label} should be exact`);
  assert.equal(checkAnswer(spec, right).status, "correct", `${label}: ${right}`);
  assert.equal(checkAnswer(spec, `  ${right.toUpperCase()} `).status, "correct", `${label}: case/whitespace`);
  for (const w of wrong) assert.equal(checkWithTraps(spec, w).status, "incorrect", `${label}: ${w}`);
}

test("verb-form questions reject a misspelt or wrong-mood form", () => {
  const cases: [id: string, right: string, wrong: string[]][] = [
  ["1-identidades-p1-q02", "garanticen", ["garantizen", "garantisen", "garantizan"]],
  ["1-identidades-quiz-q01", "fomentemos", ["fomentamos", "fomentémos"]],
  ["1-identidades-quiz-q02", "reduzcamos", ["reducamos", "reduscamos"]],
  ["1-identidades-p2-q14", "sobrevivan", ["sobreviven"]],
  ];
  for (const [id, right, wrong] of cases) assertExact(specOf(identidades, id), id, right, wrong);
});

test("accent and orthographic-change questions reject the unaccented or misspelt form", () => {
  const cases: [id: string, right: string, wrong: string[]][] = [
  ["4-organizacion-social-ch-q01", "cuéntenos", ["cuentenos", "cuéntanos"]],
  ["4-organizacion-social-ch-q03", "redujéramos", ["redujeramos", "reduciéramos"]],
  ["4-organizacion-social-p2-q05", "garantice", ["garantize"]],
  ["4-organizacion-social-p2-q01", "pudieran", ["pudieron"]],
  ];
  for (const [id, right, wrong] of cases) assertExact(specOf(organizacion, id), id, right, wrong);
});

test("the missing-tilde proofreading question rejects the unaccented word", () => {
  const cases: [id: string, right: string, wrong: string[]][] = [
  ["7-paper1-paper2-skills-p2-q04", "más", ["mas"]],
  ];
  for (const [id, right, wrong] of cases) assertExact(specOf(skills, id), id, right, wrong);
});

test("both accepted subjunctive endings (-ra / -se) are still correct", () => {
  const spec = specOf(organizacion, "4-organizacion-social-p2-q01");
  assert.equal(checkAnswer(spec, "pudiesen").status, "correct");
});

test("questions without exact keep the accent nudge and typo tolerance", () => {
  const term: AnswerSpec = { type: "text", accept: ["alfabetización mediática"] };
  assert.equal(checkAnswer(term, "alfabetizacion mediatica").status, "close");
  assert.equal(checkAnswer(term, "alfabetisación mediática").status, "correct");
  assert.equal(checkAnswer({ ...term, exact: true }, "alfabetizacion mediatica").status, "incorrect");
  assert.equal(checkAnswer({ ...term, exact: true }, "alfabetisación mediática").status, "incorrect");
});
