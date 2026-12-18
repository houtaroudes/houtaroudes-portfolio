import test from "node:test";
import assert from "node:assert/strict";

import { parseContributions } from "../api/contributions.js";

const HTML = `
  <td data-date="2026-12-18" id="d-18" data-level="1"></td>
  <td data-date="2026-12-17" id="d-17" data-level="0"></td>
  <td data-date="2025-12-31" id="d-31" data-level="4"></td>
  <tool-tip for="d-18">3 contributions on December 18th.</tool-tip>
  <tool-tip for="d-17">No contributions on December 17th.</tool-tip>
  <tool-tip for="d-31">1,204 contributions on December 31st.</tool-tip>
`;

test("the parser pairs day cells with their counts and sorts them by date", () => {
  const { contributions } = parseContributions(HTML);
  assert.deepEqual(contributions, [
    { date: "2025-12-31", count: 1204, level: 4 },
    { date: "2026-12-17", count: 0, level: 0 },
    { date: "2026-12-18", count: 3, level: 1 },
  ]);
});

test("the yearly totals add up the parsed counts", () => {
  const { total } = parseContributions(HTML);
  assert.deepEqual(total, { 2025: 1204, 2026: 3 });
});

test("a day cell with no matching tooltip counts as zero", () => {
  const { contributions } = parseContributions(`<td data-date="2026-12-18" id="missing" data-level="0"></td>`);
  assert.deepEqual(contributions, [{ date: "2026-12-18", count: 0, level: 0 }]);
});
