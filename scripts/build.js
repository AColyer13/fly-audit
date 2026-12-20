#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SITE_SRC = path.join(ROOT, "site");
const OUT = path.join(ROOT, "_site");

const META = {
  "title": "Drosophila Connectomics & Simulation",
  "kicker": "Fly Audit research archive",
  "subtitle": "A primary-source inventory of Drosophila and C. elegans connectomes, whole-brain and neuromechanical simulators, and sensory preference studies.",
  "description": "A primary-source research reading on Drosophila melanogaster and C. elegans connectomes (FlyWire, Hemibrain, OpenWorm), whole-brain and body simulators (Shiu, NeuroMechFly, Vaxenburg), and comparative olfactory and taste studies.",
  "entitiesLabel": "Organisms & Projects"
};

const ALLOWLIST = [
  "research/wiki/concepts/connectome.md",
  "research/wiki/concepts/neuromechanical-model.md",
  "research/wiki/concepts/preference-index.md",
  "research/wiki/entities/caenorhabditis-elegans.md",
  "research/wiki/entities/drosophila-melanogaster.md",
  "research/wiki/entities/flywire.md",
  "research/wiki/entities/hemibrain.md",
  "research/wiki/entities/neuromechfly.md",
  "research/wiki/entities/openworm.md",
  "research/wiki/sources/cook-2020-pharyngeal-connectome.md",
  "research/wiki/sources/dorkenwald-2024-flywire.md",
  "research/wiki/sources/gordesky-gold-2008-sweeteners.md",
  "research/wiki/sources/keller-vosshall-2007-odor-perception.md",
  "research/wiki/sources/lin-2024-network-statistics.md",
  "research/wiki/sources/lobato-rios-2022-neuromechfly.md",
  "research/wiki/sources/manoel-2018-olfactory-preferences.md",
  "research/wiki/sources/matsliah-2024-optic-lobe.md",
  "research/wiki/sources/scheffer-2020-hemibrain.md",
  "research/wiki/sources/schlegel-2024-annotation.md",
  "research/wiki/sources/shiu-2024-brain-model.md",
  "research/wiki/sources/stensmyr-2012-geosmin.md",
  "research/wiki/sources/szigeti-2014-openworm.md",
  "research/wiki/sources/varshney-2011-celegans-connectome.md",
  "research/wiki/sources/vaxenburg-2025-whole-body-model.md",
  "research/wiki/sources/wang-chen-2024-neuromechfly-v2.md",
  "research/wiki/sources/white-1986-celegans-nervous-system.md",
  "research/wiki/sources/yu-2025-princeton-synapses.md",
  "research/wiki/syntheses/simulator-inventory.md"
];

function rmrf(dir) { fs.rmSync(dir, { recursive: true, force: true }); }
function mkdirp(dir) { fs.mkdirSync(dir, { recursive: true }); }

function extractTitle(md, slug) {
  const m = md.match(/^#\s+(.+)$/m);
  if (m) return m[1].trim();
  return slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

function extractExcerpt(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  for (const line of lines) {
    const t = line.trim();
    if (!t || t.startsWith("#") || t.startsWith("|") || t.startsWith("- **") || t.startsWith(">")) continue;
    const cleaned = t
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, s, l) => l || s.replace(/-/g, " "))
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`]/g, "");
    if (cleaned.length > 25) {
      return cleaned.length > 180 ? cleaned.slice(0, 177).trimEnd() + "..." : cleaned;
    }
  }
  return "";
}

function extractLinks(md) {
  const links = new Set();
  const re = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g;
  let m;
  while ((m = re.exec(md)) !== null) links.add(m[1].trim());
  return Array.from(links);
}

const entries = [];
for (const rel of ALLOWLIST) {
  const abs = path.join(ROOT, rel);
  const body = fs.readFileSync(abs, "utf8");
  const parts = rel.split("/");
  const category = parts[2]; // syntheses, concepts, sources, entities
  const slug = path.basename(rel, ".md");
  entries.push({
    slug,
    category,
    title: extractTitle(body, slug),
    excerpt: extractExcerpt(body),
    links: extractLinks(body),
    body,
  });
}

entries.sort((a, b) => a.title.localeCompare(b.title));

rmrf(OUT);
mkdirp(path.join(OUT, "css"));
mkdirp(path.join(OUT, "js"));

fs.copyFileSync(path.join(SITE_SRC, "index.html"), path.join(OUT, "index.html"));
fs.copyFileSync(path.join(SITE_SRC, "favicon.svg"), path.join(OUT, "favicon.svg"));
fs.copyFileSync(path.join(SITE_SRC, "css", "site.css"), path.join(OUT, "css", "site.css"));
fs.copyFileSync(path.join(SITE_SRC, "js", "app.js"), path.join(OUT, "js", "app.js"));
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
fs.writeFileSync(
  path.join(OUT, "data.js"),
  "window.SITE_DATA = " + JSON.stringify({ meta: META, entries }) + ";\n"
);

console.log("Built " + META.title + " (" + entries.length + " entries) into _site/");
