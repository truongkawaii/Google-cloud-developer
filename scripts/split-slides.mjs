// Tách slide.md thành chunk theo module rồi gộp theo section đích.
// Boundary line numbers lấy từ các tiêu đề module (H1) trong slide.md.
// Chạy: node scripts/split-slides.mjs  -> build/slides/<NN>.md
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const SRC = path.resolve("slide.md");
const OUT = path.resolve("build/slides");
mkdirSync(OUT, { recursive: true });

// [dòng bắt đầu module, số section đích, nhãn module]
const BOUNDARIES = [
  [6, "02", "Cloud Fundamentals"],
  [511, "03", "Regions and Zones"],
  [752, "05", "Virtual Machines"],
  [869, "47", "Compute Engine"],
  [1726, "05", "Instance Groups"],
  [1819, "06", "Deeper Instance Groups"],
  [1929, "09", "gcloud CLI"],
  [2112, "07", "Load Balancing Concepts"],
  [2303, "08", "Cloud Load Balancing"],
  [2348, "12", "Managed Compute Services"],
  [2667, "12", "GC Managed Compute Services"],
  [2727, "11", "Serverless"],
  [2829, "11", "Containers"],
  [3097, "11", "Microservices"],
  [3205, "11", "Microservices Challenges"],
  [3340, "11", "Containers and Orchestration"],
  [3510, "12", "Compute Managed Services"],
  [3579, "13", "App Engine"],
  [3747, "14", "Deeper App Engine"],
  [3956, "15", "Cloud Run"],
  [4215, "16", "Deeper Cloud Run"],
  [4457, "17", "Continuing with Containers"],
  [4619, "18", "Kubernetes"],
  [4739, "19", "Managed Kubernetes"],
  [4838, "19", "Google Kubernetes Engine"],
  [5126, "19", "Most Important Service (cert)"],
  [5162, "20", "Digging Deeper K8s Concepts"],
  [5557, "20", "GKE More Features"],
  [5666, "21", "Declarative Kubernetes"],
  [6388, "22", "Kubernetes Networking"],
  [6862, "23", "Multiple Regional Clusters"],
  [6969, "24", "Scaling Kubernetes"],
  [7216, "25", "Kubernetes Storage"],
  [7636, "26", "Kubernetes Observability"],
  [7860, "27", "Service Mesh"],
  [8068, "28", "Hybrid Kubernetes"],
  [8258, "47", "Managing Block Storage CLI"],
  [8336, "30", "Managing Cloud Storage CLI"],
  [8553, "40", "Managing Databases CLI"],
  [8646, "31", "Managing Cloud Identity CLI"],
  [8768, "36", "Managing Cloud Networking CLI"],
  [8794, "44", "Managing Pub Sub CLI"],
  [8818, "32", "Kubernetes Security"],
  [9552, "47", "Going Deeper Compute Engine"],
  [9760, "52", "Case Studies"],
  [10393, "51", "Generative AI Solutions"],
];

const lines = readFileSync(SRC, "utf8").split(/\r?\n/);
const bySection = {};

for (let i = 0; i < BOUNDARIES.length; i++) {
  const [start, section, label] = BOUNDARIES[i];
  const end = i + 1 < BOUNDARIES.length ? BOUNDARIES[i + 1][0] : lines.length + 1;
  const text = lines.slice(start - 1, end - 1).join("\n").trim();
  (bySection[section] ||= []).push(`\n\n<<<<< SLIDE MODULE: ${label} >>>>>\n${text}`);
}

for (const [section, parts] of Object.entries(bySection)) {
  const file = path.join(OUT, `${section}.md`);
  writeFileSync(file, `# Slides cho section ${section}\n${parts.join("\n")}`, "utf8");
  const words = parts.join(" ").split(/\s+/).length;
  console.log(`✓ section ${section}: ${parts.length} module, ~${words} từ -> ${file}`);
}
console.log(`\nXong: ${Object.keys(bySection).length} section có slide.`);
