import Image from "next/image";
import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

import { khungMayChu } from "@/lib/khung-may-chu";
const footerLinks = {
  "Khám phá": [
    { href: "/", label: "Trang chủ farmstay" },
    { href: "/tour-farmstay", label: "Bản đồ vùng farmstay" },
    { href: "/trai-nghiem", label: "Trải nghiệm nhà nông" },
    { href: "/mua", label: "Lịch mùa — tháng nào đi đâu" },
    { href: "/tuyen", label: "Tuyến hành trình" },
    { href: "/farmstay-la-gi", label: "Farmstay là gì?" },
    { href: "/blog", label: "Câu chuyện & Blog" },
    { href: "/cong-dong", label: "Cộng đồng" },
  ],
  "Chủ farmstay": [
    { href: "/chu-farmstay", label: "Dành cho chủ farmstay" },
    { href: "/dang-farmstay", label: "Giới thiệu farmstay" },
    // Thêm 19/08/2026: phép kiểm chống mồ côi bắt được /phap-ly nằm trong sitemap
    // mà KHÔNG trang nào trỏ tới — người dùng chỉ tới được bằng cách gõ tay URL.
    { href: "/phap-ly", label: "Thư viện pháp lý" },
  ],
  "Về chúng tôi": [
    { href: "/ve-chung-toi", label: `Về ${SITE_NAME}` },
    { href: "/ve-chung-toi#su-menh", label: "Sứ mệnh" },
    { href: "/chinh-sach-bien-tap", label: "Chính sách biên tập" },
    { href: "/nguoi-kien-tao", label: "Người kiến tạo" },
    { href: "/phuong-phap-xac-minh", label: "Phương pháp xác minh" },
    { href: "/lien-he", label: "Liên hệ" },
  ],
  /**
   * ⛔ CỘT "HỆ SINH THÁI" ĐÃ GỠ 24/08/2026 — CẤM DỰNG LẠI Ở ĐÂY.
   *
   * Cột cũ rải liên kết sang 3 web anh em (nhahoachdinh.vn · hoachdinhmastery.vn ·
   * xuyenvietfarmstay.vn) ở chân trang, tức là trên **cả 39 trang**. Đó đúng là
   * **điều cấm tuyệt đối số 5** của Master Prompt: *"Cấm liên kết chân trang toàn
   * site giữa sáu web"* — vì liên kết chéo toàn site, hai chiều, giữa các web cùng
   * một chủ là dạng mạng liên kết thao túng điển hình, và hình phạt rơi vào **cả
   * sáu web**, không riêng web này.
   *
   * Bắt được bằng `scripts/kiem-hien-phap.mjs` (phép HP.5), không phải bằng mắt.
   *
   * Hệ sinh thái vẫn được giới thiệu — nhưng **theo ngữ cảnh**, ở `/lien-he`, nơi
   * mỗi web đi kèm một câu nói rõ vai trò của nó. Đó là "liên kết trong câu chữ có
   * lý do nối" mà Master Prompt cho phép. Danh sách `ECOSYSTEM` vẫn sống ở
   * `src/lib/site.ts` và vẫn được trang ấy dùng.
   */
};

/**
 * Biểu tượng mạng xã hội.
 *
 * ⚠️ 19/08/2026 — KHÔNG được render khi chưa có tài khoản THẬT. Trước ngày này,
 * bốn biểu tượng dưới đây trỏ vào `href="#"`: người dùng bấm thì trang nhảy về đầu,
 * và máy tìm kiếm đọc được bốn liên kết chết trên MỌI trang của site.
 *
 * Cách bật lại: Ông xác nhận URL thật → điền vào `SITE_SAME_AS` trong `src/lib/site.ts`
 * (nơi ấy đồng thời cấp `sameAs` cho schema Organization) rồi render danh sách đó ở đây.
 * CẤM điền trang của thương hiệu khác — 08/08/2026 đã một lần khai nhầm
 * facebook.com/farmstayvn và instagram.com/farmstayvn.
 */
/* (Danh sách biểu tượng đã gỡ hẳn — xem ghi chú ngay trên.) */

export async function Footer() {
  const { d, dv, duong } = await khungMayChu();
  return (
    <footer
      role="contentinfo"
      style={{
        background: "var(--bg-main)",
        borderTop: "3px solid var(--gold-border)",
      }}
      className="mt-16"
    >
      {/* Dải CTA — Bạn có farmstay? */}
      <div
        style={{
          background: "var(--bg-card)",
          borderBottom: "1px solid var(--border)",
          padding: "28px 24px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "1rem",
            color: "var(--text-muted)",
            marginBottom: 12,
          }}
        >
          {d("Bạn có farmstay muốn chia sẻ với cộng\u00a0đồng?")}
        </p>
        <Link href={duong("/dang-farmstay")} className="nav-ghost">
          {d("Giới thiệu farmstay →")}
        </Link>
      </div>

      <div className="px-6 pt-12 pb-6">
        <div className="mx-auto mb-10 grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-5">
          {/* Brand */}
          <div>
            <Link
              href={duong("/")}
              aria-label={d("vnfarmstay.vn — Trang chủ")}
              className="logo-link"
              style={{ marginRight: 0 }}
            >
              <Image
                src="/logo-x.png"
                alt=""
                aria-hidden
                width={40}
                height={40}
                style={{ height: 40, width: 40, objectFit: "contain" }}
              />
              <span
                style={{
                  fontFamily:
                    "var(--font-display), 'Be Vietnam Pro', system-ui, sans-serif",
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  color: "var(--gold)",
                  marginLeft: 10,
                }}
              >
                vnfarmstay.vn
              </span>
            </Link>
            <p
              className="mt-3 text-sm"
              style={{ color: "var(--text-dim)", lineHeight: 1.7 }}
            >
              {dv(SITE_TAGLINE)}.{" "}
              {d(
                "Nơi du khách khám phá điểm đến nông nghiệp đích thực, còn các farmstay được chuẩn hoá hồ sơ, kể câu chuyện vùng đất và kết nối theo tuyến hành trình. Không phải sàn đặt phòng — khách liên hệ trực tiếp với farmstay."
              )}
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              {/* h2 chứ không phải h4 (sửa 19/08/2026): đo trên trình duyệt thật
                  thấy thứ bậc tiêu đề nhảy h2 → h4 ở mọi trang, vì thân trang dừng
                  ở h2 rồi chân trang nhảy thẳng xuống h4. Trình đọc màn hình dùng
                  thứ bậc này để dựng mục lục trang — nhảy cấp là mất một tầng. */}
              <h2
                className="mb-4 text-sm font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {dv(title)}
              </h2>
              <ul className="space-y-0">
                {links.map((link) => {
                  const isExternal = link.href.startsWith("http");
                  return (
                    <li key={link.href}>
                      <Link
                        href={duong(link.href)}
                        className="footer-link text-sm"
                        {...(isExternal
                          ? {
                              target: "_blank",
                              rel: "noopener noreferrer",
                            }
                          : {})}
                      >
                        {d(link.label)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {/* Dải thương hiệu cuối trang — xanh rừng #1c4122 (khuôn xuyenvietfarmstay.vn) */}
      <div className="nen-rung" style={{ background: "#1c4122" }}>
        <div
          className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-[0.8125rem] md:flex-row"
          style={{ color: "rgba(240,235,224,0.8)" }}
        >
          <p>
            {d("© 2026 vnfarmstay.vn. Nền tảng du lịch nông nghiệp Việt Nam.")}
          </p>
          <div className="flex gap-4">
            <Link
              href={duong("/chinh-sach-bao-mat")}
              className="footer-bar-link"
            >
              {d("Chính sách bảo mật")}
            </Link>
            <Link href={duong("/dieu-khoan")} className="footer-bar-link">
              {d("Điều khoản sử dụng")}
            </Link>
            <Link href={duong("/sitemap.xml")} className="footer-bar-link">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
