import { afterEach, describe, expect, it, vi } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const WEB = path.resolve(__dirname, "..", "..");
const WORKFLOW = path.resolve(WEB, "..", ".github", "workflows", "deploy.yml");

async function loadConfig(nodeEnv: string) {
  vi.stubEnv("NODE_ENV", nodeEnv);
  vi.resetModules();
  return (await import("../../next.config")).default;
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("next.config", () => {
  it("is a static export with unoptimized images", async () => {
    const config = await loadConfig("production");
    expect(config.output).toBe("export");
    expect(config.images?.unoptimized).toBe(true);
  });

  it("sets basePath and NEXT_PUBLIC_BASE_PATH in production", async () => {
    const config = await loadConfig("production");
    expect(config.basePath).toBe("/nakshathra-website");
    expect(config.env?.NEXT_PUBLIC_BASE_PATH).toBe("/nakshathra-website");
  });

  it.each(["development", "test"])("has no basePath when NODE_ENV=%s", async (env) => {
    const config = await loadConfig(env);
    expect(config.basePath || undefined).toBeUndefined();
    expect(config.env?.NEXT_PUBLIC_BASE_PATH || undefined).toBeUndefined();
    expect(config.output).toBe("export");
  });
});

describe("deploy.yml", () => {
  const yml = existsSync(WORKFLOW) ? readFileSync(WORKFLOW, "utf8").replace(/\r\n/g, "\n") : "";

  it("exists", () => {
    expect(existsSync(WORKFLOW)).toBe(true);
  });

  it("triggers on push to main and workflow_dispatch", () => {
    expect(yml).toMatch(/^on:\s*\n[\s\S]*?push:\s*\n\s+branches:\s*\[\s*main\s*\]/m);
    expect(yml).toMatch(/^\s+workflow_dispatch:/m);
  });

  it("grants pages: write and id-token: write", () => {
    expect(yml).toMatch(/^\s+pages:\s*write\s*$/m);
    expect(yml).toMatch(/^\s+id-token:\s*write\s*$/m);
  });

  it("runs npm ci, npm test and npm run build in web, in that order", () => {
    expect(yml).toMatch(/working-directory:\s*web\s*$/m);
    const ci = yml.search(/run:\s*npm ci\s*$/m);
    const test = yml.search(/run:\s*npm test\s*$/m);
    const build = yml.search(/run:\s*npm run build\s*$/m);
    expect(ci).toBeGreaterThan(-1);
    expect(test).toBeGreaterThan(ci);
    expect(build).toBeGreaterThan(test);
  });

  it("uploads web/out and deploys with actions/deploy-pages", () => {
    expect(yml).toMatch(/uses:\s*actions\/upload-pages-artifact@/);
    expect(yml).toMatch(/path:\s*web\/out\s*$/m);
    expect(yml).toMatch(/uses:\s*actions\/deploy-pages@/);
  });
});

describe("public/.nojekyll", () => {
  it("exists", () => {
    expect(existsSync(path.join(WEB, "public", ".nojekyll"))).toBe(true);
  });
});
