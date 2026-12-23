import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");
const destination = join(out, "pages");
const basePath = "/zavod";
mkdirSync(out, { recursive: true });
const staging = mkdtempSync(join(out, ".pages-build-"));

// Explicit allowlist for the public UI. Neither runtime routes nor local
// environment files are copied into the isolated static Next application.
const inputs = [
  "package.json",
  "pnpm-lock.yaml",
  "tsconfig.json",
  "app/globals.css",
  "app/admin/data.ts",
  "app/admin/factory.css",
  "app/admin/layout.tsx",
  "app/admin/page.tsx",
  "app/admin/components/icons.tsx",
  "app/admin/components/overview.tsx",
  "app/admin/components/shell.tsx",
  "app/admin/components/video-card.tsx",
  "app/admin/[section]/page.tsx",
  "app/admin/videos/[id]/page.tsx",
  "public/covers/ai.webp",
  "public/covers/before-after.webp",
  "public/covers/demo.webp",
];

try {
  for (const relativePath of inputs) {
    const target = join(staging, relativePath);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(join(root, relativePath), target);
  }

  symlinkSync(join(root, "node_modules"), join(staging, "node_modules"), "dir");

  writeFileSync(
    join(staging, "app", "layout.tsx"),
    `import "./globals.css";
export const metadata = { title: "Завод · публичное демо" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}
`,
  );

  // The GitHub project homepage displays the same overview.
  writeFileSync(
    join(staging, "app", "page.tsx"),
    `import "./admin/factory.css";
import { FactoryShell } from "./admin/components/shell";
import { Overview } from "./admin/components/overview";
export default function Home() {
  return <FactoryShell><Overview /></FactoryShell>;
}
`,
  );

  writeFileSync(
    join(staging, "next.config.mjs"),
    `export default {
  output: "export",
  trailingSlash: true,
  basePath: ${JSON.stringify(basePath)},
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: ${JSON.stringify(basePath)},
    NEXT_PUBLIC_PAGES_DEMO: "true",
  },
  agentRules: false,
  devIndicators: false,
  experimental: { agentUpgrade: false },
  turbopack: {
    root: ${JSON.stringify(root)},
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};
`,
  );

  const env = { ...process.env, NEXT_TELEMETRY_DISABLED: "1" };
  delete env.ADMIN_PASSWORD;
  delete env.CONVEX_DEPLOYMENT;
  delete env.NEXT_PUBLIC_CONVEX_URL;

  execFileSync(
    process.execPath,
    [join(root, "node_modules/next/dist/bin/next"), "build"],
    {
      cwd: staging,
      env,
      stdio: "inherit",
    },
  );

  const artifact = join(staging, "out");
  for (const required of [
    "index.html",
    "admin/index.html",
    "admin/formats/index.html",
    "admin/videos/before-after/index.html",
    "covers/ai.webp",
  ]) {
    if (!existsSync(join(artifact, required))) {
      throw new Error(`Missing static page or asset: ${required}`);
    }
  }

  for (const privateRoute of ["login", "logout", "admin/project"]) {
    if (existsSync(join(artifact, privateRoute))) {
      throw new Error(
        `Unexpected server route in public artifact: ${privateRoute}`,
      );
    }
  }

  writeFileSync(join(artifact, ".nojekyll"), "");
  rmSync(destination, { recursive: true, force: true });
  cpSync(artifact, destination, { recursive: true });
  console.log(`Public demo built in ${destination}`);
} finally {
  rmSync(staging, { recursive: true, force: true });
}
