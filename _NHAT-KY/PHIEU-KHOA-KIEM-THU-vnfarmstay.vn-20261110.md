# PHIẾU KHOÁ KIỂM THỬ (đo NỀN) — vnfarmstay.vn — 10/11/2026 (pha 1/9 vòng hoàn thiện)

## Kết luận: ĐẠT CÓ ĐIỀU KIỆN — không có lỗi chặn thật nào ở mã và bản sống; còn 45 cảnh báo (phần lớn là cổng kiến trúc riêng / máy không soi được) và 1 việc của Ông (Next.js dưới mốc vá)

Luật: VN v5.2 (market VN) · Engine: check-luat md5 `46f8a8cc` · Vendor `SO-TAY/check-luat.mjs` md5 `46f8a8cc` · trùng gốc (so sánh được với nền sau này).

Điều kiện đo (dùng lại ở pha 9): `npm ci` (không đổi package.json/lock) → `npm run build` exit 0 (prebuild: van hồ sơ + tự kiểm hiến pháp qua) → `node SO-TAY/snapshot-routes.mjs .` (20/20 route, cây mã 455ffc2, "ảnh khớp mã") → `wf cham vnfarmstay.vn --day-du` → cổng hiến pháp trên `next start -p 3017` → đo tên miền thật.

## Tổng quan

- Cổng chạy: 142 · **GỘP 96 PASS · 45 WARN · 1 FAIL** (ở đây ① mã mới và ② bản sống giống nhau hoàn toàn)
- ③ snapshot ↔ HTML thật: **142/142 khớp** (bản đã deploy = mã hiện tại)
- ④ CI: `thanhtungkt7888nhd/vnfarmstay-vn` lượt cuối 27/10 main "CI — vnfarmstay.vn" success (1/5 lượt gần nhất đỏ) → không hạ cổng CI nào
- FAIL duy nhất: `a11y.25-contrast` = HỎNG HẠ TẦNG (dương tính giả, xem dưới), không phải web sai màu

## So với nền trước (26/10, pha 9 vòng trước)

![Kết quả máy kiểm luật](hinh/kiem-thu-20261110.svg)

**Nhìn ra gì:** số cổng đạt tăng 91 → 96, lỗi chặn giảm 3 → 1; ba cải thiện ở mã hôm 26/10 (seo.47, aeo.12, aes.41) nay đã lên bản sống, và hồi quy `layout.24-spacing-boi8` đã hết (PASS). FAIL còn lại là máy thiếu thư viện, không phải lỗi web.

| Chỉ số | 26/10 (sau) | 10/11 (nền mới) | Δ |
|---|---|---|---|
| GỘP PASS / WARN / FAIL | 91 / 48 / 3 | 96 / 45 / 1 | +5 / -3 / -2 |
| ③ lệch mã ↔ bản sống | 3 | 0 | bản sống đã bắt kịp mã |
| Lighthouse hiệu năng mobile (trung vị 3 lần) | 90 (97/90/88) | **93** (92/93/93) | +3 |
| Lighthouse truy cập | 96 | **100** | +4 |
| Thực hành tốt / SEO | 100 / 100 | 100 / 100 | 0 |
| W3C lỗi | 8 | **0** (44 thông tin) | -8 |
| Sitemap `<loc>` | 45 | 45 | 0 |

## Bảng trụ

Không in bảng 22 trụ riêng (không chạy `luat.mjs cham`); số đo máy gốc nằm ở dòng GỘP và tệp thô `/var/folders/zz/tgg_zz752js1ptzx589d9rl40000gn/T/check-luat-vnfarmstay-vn-20261110-snapshot.txt`. Chưa đo được: điểm trọng số tổng và MUST đạt/208 (máy `wf cham` không in; ghi để pha 9 nếu cần).

## DANH SÁCH ĐỎ (MUST = FAIL THẬT)

Không có FAIL thật. (a11y.25 chỉ là hạ tầng, xem mục kế.)

## Dương tính giả đã loại / lỗi máy đo lộ ra

| # | Cổng | Máy nói | Sự thật (bằng chứng) |
|---|---|---|---|
| 1 | a11y.25-contrast FAIL | "thiếu culori (đã khai trong package.json)" | `package.json` KHÔNG khai `culori` và cũng không có script `do:tuong-phan`; `npm ci` xong `import('culori')` vẫn lỗi `Cannot find package`. Lời chữa của máy ("chạy npm ci") sai với web này. Tương phản thật: Lighthouse truy cập 100 (3/3 lần) trên bản sống, gồm kiểm `color-contrast` → không có bằng chứng chữ chìm. Việc vá hạ tầng (thêm culori + script) thuộc pha sửa/`/bao-tri-luat`, ghi sổ không tự sửa |
| 2 | a11y.25b-contrast-render WARN | "CHƯA ĐO, chạy `npm run do:tuong-phan`" | Script không tồn tại trong web này. Thay bằng Lighthouse truy cập 100 trên tên miền thật. Vẫn là CHƯA ĐO bằng máy chuyên dụng |
| 3 | ⑤ BÁO OAN thiếu tệp (6 cổng) | code.1 manifest, code.3/qa.6/qa.11 ci.yml, ops.2 README.md, content.15 page.tsx | Tệp có thật: `public/manifest.json`, `.github/workflows/ci.yml`, `README.md`, `src/app/page.tsx`. Máy ② dò sai gốc. Không tính lỗi web |
| 4 | do-sau-deploy `indexnow` CANH_BAO "public/ không có tệp khoá" | | `public/vnfarmstay2026indexnow.txt` có và `https://vnfarmstay.vn/vnfarmstay2026indexnow.txt` trả 200 → báo oan (máy tìm sai tên) |
| 5 | perf.4-raw-img (1 tệp `<img>`) | | `src/app/farmstay/[slug]/page.tsx:744` dùng `<img>` CÓ CHỦ ĐÍCH cho huy hiệu SVG sinh động từ `/api/huy-hieu/...` (chú thích trong mã); next/image không tối ưu SVG động. Dương tính giả có lý do |
| 6 | content.41 | ('30+ tỉnh' đã biết) | PASS lần này, không còn báo |
| 7 | exp.20/25-29/33-35, seo.44/45, content.3/3b/14, copy.34, content.40, seo.35, seo.43, green.1 (~20 cổng WARN) | "không tìm thấy site-config.ts / .buildstate.json / content.ts / .next/static…" | Web kiến trúc riêng (standalone, không sinh từ template), không có các tệp đó → cổng "không dám chấm", KHÔNG phải lỗi. Riêng green.1: `.next/static` có sau build nhưng ② chạy trên thư mục tạm nên thiếu → CHƯA ĐO được cân nặng bằng máy luật; bù bằng Lighthouse total-byte-weight 381 KB |
| 8 | seo.35 / content.40 "chưa có snapshot trước" | | Chưa có mốc theo dõi route/nội dung; không phải lỗi. Gợi ý ghi nhận `--update-snapshot` khi Ông xác nhận nội dung đúng |

## Cảnh báo THẬT còn lại, xếp theo pha xử lý

| Pha xử lý | Cổng | Chi tiết |
|---|---|---|
| Bảo mật (`/bao-mat-web`) | Next.js 16.2.4 dưới mốc vá 16.4.1 (02/11) | VIỆC ÔNG (nâng bản, đụng package.json/lock). Máy nền ghi "DƯỚI MỐC" |
| Bảo mật | sec.7-ci-npm-audit | `ci.yml` không có bước `npm audit` chặn HIGH/CRITICAL (grep xác nhận). CI 1/5 lượt đỏ |
| Bảo mật | do_luong | GA4 có (`G-RL…QDMB`), **Clarity thiếu** biến. Cần mã Clarity do Ông cấp (CHỜ ÔNG) |
| SEO (`/seo-toan-dien`) | seo.30 title | 3 trang title 61 ký tự (dang-farmstay, trang chủ, ve-chung-toi), lệch 1 ký tự |
| SEO | seo.31 desc | 4 trang: chinh-sach-bao-mat 104, phap-ly 109, trang chủ 164, ve-chung-toi 174 |
| SEO | seo.36 | `phap-ly` chỉ 1 link nội bộ trong nội dung chính |
| SEO | Đơn SEO tuần 08/11 (7 việc, không giảm) | xem mục dưới |
| Bài viết (`/nang-cap-bai-viet`) | — | Máy không báo cổng nội dung nào FAIL/WARN thật (content.41 PASS); chưa có phiếu nội dung riêng, pha bài viết dựa theo tín hiệu SEO ở trên |
| Giao diện (`/nang-cap-giao-dien`) | mot.9 | `DESIGN-DNA.md` chưa có dòng "Hiệu ứng đã chọn:" (DNA 94 ngày tuổi) |
| Giao diện | intl.5-logical | 1 tệp dùng class vật lý ml-/mr-/pl-/pr-/text-left/right (mức nhẹ, web chỉ tiếng Việt) |
| Bố cục (`/bo-cuc-web`) | layout.18-wrap | thiếu `text-wrap: balance/pretty` |
| Bố cục | layout.20-measure-percent | 1 rule `max-width` % ≥50 |
| Bố cục | layout.20-trim · layout.23-container | thiếu `text-box-trim` · chưa có `.article-layout` |
| Bố cục | ux.18-nav-limit | 20 khối `<nav>` có >7 link |
| Hiệu ứng (`/lam-giau-hieu-ung`) | mot.1-linear | 7 chỗ easing linear (`effects.css` 19 lần nhắc `linear`; chỉ hợp progress/marquee) |
| Hiệu ứng | green.2 | chưa có `prefers-reduced-data` (không bắt buộc) |
| Kiểm thử hạ tầng (`/bao-tri-luat` hoặc pha sửa) | qa.1–qa.5 | không có `e2e/`, `playwright.config.ts`, `scripts/smoke.mjs`; web có bộ `thu-*` riêng thay thế phần nào |

## Cổng hiến pháp (chạy tuần tự trên `next start -p 3017`, bản dựng hôm nay)

| Phép | Kết quả |
|---|---|
| `npm run build` (prebuild) | exit 0 |
| `kiem-hien-phap` | **0 vi phạm / 45 trang · 6 phép qua**, tự kiểm 10/10 |
| `kiem-seo` | **SẠCH 45/45 trang**, tự kiểm 13/13 |
| `thu-vong-du-khach` (Playwright thật) | **33/33 đạt** (khác nền trước: nay đo được) |
| `thu-uy-tin` | **27/27 đạt** |
| `thu-cua-nhan` | **14/14 đạt** |

## Máy ngoài trên tên miền thật https://vnfarmstay.vn

| Công cụ | Kết quả | Ghi chú |
|---|---|---|
| Lighthouse mobile ×3 (Lighthouse 13.4.1) | Hiệu năng **93** (92/93/93) · Truy cập 100 · Thực hành tốt 100 · SEO 100 · LCP trung vị 2935 ms · CLS 0 · TBT 47 ms · total-byte-weight 381 KB | `do-sau-deploy` đo riêng 1 lần: 97 / LCP 2559 ms (nhiễu). Lấy trung vị 93 làm nền pha 9. LCP ~2,9 s là chỗ còn tụt điểm hiệu năng |
| W3C | **0 lỗi** · 44 thông tin | trước 8 lỗi |
| Header bảo mật | đủ 6/6: CSP · HSTS (max-age 63072000, preload) · X-Frame-Options SAMEORIGIN · nosniff · Referrer-Policy · Permissions-Policy | `do-sau-deploy`: đủ 5 (bộ đếm khác) |
| do-sau-deploy | 11 ĐẠT · 2 CẢNH BÁO · **0 ROT** | CANH_BAO: indexnow (báo oan, mục 4) · do_luong (Clarity thiếu) |
| SSL | còn 68 ngày | |
| Sitemap | 45 `<loc>` / 1 tệp | |
| http→https, www→apex, canonical, noindex | đạt | |
| kiem-hreflang | không áp (web VN, không có /en) | |

## Đơn SEO tuần (`01-LUAT/_DON-SEO/DON-SEO-vnfarmstay.vn-20261108.md`, 7 việc chưa làm) — thuộc `/seo-toan-dien`

1. Thêm 1 liên kết ngữ cảnh trỏ `dulichtratap.vn` (web mồ côi). Thận trọng: hiến pháp web có điều cấm 5 (chân trang nối web anh em toàn site); chỉ liên kết ngữ cảnh trong bài, không ở chân trang. Cần soi hiến pháp trước khi làm.
2. sameAs ngược cho `congot.vn`, 3. `dulichmuongcoi.vn`, 4. `ketnoiansinh.vn` — giá trị chuẩn chỉ lấy từ ENTITY-GRAPH, không bịa. Đụng schema + HP.6 (sameAs không trỏ bài báo): phải soi.
5. Person "Phạm Thanh Tùng" khai lệch `@id` (4 bản) — thống nhất theo nhahoachdinh.vn. Liên quan Điều VIII hiến pháp (không quảng bá cá nhân ở trang chủ): chỉ vá schema, không thêm nội dung quảng bá.
6. Anchor trỏ về web đang lặp "vnfarmstay.vn" >20% và 7. tín nhiệm dồn một nguồn (56%): thuộc web NGUỒN (dulichtratap.vn…), **không sửa được từ ô này** → ghi sổ, ngoài phạm vi vòng web này (luật 1 ô = 1 web).

## Chưa đo được

- Điểm trọng số tổng và MUST đạt / 208 (máy không in).
- Tương phản bằng máy chuyên dụng (a11y.25/a11y.25b): thiếu culori + script; thay bằng Lighthouse truy cập 100.
- green.1 cân nặng theo máy luật (thay bằng Lighthouse 381 KB).
- Lighthouse khách thật (CrUX): `khach_that: null`.
- Bố cục trên Chrome thật khổ 2000px: skill này chỉ đo, không chụp (việc của pha bố cục).

## Khuyến nghị

- **Cần sửa ngay:** không có lỗi chặn thật. Việc có hệ quả thật gần nhất: Next.js dưới mốc vá (VIỆC ÔNG).
- **Pha sau, theo thứ tự:** bảo mật (npm audit CI, Clarity) → SEO (title/desc/link nội bộ + đơn SEO mục 1–5) → bố cục (text-wrap, measure, nav) → hiệu ứng (linear, mot.9) → giao diện.
- **Điều kiện đo pha 9:** đúng quy trình ở đầu phiếu; so Lighthouse bằng trung vị 3 lần (nhiễu ±3), so cổng bằng GỘP 96/45/1.
- **Kiểm lại:** +1 tháng.

SKILL KẾ: /bao-mat-web — việc có hệ quả thật còn lại (Next dưới mốc vá, CI thiếu npm audit, Clarity); song song `/seo-toan-dien` cho đơn SEO tuần 7 việc.
