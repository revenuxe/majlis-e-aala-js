import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = ts.transpileModule(
  readFileSync(new URL("../src/lib/plan-navigation.ts", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS } },
).outputText;
const exports = {};
vm.runInNewContext(source, { exports });
const { normalizePlanStep, planSteps, adjacentPlanStep } = exports;

test("customers can advance and return through every screen, including sign-in", () => {
  const expected = [0, 1, 2, 6, 7];
  assert.deepEqual(Array.from(planSteps(false)), expected);
  for (let index = 0; index < expected.length - 1; index++) {
    assert.equal(adjacentPlanStep(expected[index], false, 1), expected[index + 1]);
    assert.equal(adjacentPlanStep(expected[index + 1], false, -1), expected[index]);
  }
});

test("signed-in customers skip sign-in in both directions", () => {
  assert.deepEqual(Array.from(planSteps(true)), [0, 1, 2, 7]);
  assert.equal(adjacentPlanStep(2, true, 1), 7);
  assert.equal(adjacentPlanStep(7, true, -1), 2);
  assert.equal(adjacentPlanStep(6, true, -1), 2);
});

test("saved customization links resume at booking; OAuth returns retain review", () => {
  assert.equal(normalizePlanStep(3), 6);
  assert.equal(normalizePlanStep(4), 6);
  assert.equal(normalizePlanStep(5), 6);
  assert.equal(normalizePlanStep(7), 7);
  assert.equal(adjacentPlanStep(5, false, 1), 7);
});

test("invalid steps and navigation boundaries remain within the flow", () => {
  for (const value of [-1, 8, 1.5, NaN]) assert.equal(normalizePlanStep(value), 0);
  assert.equal(adjacentPlanStep(0, false, -1), 0);
  assert.equal(adjacentPlanStep(7, true, 1), 7);
});
