// Preserve identifiers used by saved links and OAuth returns.
export function normalizePlanStep(step: number) {
  if (!Number.isInteger(step) || step < 0 || step > 7) return 0;
  return step >= 3 && step <= 5 ? 6 : step;
}

export function planSteps(signedIn: boolean) {
  return signedIn ? [0, 1, 2, 7] : [0, 1, 2, 6, 7];
}

export function adjacentPlanStep(step: number, signedIn: boolean, direction: -1 | 1) {
  const steps = planSteps(signedIn);
  const normalized = normalizePlanStep(step);
  const current = signedIn && normalized === 6 ? 7 : normalized;
  const index = Math.max(0, steps.indexOf(current));
  return steps[Math.max(0, Math.min(steps.length - 1, index + direction))]!;
}
