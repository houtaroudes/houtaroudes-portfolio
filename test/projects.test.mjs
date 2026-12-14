// The grid renders whatever PROJECTS holds, and the pre-push checker reads the
// same list for its demo and code links, so this test guards the shape both of
// them depend on. The "more" card is the link to the repo list: it is a real
// card, but it carries no screenshot and no demo, so the screenshot rule and the
// project count leave it out.

import test from "node:test";
import assert from "node:assert/strict";

import { PROJECTS } from "../src/data/projects.js";

const CARDS = PROJECTS.filter((project) => project.id !== "more");

test("every card carries the fields the grid renders", () => {
  assert.ok(Array.isArray(PROJECTS) && CARDS.length >= 7, "the grid should hold the shipped cards");
  for (const project of CARDS) {
    assert.ok(project.id && project.id.trim(), "id");
    assert.ok(project.title && project.title.trim(), "title for " + project.id);
    assert.ok(project.desc && project.desc.trim().length > 40, "desc for " + project.id);
    assert.ok(Array.isArray(project.tags) && project.tags.length, "tags for " + project.id);
    assert.ok(Array.isArray(project.logos) && project.logos.length, "logos for " + project.id);
  }
});

test("ids are unique, because the grid keys on them", () => {
  const ids = PROJECTS.map((project) => project.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate id in " + ids.join(", "));
});

test("every card links somewhere, and a screenshot is a local file", () => {
  for (const project of PROJECTS) {
    assert.ok(project.demo || project.code, "a card with no link: " + project.id);
    for (const field of ["demo", "code"]) {
      if (!project[field]) continue;
      assert.match(project[field], /^https:\/\//, field + " for " + project.id);
    }
    if (project.shot) {
      assert.match(project.shot, /^\/images\/shot-[\w-]+\.(png|jpg|jpeg|webp)$/, "shot for " + project.id);
    }
  }
  // The grid is screenshot-led, so the shots are the part worth counting. A card
  // may ship without one only when it has no demo to show, which is the case for
  // the source-only cards and the link to the repo list.
  const withShot = PROJECTS.filter((project) => project.shot);
  assert.ok(withShot.length >= 7, "the grid should keep its screenshots");
  for (const project of PROJECTS.filter((entry) => entry.flag)) {
    assert.ok(project.shot, "a flagship with no screenshot: " + project.id);
  }
});

test("a flagship carries a story the drawer can open", () => {
  for (const project of PROJECTS) {
    if (project.flag) assert.ok(project.story, "a flagship with no story: " + project.id);
    if (!project.story) continue;
    for (const field of ["problem", "approach", "proof"]) {
      assert.ok(project.story[field] && project.story[field].trim(), field + " for " + project.id);
    }
  }
});

test("no dash that reads as machine punctuation reaches a card", () => {
  const text = JSON.stringify(PROJECTS);
  assert.ok(!text.includes("\u2014"), "em dash in the card data");
  assert.ok(!text.includes("\u2013"), "en dash in the card data");
});
