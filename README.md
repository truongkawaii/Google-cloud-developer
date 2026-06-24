# GCP Professional Cloud Developer — Web ôn thi song ngữ

Website local (React + Vite) hệ thống hoá khoá in28Minutes thành tài liệu ôn thi song ngữ Anh–Việt: tóm tắt, khái niệm cốt lõi, yêu cầu thi, thực hành (gcloud), mẹo thi, **sơ đồ tư duy**, **trắc nghiệm**, **flashcard**, **bảng so sánh dịch vụ**, **lộ trình 60 ngày** và **theo dõi tiến độ**.

## Chạy thử

```bash
cd app
npm install
npm run dev          # mở http://localhost:5173
```

Lệnh khác:
```bash
npm run build        # build production vào dist/
npm run extract      # gộp lại phụ đề .srt -> build/transcripts/ (khi đổi khoá học)
```

## Cấu trúc

```
app/
├─ scripts/extract-subtitles.mjs   # gộp .srt trong ../GCP -> transcript sạch
├─ build/transcripts/              # transcript theo section + index.json (đã sinh sẵn)
└─ src/
   ├─ data/
   │  ├─ catalog.ts                # 51 section + nhóm chủ đề + tiêu đề song ngữ
   │  ├─ groups.ts                 # 16 nhóm chủ đề
   │  ├─ studyPlan.ts              # lộ trình 60 ngày
   │  └─ sections/                 # NỘI DUNG CHI TIẾT từng section (s02, s15, s18, s39...)
   ├─ components/                  # Mindmap, Quiz, Flashcards, ComparisonTable, Layout
   ├─ pages/                       # Dashboard, SectionsList, SectionDetail, StudyPlanPage, CourseMap
   ├─ i18n.tsx                     # chuyển EN/VI toàn site
   └─ useProgress.tsx              # theo dõi tiến độ (localStorage)
```

## Nội dung

**Cả 51 section đã có nội dung chi tiết song ngữ** (214 quiz · 346 flashcard · 32 bảng so sánh · 247 ghi chú từ slide).

**Bổ sung từ slide:** 34 section có tab **📑 Từ slide** (lấy từ `slide.md`). Pipeline:
```bash
node scripts/split-slides.mjs   # tách slide.md -> build/slides/<NN>.md theo module
```
Sau đó field `slideNotes` (song ngữ) được thêm vào từng `sNN.ts`.

Kiểm tra chất lượng dữ liệu bất cứ lúc nào:
```bash
node scripts/validate-content.mjs   # bắt thiếu en/vi, lệch id, quiz/bảng lỗi
```

## Thêm/sửa nội dung cho section

1. Đọc transcript ở `build/transcripts/<slug>.txt`.
2. Sửa/tạo file `src/data/sections/sNN.ts` theo mẫu `s18.ts` (kiểu `Section`). Spec đầy đủ ở `scripts/CONTENT_SPEC.md`.
3. Nếu thêm mới: khai báo trong `src/data/sections/index.ts`.
4. **Quan trọng:** `id` của section phải khớp `id` trong `src/data/catalog.ts` (slug bị cắt 60 ký tự). Chạy validator để chắc chắn.

Nội dung dựa trên khoá *in28Minutes – Google Cloud Certified Professional Cloud Developer* (Ranga Karanam). Slide PDF: repo `in28minutes/course-material`.
