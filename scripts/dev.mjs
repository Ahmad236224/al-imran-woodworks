#!/usr/bin/env node
/**
 * `npm run dev`: runs `next dev` (arguments passed through, e.g. `npm run dev -- -p 3300`) together with
 * `cms-pull.mjs --watch`, so content saved in WordPress shows up on reload without a restart.
 * Without WORDPRESS_API_URL the watcher exits at once and this is plain `next dev`.
 */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const pullScript = fileURLToPath(new URL("./cms-pull.mjs", import.meta.url));

const watcher = spawn(process.execPath, [pullScript, "--watch"], { stdio: "inherit" });
const next = spawn(process.execPath, [nextBin, "dev", ...process.argv.slice(2)], { stdio: "inherit" });

const stop = () => {
  watcher.kill();
  next.kill();
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
next.on("exit", (code) => {
  watcher.kill();
  process.exit(code ?? 0);
});
