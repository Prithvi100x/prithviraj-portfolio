import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
import ts from "typescript";
const data = {};
new Function(
  "exports",
  ts.transpile(readFileSync("src/content/site.ts", "utf8"), {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  }),
)(data);
const used = [
  ...new Set([
    ...data.projects.flatMap((p) => p.stack),
    ...data.additional,
    ...data.portfolioTech,
  ]),
];
assert.deepEqual(
  new Set(Object.keys(data.references)),
  new Set(used),
  "Every tool has a reference",
);
for (const name of used) {
  const u = new URL(data.references[name]);
  assert.equal(u.protocol, "https:", name);
}
const skills = data.groups.flatMap((group) => group.slice(1));
assert.deepEqual(
  new Set(skills),
  new Set(data.projects.flatMap((p) => p.stack)),
  "The skill map covers each project stack",
);
data.featuredTech.forEach((names, i) =>
  names.forEach((name) => assert(data.labProjects[i].stack.includes(name))),
);
function verifyTools(html, names) {
  const links = [...html.matchAll(/<a [^>]*class="toolLink"[^>]*>/g)].map(
    (m) => m[0],
  );
  assert.equal(links.length, names.length, "Expected reference count");
  for (const name of names) {
    const link = links.find((a) => a.includes('aria-label="' + name + " · "));
    assert(
      link &&
        link.includes('href="' + data.references[name] + '"') &&
        link.includes('target="_blank"') &&
        link.includes('rel="noopener noreferrer"'),
      name,
    );
  }
}
console.log(used.length, "references across all projects and portfolio tools");
const root = readFileSync("out/index.html", "utf8");
const canonicalOf = (html) =>
  html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
const base = canonicalOf(root);
const robots = readFileSync("out/robots.txt", "utf8");
if (base) {
  assert.equal(base, new URL(base).origin + "/");
  assert(robots.includes(base + "sitemap.xml"));
  assert.equal(
    readFileSync("out/sitemap.xml", "utf8").match(/<loc>/g)?.length,
    6,
  );
} else {
  assert(!robots.includes("Sitemap:"));
  assert(!existsSync("out/sitemap.xml"));
}
const files = [
  "index.html",
  "404.html",
  ...readdirSync("out/work")
    .filter((s) => !s.includes("."))
    .map((s) => "work/" + s + "/index.html"),
];
assert.equal(files.length, 7);
for (const f of files) {
  const html = readFileSync("out/" + f, "utf8");
  if (f !== "404.html") {
    const address = base && base + f.replace("index.html", "");
    assert.equal(canonicalOf(html), address, f);
    if (address) {
      assert(
        readFileSync("out/sitemap.xml", "utf8").includes(
          "<loc>" + address + "</loc>",
        ),
        f,
      );
      assert(html.includes('property="og:url" content="' + address + '"'), f);
      assert(
        html.includes('property="og:image" content="' + base + 'share.png"'),
        f,
      );
    }
  }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, "Duplicate ID on " + f);
  for (const [img] of html.matchAll(/<img [^>]*>/g)) {
    assert(img.includes('alt="') && img.includes('src="'), f);
  }
  assert(!/r[ée]sumé|résume/i.test(html), f);
  assert(!html.includes("Prithviraj B"), "Unexpected surname initial in " + f);
  assert(!html.includes('class="brand"'), "Unexpected logo on " + f);
  if (f.startsWith("work/")) {
    verifyTools(
      html,
      data.projects.find((p) => p.slug === f.split("/")[1]).stack,
    );
    assert.equal(html.match(/class="node"/g)?.length, 5, f);
    assert(html.includes('id="process-title"'));
    assert.match(html, /<mark>[^<]+<\/mark>/);
    assert(html.includes('class="caseRail"'));
    assert(html.includes('class="block next"'));
  }
  if (f === "index.html") {
    const heading = html.match(/<h1\b[^>]*data-name[^>]*>(.*?)<\/h1>/s);
    assert(
      heading && heading[0].includes('aria-label="' + data.site.name + '"'),
    );
    assert.equal(
      heading[1].replace(/<[^>]*>/g, ""),
      data.site.name + ".",
      "Full name in the initial HTML",
    );
    const css = [...html.matchAll(/rel="stylesheet" href="([^"]+)/g)]
      .map((m) => readFileSync(join("out", m[1]), "utf8"))
      .join("\n");
    const face = readFileSync("src/fonts/Name.otf");
    assert(
      css.includes("data:font/otf;base64," + face.toString("base64")),
      "First stylesheet contains the heading font",
    );
    console.log(
      "Full name in initial HTML and",
      face.length,
      "byte embedded font",
    );
    verifyTools(html, [
      ...data.featuredTech.flat(),
      data.groups[0][1],
      ...data.additional,
    ]);
    assert(html.includes("/prithviraj-hd.avif"));
    assert.equal(
      (html.match(/>Resume<\/a>/g) || []).length,
      2,
      "Both Resume buttons",
    );
    const about = html.split('<section id="about"')[1].split("</section>")[0];
    assert(about.includes("About me") && about.includes('class="inkLine"'));
    assert.deepEqual(
      [...about.matchAll(/<a [^>]*href="#([^"]+)"/g)].map((m) => m[1]),
      ["pablo", "agents-doc", "chemaxis"],
    );
    const lab = html.split('<section id="lab"')[1].split("</section>")[0];
    assert.deepEqual(
      [...lab.matchAll(/<article [^>]*id="([^"]+)"/g)].map((m) => m[1]),
      ["pablo", "agents-doc", "chemaxis"],
    );
    assert(
      lab.includes("Incident replay") &&
        lab.includes("/work/chemaxis.jpg") &&
        lab.includes("/work/pablo.png"),
    );
    for (const name of ["GitHub", "LinkedIn", "X"])
      assert.equal(html.split('aria-label="' + name + '"').length - 1, 2);
    for (const [, target] of html.matchAll(/href="#([^"]+)"/g))
      assert(html.includes('id="' + target + '"'), target);
    assert(html.includes('aria-label="Prithviraj"'));
    assert(html.includes('aria-label="Toggle portrait mesh"'));
    assert(html.includes('viewBox="0 0 1536 1024"'));
    for (const className of [
      "horizonSwitch",
      "solarCorona",
      "processor",
      "constellation",
      "panorama",
      "orbitStop spinner",
    ]) {
      assert(html.includes('class="' + className + '"'), className);
    }
    assert.equal(html.match(/class="planet"/g)?.length, 5);
    assert.equal(html.match(/href="#chapter-\d"/g)?.length, 5);
    assert.equal(lab.match(/aria-pressed=/g)?.length, 10);
    assert.equal(html.match(/class="gridLight /g)?.length, 3);
    assert.equal(lab.match(/class="model"/g)?.length, 3);
    assert.equal(lab.match(/class="expandImage"/g)?.length, 2);
    assert.equal(lab.match(/class="foilStrip"/g)?.length, 3);
    assert(lab.includes('class="projectNav"'));
  }
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, f);
  assert(!html.includes("[FILL") && !html.includes("TODO"));
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
    const [path, hash] = decodeURI(url).split("#");
    assert.ok(existsSync(join("out", path.split("?")[0])), url);
    if (hash)
      assert.ok(
        readFileSync("out/index.html", "utf8").includes('id="' + hash + '"'),
        url,
      );
  }
  console.log(f, "OK");
}
for (const file of [
  "manifest.webmanifest",
  "robots.txt",
  "share.png",
  "Prithviraj_B_Resume.pdf",
  "prithviraj.webp",
  "prithviraj.avif",
  "prithviraj-hd.avif",
])
  assert.ok(existsSync("out/" + file), file);
