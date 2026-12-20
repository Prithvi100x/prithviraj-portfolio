import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import "./scripts/styles.mjs";

function revision() {
  if (process.env.VERCEL_GIT_COMMIT_SHA)
    return process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7);
  if (existsSync(".git")) {
    try {
      return execFileSync("git", ["rev-parse", "--short", "HEAD"], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim();
    } catch {
      /* The source may have been unpacked into a new repository. */
    }
  }
  return "";
}
const config = {
  env: {
    NEXT_PUBLIC_SHA: revision(),
    NEXT_PUBLIC_DATE: new Date().toISOString().slice(0, 10),
  },
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  agentRules: false,
  images: { unoptimized: true, formats: ["image/avif", "image/webp"] },
};
export default config;
