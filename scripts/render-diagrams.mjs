// Renders every diagrams/*.puml to public/diagrams/*.svg via kroki.io.
// Run once at authoring time (not at build): `node scripts/render-diagrams.mjs`.
// The committed SVGs are what the site ships; kroki is not a runtime dependency.
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { join, basename } from "node:path";

const SRC = "diagrams";
const OUT = "public/diagrams";

const PREAMBLE = `
skinparam backgroundColor transparent
skinparam shadowing false
skinparam defaultFontName Helvetica
skinparam defaultFontSize 13
skinparam ArrowColor #444444
skinparam ArrowFontColor #6b6b6b
skinparam ArrowFontSize 11
skinparam rectangleBorderColor #242424
skinparam rectangleBackgroundColor #ffffff
skinparam rectangleFontColor #242424
skinparam componentBorderColor #242424
skinparam componentBackgroundColor #ffffff
skinparam databaseBorderColor #242424
skinparam databaseBackgroundColor #fafafa
skinparam queueBorderColor #242424
skinparam queueBackgroundColor #fafafa
skinparam cloudBorderColor #242424
skinparam cloudBackgroundColor #ffffff
skinparam packageBorderColor #cfcfcf
skinparam packageBackgroundColor #fafafa
skinparam packageFontColor #6b6b6b
skinparam actorBorderColor #242424
skinparam noteBorderColor #cfcfcf
skinparam noteBackgroundColor #fafafa
skinparam noteFontColor #333333
skinparam sequenceParticipantBorderColor #242424
skinparam sequenceParticipantBackgroundColor #ffffff
skinparam sequenceLifeLineBorderColor #cfcfcf
skinparam sequenceLifeLineBackgroundColor #fafafa
skinparam sequenceBoxBorderColor #e6e6e6
skinparam sequenceBoxBackgroundColor #fafafa
skinparam stateBorderColor #242424
skinparam stateBackgroundColor #ffffff
skinparam stateFontColor #242424
`;

function inject(src) {
  // put the preamble right after the opening @startuml/@startXXX line
  return src.replace(/^(@start\w+[^\n]*\n)/, `$1${PREAMBLE}\n`);
}

async function render(name, source) {
  const res = await fetch("https://kroki.io/plantuml/svg", {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: source,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`kroki ${res.status} for ${name}: ${body.slice(0, 400)}`);
  }
  let svg = await res.text();
  // strip the hard-coded white background so it sits on the page surface
  svg = svg.replace(/background:#FFFFFF;?/gi, "").replace(/(<rect[^>]*fill=")#FFFFFF("[^>]*\/>)/gi, "$1none$2");
  return svg;
}

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => f.endsWith(".puml"));
for (const file of files) {
  const raw = await readFile(join(SRC, file), "utf8");
  const svg = await render(file, inject(raw));
  const out = join(OUT, basename(file, ".puml") + ".svg");
  await writeFile(out, svg);
  console.log(`  ${file} -> ${out}  (${(svg.length / 1024).toFixed(1)} KB)`);
}
console.log(`\nrendered ${files.length} diagram(s)`);
