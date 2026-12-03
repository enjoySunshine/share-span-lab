const test = require("node:test");
const assert = require("node:assert/strict");
const { lineOverlap } = require("../index.js");
const { lineString } = require("@turf/helpers");

test("the shared piece keeps the second cable name", () => {
  const main = lineString([[0, 0], [6, 0], [6, 4]], { name: "main" });
  const side = lineString([[2, 0], [6, 0], [6, 2]], { name: "side" });
  const shared = lineOverlap(main, side);
  assert.ok(shared.features.length >= 1);
  assert.equal(shared.features[0].properties.name, "side");
  assert.equal(main.geometry.coordinates[0][0], 0);
  assert.equal(main.properties.name, "main");
  assert.equal(side.properties.name, "side");
});

test("a cable far away leaves nothing", () => {
  const main = lineString([[0, 0], [4, 0]], { name: "main" });
  const other = lineString([[0, 3], [4, 3]], { name: "other" });
  const shared = lineOverlap(main, other);
  assert.equal(shared.features.length, 0);
  assert.equal(other.properties.name, "other");
});
