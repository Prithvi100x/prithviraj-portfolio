import { readFileSync, unlinkSync } from "node:fs";

// A local export has no public origin. Don't ship or advertise an empty sitemap.
if (!readFileSync("out/sitemap.xml", "utf8").includes("<loc>")) {
  unlinkSync("out/sitemap.xml");
  console.log(
    "Exported without domain-specific metadata. Set SITE_URL when the public domain is ready.",
  );
}
