import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
let ok = false;
try {
  const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
    .split("\0")
    .filter(Boolean);
  function run(command, ...args) {
    execFileSync(command, args, { stdio: "inherit" });
  }
  run("prettier", "--check", "--ignore-unknown", "--", ...files);
  run("eslint", "--", ...files.filter((f) => /\.[cm]?[jt]sx?$/.test(f)));
  run("next", "typegen");
  run("tsc", "--noEmit");
  run("vitest", "run");
  ok = true;
} catch {
  process.exitCode = 1;
} finally {
  writeFileSync(".check.json", JSON.stringify({ ok, time: new Date() }));
}
