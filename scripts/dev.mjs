import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const cli = require.resolve("next/dist/bin/next");
// Child processes inherit the polling setting on macOS and Windows.
const result = spawnSync(
  process.execPath,
  [cli, "dev", "--webpack", "--hostname", "127.0.0.1", ...process.argv.slice(2)],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      WATCHPACK_POLLING: process.env.WATCHPACK_POLLING ?? "1000",
    },
  },
);
if (result.error) throw result.error;
process.exitCode = result.status ?? (result.signal === "SIGINT" ? 0 : 1);
