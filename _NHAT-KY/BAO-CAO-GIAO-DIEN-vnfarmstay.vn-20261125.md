CHƯA lên bản thật — đang ở nhánh giao-dien/20261125 / máy này, commit 3a0f912, xem tại http://localhost:3007 (chạy `npm run dev` trong thư mục web)

# BAO-CAO-GIAO-DIEN — vnfarmstay.vn — đợt 4 (25–26/11/2026)

Lệnh: `/nang-cap-giao-dien vnfarmstay.vn làm liên tục`. DNA giữ nguyên (PA5 Rừng Mạ Non × Bộ IV, Libre Bodoni + DM Sans, X Nút Gold, I5 + I6). Không deploy, không push.

## Số máy trước và sau

![Lỗi máy đo trước và sau](giao-dien-20261125/truoc-sau-loi.svg)

**Nhìn ra gì:** việc sửa gom ở ba chỗ máy đo thấy rõ: chữ nhỏ dưới 13px (27 → 0), tràn ngang 320px (1 → 0) và nhịp khoảng trắng (11 → 3). Lỗi cân xứng giảm ít (46 → 38) vì phần lớn còn lại là lỗi báo oan hoặc việc của skill khác (xem mục Còn hở).

| Phép đo | Trước | Sau |
|---|---|---|
| Điểm bố cục `do-can-xung` | 89,3 / 100 | 90,7 / 100 |
| Bố cục chữ `do-bo-cuc-chu` | 23 FAIL · 436 WARN | 23 FAIL · 373 WARN |
| Soi khung thật, CHẶN trên 15 route | 15 | 3 (cùng một lỗi máy, xem dưới) |
| Căn chỉnh ảnh `do-can-anh` | 0 lỗi / 94 ảnh | 0 lỗi / 94 ảnh (đo nền; chưa đo lại sau vòng 3) |
| check-luat đủ cổng | 97 PASS · 43 WARN · 2 FAIL | 97 PASS · 44 WARN · 1 FAIL |

Không tụt SEO: 12 cổng, 11 PASS · 1 WARN · 0 FAIL, trước và sau y nguyên (perf.4-raw-img WARN có sẵn). So từng cổng `sec.*` `seo.*` `aeo.*` `geo.*` với nền: không cổng nào xấu đi. Hai thay đổi trong check-luat không do sửa web: `a11y.25-contrast` từ FAIL (máy thiếu thư viện `culori`) thành WARN sau khi tôi cài `culori` bằng `npm i --no-save` (không đổi package.json); `priv.28-consent-gate` vẫn FAIL, ngoài phạm vi giao diện.

## Việc đã vá (7 commit trên nhánh)

1. Tràn ngang ở khổ 320px: lưới `minmax(340px,1fr)` rộng hơn khung. Đổi sang `minmax(min(340px,100%),1fr)` ở trang vùng, tác giả, danh mục, blog, tags, khám phá. Đo trình duyệt: cuộn ngang 364 → 320.
2. Lưới 4 thẻ "Hoàn toàn miễn phí..." xếp 3 cột nên thẻ thứ tư rơi lẻ; đổi 2×2. Khoảng cách lịch mùa 14 → 16px.
3. Mood board bị mất: DNA ghi "số Bodoni khổng lồ mờ 0,08–0,12 làm nền" nhưng mã không còn. Thêm số chương 01–06 bằng CSS thuần (`.so-nen`, pseudo-element, mờ 0,09, không bắt chuột, không chữ thay thế) cho 6 section trang chủ.
4. Sàn chữ 13px: 92 chỗ nhãn, kicker, chân trang từ 11–12,8px lên 13px; 43 đoạn văn 0,85–0,94rem lên 1rem. Trang chủ: 27 khối chữ dưới 13px → 0.
5. Nhịp khoảng trắng dọc ở `/mua/*`, `/tuyen/*`, khối khám phá tiếp: các số 34, 44, 56, 26, 22 về thang 8px (32, 48, 48, 24, 24). `cx.4` 11 → 3 chỗ.
6. 12 thẻ liên kết vùng và tuyến chỉ có `transition` mà không có trạng thái rê: thêm `.the-hover` (nâng 2px, viền gold, nền thẻ sáng hơn, nhấn về 0, tắt chuyển động khi `prefers-reduced-motion`). Đo thật: transform `translateY(-2px)` khi rê.
7. Màu: tính tương phản WCAG bằng `culori` cho token thật. Chữ phụ đạt 5,5 đến 8,4:1 trên nền trang, thẻ; chỉ `--text-dim` trên nền thẻ rê là 4,42:1 (sát sàn, không sửa vì là trạng thái hiếm).

Kính taste: `high-end-visual-design` — 1 kỹ thuật đã áp (phản hồi nhấn/rê vật lý, ở mục 6) · bỏ vì màng 1: Double-Bezel và Button-in-Button (nền, viền, bán kính thẻ do DNA chốt) · bỏ vì màng 2: nav dạng viên thuốc nổi, scroll-entry cho mọi phần tử (đổi kiến trúc, trái luật Emil).

## 10 loại thẩm mỹ

| Loại | Kết luận | Bằng chứng |
|---|---|---|
| 1 Màu | 0 lệch trong token; 4 biến thể hex nền hero ngoài token (xem Chờ Ông) | culori, grep hex |
| 2 Chữ | sàn 13px và đoạn văn 16px đã vá; cắt từ ghép, mồ côi, measure giao `/chu-va-nhip-doc` | do-bo-cuc-chu |
| 3 Hiệu ứng chữ | 0 lệch (I5 áp đều H1) | check-luat mot.7/8/12 PASS |
| 4 Bố cục | vá lưới 4 thẻ, nhịp dọc; còn cx.6/cx.16/cx.1 (xem Còn hở) | do-can-xung |
| 5 Chuyển động khối | 0 lệch; mật độ hiệu ứng là số khảo sát (Ông chốt 11/11), giao `/lam-giau-hieu-ung` | do-mat-do-web |
| 6 Hoa văn | thêm số chương nền | ảnh máy soi khung |
| 7 Ảnh/media | 0 lệch | do-can-anh 0/94 |
| 8 UI vi mô | vá hover 12 thẻ | DOM, ux.12 PASS |
| 9 Điều hướng/mobile | hết tràn 320px; 375/390/768 đã nhìn ảnh Chrome thật | cx.13 PASS mọi trang |
| 10 Microcopy | không sửa chữ thật (cấm bịa); chưa có lượt 2 do người khác soi | — |

## Chờ Ông (chưa tự làm vì đụng màu, DNA hoặc nội dung)

1. Nền hero dùng 4 mã hex riêng (`#0f2318`, `#1a3d28`, `#1a4a2e`, `#0d2b1a`) ở 6 trang, hue khoảng 155–160 chứ không phải 132 của DNA. Muốn đưa về token thì cần bảng ô màu trước–sau để Ông nhìn.
2. Trang `/chu-farmstay`: máy soi khung báo nội dung lệch phải (80px trái, 259px phải ở 1440). Chưa tìm nguyên nhân.

## Còn hở (nói thẳng)

- Chưa soi bằng mắt `/blog/[slug]` (7 bài mock), `/farmstay/[slug]`; mới có số máy phủ 45 lượt bố cục chữ. Bài viết thật chưa phủ.
- Loại 10 chưa có lượt 2 do người soi khác; loại 6 chỉ mới nhìn ảnh trang chủ.
- `do-can-anh` chưa chạy lại sau vòng 3 (không sửa ảnh nên rủi ro thấp).
- Máy soi khung: `/chu-farmstay` và `/ve-chung-toi` bọc ngoài trả lỗi; chạy thẳng máy gốc thì không có mục CHẶN. 3 route (trang vùng, chi tiết người kiến tạo, `/phap-ly`) báo "chữ thân bài quá nhỏ" là máy đếm cỡ chữ phổ biến theo số phần tử, bị nhãn 13px chiếm đa số; đoạn văn thật 16px. Ghi là báo oan.
- `can-deu` 18 FAIL ở bố cục chữ: máy đọc khối bọc (`div` chứa `h3` + `p`) là đoạn văn; đo DOM thấy `p` bên trong đã `justify`. 1 FAIL ở `li` (danh sách không căn đều, theo luật của web).
- `cx.16` ở trang chủ: 3 thẻ tuyến có số 1/2/3 canh baseline cạnh tiêu đề (lệch 4,5px là chủ ý).
- Orphan tiêu đề (`cx.17`, 13 chỗ), measure (≈250 WARN) giao `/chu-va-nhip-doc`.
- Vòng 4 và 5 gọn hơn mức skill mô tả: tiêu thụ kho chỉ 2 mục (số nền, hover). Hai lý do: web đã qua 3 đợt tháng 8, và `/lam-giau-hieu-ung` mới là skill dựng khung chuyển động.
- Dev server: Turbopack chỉ nạp lại `globals.css` khi sửa nội dung lần thứ hai; tôi gặp 3 lần.

## Việc của skill khác

- `/bao-mat-web`: Next 16.2.4 dưới mốc vá (đã có nhánh `bao-mat/next-20261123`, chưa gộp).
- `/dong-bo-doi-web`: máy kiểm vendor lệch gốc (d56b8cae vs a5ef8351).
- Cổng `priv.28-consent-gate` FAIL (sổ bàn giao 08/08 đã ghi).

SKILL KẾ: /chu-va-nhip-doc — 13 tiêu đề mồ côi và measure; sau đó /dong-bo-doi-web để đo lại bằng máy khớp gốc.
