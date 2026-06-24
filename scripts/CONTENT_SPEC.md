# SPEC sinh nội dung section (bám đúng để đồng nhất)

Bạn tạo các file TypeScript trong `app/src/data/sections/sNN.ts`, mỗi file export 1 object kiểu `Section`.
Tham khảo BẮT BUỘC 2 file mẫu đã có (copy y hệt phong cách & độ sâu): `s18.ts` (chuẩn) và `s39.ts` (có bảng so sánh).

## Nguồn nội dung
Đọc transcript ở `app/build/transcripts/<slug>.txt`. Nội dung phải BÁM SÁT transcript (đúng dịch vụ, đúng khái niệm giảng viên nói). KHÔNG bịa thông tin ngoài khoá. Nếu transcript mỏng, bổ sung kiến thức GCP chuẩn xác cho đủ ý thi.

## Kiểu dữ liệu (đã định nghĩa ở src/types.ts — KHÔNG sửa)
```ts
interface Bilingual { en: string; vi: string }
interface KeyConcept { term: string; en: string; vi: string }   // term giữ nguyên (thường tiếng Anh)
interface HandsOnStep { en: string; vi: string; cmd?: string }   // cmd là lệnh gcloud/CLI tuỳ chọn
interface QuizQuestion { q: Bilingual; options: Bilingual[]; answer: number; explain: Bilingual } // answer = index 0-based
interface Flashcard { front: Bilingual; back: Bilingual }
interface ComparisonTable { title: Bilingual; columns: Bilingual[]; rows: { cells: Bilingual[] }[] }
interface Section {
  id: string; number: string; group: GroupId; title: Bilingual; summary: Bilingual;
  objectives: Bilingual[]; keyConcepts: KeyConcept[]; handsOn: HandsOnStep[]; examTips: Bilingual[];
  mindmap: string;            // markdown dạng cây cho markmap (xem mẫu)
  quiz: QuizQuestion[]; flashcards: Flashcard[]; comparison?: ComparisonTable;
  slideLink: string; videoCount: number; estMinutes: number;
}
```
`GroupId` = một trong: fundamentals | compute | loadbalancing | tooling | serverless | containers | kubernetes | storage | security | iam | databases | messaging | devops | networking | operations | exam

## Quy tắc bắt buộc
1. **MỌI** trường text đều SONG NGỮ: luôn có cả `en` và `vi`. Tiếng Việt tự nhiên, kỹ thuật chính xác (giữ thuật ngữ tiếng Anh như Pod, Deployment, bucket... trong ngoặc nếu cần).
2. Mỗi file bắt đầu bằng dòng SLIDE đúng như sau rồi mới tới object:
```ts
import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const sNN: Section = { ... };
```
   Tên biến export = `s` + số 2 chữ số (vd `s05`, `s47`). `slideLink: SLIDE`.
3. Độ sâu "vừa đủ thi" (giống mẫu):
   - `summary`: 3–6 câu mỗi thứ tiếng.
   - `objectives`: 4–6 mục.
   - `keyConcepts`: 5–9 mục.
   - `handsOn`: 3–5 bước, ưu tiên có `cmd` lệnh gcloud/kubectl/bq thực tế.
   - `examTips`: 3–4 mục, nêu rõ từ khoá → dịch vụ và các BẪY hay gặp.
   - `mindmap`: markdown nhiều cấp (## rồi -), nhãn ngắn dạng "English / Tiếng Việt".
   - `quiz`: 3–5 câu kiểu tình huống đề thi, mỗi câu 4 lựa chọn song ngữ, có `explain`.
   - `flashcards`: 5–7 thẻ.
   - `comparison`: CHỈ thêm khi chủ đề có nhiều lựa chọn đáng so sánh (vd nhiều dịch vụ/loại). Không có thì bỏ trường này.
4. Thoát ký tự đúng chuẩn TS (dùng dấu " và escape khi cần). Code phải compile được (tsc strict).
5. `estMinutes` ≈ videoCount × 7 (làm tròn).

## Sau khi viết
Chỉ ghi các file `sNN.ts` được giao. KHÔNG sửa `index.ts`, KHÔNG sửa file khác. Trả lời ngắn gọn: danh sách file đã tạo + 1 dòng tóm tắt mỗi section.
