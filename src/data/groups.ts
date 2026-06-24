import type { Bilingual, GroupId } from "../types";

export interface Group {
  id: GroupId;
  title: Bilingual;
  color: string; // tailwind classes nền + chữ
  icon: string;
}

export const GROUPS: Group[] = [
  { id: "fundamentals", title: { en: "Cloud Fundamentals", vi: "Nền tảng Cloud" }, color: "bg-blue-100 text-blue-700", icon: "☁️" },
  { id: "compute", title: { en: "Compute Engine & VMs", vi: "Compute Engine & VM" }, color: "bg-sky-100 text-sky-700", icon: "🖥️" },
  { id: "loadbalancing", title: { en: "Load Balancing", vi: "Cân bằng tải" }, color: "bg-cyan-100 text-cyan-700", icon: "⚖️" },
  { id: "tooling", title: { en: "Tooling (gcloud)", vi: "Công cụ (gcloud)" }, color: "bg-slate-100 text-slate-700", icon: "🧰" },
  { id: "serverless", title: { en: "Serverless (App Engine, Cloud Run)", vi: "Serverless (App Engine, Cloud Run)" }, color: "bg-indigo-100 text-indigo-700", icon: "⚡" },
  { id: "containers", title: { en: "Containers", vi: "Containers" }, color: "bg-violet-100 text-violet-700", icon: "📦" },
  { id: "kubernetes", title: { en: "Kubernetes & GKE", vi: "Kubernetes & GKE" }, color: "bg-purple-100 text-purple-700", icon: "☸️" },
  { id: "storage", title: { en: "Storage", vi: "Lưu trữ" }, color: "bg-amber-100 text-amber-700", icon: "🗄️" },
  { id: "databases", title: { en: "Databases", vi: "Cơ sở dữ liệu" }, color: "bg-orange-100 text-orange-700", icon: "🗃️" },
  { id: "messaging", title: { en: "Messaging (Pub/Sub)", vi: "Hàng đợi (Pub/Sub)" }, color: "bg-rose-100 text-rose-700", icon: "📨" },
  { id: "security", title: { en: "Security & Encryption", vi: "Bảo mật & Mã hoá" }, color: "bg-red-100 text-red-700", icon: "🔐" },
  { id: "iam", title: { en: "IAM & Org", vi: "IAM & Tổ chức" }, color: "bg-pink-100 text-pink-700", icon: "👤" },
  { id: "devops", title: { en: "DevOps & CI/CD", vi: "DevOps & CI/CD" }, color: "bg-emerald-100 text-emerald-700", icon: "🔁" },
  { id: "networking", title: { en: "Networking (VPC)", vi: "Mạng (VPC)" }, color: "bg-teal-100 text-teal-700", icon: "🌐" },
  { id: "operations", title: { en: "Operations & Monitoring", vi: "Vận hành & Giám sát" }, color: "bg-lime-100 text-lime-700", icon: "📊" },
  { id: "exam", title: { en: "Exam Prep", vi: "Ôn thi" }, color: "bg-green-100 text-green-700", icon: "🎯" },
];

export const groupById = (id: GroupId) => GROUPS.find((g) => g.id === id)!;
