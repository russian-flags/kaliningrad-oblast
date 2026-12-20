import assert from "node:assert/strict";
import {
  getFlagModuleLoader,
  loadFlag,
  loadFlagImage,
  loadFlagModule,
  preloadFlag,
} from "../dist/dynamic.js";
import { installTestImage } from "./helpers/test-image.js";

const ImageCtor = installTestImage();

assert.equal(loadFlag, loadFlagImage);

const cityLoader = getFlagModuleLoader("kaliningrad");
assert.equal(typeof cityLoader, "function");
assert.equal(getFlagModuleLoader(" KALININGRAD "), cityLoader);
assert.equal(getFlagModuleLoader("Калининград"), cityLoader);
assert.equal(getFlagModuleLoader("CHERNYAKHOVSK"), getFlagModuleLoader("chernyakhovsk"));
assert.equal(getFlagModuleLoader("Chernyakhovsk"), getFlagModuleLoader("chernyakhovsk"));
assert.equal(getFlagModuleLoader("unknown"), undefined);

assert.doesNotThrow(() => preloadFlag("kaliningrad"));
assert.doesNotThrow(() => preloadFlag("unknown"));

const cityModule = await loadFlagModule("Kaliningrad");
assert.equal(cityModule.default, cityModule.createImage);
assert.equal(typeof cityModule.createImage, "function");
assert.ok(cityModule.src.endsWith("/flags/kaliningrad.svg"));

const moduleImage = cityModule.createImage({ className: "module-image" });
assert.ok(moduleImage instanceof ImageCtor);
assert.equal(moduleImage.className, "module-image");
assert.ok(moduleImage.src.endsWith("/flags/kaliningrad.svg"));

const loadedImage = await loadFlagImage("KALININGRAD", {
  alt: "Lazy Kaliningrad",
  className: "loaded-image",
});
assert.ok(loadedImage instanceof ImageCtor);
assert.equal(loadedImage.alt, "Lazy Kaliningrad");
assert.equal(loadedImage.className, "loaded-image");
assert.equal(loadedImage.loading, "lazy");
assert.equal(loadedImage.decoding, "async");
assert.ok(loadedImage.src.endsWith("/flags/kaliningrad.svg"));

const aliasImage = await loadFlag("Chernyakhovsk", { alt: "Alias Chernyakhovsk" });
assert.ok(aliasImage instanceof ImageCtor);
assert.equal(aliasImage.alt, "Alias Chernyakhovsk");

await assert.rejects(
  () => loadFlagModule("unknown"),
  /Unknown Kaliningrad Oblast settlement: unknown/
);
await assert.rejects(
  () => loadFlagImage("unknown"),
  /Unknown Kaliningrad Oblast settlement: unknown/
);

const { settlements } = await import("../dist/index.js");
for (const {slug, code, nameRu} of settlements) {
  const mod = await loadFlagModule(code);
  assert.equal(mod, await loadFlagModule(nameRu));
  assert.ok(mod.src.endsWith("/flags/" + slug + ".svg"));
  assert.equal((await loadFlag(slug)).src, mod.src);
}
