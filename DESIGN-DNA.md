# DESIGN DNA — vnfarmstay.vn

## NHẬN DIỆN HIỆN HÀNH — theo bộ nhận diện xuyenvietfarmstay.vn, Ông chốt 30/11/2026

Quyết định của Ông, THAY DNA cũ (Rừng Mạ Non tối + Bodoni/DM Sans + vàng gold) ở các mục Palette, Bố cục chữ,
Hiệu ứng signature (màu), Hoa văn (màu), Thẩm Mỹ Tổng Thể, Mood board bên dưới. Chỉ khác tên hiển thị: "vnfarmstay.vn".
Giữ nguyên: Sơ đồ Tab, Nhịp Bộ IV, tên, SITE_NAME, nội dung, URL, schema, định vị (`src/lib/site.ts`).
Nguồn đọc (không sửa): `xuyenvietfarmstay-vn/DESIGN-DNA.md`, `src/app/globals.css` khối `:root`, `Navbar.tsx`, `Footer.tsx`.

### Token màu (nguồn `src/app/globals.css` khối `:root`)
| Token | Giá trị | Vai trò |
|---|---|---|
| `--bg-deep` | `#f7f3ec` | Nền trang, nền thanh điều hướng |
| `--bg-main` | `#efe7d8` | Nền ngà ấm (chân trang, khối nhấn) |
| `--bg-card` | `#fbf8f1` | Thẻ / panel |
| `--bg-card-hover` | `#f0e8d8` | Thẻ khi rê |
| `--gold` | `#1c4122` | XANH RỪNG (tên giữ cho mã cũ, KHÔNG phải vàng) |
| `--gold-light` / `--cta` | `#3fab35` | Xanh lá tươi, nền nút hành động |
| `--cta-ink` | `#287422` | Chữ/viền xanh trên nền sáng (≥4.5:1) |
| `--cta-light` | `#b1cb08` | Xanh chanh (dải băng, gradient) |
| `--cta-soft` | `#8fdc83` | Xanh nhạt trên nền rừng |
| `--cta-on` | `#0e2410` | Chữ trên nền `--cta` |
| `--xvf-gradient` | `#3fab35 → #b1cb08` | Gradient thương hiệu |
| `--text-primary` / `--text-muted` / `--text-dim` | `#1f2a22` / `#3a463c` / `#5c6356` | Chữ |
| Vàng thật | `#e8c96a` | CHỈ trên nền tối (hero, dải rừng) |
| `--logo-green` | `#2e6d37` | Xanh nhấn lấy từ logo |

Khối nền tối `.nen-rung` (hero, dải chân trang, khối nhấn) đảo token chữ về ngà `#f7f3ec`, `--gold` thành vàng thật `#e8c96a`.

### Phông
Tiêu đề: **Lora** (biến thiên, có bộ `vietnamese`) · Thân: **Lato** 400/700. Nạp bằng `next/font` (`--font-display`, `--font-body`).
Lưu ý: bản CSS thật của xuyenvietfarmstay.vn từ 18/08/2026 đặt tiêu đề bằng Be Vietnam Pro (khớp chữ logo của họ), còn DNA của họ ghi Lora; vnfarmstay.vn theo lệnh Ông: Lora.

### Hình dạng, nút, thẻ
Bo góc 14 / 8 / 20px · `--nav-h` 66px · bóng `0 18px 40px -12px rgba(31,42,34,.18)` · nút chính `.nav-cta` (nền `--cta-ink`, chữ ngà, bo 22px) · nút phụ `.nav-ghost` (viền `--gold-border`) · chạm ≥44px.
Nhãn chữ hoa (eyebrow/kicker): Lato 600, giãn chữ .12em, màu `--gold`.

### Đầu trang và chân trang
Dải băng trên cùng nền `#1c4122`, chữ hoa giãn 3px màu `rgba(177,203,8,.9)`, nội dung = câu định vị `SITE_TAGLINE` (không đổi chữ). Navbar nền `rgba(247,243,236,.96)`, logo ngang = hình X (`public/logo-x.png`) + chữ "vnfarmstay.vn" bằng Lora màu `--gold`. Chân trang nền `--bg-main`, dải cuối xanh rừng `#1c4122` chứa bản quyền và liên kết pháp lý. Không liên kết chân trang sang web khác (Hiến pháp HP.5).

### Điều không bao giờ làm
Không đổi nền ngà / xanh rừng · không dùng `var(--gold)` khi cần vàng thật · không emoji trong giao diện · không nền trắng tinh `#ffffff` · không dùng `brand-logo-horizontal.png` của Xuyên Việt · không thêm liên kết chân trang sang web khác.

### Favicon, apple-icon, ảnh OG
Nền xanh rừng `#1c4122` + hình X; ảnh OG gradient `#143018 → #1c4122 → #2e6d37`, chữ ngà, nhấn vàng thật và xanh chanh.

---
## (Lưu trữ) DNA cũ trước 30/11/2026 — các mục màu/phông bên dưới đã BỊ THAY

## Sơ đồ Tab ✅ (chốt 20260806 — Phương án 5 Tối giản MVP)

| Mục | Route | Vai trò |
|---|---|---|
| **Farmstay** | `/` | Trang chủ listing + dẫn tới website riêng từng farmstay |
| **Câu chuyện** | `/blog` | Editorial storytelling: vùng miền, văn hoá, nông sản |
| **Cộng đồng** | `/cong-dong` | Chat hỏi đáp farmstay (realtime + AI fallback 10s — roadmap) |
| **Chủ farmstay** | `/chu-farmstay` | CTA phụ: thương hiệu cá nhân + mạng xã hội |
| **+ Đăng farmstay** | `/dang-farmstay` | CTA chính: form đăng ký kết nối hệ sinh thái |
| **Thành viên** | dropdown | 2 vai: Khách du lịch / Chủ farmstay |

**Nguyên tắc cốt lõi:** Nền tảng kết nối 2 chiều (vnfarmstay.vn ↔ website riêng farmstay), không chỉ là danh mục một chiều.

---

## Palette ✅ (chốt 20260806 — PA5 Rừng Mạ Non Dịu × Bộ IV)

**Hue chính:** 132° (blend H2 Lá Trà × H8 Mạ Non — không hẳn xanh rừng, không hẳn xanh mạ)
**Bộ cảm xúc:** IV — Trầm Sang Điện Ảnh · Chroma: 0.20
**Cảm xúc:** rừng sâu thẳm + mạ non dịu + gold ấm — trầm, sang, không gắt

| Token | Giá trị OKLCH | Vai trò |
|---|---|---|
| `--bg-deep` | `oklch(0.10 0.20 132)` | Nền sâu nhất (nav, footer) |
| `--bg-main` | `oklch(0.17 0.20 130)` | Nền trang chính |
| `--bg-card` | `oklch(0.22 0.18 130)` | Nền thẻ/card |
| `--gold` | `oklch(0.72 0.20 75)` | Accent chính — gold dịu ấm |
| `--gold-light` | `oklch(0.80 0.18 75)` | Accent sáng — hover/highlight |
| `--accent-ma` | `oklch(0.70 0.18 115)` | Accent phụ — mạ non (badge/tag) |
| `--text-primary` | `oklch(0.95 0.05 120)` | Chữ chính |
| `--text-muted` | `oklch(0.60 0.07 125)` | Chữ mờ |
| `--text-dim` | `oklch(0.40 0.07 130)` | Chữ rất mờ |

**Biến CSS gốc:** `--brand-h: 132; --brand-c: 0.20`

---

## Nhịp ✅ (chốt 20260806 — Bộ IV Trầm Sang Điện Ảnh)

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--dur-fast` | `250ms` | Hover · micro-feedback |
| `--dur-base` | `450ms` | Reveal chữ · fade phần tử |
| `--dur-slow` | `720ms` | Chuyển trang · hero reveal |
| `--stagger-step` | `64ms` | Delay giữa mỗi phần tử stagger |
| `--reveal-y` | `16px` | Khoảng trượt lên khi reveal |
| `--space-section` | `clamp(72px,11vh,132px)` | Khoảng cách giữa section |
| `--ease` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Easing chính |

**Đặc trưng Bộ IV:** chậm nhất trong 6 Bộ — điện ảnh sâu, mỗi thứ nổi lên có chủ đích, không vội vàng.

---

## Hiệu ứng signature ✅ (chốt 20260807 — I5 + I6)

| Mã | Tên | Kỹ thuật | Dùng cho |
|---|---|---|---|
| **I5** | Metallic Shine — Kim Loại Lướt | CSS `::after` + `translateX` + `mix-blend-mode: overlay` | Logo · Headline · CTA chính (vệt sáng gold quét ngang) |
| **I6** | Plasma Blobs — Bong Bóng Huyền Ảo | CSS `::before/::after` 2 khối tròn `blur()` trôi hữu cơ | Nền section dark — sống động, gợi đêm farmstay |

**Nguyên tắc áp:** I5 áp cho MỌI headline cùng vai trò (H1 trang chủ, H1 bài viết, tên farmstay nổi bật) — không chỉ 1 chỗ. I6 áp cho section nền dark (Hero, Cộng đồng, footer CTA) — không chỉ Hero.

---

## Hoa văn ✅ (chốt 20260807 — X Nút Gold, chữ X logo)

**Nguồn:** Sáng tạo riêng từ chữ **X** trong logo vnfarmstay — không dùng mô-típ dân tộc.
**Ý nghĩa:** X = kết nối, giao thoa — ẩn dụ chính xác cho nền tảng nối farmstay ↔ du khách.

| Token | Giá trị | Ghi chú |
|---|---|---|
| `--motif-stroke` | `oklch(0.70 0.18 115)` | Nét X — màu mạ non |
| `--motif-node` | `oklch(0.72 0.20 75)` | Nút gold tại giao điểm |
| `--motif-opacity` | `0.35–0.55` | Mờ nhạt ở nền, rõ hơn ở accent |
| `--motif-size` | `28px` | Ô tile cơ bản |

**Kỹ thuật:** SVG `<pattern>` — 2 đường chéo nét mảnh (opacity 0.35) + chấm gold tại giao điểm (r=2.2, opacity 0.55). Tile đều nền section dark.
**Dùng cho:** Nền Hero · Nền section Cộng đồng · Nền footer CTA — đúng vị trí I6 Plasma Blobs (2 hiệu ứng chồng layer, không cạnh tranh).

---

## Hoa văn nền ✅ (chốt 20260808 — N1 Nền X Mờ)

**Phương án:** N1 — dùng lại đúng pattern X Nút Gold ở opacity thấp hơn nhiều, trải toàn trang.
**Nguyên tắc:** 1 ngôn ngữ xuyên suốt — hoa văn nền và hoa văn chữ ký là cùng 1 mô-típ X, chỉ khác độ mờ.

| Vị trí | Opacity | Ghi chú |
|---|---|---|
| Nền trang tổng thể (`--bg-main`) | `0.06–0.08` | Gần như vô hình, chỉ tạo chiều sâu |
| Nền card / section sáng | `0.05` | Cực nhẹ, không cạnh tranh nội dung |
| Nền section dark (Hero, CTA) | X Nút Gold đầy đủ `0.35–0.55` | Đây là hoa văn chữ ký — không phải nền |

**Kỹ thuật:** CSS `background-image: url("data:image/svg+xml,...")` với pattern SVG inline — không tải thêm file.

## Bố cục chữ ✅ (chốt 20260808 — Libre Bodoni 700 + DM Sans 400)

| Vai trò | Font | Weight | Ghi chú |
|---|---|---|---|
| Heading / Display | `Libre Bodoni` | 700 (italic tuỳ ngữ cảnh) | Didone tương phản cao — nét mảnh bắt gold |
| Body / UI | `DM Sans` | 400 | Trung tính, chuyên nghiệp, italic đẹp cho trích dẫn |
| Kicker / Label | `DM Sans` | 500 letter-spacing .12em uppercase | Phân cấp thứ bậc |

**Tính cách cặp:** Bodoni cổ điển sang trọng + DM Sans hiện đại trung tính — tương phản thời đại, không cạnh tranh nhau.
**Load strategy:** Google Fonts `display=swap`, chỉ load weight dùng thật (700 Bodoni + 400/500 DM Sans).

---

## Thẩm Mỹ Tổng Thể ✅ (chốt 20260808 — Resort Sang Trọng)

**Tinh thần:** Bodoni italic dàn trải · không gian thở nhiều · accent mạ non · ít text nhiều cảm xúc.
**Nguyên tắc bố trí:** mỗi section có 1 focal point duy nhất, không cạnh tranh; Bodoni italic xuất hiện đúng lúc — không dùng mọi chỗ; khoảng cách `--space-section` giữ đủ để mỗi block "thở".
**Không khí:** resort 5 sao × nông trại xác thực — sang mà không xa lạ, gần mà không thô.

## Mood board ✅ (chốt 20260808 — Dark Luxe Editorial)

**Phong cách:** Số Bodoni khổng lồ làm nền mờ · layout bất quy tắc lệch/chồng · tag viền gold mảnh · ảnh đen trắng + filter green.
**Cảm hứng ảnh:** Tông trầm, ảnh farmstay qua lăng kính điện ảnh — không ảnh sáng sủa bình thường; ưu tiên góc lạ, ánh sáng tự nhiên, texture đất/lá/gỗ.
**Bố cục section:** Số thứ tự Bodoni 80–120px mờ 0.08–0.12 làm nền · heading italic nổi trên · layout grid lệch (không symmetric) · tag viền `border: 1px solid --gold / 0.4`.
**Tham chiếu:** Monocle magazine · Wallpaper* · Condé Nast Traveler dark edition.

---

## Phạm vi ✅ (duyệt 20260808 — 5 lớp thi công B4)

Tính năng ROADMAP (không build trong đợt này):
- Chat cộng đồng realtime + AI fallback sau 10 giây
- Hệ thống thành viên 2 vai (auth + role management)
- Cross-linking API với website riêng farmstay
- Thông báo email/app khi có câu hỏi mới

---

## Sổ bàn giao — /nang-cap-web 20260808 (FAIL ngoài phạm vi B4)

| Cổng | Việc | Nơi làm |
|---|---|---|
| `priv.28-consent-gate` | Bọc GA4/Clarity trong ConsentGate — PDPL bắt buộc | `layout.tsx` |
| `h1-count` | Thêm H1 thật vào mọi route còn thiếu | `/nang-cap-giao-dien` |
| `content.41` | Xoá/ẩn số mock "500+, 63 tỉnh, listing mock" — thay bằng Sanity thật hoặc giữ `[[CẦN-DỮ-KIỆN]]` | component content |
| `sec.1/2` | Thêm security headers + vá CSP unsafe-eval | `next.config.ts` |
| `seo.2-head` | Kiểm head từng route còn thiếu title/description | route pages |
| `mobile.14` | Thêm orientation lock | layout/meta |
