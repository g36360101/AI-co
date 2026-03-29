import process from "node:process";
import { spawn } from "node:child_process";

const child = spawn(
  process.execPath,
  ["scripts/db/run-sql-file.mjs", "packages/db/seeds/0001_demo_seed.sql"],
  {
    stdio: "inherit",
    env: process.env,
  },
);

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
