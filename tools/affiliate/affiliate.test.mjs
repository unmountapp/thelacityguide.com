import test from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { apply, expediaLink, lint, moreOptions, pages, render, run, tpOffer, viatorParams } from "./build.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const real = JSON.parse(readFileSync(join(ROOT, "tools/affiliate/partners.json"), "utf8"));
const off = { expedia: { enabled: false, label: "Expedia", links: { default: "" } }, viator: { enabled: false, label: "Viator", sampleLink: "" }, travelpayouts: { enabled: false, offers: { pickups: { label: "Rides", what: "rides", link: "https://tp.st/TEST", button: "b", text: "t" } } } };
// Made-up values. Tests never contact a partner site.
const on = {
  expedia: { enabled: true, label: "Expedia", links: { default: "https://expedia.com/affiliate/TESTLA", Inglewood: "https://expedia.com/affiliate/TESTING?x=1&y=2" } },
  viator: { enabled: true, label: "Viator", sampleLink: "https://www.viator.com/tours/x?pid=P00000000&mcid=12345&medium=link" },
  travelpayouts: { enabled: true, offers: { pickups: { label: "Rides", what: "rides", link: "https://tp.st/TEST", button: "b", text: "t" }, esim: { label: "E", what: "e", link: "", button: "b", text: "t" }, flights: { label: "F", what: "f", link: "https://f.tp.st/TEST", button: "b", text: "t" }, cars: { label: "C", what: "c", link: "https://c.tp.st/TEST", button: "b", text: "t" } } },
};
const stay = { place: "p", area: "Inglewood, California", look: "inline" };

test("the site as committed is up to date and has no unsafe links", () => {
  const r = run(ROOT, real, true);
  assert.deepEqual(r.problems, []);
  assert.equal(r.slots, 65);
});
test("disabled partners give plain links with no commission claim", () => {
  const h = render("stay", stay, off);
  assert.match(h, /booking\.com\/searchresults/); assert.doesNotMatch(h, /sponsored|commission/);
  assert.equal(render("toursblock", { place: "p", title: "T" }, off), "");
});
test("enabled partners are labeled, sponsored and tracked", () => {
  const h = render("stay", stay, on), v = render("toursblock", { place: "spot", title: "T" }, on);
  for (const x of [h, v]) { assert.match(x, /rel="sponsored noopener"/); assert.match(x, /Affiliate link: we may earn/); }
  assert.match(v, /pid=P00000000&amp;mcid=12345&amp;medium=link&amp;campaign=spot/);
});
test("Expedia links are used unaltered and fall back to the LA link", () => {
  assert.equal(expediaLink(on, "Inglewood, California"), on.expedia.links.Inglewood);
  assert.equal(expediaLink(on, "Pasadena, California"), on.expedia.links.default);
});
test("enabling a partner without a valid account link fails", () => {
  assert.throws(() => viatorParams({ viator: { enabled: true, sampleLink: "" } }));
  assert.throws(() => viatorParams({ viator: { enabled: true, sampleLink: "https://evil.example/?pid=P00000000&mcid=1" } }));
  assert.throws(() => expediaLink({ expedia: { enabled: true, links: { default: "" } } }, "x"));
  assert.throws(() => expediaLink({ expedia: { enabled: true, links: { default: "https://expedia.com.evil.example/a" } } }, "x"));
});
test("Travelpayouts offers show only with a valid dashboard link", () => {
  const a = { offer: "pickups", place: "p", title: "T" }, h = render("offer", a, on);
  assert.match(h, /href="https:\/\/tp\.st\/TEST"/); assert.match(h, /rel="sponsored noopener"/); assert.match(h, /Affiliate link: we may earn/);
  assert.equal(render("offer", a, off), ""); assert.equal(render("offer", { ...a, offer: "esim" }, on), "");
  assert.throws(() => tpOffer({ travelpayouts: { enabled: true, offers: { x: { link: "https://tp.st.evil.example/a" } } } }, "x"));
  assert.ok(lint('<a rel="sponsored" href="https://tp.st/TEST">x</a>').length);
});
test("other options appear under the main button and skip partners without a link", () => {
  const c = structuredClone(on); c.travelpayouts.more = { tours: ["pickups", "esim"] };
  const h = render("toursblock", { place: "p", title: "T" }, c);
  assert.match(h, /Other options: <a href="https:\/\/tp\.st\/TEST"[^>]*rel="sponsored noopener"/); assert.match(h, /Affiliate links: we may earn/);
  assert.equal((h.match(/<a /g) || []).length, 3);
  c.travelpayouts.enabled = false; assert.equal(moreOptions(c, "tours", "p"), "");
});
test("lint catches hand-pasted tracked links", () => {
  assert.ok(lint('<a href="https://www.awin1.com/cread.php?awinmid=1">x</a>').length);
  assert.ok(lint('<a rel="sponsored" href="https://www.viator.com/?pid=P00000000">x</a>').length);
});
test("turning partners on then off restores every page exactly (rollback)", () => {
  const tmp = mkdtempSync(join(tmpdir(), "aff-"));
  cpSync(ROOT, tmp, { recursive: true, filter: (s) => !/[\\/](\.git|node_modules)$/.test(s) });
  const snap = () => pages(tmp).map((f) => readFileSync(f, "utf8"));
  run(tmp, off, false); const a = snap();
  const r = run(tmp, on, false); assert.deepEqual(r.problems, []); assert.equal(r.changed, 51);
  run(tmp, off, false); assert.deepEqual(snap(), a);
});
test("disclosure page names only active partners", () => {
  assert.match(render("disclosure", {}, off), /do not have any active/);
  assert.match(render("disclosure", {}, on), /Expedia[\s\S]*Viator/);
});
