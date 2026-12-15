// 构建 Cloudflare Pages / 任意静态托管的产物：
//   site/  +  最新 Release 的 *.bin  ->  dist/
// 只用 Node 18+ 内置 fetch，不需要 npm 依赖。
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = "jiawei5807/t2can-firmware";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteDir = path.join(root, "site");
const outDir = path.join(root, "dist");
const tag = process.env.RELEASE_TAG || "";
// 可选：在 Cloudflare Pages 环境变量里配 GITHUB_TOKEN，避免匿名 API 限流。
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";

function headers(extra = {}) {
  const h = { "User-Agent": "t2can-site-build", ...extra };
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

async function getJson(url) {
  const res = await fetch(url, { headers: headers() });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

async function main() {
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  await cp(siteDir, outDir, { recursive: true });
  await mkdir(path.join(outDir, "fw"), { recursive: true });

  const relUrl = tag
    ? `https://api.github.com/repos/${REPO}/releases/tags/${encodeURIComponent(tag)}`
    : `https://api.github.com/repos/${REPO}/releases/latest`;
  const release = await getJson(relUrl);
  const assets = (release.assets || []).filter((a) => a.name.endsWith(".bin"));
  if (!assets.length) throw new Error(`release ${release.tag_name} has no .bin assets`);

  for (const a of assets) {
    const res = await fetch(a.browser_download_url, { headers: headers() });
    if (!res.ok) throw new Error(`download ${a.name} -> ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const sha = createHash("sha256").update(buf).digest("hex");
    const want = (a.digest || "").replace(/^sha256:/, "");
    if (want && want !== sha) throw new Error(`sha256 mismatch: ${a.name}`);
    await writeFile(path.join(outDir, "fw", a.name), buf);
    console.log(`fw/${a.name}  ${buf.length} bytes`);
  }
  console.log(`built dist/ from release ${release.tag_name}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
