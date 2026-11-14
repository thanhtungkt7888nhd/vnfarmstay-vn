# GAP SEO — vnfarmstay.vn — 14/11/2026 (B0 đến B2, đọc-thuần, dừng ở cổng B3)

Chưa sửa mã web, chưa ghi ENTITY-GRAPH / HO-KHAU / site-config / DNA, chưa deploy / push. Nhánh `vong-hoan-thien/20261110`, cây sạch.
Phiếu máy gốc: `Web/CODEWEB/01-LUAT/_DU-LIEU-MANG/b2/PHIEU-B2-vnfarmstay.vn-2026-11-14.md` (7 máy chạy, 7 đã đo).

## 0. Điều kiện đo (đọc trước khi tin số)

- Máy kiểm vendor của web LỆCH gốc (md5 46f8a8cc so d56b8cae; `check-luat.mjs` và `snapshot-routes.mjs` đều lệch). Kết quả cổng dưới đây có thể lệch. Đề xuất `/dong-bo-doi-web vnfarmstay.vn` TRƯỚC thi công.
- Ảnh chụp snapshot ngày 10/11, mã y nguyên (khớp). Bản SỐNG chưa chứa sửa title/mô tả của vòng 10/11 (chưa deploy), nên GỘP còn WARN.
- Nhà máy có 1 FAIL cấp hệ (`suc_khoe.bang_tra_lanh` 1 đến 0), không thuộc web này. Hai web khác (hungdinhfarm, daiviettrahoa) lỗi hạ tầng không liên quan.
- Hạ tầng bảo mật web này: thiếu `src/lib/secure-cookie.ts`, `src/lib/form-security.ts` (việc `/bao-mat-web`, ngoài skill này).
- Khoá có sẵn: Bing, Serper, Places, Gemini. Không gọi dịch vụ cần khoá chưa có. Serper CHẠY THỬ (0 lượt API, chưa `--thuc-thi`); AI nhắc tên không chạy (cờ `--ai` chưa bật).

## 1. B0: cổng thị trường

- Web KHÔNG có `site-config.ts` (chỉ có `src/lib/site.ts` khai `SITE_URL`). `HO-KHAU-WEB.json` không khai `market` cho vnfarmstay.vn (0/37 mục có `market`).
- Đúng luật skill: KHÔNG đoán từ đuôi `.vn`; đi tiếp B2 đọc-thuần, đưa CÂU HỎI thị trường lên B3. Việc ghi `market` vào HO-KHAU là của ô nhà máy.
- Hệ quả đo: cổng `seo.44-danh-tinh-domain` WARN vì máy tìm `site-config.ts` nên "không đọc được tên miền". Đây là bất khớp máy, không phải lỗi thật: web đã khai `SITE_URL` ở `site.ts`.
- Hộ khẩu: `truc-thuoc`, cụm `farmstay-hub`, `tuyetDoiKhongLam` rỗng, tên miền phụ `farmstay.vn` (Ông phán 15/08/2026).

## 2. B1: Entity Registry và mạng

- `kiem-ho-khau`: sổ SẠCH. `kiem-mang-luoi --doi-chung`: 11/11 ĐẠT.
- ENTITY-GRAPH có vnfarmstay-vn (`truc-thuoc`, `farmstay-hub`, trực thuộc THẲNG Phạm Thanh Tùng, Ông xác nhận 11/08/2026). Không cần hỏi lại câu thực thể.
- Không có `_SEO-VIEC-CHO-LAM.md` ở gốc web (VIEC-SEO-CHEO trống). Đơn đặt bài cụm 07/11: 0 việc chờ cho web này.
- Lát ý định (TRIET-LY-SEO-MANG.json): GIỮ "danh bạ farmstay · cộng đồng farmstay · điểm đến farmstay theo tỉnh"; TRÁNH "hành trình farmstay · sự kiện farmstay" (thuộc xuyenvietfarmstay.vn; cặp cảnh gác ưu tiên xuyenviet / vnfarmstay).
- Ghi nhận: web hiện có mục `/tuyen` (tuyến hành trình) và sự kiện Xuyên Việt chỉ nên xuất hiện như dẫn sang web chủ quản.

## 3. Bảng GAP 8 trụ

Mức: T = thiếu hoàn toàn, S = có nhưng sai, Đ = đủ.

| # | Trụ | Hiện trạng (số đo 14/11) | Thiếu gì | Mức |
|---|---|---|---|---|
| 1 | SEO cổ điển | Cổng 19: 13 PASS, 6 WARN, 0 FAIL. Title 3 trang 61 ký tự (sống), mô tả 2 trang pháp lý 104 và 109, `/phap-ly` chỉ 1 liên kết nội bộ. Ngoài tầm cổng (quét 45 URL ngày 10/11): 5 title ngoài 30-60, 27 mô tả ngoài 120-160. Không có liên kết ra nguồn thẩm quyền VN nào trong thân trang (chỉ link hệ sinh thái). | Sửa title/mô tả 27+5 trang không phải bài (`/vung/*`, `/trai-nghiem/*`, `/mua/*`, `/tuyen/*`, `/nguoi-kien-tao/*`). Nguồn thẩm quyền VN cần dữ kiện thật, không tự đặt. Deploy bản vòng 10/11. | S |
| 2 | GEO | `llms.txt` khai thật, nói thẳng "chưa có hồ sơ farmstay nào", `geo.21/22/23` PASS. robots mở Googlebot, Bing, OAI-SearchBot, Claude-SearchBot, PerplexityBot, coccoc (6/6 qua nhóm `*`; khai tên riêng chỉ có GPTBot, ClaudeBot, Google-Extended, PerplexityBot). Hiện diện ngoài web (YouTube, Facebook, báo, Wikipedia vi, GBP): chưa đo, `SITE_SAME_AS` rỗng có chủ ý. | Khai tên riêng `OAI-SearchBot`, `Claude-SearchBot`, `Bingbot`, `coccocbot` trong `robots.ts` (không phải GAP chặn, chỉ bớt lệ thuộc nhóm `*`). Kênh ngoài web: chờ Ông. | Đ (nhỏ: khai tên) |
| 3 | AEO tiếng Việt | `aeo.11/12/24` PASS. 10 cặp hỏi đáp trong 2 khối FAQPage (snapshot). Schema FAQ giữ vì phục vụ AEO, không hứa hiện FAQ trên Google. | Soát tay: đoạn trả lời tự-chứa-nghĩa 3 trang ưu tiên; ngày đăng/cập nhật chỉ hiện 9 lần "Cập nhật", 0 `datePublished`/`dateModified` trong snapshot (45 trang "không ghi ngày" theo chẩn đoán). | S (độ tươi) |
| 4 | Entity SEO | Organization 2 khối trên trang chủ, `sameAs` rỗng có chủ ý (đúng, không bịa). 0 web anh em trong `sameAs` của chính web (sạch). `/ve-tac-gia`: Person KHÔNG có `@id`, `sameAs` chỉ `nhahoachdinh.vn`; bản nhahoachdinh.vn dùng `@id` `https://www.nhahoachdinh.vn/#person`. Đơn SEO ghi Person phân mảnh 4 bản. | Thống nhất `@id` + tập `sameAs` của Person theo ENTITY-GRAPH `nguoiSangLap` (website_chinh, website_ca_nhan, 2 Facebook): NHƯNG đụng Điều VIII (xem mục 5). | S |
| 5 | Visual / Image SEO | 20 ảnh trong 20 trang snapshot, 0 ảnh thiếu `alt`; trang chủ 1 ảnh, 0 thiếu alt. `/api/og` sinh ảnh riêng cho trang. Không có ImageObject. | Chưa có ảnh thật cần ImageObject (farmstay chưa xuất bản, Điều II). Không thêm ảnh nhà. | Đ |
| 6 | Local SEO (VN) | Máy địa phương: `KHONG-DIA-DIEM`. `SITE_CONTACT` rỗng, không có địa chỉ pháp nhân. Web là hạ tầng dữ liệu, không có điểm lưu trú của chính mình. 0 hồ sơ farmstay xuất bản. | LocalBusiness: KHÔNG áp (không địa điểm vật lý, Điều II). Hỏi Ông: có Google Business Profile cho pháp nhân vnfarmstay không, và địa chỉ pháp lý nào được công bố. | T (cần dữ kiện Ông) |
| 7 | Social / Video | Không video nhúng, 0 VideoObject. `SITE_SAME_AS` rỗng (Facebook/Instagram `farmstayvn` là của thương hiệu KHÁC, Ông xác nhận 08/08/2026). | Kênh chính thức (YouTube, Facebook, TikTok) của vnfarmstay: `[[CẦN-DỮ-KIỆN]]`. Không đặt chỗ cũng không đoán. | T (cần dữ kiện Ông) |
| 8 | Sự kiện định kỳ | ENTITY-GRAPH `suKienDinhKy` có Xuyên Việt Farmstay và Lễ hội Sầu riêng Đắk Lắk; web chủ quản của Xuyên Việt là xuyenvietfarmstay-vn. vnfarmstay không sinh `eventSchema`. | Không sinh `eventSchema` ở web này: vừa là web chủ quản của người khác, vừa trái lát ý định "tránh sự kiện farmstay". | Đ (đúng chủ ý) |

### 3b. Số gốc tìm kiếm (kỳ 15/10 đến 11/11, lùi 3 ngày)

| Chỉ số | Giá trị | Nguồn |
|---|---|---|
| Hiển thị / nhấp theo trang | 38 / 1 | GSC, soi-truy-van 14/11 |
| Truy vấn Google cho thấy | 5 (phủ 23,7% hiển thị: bảng 1-4 chỉ thấy một phần) | cùng |
| Bảng 1 sát top / 2 nhấp thấp / 3 ăn thịt nhau / 4 khoảng trống | 0 / 0 / 0 / 0 | cùng |
| Bảng 5 trang vào chỉ mục mà 0 hiển thị | 4 (3 `/nguoi-kien-tao/*`, 1 `/trai-nghiem/chan-nuoi-va-sua`), đều "mới đọc" trong kỳ | chan-doan-chi-muc, sau lọc |
| Sơ đồ sống / đã vào chỉ mục / chưa vào | 45 / 14 / 31 (31%) | chan-doan-chi-muc |
| Chưa vào, theo lời Google | 25 "đã thấy, chưa đọc" · 6 "Google chưa biết" · 0 "đã đọc chưa lập" | cùng |
| Bing (28 ngày) | 0 hiển thị, 0 nhấp, 14 trang Bing không có | SOI-BING 14/11 |
| Cửa tìm kiếm | 6 bot vào được, khoá IndexNow sống, đường gửi báo CHI-WEBHOOK (Sanity chưa đấu dây, nên Bing không bao giờ được báo), thẻ Bing không thấy | do-cua-tim-kiem |

**Nhìn ra gì:** web có đủ hạ tầng kỹ thuật (cổng 0 FAIL, mọi bot vào được) nhưng chỉ 14 trong 45 trang vào chỉ mục và gần như chưa có khách tìm thấy (38 hiển thị/28 ngày). Chẩn đoán chỉ mục: 8/8 dấu hiệu cấp trang đều "không phân biệt" trang vào với trang chưa vào, nên KHÔNG viết "vì X nên Google không lập chỉ mục"; nghi cấp cả web (web mới, chưa có tín nhiệm). Việc LÀM NGAY của skill vì thế là việc báo-và-liên-kết (IndexNow, liên kết nội bộ), không phải viết lại bài.

Dấu hiệu đi kèm cần Ông biết (chưa phải nguyên nhân): dàn ý khuôn 44% trang (`/vung/*`, `/trai-nghiem/*`), trùng ý gần 20% (9 vùng `/vung/*` cặp nặng nhất). Đây là họ rủi ro doorway: cần máy `kiem-doorway.mjs` của ô nhà máy chấm trước khi nhân thêm trang cùng khuôn.

Không đo được (ghi thẳng): AI nhắc tên (không bật `--ai`), so đối thủ trang đầu Google (Serper chỉ chạy thử; 0 truy vấn vì bảng 1 và 4 rỗng), Lighthouse sau deploy (bản sống chưa chứa vòng 10/11), hiện diện ngoài web.

## 4. Bảng LÀM NGAY / CHIẾN LƯỢC

| Việc | Loại | Ai làm | Chạm quyền Ông? |
|---|---|---|---|
| `/dong-bo-doi-web vnfarmstay.vn` (vendor lệch md5) | LÀM NGAY (tiền đề) | ô web | Không (dùng Uỷ quyền cài công cụ; ghi vendor là việc ô web) |
| Deploy bản vòng 10/11 (title/mô tả 3 trang đã sửa) | LÀM NGAY | `/deploy-web` | CÓ: cần lệnh "Deploy đi" |
| Sửa title 5 trang + mô tả 27 trang ngoài tầm cổng (không phải bài) | LÀM NGAY | B4 skill này | Không đụng nội dung pháp lý/số liệu; ngoại lệ: trang `/phap-ly`, `/chinh-sach-bao-mat` (câu chữ pháp lý, cổng rủi ro: đi qua Red Team, hoặc loại khỏi lô) |
| Mô tả 104 và 109 ký tự của `/chinh-sach-bao-mat`, `/phap-ly` + thêm liên kết nội bộ `/phap-ly` | LÀM NGAY nhưng CỔNG RỦI RO (câu chữ pháp lý) | B4 | CÓ: chỉ sửa mô tả meta, không đổi thân điều khoản; Ông duyệt câu mô tả |
| 3 trang mồ côi nội bộ (`/chinh-sach-bao-mat`, `/dieu-khoan`, `/cong-dong`): chỉ có link footer | LÀM NGAY | B4, liên kết ngữ cảnh trong `<main>` | Không |
| Khai tên riêng bot tìm kiếm trong `robots.ts` | LÀM NGAY (nhỏ) | B4 | Không |
| Gửi báo IndexNow cho 45 URL (Bing) | LÀM NGAY (ô nhà máy: `gui-indexnow.mjs --gui`) | ô nhà máy | CÓ: gửi ra dịch vụ ngoài, cần lệnh Ông |
| Chống cổng `seo.44`: đã có `SITE_URL` ở `site.ts`; ghi `market` vào HO-KHAU | LÀM NGAY (nhà máy) | ô nhà máy | CÓ: ghi HO-KHAU là của Ông (Điều VIII Hiến Pháp Nhà Máy) |
| Person `/ve-tac-gia`: thêm `@id` và `sameAs` đủ theo ENTITY-GRAPH | CHIẾN LƯỢC | trình Ông | CÓ: Điều VIII + định hướng cá nhân (mục 5) |
| Liên kết 1 chiều trong `<main>` sang dulichtratap.vn | CHIẾN LƯỢC | trình Ông | CÓ: quan hệ `lien-ket`, và `/cong-dong` hiện chưa dẫn tới web này |
| Sửa nội dung `/vung/*` (trùng ý, dàn ý khuôn) | CHIẾN LƯỢC | `/nang-cap-bai-viet` sau `kiem-doorway` | CÓ: trang vùng là nội dung riêng Ông |
| Khoảng trống nội dung / đơn đặt bài | CHIẾN LƯỢC | `/nha-may-noi-dung` | Bảng 4 rỗng: không có đơn. Danh bạ farmstay trống nên không đặt bài "danh bạ" khi chưa có hồ sơ thật (Điều II và IV) |
| Google Business Profile / địa chỉ / kênh xã hội chính thức | DỮ KIỆN CHỈ ÔNG CÓ | Ông | CÓ |
| Nguồn thẩm quyền VN ngoài web | DỮ KIỆN | Ông chọn nguồn | CÓ: Điều IV, mỗi dữ kiện phải có nguồn và ngày |

## 5. Đơn SEO tuần `DON-SEO-vnfarmstay.vn-20261108.md` — 7 việc, lát ý định và chặn hiến pháp

Lưu ý chung: đơn tuần này đứng yên (7 việc, lần trước cũng 7). Máy chỉ đề xuất, không viết câu văn thay chất riêng web.

| # | Việc trong đơn | Thuộc | Lát ý định | Chặn hiến pháp / luật | Kết luận đề xuất |
|---|---|---|---|---|---|
| 1 | Thêm 1 liên kết ngữ cảnh trong `<main>` trỏ https://dulichtratap.vn (đơn nói web đó MỒ CÔI) | skill này (mục 1) | Hợp: "điểm đến theo tỉnh". dulichtratap.vn sống (HTTP 200, có nội dung thật). ENTITY-GRAPH: `lien-ket`, cụm `farmstay-hub` | Điều cấm 5 (HP.5): không đặt ở chân trang / toàn site; chỉ trong `<main>` ở MỘT trang, kèm lời dẫn tự nhiên. Điều IV: câu mô tả dulichtratap phải dựa dữ kiện từ chính họ, có ngày đọc. Ba không (30% anchor, 70% một nguồn, 80% rập khuôn). `/cong-dong` (khối hệ sinh thái duy nhất) CHƯA có dulichtratap | LÀM được, 1 trang, trình Ông duyệt câu và anchor. Gợi ý trang: `/cong-dong` hoặc trang tuyến/vùng liên quan, không footer |
| 2 | "sameAs ngược" congot.vn: vnfarmstay khai lại | skill (Entity) | Không liên quan | **XUNG ĐỘT với luật.** `sameAs` = CÙNG MỘT thực thể; congot.vn là `lien-ket` (thực thể khác). HP.6 và comment trong `site.ts` cấm. Skill (tệp 02): đơn `mang.15` báo "GỠ" thì gỡ ở web nguồn, KHÔNG đòi web đích khai ngược. Đo thực tế: trang chủ congot.vn không có vnfarmstay trong `sameAs` (chỉ Facebook và YouTube của Cỏ Ngọt) | **KHÔNG làm.** Đề nghị Ông cho ô nhà máy sửa luật `ke-don-seo-mang` (đang đẻ đơn sai loại) |
| 3 | "sameAs ngược" dulichmuongcoi.vn | skill (Entity) | Không | Như trên. Đo: dulichmuongcoi.vn chỉ có liên kết văn bản `<a>` tới vnfarmstay.vn trong `<main>`, không có `sameAs` trên trang chủ | **KHÔNG làm** |
| 4 | "sameAs ngược" ketnoiansinh.vn | skill (Entity) | Không | Như trên. Đo: trang chủ ketnoiansinh.vn không có `sameAs` hay liên kết tới vnfarmstay | **KHÔNG làm** |
| 5 | Person "Phạm Thanh Tùng" phân mảnh `@id` (4 bản); thống nhất theo nhahoachdinh.vn | skill (Entity) | Không | **Điều VIII**: "Phạm Thanh Tùng chỉ xuất hiện ở mục Người khởi xướng trong trang giới thiệu"; "uy tín cá nhân bảo chứng hệ thống, không để hệ thống thành bệ đỡ cá nhân". HP.4 chỉ canh trang chủ, KHÔNG canh `/ve-tac-gia` và `/nguoi-kien-tao/pham-thanh-tung` (hai trang cá nhân đã có sẵn, Google "đã thấy chưa đọc" trang sau). ENTITY-GRAPH có `@id` chuẩn từ nhahoachdinh.vn. Một thực thể hai web (Ông chốt 02/11/2026) | Có thể làm kỹ thuật nhỏ (`@id` + `sameAs` đủ), NHƯNG phải Ông duyệt trước vì chạm Điều VIII. Hỏi: giữ hay gỡ `/ve-tac-gia`? |
| 6 | Anchor trỏ về web này lặp "vnfarmstay.vn" quá 20% | WEB NGUỒN | Không | Việc ở nguồn: dulichtratap.vn, dulichmuongcoi.vn (cả hai đều dùng anchor "vnfarmstay.vn" trong `<main>`) | **Ngoài ô này.** Chuyển sang ô của từng web nguồn |
| 7 | Tín nhiệm dồn 56% từ dulichtratap.vn | WEB NGUỒN | Không | Việc ở nguồn (bớt template) và nguồn khác trỏ về | **Ngoài ô này.** Chuyển ô nhà máy / ô dulichtratap |

Tóm lại: trong 5 việc "thuộc skill này", 3 việc (2, 3, 4) trái luật và không nên làm; 1 việc (1) làm được có điều kiện; 1 việc (5) kẹt Điều VIII chờ Ông.

## 6. Phạm vi đề xuất cho B3 (Ông duyệt)

1. Tiền đề kỹ thuật: `/dong-bo-doi-web vnfarmstay.vn`, rồi đo lại cổng 19 để số không còn lệch. Không chạm quyền Ông.
2. Trụ SEO cổ điển, trang không phải bài: title 5 + mô tả 27 + mô tả 2 trang pháp lý + liên kết nội bộ cho 3 trang mồ côi. Không chạm quyền Ông, trừ 2 trang pháp lý (câu chữ pháp lý, cần Ông duyệt câu mô tả).
3. Khai tên riêng bot tìm kiếm trong `robots.ts`. Không chạm quyền Ông.
4. Liên kết hệ sinh thái: đúng 1 liên kết ngữ cảnh trong `<main>` sang dulichtratap.vn (việc 1 của đơn). Chạm quyền Ông (duyệt câu và anchor).
5. Entity: Person `@id`/`sameAs` (việc 5 của đơn). Chạm quyền Ông (Điều VIII).
6. KHÔNG làm 3 việc sameAs ngược (2, 3, 4): đề nghị sửa luật sinh đơn ở ô nhà máy.
7. Gửi báo IndexNow (45 URL) và ghi `market` vào HO-KHAU: việc ô nhà máy, chạm quyền Ông (gửi ra dịch vụ ngoài; ghi HO-KHAU).
8. Deploy bản vòng 10/11 rồi đo lại: chạm quyền Ông ("Deploy đi"); skill này không tự deploy.
9. Cổng bố cục: chụp vân tay (`van-tay-bo-cuc --ghi`) ở ĐẦU B4, sau khi Ông duyệt phạm vi, trước khi sửa title/mô tả (chữ dài hơn có thể đẩy bố cục). Phải xác minh server theo B0c / Cổng B-1 trước (nhớ: primary directory của ô phải là `Web/vnfarmstay-vn`, đã đúng).

## 7. Câu hỏi cho Ông (hỏi gộp một lần)

1. Thị trường của vnfarmstay.vn là VN, QT hay ca-hai? (Hộ khẩu không khai `market`; không đoán từ đuôi .vn.) Nếu VN hoặc ca-hai: tiếp skill này; nếu QT: chuyển `/seo-quoc-te`.
2. Có Google Business Profile hoặc địa chỉ pháp lý / email / số điện thoại nào của vnfarmstay (pháp nhân, không phải của farm) được công bố không? (Hiện `SITE_CONTACT` rỗng, Local báo KHÔNG-DIA-DIEM.)
3. Kênh chính thức của vnfarmstay (YouTube, Facebook, TikTok) đã có chưa? (`SITE_SAME_AS` rỗng vì Facebook/Instagram `farmstayvn` là của thương hiệu khác.)
4. Điều VIII: giữ hay gỡ hai trang cá nhân `/ve-tac-gia` và `/nguoi-kien-tao/pham-thanh-tung`? Nếu giữ, có đồng ý thêm `@id` và `sameAs` đủ cho Person (Facebook, nhahoachdinh.vn, phamthanhtung.com.vn) không?
5. Có đồng ý đúng 1 liên kết `<main>` sang dulichtratap.vn không, và đặt ở trang nào?
6. Có cho phép ô nhà máy gửi IndexNow (45 URL) và sửa luật `ke-don-seo-mang` để thôi sinh đơn "sameAs ngược"?
7. Có muốn bổ sung nguồn thẩm quyền VN (chính phủ, quy hoạch, thống kê) vào các trang vùng không, và nguồn nào Ông tin (Điều IV)?

## 8. Việc bị chặn

- Điều VIII: Person cá nhân (mục 5/việc 5, câu hỏi 4).
- Điều IV và II: không thêm "danh bạ", số liệu, nguồn VN khi chưa có hồ sơ farmstay thật / chưa có nguồn Ông chọn.
- HP.5 và luật liên kết nội hệ: liên kết hệ sinh thái chỉ trong `<main>`, 1 trang, anchor đa dạng.
- HP.6 và luật `sameAs`: cấm "sameAs ngược" cho web anh em.
- Quyền Ông: deploy, IndexNow gửi thật, ghi HO-KHAU, ghi ENTITY-GRAPH, câu chữ pháp lý.
- Tiền đề: vendor lệch gốc (kết quả có thể lệch).

SKILL KẾ: /dong-bo-doi-web vnfarmstay.vn rồi quay lại `/seo-toan-dien` B4 sau khi Ông duyệt B3.
