# BAO CAO SEO — vnfarmstay.vn — 14/11/2026 (B4 đến B6)

Nhánh `seo/20261114` (cắt từ `vong-hoan-thien/20261110`). Không push, không deploy, không gộp main. Thị trường Ông chọn: ca-hai (chưa ghi vào HO-KHAU, việc của Ông ở ô nhà máy).

## 1. Đã làm (commit trên nhánh)

| Việc | Kết quả đo (máy chạy 14/11) |
|---|---|
| Đồng bộ máy kiểm `check-luat.mjs`, `snapshot-routes.mjs` về gốc | md5 `d56b8cae` và `f3cf22b7` khớp gốc (trước: lệch) |
| Title 5 trang | `/nguoi-kien-tao/{nguyen-minh-thanh, tran-cong-thuy, do-phuong-quyen}` và `/tuyen/{vong-cung-tay-bac, cao-nguyen-xuong-nang-gio}`: 62-68 xuống 55-59 ký tự (gồm đuôi ` \| vnfarmstay.vn`) |
| Mô tả trang không phải bài | 24 trang (2 người, 9 vùng, 6 trải nghiệm, 4 mùa, 3 tuyến) về 120-160. Đo bằng HTML next start: còn đúng 2 trang ngoài khoảng là 2 trang pháp lý (chủ ý chưa động) |
| Liên kết ngữ cảnh trong `<main>` cho 3 trang mồ côi | `/lien-he` có mục "Đọc thêm trước khi gửi thông tin" trỏ `/chinh-sach-bao-mat`, `/dieu-khoan`, `/cong-dong`; cao 44px cả 375/768/1440; `check-orphans`: 0 orphan |
| `robots.ts` | thêm nhóm `OAI-SearchBot`, `Claude-SearchBot`, `Bingbot`, `coccocbot` (kèm lại `Disallow /api/ /admin/` vì nhóm riêng thay nhóm `*`); các luật cũ giữ nguyên; robots.txt thật đã kiểm; cổng geo.22 chữ đổi "1 bot" sang "2 bot tìm kiếm" |

Nguồn mô tả: chỉ ghép chữ ĐÃ CÓ trên trang (tóm tắt, nông sản, mùa đẹp, việc làm, tên vùng, độ dài tuyến, mùa hợp). Lời tự khai của người kiến tạo chỉ cắt ở ranh giới câu, không viết lại. Mã: `src/lib/mo-ta-meta.ts`.

## 2. Đo trước và sau (cùng bộ cổng)

| Chỉ số | Nền (sau đồng bộ máy) | Sau | Chuyển |
|---|---|---|---|
| wf cham --day-du, dòng ① SNAPSHOT | 96 PASS · 44 WARN · 2 FAIL / 142 | 96 · 44 · 2 / 142 | 0 cổng chuyển, 0 hồi quy |
| GỘP (có bản sống chưa deploy) | 95 · 45 · 2 / 142 | 95 · 45 · 2 / 142 | cột "thật" chưa đổi tới khi Ông deploy |
| Tiêu đề ngoài 30-60 (quét 45 URL sitemap, next start) | 5 | 0 | -5 |
| Mô tả ngoài 120-160 (45 URL) | 26 | 2 (pháp lý, chờ Ông) | -24 |
| Trang có đúng 1 `<main>` | 45/45 | 45/45 | 0 |
| `<loc>` sitemap | 45 | 45 | 0 |
| kiem-hien-phap (6 phép) | - | 45 trang, 0 vi phạm | - |
| kiem-seo | - | 45 trang sạch | - |
| thu-vong-du-khach | - | 33/33 | - |
| thu-uy-tin | - | 27/27 | - |
| tsc --noEmit | 0 lỗi | 0 lỗi | - |
| Vân tay bố cục (trang chủ, 3 khổ) | chụp | 0 chỗ xê dịch | - |

Không tụt SEO: các cổng của CHUNG.md mục 9 không cái nào xấu đi (so từng cổng nền và sau: chỉ khác chữ geo.22).

Vì sao cổng snapshot không nhích: snapshot chỉ chụp 20 route (trang chủ và trang lớp trên), còn 24 mô tả và 5 title sửa nằm ở `/vung/*`, `/trai-nghiem/*`, `/mua/*`, `/tuyen/*`, `/nguoi-kien-tao/*` ngoài mẫu. Kết quả cải thiện chỉ thấy ở quét 45 URL sitemap bằng HTML thật (dòng trên). Cổng `seo.30` ở cột "thật" vẫn WARN vì bản sống chưa chứa sửa vòng 10/11 và đợt này.

Còn WARN/FAIL từ trước, KHÔNG thuộc phạm vi đã duyệt (chỉ ghi): `a11y.25` thiếu thư viện đo màu (hạ tầng máy đo, không phải màu sai); `priv.28-consent-gate` FAIL (GA4/Clarity chưa nằm trong khối gate đồng ý, việc của `/bao-mat-web`); `seo.44`, `seo.45`, `exp.*` do web không có `site-config.ts`/`.buildstate.json` (bất khớp máy, việc ô nhà máy).

Biểu đồ: chưa vẽ. Lý do: số cổng chuyển bằng 0 nên biểu đồ trước/sau không chứa thông tin; hai con số có chuyển động (title 5 xuống 0, mô tả 26 xuống 2) đã ở bảng trên.

## 3. Quyết định thay Ông

| # | Cổng | Đã chọn | Lý do | Cách lùi |
|---|---|---|---|---|
| 1 | Mô tả vùng/trải nghiệm/mùa/tuyến | Ghép từ chữ có sẵn thay vì viết mới | Không thêm dữ kiện (Điều IV); nội dung thân trang không đổi | `git revert` commit 0d0983f hoặc bỏ gọi `ghepMoTa` |
| 2 | Title 3 người | Rút `chucDanhNgan` (trường chỉ dùng cho title): "Sáng lập Sản Việt Farm", "Quản trị Nguồn lực Đất", "Giảng viên ngành Du lịch" | Còn trong khoảng 30-60; chữ lấy từ chức danh gốc. `chucDanh` (hiện trong thân trang) KHÔNG đổi | đổi lại 3 chuỗi trong `src/features/nguoi-kien-tao/data.ts` |
| 3 | Title 2 tuyến | Đuôi rút "· hành trình" khi dài quá, các tuyến còn lại giữ "— hành trình farmstay" | Tránh vượt 60 | sửa `tieuDeTuyen` |
| 4 | Mô tả 2 người (Quyên, Tùng) | Cắt lời tự khai ở ranh giới câu; mô tả Tùng mất câu "Người biên dịch ... NXB Hồng Đức, 2021" ở meta (thân trang giữ nguyên) | Lời tự khai nguyên văn không viết lại; không có chỗ nào thành "tác giả" | như dòng 1 |
| 5 | Robots | Nhóm bot mới kèm lại `Disallow /api/ /admin/` | Nhóm riêng thay hẳn `*`, nếu bỏ thì mở nhầm /api/ cho 4 bot đó | bỏ nhóm mới |
| 6 | Playwright/`npm ci` | Cài `node_modules` và Chromium (Uỷ quyền đứng) để chạy cổng | web chưa có node_modules; `thu-*` cần trình duyệt | xoá thư mục cache nếu cần |
| 7 | Liên kết mồ côi | Đặt ở `/lien-he` (trang không pháp lý, tự nhiên: người sắp gửi thông tin) | Không sửa trang pháp lý | xoá mục cuối `/lien-he` |

## 4. Đề xuất chờ Ông duyệt (KHÔNG ghi, KHÔNG commit mã)

### 4a. Mô tả 2 trang pháp lý (chỉ câu meta, không đổi thân điều khoản)
- `/phap-ly` (109 sang 127): "Hướng dẫn pháp lý đầy đủ cho chủ farmstay Việt Nam trên vnfarmstay.vn: giấy phép, quy định đất nông nghiệp, kinh doanh lưu trú."
- `/chinh-sach-bao-mat` (104 sang 131): "Chính sách bảo mật vnfarmstay.vn — cách chúng tôi thu thập, sử dụng và bảo vệ thông tin cá nhân của bạn khi bạn dùng trang web này."
Chỉ thêm cụm trung tính, không thêm dữ kiện pháp lý. Cổng rủi ro "câu chữ pháp lý": Ông duyệt câu rồi mới sửa.

### 4b. Đơn SEO việc 1 (đã mở rộng theo lệnh Ông): liên kết ra HAI web, dulichtratap.vn và dulichmuongcoi.vn
Tệp: `_NHAT-KY/DE-XUAT-a-lien-ket-diem-den-20261114.patch` (`git apply --check` đã qua). Sửa duy nhất `src/app/vung/[slug]/page.tsx`: bảng `DIEM_DEN_NGOAI` theo slug vùng, một đoạn trong `<main>` (không footer, không toàn site, hợp HP.5), mở tab mới, kèm câu nói rõ "trang của đơn vị khác; vnfarmstay.vn chưa xác minh dịch vụ lưu trú nào ở đó" (Điều II).

| Liên kết | Trang đặt | Câu nguyên văn | Anchor | Lý do nội dung với khách |
|---|---|---|---|---|
| dulichtratap.vn | `/vung/duyen-hai-mien-trung` | "Từ Đà Nẵng, nếu muốn lên cao hơn vùng ven biển, làng Nóc Tăk Pổ ở xã Trà Tập (TP Đà Nẵng) nằm ở độ cao gần 1.000 m; có một hợp tác xã địa phương lập trang [giới thiệu làng Nóc Tăk Pổ]. Đó là trang của đơn vị khác; vnfarmstay.vn chưa xác minh dịch vụ lưu trú nào ở đó." | giới thiệu làng Nóc Tăk Pổ | Trang vùng đã lấy Đà Nẵng làm cửa vào (`cachDi`); khách đi từ Đà Nẵng có thêm một điểm lên cao. Dữ kiện (xã Trà Tập, TP Đà Nẵng, gần 1.000 m) đọc từ trang chủ dulichtratap.vn ngày 14/11/2026 |
| dulichmuongcoi.vn | `/vung/cao-nguyen-moc-chau` | "Cùng tỉnh Sơn La, xã Mường Cơi cách Hà Nội khoảng 150 km, có hồ Suối Chiếu và vườn cam, chè; một trang địa phương kể chuyện [tắm khoáng nóng bên hồ Suối Chiếu]. Đó là trang của đơn vị khác; vnfarmstay.vn chưa xác minh dịch vụ lưu trú nào ở đó." | tắm khoáng nóng bên hồ Suối Chiếu | Trang Mộc Châu đã nói Sơn La, chè, trái cây; Mường Cơi cùng tỉnh, cùng thế mạnh chè và cây có múi. Dữ kiện đọc từ trang chủ dulichmuongcoi.vn ngày 14/11/2026 |

Hai liên kết ở HAI trang khác nhau, anchor khác nhau và không chứa tên miền (tránh lặp "vnfarmstay.vn" như ở hai web nguồn). Mỗi web đích nhận đúng 1 liên kết từ 1 trang: không vi phạm "1 liên kết, 1 trang" TÍNH THEO TỪNG WEB ĐÍCH. ĐỤNG GIỚI HẠN để Ông quyết: đơn SEO gốc chỉ nói "1 liên kết sang dulichtratap.vn"; việc thêm dulichmuongcoi.vn là mở rộng theo lệnh Ông (tổng 2 liên kết ra hệ sinh thái trên toàn web), và `ENTITY-GRAPH` ghi cả hai là `lien-ket` cụm farmstay-hub (không sở hữu). Điều IV: mỗi dữ kiện cần nguồn và ngày đọc, hiện chỉ có trong phiếu này, chưa có chú thích hiện trên trang (đề xuất thêm nếu Ông muốn). Nếu hai web đích về sau cũng trỏ ngược về nhiều trang vnfarmstay.vn bằng anchor lặp, đó là việc ở web nguồn (đơn 6).
Trung thực về giá trị: vnfarmstay.vn chưa có hồ sơ farmstay nào để dẫn; hai điểm đến này giúp khách đọc trang vùng thấy thêm một nơi để tìm hiểu, không phải nơi đặt phòng đã xác minh.

### 4c. Đơn SEO việc 5: Person ở `/ve-tac-gia`
Tệp: `_NHAT-KY/DE-XUAT-b-person-id-sameas-20261114.patch`. Thêm `"@id": "https://www.nhahoachdinh.vn/#person"` (đúng `@id` đo được trên nhahoachdinh.vn ngày 15/11) và `sameAs` chỉ lấy từ `ENTITY-GRAPH.json` `nguoiSangLap.sameAs`: 2 Facebook, `https://nhahoachdinh.vn`, `https://phamthanhtung.com.vn`. Không thêm kênh ngoài graph (bản nhahoachdinh.vn còn YouTube, TikTok... chưa nằm trong graph nên không đưa vào). Không dùng chữ "tác giả"; mô tả Person giữ nguyên. Cần Ông quyết: (1) chạm Điều VIII, giữ hay gỡ `/ve-tac-gia`; (2) `@id` dùng host `www.` còn `sameAs` ghi `nhahoachdinh.vn` không `www` (graph ghi vậy), có muốn chuẩn hoá không.

## 5. Chờ Ông

1. Deploy bản vòng 10/11 và đợt này (lệnh "Deploy đi"), rồi đo lại cột "thật".
2. Duyệt 4a (2 câu meta pháp lý), 4b (hai liên kết), 4c (Person).
3. Ghi `market = ca-hai` vào HO-KHAU-WEB và tạo `site-config.ts`/`.buildstate.json` nếu muốn hết WARN `seo.44/45`, `exp.*` (ô nhà máy).
4. Gửi IndexNow 45 URL (ô nhà máy, sau khi deploy).
5. Hạ tầng bảo mật: `priv.28` FAIL (GA4/Clarity chưa qua cổng đồng ý): `/bao-mat-web`.
6. Không làm theo lệnh: đơn SEO việc 2, 3, 4 ("sameAs ngược"), vì trái HP.6: đề nghị sửa luật `ke-don-seo-mang`.

SKILL KẾ: /deploy-web — chờ lệnh "Deploy đi" của Ông; sau đó /kiem-thu-web đo lại cột "thật".

## Cap nhat 20261115: Ong duyet ba de xuat, da ap
- (a) Hai lien ket ra trong main: /vung/duyen-hai-mien-trung -> dulichtratap.vn, /vung/cao-nguyen-moc-chau -> dulichmuongcoi.vn. Ong chon BO SO (do cao, khoang cach) khoi cau de khong co so thieu nguon (Dieu IV). Cau con lai nguyen van, noi ro la trang don vi khac. Bo cuc cac trang vung chua cham duoc tren man rong (khong co Chrome that).
- (b) Person /ve-tac-gia: them @id https://www.nhahoachdinh.vn/#person + sameAs 2 Facebook, nhahoachdinh.vn, phamthanhtung.com.vn (chi tu ENTITY-GRAPH). Ong chon host www.
- (c) Meta 2 trang phap ly: /phap-ly 127 ky tu, /chinh-sach-bao-mat 131 ky tu (chi cau meta, noi dung trang khong doi).
- Do lai tren next start: tsc 0 loi, build qua, kiem-hien-phap 45 trang 0 vi pham, kiem-seo 45/45, vong du khach 33/33, uy tin 27/27, moi trang dung 1 main.
- Con lai: market ca-hai chua khoa vao HO-KHAU (viec cua Ong o o nha may); chua deploy.
