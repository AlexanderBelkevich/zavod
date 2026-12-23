import { readFileSync } from "node:fs";
export const readDoc = (name: "README" | "journal") =>
  readFileSync("docs/" + name + ".md", "utf8");
export const title = () => readDoc("README").split("\n")[0].replace(/^# /, "");
