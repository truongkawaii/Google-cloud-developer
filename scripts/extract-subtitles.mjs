#!/usr/bin/env node
/**
 * extract-subtitles.mjs
 * Gộp toàn bộ file .srt trong thư mục GCP/ thành transcript sạch theo từng section.
 * - Bỏ số thứ tự dòng và timestamp.
 * - Gộp các video trong cùng 1 section, giữ thứ tự theo tên file.
 * - Xuất ra:
 *     build/transcripts/<NN-slug>.txt   (transcript thuần để con người/LLM đọc)
 *     build/transcripts/index.json      (metadata: section, danh sách video, link slide)
 *
 * Dùng: node scripts/extract-subtitles.mjs
 */
import { readdir, readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");      // Web-GCP/
const GCP_DIR = path.join(ROOT, "GCP");
const OUT_DIR = path.join(__dirname, "..", "build", "transcripts");

const SLIDE_LINKS = [
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf",
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper.pdf",
];

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** Parse 1 file .srt -> chuỗi text liền mạch, bỏ index + timestamp + thẻ. */
function srtToText(raw) {
  const lines = raw.split(/\r?\n/);
  const out = [];
  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;
    if (/^\d+$/.test(t)) continue;                                  // số thứ tự
    if (/-->/.test(t)) continue;                                    // timestamp
    out.push(t.replace(/<[^>]+>/g, "").replace(/^-:\s*/, "").trim()); // bỏ thẻ & "-:"
  }
  // Gộp thành câu, dồn khoảng trắng
  return out.join(" ").replace(/\s+/g, " ").trim();
}

async function main() {
  if (!existsSync(GCP_DIR)) {
    console.error("Không tìm thấy thư mục GCP/ tại:", GCP_DIR);
    process.exit(1);
  }
  await mkdir(OUT_DIR, { recursive: true });

  const entries = (await readdir(GCP_DIR, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const index = [];

  for (const sectionDir of entries) {
    const full = path.join(GCP_DIR, sectionDir);
    const files = (await readdir(full))
      .filter((f) => f.toLowerCase().endsWith(".srt"))
      .sort();
    if (files.length === 0) continue;

    const m = sectionDir.match(/^(\d+)\s+(.*)$/);
    const number = m ? m[1] : "00";
    const title = m ? m[2] : sectionDir;
    const slug = `${number}-${slugify(title)}`;

    const videos = [];
    const parts = [];
    let totalWords = 0;

    for (const f of files) {
      const raw = await readFile(path.join(full, f), "utf8");
      const text = srtToText(raw);
      const words = text.split(/\s+/).filter(Boolean).length;
      totalWords += words;
      const vTitle = f.replace(/\.srt$/i, "");
      videos.push({ file: f, title: vTitle, words });
      parts.push(`\n\n===== ${vTitle} =====\n${text}`);
    }

    const header = `# Section ${number}: ${title}\n# Videos: ${videos.length} | Words: ${totalWords}\n`;
    await writeFile(path.join(OUT_DIR, `${slug}.txt`), header + parts.join("\n"), "utf8");

    index.push({ number, title, slug, videoCount: videos.length, totalWords, videos });
    console.log(`✓ ${slug}  (${videos.length} video, ${totalWords} từ)`);
  }

  await writeFile(
    path.join(OUT_DIR, "index.json"),
    JSON.stringify({ generatedFrom: "GCP/", slideLinks: SLIDE_LINKS, sections: index }, null, 2),
    "utf8"
  );
  console.log(`\nXong: ${index.length} section -> ${OUT_DIR}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
