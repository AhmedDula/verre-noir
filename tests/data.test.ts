import assert from "node:assert/strict";
import { test } from "node:test";
import { allNotes, families, noteFamilies, scents } from "../app/(site)/data/scents.ts";

test("slugs are unique and every family has exactly one composition", () => {
  assert.equal(new Set(scents.map((scent) => scent.slug)).size, scents.length);
  assert.deepEqual(
    scents.map((scent) => scent.family).sort(),
    [...families].sort(),
  );
});

test("every note in a composition appears in exactly one note family", () => {
  const grouped = Object.values(noteFamilies).flat();
  assert.equal(new Set(grouped).size, grouped.length, "a note is listed in two families");

  const used = allNotes().map((entry) => entry.note);
  assert.deepEqual([...used].sort(), [...grouped].sort());
});

test("allNotes reports the compositions using each note", () => {
  const cedar = allNotes().find((entry) => entry.note === "Cedar");
  assert.deepEqual(cedar?.scents, ["Nuit de Cuir", "Bois de Pluie"]);
});
