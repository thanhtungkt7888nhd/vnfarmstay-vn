# PHIẾU KHOÁ KIỂM THỬ (đo SAU) — vnfarmstay.vn — 10/11/2026 (pha 9/9 vòng hoàn thiện)

## Kết luận: ĐẠT CÓ ĐIỀU KIỆN — không hồi quy; mã vòng này đã cải thiện seo.30/seo.31 trên bản dựng nhưng GỘP chưa đổi vì tên miền thật chưa deploy

Luật: VN v5.2 · Engine check-luat md5 `46f8a8cc` · Vendor `SO-TAY/check-luat.mjs` md5 `46f8a8cc` · trùng gốc, trùng nền → so sánh được.

Điều kiện đo y nền: `npm run build` exit 0 (prebuild + hiến pháp qua) → `snapshot-routes.mjs .` (20/20 route, cây mã e632316, "ảnh khớp mã") → `wf cham vnfarmstay.vn --day-du` → cổng hiến pháp trên `next start -p 3017`, chạy tuần tự. Chưa đo lại Lighthouse/header/SSL (tên miền thật là bản CHƯA chứa thay đổi vòng này, nên số nền vẫn là số hiện hành).

## Tổng quan (so nền)

| Chỉ số | Nền (pha 1) | Sau (pha 9) | Δ |
|---|---|---|---|
| ① snapshot (mã mới) PASS / WARN / FAIL | 96 / 45 / 1 | **97 / 44 / 1** | +1 / -1 / 0 |
| ② HTML thật (bản đã deploy) | 96 / 45 / 1 | 96 / 45 / 1 | 0 |
| **GỘP (mức tệ hơn)** | 96 / 45 / 1 | **96 / 45 / 1** | 0 |
| ③ snapshot ↔ thật khớp | 142/142 | 141/142 | lệch 1 = seo.30 (mã mới đã sửa, bản sống chưa) |
| ④ CI | success (1/5 đỏ) | success (1/5 đỏ) | 0 |
| Cổng chạy | 142 | 142 | 0 |

**Nhìn ra gì:** việc sửa title/description của vòng này có hiệu lực thật ở mã (seo.30 từ WARN sang PASS ở ①, seo.31 từ 4 trang lệch xuống 2) nhưng con số GỘP đứng yên 96/45/1 vì GỘP lấy mức tệ hơn của bản sống chưa deploy; sau khi Ông deploy, GỘP dự kiến lên 97/44/1. Không cổng nào hồi quy.

## Cổng chuyển / hồi quy

| Cổng | Nền | Sau (①) | Ghi chú |
|---|---|---|---|
| seo.30-title-length | WARN (3 trang 61 ký tự) | **PASS** | chuyển tốt ở mã; bản sống vẫn WARN tới khi deploy |
| seo.31-desc-length | WARN (4 trang) | WARN (2 trang: chinh-sach-bao-mat 104, phap-ly 109) | cải thiện một phần: trang chủ, ve-chung-toi đã vào khoảng; 2 trang pháp lý chưa nằm trong phạm vi pha 5 |
| Hồi quy | | **không có** | không cổng nào PASS→WARN/FAIL; a11y.25 vẫn FAIL hạ tầng như nền |

Cổng còn lại giữ nguyên nền, gồm: a11y.25 FAIL (thiếu culori, dương tính giả hạ tầng, đã phân tích ở phiếu nền), 6 cổng ⑤ BÁO OAN (code.1, code.3, qa.6, qa.11, ops.2 dò sai gốc; tệp có thật), qa.1-5 thiếu e2e, ~20 cổng "không tìm thấy" do web kiến trúc riêng.

## Soi hồi quy theo số trên bản build (next start :3017)

| Mục | Kết quả |
|---|---|
| Sitemap `<loc>` | **45** (= nền, = bản sống) |
| Số `<main>` mỗi trang | **đúng 1 / 45 trang** (0 trang sai) |
| Title 3 trang pha 5 (trang chủ, ve-chung-toi, dang-farmstay) | trong 30-60, không còn lệch |
| Description trang chủ, ve-chung-toi | trong 120-160 |
| `kiem-hien-phap` | **0 vi phạm / 45 trang**, 6 phép qua, tự kiểm 10/10 (= nền) |
| `kiem-seo` | **sạch 45/45**, tự kiểm 13/13 (= nền) |
| `thu-vong-du-khach` | 33/33 đạt (= nền) |
| `thu-uy-tin` | 27/27 đạt (= nền). Lượt chạy đầu dừng ở 25 phép vì lỗi tải phông Google trong `next/font` (lỗi mạng tạm của kịch bản, không phải web); chạy lại sạch 27/27 |
| `thu-cua-nhan` | 14/14 đạt (= nền) |
| Build | exit 0 |

## Điều máy cổng KHÔNG soi (đo thêm, để Ông biết, không phải hồi quy của vòng này)

Cổng seo.30/31 chỉ lấy 20 route trong snapshot. Quét cả 45 URL sitemap trên bản build: title ngoài 30-60 ở 5 trang (`/nguoi-kien-tao/*` 62-66 ký tự ×3, `/tuyen/*` 66-68 ×2); description ngoài 120-160 ở 27 trang (`/vung/*` 179-228, `/nguoi-kien-tao/*` 288-296, `/trai-nghiem/*`, `/mua/*`, `/tuyen/*` 72-108). Các trang này không nằm trong thay đổi của vòng, nên không phải hồi quy; chỉ là phần ngoài tầm cổng, ứng viên cho vòng sau (`/nang-cap-bai-viet` hoặc `/seo-toan-dien`).

## Lỗi máy đo / dương tính giả (giữ nguyên nền)

- a11y.25 FAIL: thiếu `culori`, `package.json` không khai; lời chữa "chạy npm ci" sai với web này. Lighthouse truy cập 100 trên bản sống là bằng chứng thay thế (từ phiếu nền, chưa đo lại).
- 6 cổng ⑤ BÁO OAN thiếu tệp: tệp có thật.
- green.1: ② chạy trên thư mục tạm không có `.next/static` → CHƯA ĐO.
- Log `next start` có 4 dòng `NoFallbackError` khi các kịch bản thử đường dẫn không có thật; không ảnh hưởng 45 trang đo được (cổng hiến pháp/SEO sạch).

## Máy ngoài (tên miền thật = bản chưa chứa thay đổi vòng này)

Không đo lại. Số nền hiện hành: Lighthouse trung vị 93 / truy cập 100 / thực hành tốt 100 / SEO 100, W3C 0 lỗi, header 6/6, SSL 68 ngày, sitemap 45. Đo lại sau khi Ông deploy.

## Chưa đo được

Điểm trọng số tổng và MUST đạt/208 (máy không in, như nền); tương phản bằng máy chuyên dụng; green.1 cân nặng; bố cục trên Chrome thật 2000px (skill này chỉ đo).

## Khuyến nghị

- Không có lỗi chặn thật mới. Việc Ông còn nợ từ nền: Next.js 16.2.4 dưới mốc vá 16.4.1; Clarity thiếu mã; CI thiếu `npm audit`.
- Deploy để bản sống bắt kịp mã (khi đó GỘP dự kiến 97/44/1), rồi đo Lighthouse/header lại.
- Vòng sau: description/title các trang ngoài 20 route (mục trên); seo.31 hai trang pháp lý; đơn SEO tuần 7 việc.
- Kiểm lại: sau deploy, rồi +1 tháng.

SKILL KẾ: /deploy-web — Ông ra lệnh deploy để bản sống nhận sửa title/desc, rồi /van-hanh-web đo lại.
