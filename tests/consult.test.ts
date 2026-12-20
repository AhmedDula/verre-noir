import assert from "node:assert/strict";
import { test } from "node:test";
import { pickScent, scoreScent } from "../app/(site)/data/consult.ts";
import { families, scents } from "../app/(site)/data/scents.ts";

test("matching family, weight and room wins", () => {
  const match = pickScent(scents, { family: "Woody", weight: "balanced", room: "cold" });
  assert.equal(match.slug, "bois-de-pluie");
});

test("weight and room together can outvote the family", () => {
  // Leather is deep and warm; ask for close-to-skin in cold air and a
  // light, cold composition should win instead.
  const match = pickScent(scents, { family: "Leather", weight: "light", room: "cold" });
  assert.notEqual(match.family, "Leather");
  assert.equal(match.weight, "light");
  assert.equal(match.room, "cold");
});

test("an exact match on all three answers always wins", () => {
  for (const scent of scents) {
    const match = pickScent(scents, { family: scent.family, weight: scent.weight, room: scent.room });
    assert.equal(match.slug, scent.slug);
  }
});

test("every answer changes at least one outcome", () => {
  const weights = ["light", "balanced", "deep"] as const;
  const rooms = ["cold", "warm"] as const;

  for (const family of families) {
    const winners = new Set(
      weights.flatMap((weight) => rooms.map((room) => pickScent(scents, { family, weight, room }).slug)),
    );
    assert.ok(winners.size > 1, `answers never change the result for ${family}`);
  }
});

test("adjacent weight scores between exact and opposite", () => {
  const deep = scents.find((scent) => scent.weight === "deep")!;
  const exact = scoreScent(deep, { family: "Floral", weight: "deep", room: "cold" });
  const adjacent = scoreScent(deep, { family: "Floral", weight: "balanced", room: "cold" });
  const opposite = scoreScent(deep, { family: "Floral", weight: "light", room: "cold" });
  assert.ok(exact > adjacent && adjacent > opposite);
});
