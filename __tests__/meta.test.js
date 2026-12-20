import assert from "node:assert/strict";
import {
  normalizeSettlementInput,
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "../dist/meta.js";

assert.ok(Object.isFrozen(settlements), "settlements should be frozen");
assert.ok(Object.isFrozen(settlementSlugs), "settlementSlugs should be frozen");
assert.equal(settlements.length, 18);
assert.equal(settlementSlugs.length, settlements.length);
assert.deepEqual(
  settlementSlugs,
  settlements.map((settlement) => settlement.slug)
);
assert.equal(new Set(settlementSlugs).size, settlementSlugs.length);

assert.deepEqual(settlementSlugs, [
  "bagrationovsk",
  "baltiysk",
  "gvardeysk",
  "gurevsk",
  "gusev",
  "zelenogradsk",
  "kaliningrad",
  "krasnoznamensk",
  "ladushkin",
  "neman",
  "nesterov",
  "ozyorsk",
  "pionersky",
  "pravdinsk",
  "svetlogorsk",
  "slavsk",
  "sovetsk",
  "chernyakhovsk"
]);

assert.equal(normalizeSettlementInput("  KALININGRAD  "), "kaliningrad");
assert.equal(normalizeSettlementInput("CHERNYAKHOVSK"), "chernyakhovsk");
assert.equal(normalizeSettlementInput("Ёлка_Тест"), "елка-тест");

for (const settlement of settlements) {
  assert.equal(typeof settlement.nameRu, "string");
  assert.equal(typeof settlement.nameEn, "string");
  assert.ok(Array.isArray(settlement.aliases), "settlement aliases should be an array");
  assert.equal(resolveSettlementSlug(settlement.slug), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.code), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.nameRu), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.nameEn), settlement.slug);
  for (const alias of settlement.aliases) {
    assert.equal(resolveSettlementSlug(alias), settlement.slug);
  }
}

assert.equal(resolveSettlementSlug(" Калининград "), "kaliningrad");
assert.equal(resolveSettlementSlug("KALININGRAD"), "kaliningrad");
assert.equal(resolveSettlementSlug("CHERNYAKHOVSK"), "chernyakhovsk");
assert.equal(resolveSettlementSlug("Черняховск"), "chernyakhovsk");
assert.equal(resolveSettlementSlug("Chernyakhovsk"), "chernyakhovsk");
assert.equal(resolveSettlementSlug("unknown"), undefined);
