import type { Bilingual, GroupId } from "../types";

// Danh mục đầy đủ 51 section của khoá. Các section đã có nội dung chi tiết
// được đánh dấu hasContent = true (lấy từ src/data/sections).
export interface CatalogEntry {
  number: string;
  id: string; // slug
  group: GroupId;
  title: Bilingual;
  videoCount: number;
}

export const CATALOG: CatalogEntry[] = [
  { number: "01", id: "01-google-cloud-certification-professional-cloud-developer-gett", group: "exam", videoCount: 2, title: { en: "Professional Cloud Developer - Getting Started", vi: "Bắt đầu khoá Professional Cloud Developer" } },
  { number: "02", id: "02-introduction-to-cloud-and-google-cloud", group: "fundamentals", videoCount: 10, title: { en: "Introduction to Cloud and Google Cloud", vi: "Giới thiệu Cloud và Google Cloud" } },
  { number: "03", id: "03-introduction-to-regions-and-zones", group: "fundamentals", videoCount: 6, title: { en: "Introduction to Regions and Zones", vi: "Giới thiệu Region và Zone" } },
  { number: "05", id: "05-google-cloud-managing-vm-groups-with-instance-groups", group: "compute", videoCount: 4, title: { en: "Managing VM Groups with Instance Groups", vi: "Quản lý nhóm VM với Instance Groups" } },
  { number: "06", id: "06-going-deeper-with-instance-groups", group: "compute", videoCount: 3, title: { en: "Going Deeper with Instance Groups", vi: "Đào sâu Instance Groups" } },
  { number: "07", id: "07-getting-started-with-key-load-balancing-concepts", group: "loadbalancing", videoCount: 4, title: { en: "Key Load Balancing Concepts", vi: "Khái niệm cân bằng tải cốt lõi" } },
  { number: "08", id: "08-getting-started-with-cloud-load-balancing", group: "loadbalancing", videoCount: 3, title: { en: "Getting Started with Cloud Load Balancing", vi: "Bắt đầu với Cloud Load Balancing" } },
  { number: "09", id: "09-google-cloud-platform-gcp-getting-started-with-gcloud", group: "tooling", videoCount: 6, title: { en: "Getting Started with gcloud", vi: "Bắt đầu với gcloud" } },
  { number: "10", id: "10-getting-started-with-iaas-paas-and-saas", group: "fundamentals", videoCount: 5, title: { en: "IaaS, PaaS and SaaS", vi: "IaaS, PaaS và SaaS" } },
  { number: "11", id: "11-getting-started-with-serverless-containers-and-container-orc", group: "containers", videoCount: 15, title: { en: "Serverless, Containers & Orchestration", vi: "Serverless, Container & Điều phối" } },
  { number: "12", id: "12-exploring-google-cloud-managed-services-for-compute", group: "serverless", videoCount: 2, title: { en: "Managed Services for Compute", vi: "Dịch vụ Compute có quản lý" } },
  { number: "13", id: "13-getting-started-with-app-engine", group: "serverless", videoCount: 7, title: { en: "Getting Started with App Engine", vi: "Bắt đầu với App Engine" } },
  { number: "14", id: "14-going-deeper-with-app-engine", group: "serverless", videoCount: 7, title: { en: "Going Deeper with App Engine", vi: "Đào sâu App Engine" } },
  { number: "15", id: "15-getting-started-with-google-cloud-run", group: "serverless", videoCount: 7, title: { en: "Getting Started with Google Cloud Run", vi: "Bắt đầu với Google Cloud Run" } },
  { number: "16", id: "16-going-deeper-with-google-cloud-run", group: "serverless", videoCount: 7, title: { en: "Going Deeper with Google Cloud Run", vi: "Đào sâu Google Cloud Run" } },
  { number: "17", id: "17-going-deeper-with-containers", group: "containers", videoCount: 3, title: { en: "Going Deeper with Containers", vi: "Đào sâu Containers" } },
  { number: "18", id: "18-getting-started-with-kubernetes", group: "kubernetes", videoCount: 5, title: { en: "Getting Started with Kubernetes", vi: "Bắt đầu với Kubernetes" } },
  { number: "19", id: "19-getting-started-with-google-kubernetes-engine", group: "kubernetes", videoCount: 13, title: { en: "Getting Started with GKE", vi: "Bắt đầu với GKE" } },
  { number: "20", id: "20-digging-deeper-into-kubernetes", group: "kubernetes", videoCount: 17, title: { en: "Digging Deeper Into Kubernetes", vi: "Đào sâu Kubernetes" } },
  { number: "21", id: "21-digging-deeper-into-declarative-kubernetes", group: "kubernetes", videoCount: 17, title: { en: "Declarative Kubernetes", vi: "Kubernetes khai báo (YAML)" } },
  { number: "22", id: "22-getting-started-with-kubernetes-networking", group: "kubernetes", videoCount: 10, title: { en: "Kubernetes Networking", vi: "Mạng trong Kubernetes" } },
  { number: "23", id: "23-exploring-multi-cluster-ingress-vs-multi-cluster-gateway", group: "kubernetes", videoCount: 2, title: { en: "Multi-Cluster Ingress vs Gateway", vi: "Multi-Cluster Ingress vs Gateway" } },
  { number: "24", id: "24-scaling-options-in-kubernetes", group: "kubernetes", videoCount: 7, title: { en: "Scaling Options in Kubernetes", vi: "Các kiểu mở rộng trong Kubernetes" } },
  { number: "25", id: "25-getting-started-with-kubernetes-storage", group: "kubernetes", videoCount: 8, title: { en: "Kubernetes Storage", vi: "Lưu trữ trong Kubernetes" } },
  { number: "26", id: "26-exploring-observability-for-gke-opentelemetry-and-more", group: "kubernetes", videoCount: 4, title: { en: "Observability for GKE", vi: "Khả năng quan sát cho GKE" } },
  { number: "27", id: "27-getting-started-with-cloud-service-mesh", group: "kubernetes", videoCount: 6, title: { en: "Cloud Service Mesh", vi: "Cloud Service Mesh" } },
  { number: "28", id: "28-managing-multiple-kubernetes-clusters", group: "kubernetes", videoCount: 6, title: { en: "Managing Multiple Clusters", vi: "Quản lý nhiều cluster" } },
  { number: "29", id: "29-encryption-in-google-cloud-with-cloud-kms", group: "security", videoCount: 4, title: { en: "Encryption with Cloud KMS", vi: "Mã hoá với Cloud KMS" } },
  { number: "30", id: "30-object-storage-in-google-cloud-platform-cloud-storage", group: "storage", videoCount: 7, title: { en: "Object Storage - Cloud Storage", vi: "Lưu trữ đối tượng - Cloud Storage" } },
  { number: "31", id: "31-authentication-and-authorization-in-google-cloud-with-cloud-", group: "iam", videoCount: 14, title: { en: "Cloud IAM - AuthN & AuthZ", vi: "Cloud IAM - Xác thực & Phân quyền" } },
  { number: "32", id: "32-securing-gke-clusters-and-workloads", group: "security", videoCount: 16, title: { en: "Securing GKE Clusters & Workloads", vi: "Bảo mật cluster & workload GKE" } },
  { number: "33", id: "33-authentication-and-authorization-with-identity-aware-proxy", group: "security", videoCount: 9, title: { en: "Identity-Aware Proxy (IAP)", vi: "Identity-Aware Proxy (IAP)" } },
  { number: "34", id: "34-exploring-devops-and-sre", group: "devops", videoCount: 13, title: { en: "DevOps and SRE", vi: "DevOps và SRE" } },
  { number: "35", id: "35-getting-started-with-cloud-build", group: "devops", videoCount: 19, title: { en: "Getting Started with Cloud Build", vi: "Bắt đầu với Cloud Build" } },
  { number: "36", id: "36-creating-private-networks-with-google-cloud-vpc", group: "networking", videoCount: 9, title: { en: "Private Networks with VPC", vi: "Mạng riêng với VPC" } },
  { number: "37", id: "37-exploring-iam-and-project-organization-in-google-cloud-platf", group: "iam", videoCount: 6, title: { en: "IAM & Project Organization", vi: "IAM & Tổ chức Project" } },
  { number: "38", id: "38-exploring-google-cloud-apis-and-client-libraries-with-cloud-", group: "storage", videoCount: 7, title: { en: "Cloud APIs & Client Libraries", vi: "Cloud API & Thư viện client" } },
  { number: "39", id: "39-choosing-databases-in-google-cloud", group: "databases", videoCount: 8, title: { en: "Choosing Databases in Google Cloud", vi: "Chọn cơ sở dữ liệu trong Google Cloud" } },
  { number: "40", id: "40-getting-started-with-cloud-sql", group: "databases", videoCount: 4, title: { en: "Getting Started with Cloud SQL", vi: "Bắt đầu với Cloud SQL" } },
  { number: "41", id: "41-connecting-to-cloud-sql-instances", group: "databases", videoCount: 8, title: { en: "Connecting to Cloud SQL Instances", vi: "Kết nối tới Cloud SQL" } },
  { number: "42", id: "42-getting-started-with-cloud-spanner", group: "databases", videoCount: 7, title: { en: "Getting Started with Cloud Spanner", vi: "Bắt đầu với Cloud Spanner" } },
  { number: "43", id: "43-nosql-in-google-cloud-cloud-datastore-cloud-firestore-and-cl", group: "databases", videoCount: 11, title: { en: "NoSQL - Datastore, Firestore, Bigtable", vi: "NoSQL - Datastore, Firestore, Bigtable" } },
  { number: "44", id: "44-asynchronous-communication-in-google-cloud-pub-sub-and-cloud", group: "messaging", videoCount: 7, title: { en: "Async - Pub/Sub & Cloud Tasks", vi: "Bất đồng bộ - Pub/Sub & Cloud Tasks" } },
  { number: "45", id: "45-operations-in-google-cloud-platform", group: "operations", videoCount: 20, title: { en: "Operations (Cloud Monitoring/Logging)", vi: "Vận hành (Cloud Monitoring/Logging)" } },
  { number: "46", id: "46-exploring-security-in-google-cloud", group: "security", videoCount: 9, title: { en: "Exploring Security in Google Cloud", vi: "Bảo mật trong Google Cloud" } },
  { number: "47", id: "47-going-advanced-with-google-compute-engine", group: "compute", videoCount: 6, title: { en: "Advanced Compute Engine", vi: "Compute Engine nâng cao" } },
  { number: "48", id: "48-release-management-in-google-cloud", group: "devops", videoCount: 8, title: { en: "Release Management", vi: "Quản lý phát hành" } },
  { number: "49", id: "49-google-cloud-developer-best-practices", group: "exam", videoCount: 5, title: { en: "Cloud Developer Best Practices", vi: "Best Practices cho Cloud Developer" } },
  { number: "51", id: "51-course-updates-new-exam-guide-october-2022", group: "exam", videoCount: 5, title: { en: "New Exam Guide Updates", vi: "Cập nhật hướng dẫn thi mới" } },
  { number: "52", id: "52-case-study-google-cloud-certified-professional-cloud-develop", group: "exam", videoCount: 3, title: { en: "Case Study", vi: "Tình huống nghiên cứu (Case Study)" } },
  { number: "53", id: "53-google-cloud-professional-cloud-developer-certification-gett", group: "exam", videoCount: 3, title: { en: "Certification - Getting Ready", vi: "Sẵn sàng cho kỳ thi" } },
];
