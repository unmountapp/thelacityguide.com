#!/usr/bin/env node
// Renders every hotel and tour button from partners.json into static HTML.
//   node tools/affiliate/build.mjs           write pages
//   node tools/affiliate/build.mjs --check   change nothing; exit 1 if anything is stale or unsafe
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TOURS_URL = "https://www.viator.com/Los-Angeles/d645-ttd";
const EXPEDIA_HOSTS = ["expedia.com", "hotels.com", "vrbo.com", "expedia.app.link"];
export const NETWORK_HOSTS = ["awin1.com"];
const TP_HOSTS = ["tp.st"];
const SLOT = /<!-- aff:(\w+)((?: [\w-]+="[^"]*")*) -->([\s\S]*?)<!-- \/aff -->/g;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const onHost = (host, list) => list.some((h) => host === h || host.endsWith("." + h));

export function viatorParams(cfg) {
  if (!cfg.viator.enabled) return null;
  let u;
  try { u = new URL(cfg.viator.sampleLink); } catch { throw new Error("viator: enabled, but sampleLink is not a URL. Paste one link copied from the Viator partner dashboard."); }
  const pid = u.searchParams.get("pid"), mcid = u.searchParams.get("mcid");
  if (!onHost(u.hostname, ["viator.com"]) || !/^P\d{8}$/.test(pid || "") || !/^\d+$/.test(mcid || ""))
    throw new Error("viator: sampleLink must be a viator.com link containing pid=P######## and mcid=#####.");
  return { pid, mcid };
}

// Expedia links are used exactly as pasted: the program terms do not allow altering them.
export function expediaLink(cfg, area) {
  if (!cfg.expedia.enabled) return null;
  const { links } = cfg.expedia;
  for (const [name, url] of Object.entries(links)) {
    if (!url) continue;
    let u; try { u = new URL(url); } catch { throw new Error(`expedia: link for "${name}" is not a URL.`); }
    if (u.protocol !== "https:" || !onHost(u.hostname, EXPEDIA_HOSTS)) throw new Error(`expedia: link for "${name}" is not on an Expedia Group site.`);
  }
  if (!links.default) throw new Error("expedia: enabled, but links.default is empty.");
  const key = Object.keys(links).find((k) => k !== "default" && links[k] && area.startsWith(k));
  return links[key || "default"];
}

// Travelpayouts short links are used exactly as pasted. An offer without a link shows nothing.
export function tpOffer(cfg, name) {
  const o = cfg.travelpayouts?.enabled && cfg.travelpayouts.offers[name];
  if (!o || !o.link) return null;
  let u; try { u = new URL(o.link); } catch { throw new Error(`travelpayouts: link for "${name}" is not a URL.`); }
  if (u.protocol !== "https:" || !onHost(u.hostname, TP_HOSTS) || u.pathname.length < 2) throw new Error(`travelpayouts: link for "${name}" must be a https://tp.st/ link from the Travelpayouts dashboard.`);
  return o;
}

const INLINE = "display:inline-block;padding:11px 24px;border-radius:6px;font-weight:600;font-size:.92rem;background:#c9a84c;color:#1a1a2e;text-decoration:none";
function button(look, href, place, sponsored, text) {
  const style = look === "inline" ? `style="${INLINE}"` : `class="${look}"`;
  return `<a href="${esc(href)}" target="_blank" rel="${sponsored ? "sponsored " : ""}noopener" data-placement="${esc(place)}" ${style}>${esc(text)}</a>`;
}
const disclosure = `<p style="font-size:.82rem;margin:12px 0 0">Affiliate link: we may earn a commission if you book, at no extra cost to you. <a href="/disclosure/" style="display:inline;margin:0;padding:0;background:none;color:inherit;font-weight:inherit;text-decoration:underline">How we make money</a></p>`;

const PLAIN = "display:inline;margin:0;padding:0;background:none;color:inherit;font-weight:600;text-decoration:underline";
// Second-choice partners, shown as a small line under the main button.
export function moreOptions(cfg, group, place) {
  const names = (cfg.travelpayouts?.enabled && cfg.travelpayouts.more?.[group]) || [];
  const links = names.map((n) => [n, tpOffer(cfg, n)]).filter(([, o]) => o)
    .map(([n, o]) => `<a href="${esc(o.link)}" target="_blank" rel="sponsored noopener" data-placement="${esc(place)}-${esc(n)}" style="${PLAIN}">${esc(o.label)}</a>`);
  return links.length ? `<p style="font-size:.88rem;line-height:1.9;margin:14px 0 0">Other options: ${links.join(" &middot; ")}</p>` : "";
}
const note = (more, verb = "book") => (more ? disclosure.replace("Affiliate link:", "Affiliate links:") : disclosure).replace("if you book", "if you " + esc(verb));

export function render(kind, a, cfg) {
  if (kind === "stay") {
    const link = expediaLink(cfg, a.area);
    if (link) return button(a.look, link, a.place, true, `Search hotels on ${cfg.expedia.label}`) + disclosure;
    const plain = "https://www.booking.com/searchresults.html?ss=" + encodeURIComponent(a.area);
    return button(a.look, plain, a.place, false, "Search hotels on Booking.com");
  }
  if (kind === "tours" || kind === "toursblock") {
    const v = viatorParams(cfg);
    if (!v && kind === "toursblock") return "";
    const u = new URL(TOURS_URL);
    if (v) { u.searchParams.set("pid", v.pid); u.searchParams.set("mcid", v.mcid); u.searchParams.set("medium", "link"); u.searchParams.set("campaign", a.place); }
    const text = `Browse LA experiences on ${cfg.viator.label}`;
    const more = v ? moreOptions(cfg, "tours", a.place) : "";
    if (kind === "tours") return button(a.look, u.href, a.place, !!v, text) + (v ? more + note(more) : "");
    return `<section data-growth="tours" style="max-width:800px;margin:40px auto;padding:28px;border-radius:12px;background:#1a1a2e;color:#fff;text-align:center;font-family:Inter,system-ui,sans-serif"><h2 style="font-size:1.2rem;font-weight:700;margin:0 0 8px;color:#fff">${esc(a.title)}</h2><p style="font-size:.92rem;color:#d5d9e8;margin:0 0 16px">Compare tours and tickets, and check the cancellation terms before you book.</p>${button("inline", u.href, a.place, true, text)}${more}${note(more)}</section>`;
  }
  if (kind === "offer") {
    const o = tpOffer(cfg, a.offer);
    if (!o) return "";
    const more = moreOptions(cfg, a.offer, a.place);
    return `<section data-growth="${esc(a.offer)}" style="margin:32px 0;padding:24px;border-radius:12px;background:#1a1a2e;color:#fff;text-align:center;font-family:Inter,system-ui,sans-serif"><h3 style="font-size:1.15rem;font-weight:700;margin:0 0 8px;color:#fff">${esc(a.title)}</h3><p style="font-size:.92rem;color:#d5d9e8;margin:0 0 16px">${esc(o.text)}</p>${button("inline", o.link, a.place, true, o.button)}${more}${note(more, o.verb)}</section>`;
  }
  if (kind === "disclosure") {
    const on = [];
    if (cfg.expedia.enabled) on.push(`${esc(cfg.expedia.label)} (hotels), through the Expedia Group affiliate program`);
    if (cfg.viator.enabled) on.push("Viator (tours and activities), through the Viator Partner Program");
    for (const n of Object.keys(cfg.travelpayouts?.offers || {})) { const o = tpOffer(cfg, n); if (o) on.push(`${esc(o.label)} (${esc(o.what)}), through Travelpayouts`); }
    return on.length
      ? `<p>Our affiliate links currently go to:</p><ul>${on.map((x) => `<li>${x}</li>`).join("")}</ul><p>These links are labeled "Affiliate link" on the page. Other booking links on the site earn us nothing.</p>`
      : `<p>We do not have any active affiliate links right now. Links to booking sites are there for convenience and earn us nothing. If that changes, we will name each partner here and label the links.</p>`;
  }
  throw new Error("Unknown slot type: " + kind);
}

const parse = (s) => Object.fromEntries([...s.matchAll(/ ([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2].replace(/&amp;/g, "&")]));
export const apply = (html, cfg) => html.replace(SLOT, (_, kind, attrs) => `<!-- aff:${kind}${attrs} -->${render(kind, parse(attrs), cfg)}<!-- /aff -->`);

// Problems that must never ship, wherever they are on the page.
export function lint(html) {
  const out = [];
  const bare = html.replace(SLOT, "");
  for (const m of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)) {
    const href = m[1].replace(/&amp;/g, "&");
    let u; try { u = new URL(href, "https://thelacityguide.com"); } catch { continue; }
    const tracked = onHost(u.hostname, [...NETWORK_HOSTS, ...TP_HOSTS]) || (onHost(u.hostname, ["viator.com"]) && u.searchParams.has("pid")) || (onHost(u.hostname, EXPEDIA_HOSTS) && /affiliate|camref|affcid/i.test(href));
    if (onHost(u.hostname, NETWORK_HOSTS)) out.push("network link outside the config: " + u.hostname);
    if (tracked && !/rel="[^"]*\bsponsored\b/.test(m[0])) out.push("tracked link without rel=sponsored");
    if (tracked && bare.includes(m[0])) out.push("tracked link outside a managed slot");
  }
  return [...new Set(out)];
}

export function pages(root) {
  return readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith(".html") && !/(^|[\\/])(node_modules|\.git)[\\/]/.test(f)).sort().map((f) => join(root, f));
}

export function run(root, cfg, check) {
  let changed = 0, slots = 0; const problems = [];
  for (const f of pages(root)) {
    const before = readFileSync(f, "utf8"), after = apply(before, cfg);
    slots += [...before.matchAll(SLOT)].length;
    if (after !== before) { changed++; if (check) problems.push(relative(root, f) + ": out of date, run build.mjs"); else writeFileSync(f, after); }
    for (const p of lint(after)) problems.push(relative(root, f) + ": " + p);
  }
  return { changed, slots, problems };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const cfg = JSON.parse(readFileSync(join(HERE, "partners.json"), "utf8"));
    const check = process.argv.includes("--check");
    const r = run(join(HERE, "..", ".."), cfg, check);
    console.log(`${r.slots} slots, ${r.changed} page(s) ${check ? "out of date" : "updated"}. Expedia ${cfg.expedia.enabled ? "ON" : "off"}, Viator ${cfg.viator.enabled ? "ON" : "off"}, Travelpayouts ${cfg.travelpayouts?.enabled ? "ON" : "off"}.`);
    if (r.problems.length) { console.error(r.problems.join("\n")); process.exit(1); }
  } catch (e) { console.error("Error: " + e.message); process.exit(1); }
}
