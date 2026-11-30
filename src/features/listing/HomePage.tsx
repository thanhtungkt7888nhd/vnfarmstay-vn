"use client";

import { useState, useMemo } from "react";
import { TRAI_NGHIEM } from "@/features/kham-pha/data";
import { VUNG } from "@/features/vung/data";
import type { Farmstay } from "@/shared/types/farmstay";
import { FarmstayCard } from "./FarmstayCard";
import { SITE_BOUNDARY } from "@/lib/site";

import { useKhung } from "@/shared/ui/da-ngon-ngu/useKhung";
/**
 * Lọc theo TRẢI NGHIỆM — sinh từ 6 trải nghiệm CÓ THẬT.
 *
 * ⚠️ Thay bộ thẻ cũ 24/08/2026 (Trụ A). Bộ cũ có 11 thẻ ("Miền núi", "Ven biển",
 * "Dược liệu", "Cắm trại"…) mà KHÔNG thẻ nào tồn tại trong dữ liệu — chỉ mỗi thẻ
 * "Mới mở" đấu được dây, và nó lọc theo `badges` vốn đã bị bỏ. Tức là 10/11 thẻ
 * bấm vào không đổi gì: nút trang trí. Sinh từ kho thật thì thẻ nào cũng lọc thật,
 * và thêm trải nghiệm mới vào kho là thẻ tự có.
 */
const THE_TRAI_NGHIEM = [
  { label: "Tất cả", value: "all" },
  ...TRAI_NGHIEM.map((t) => ({ label: t.ten, value: t.slug })),
];

/** Lọc theo 9 VÙNG trải nghiệm nông nghiệp — hệ phân vùng DUY NHẤT của web */
const THE_VUNG = [
  { label: "Toàn quốc", value: "all" },
  ...VUNG.map((v) => ({ label: v.ten, value: v.slug })),
];

interface Props {
  farmstays: Farmstay[];
  initialQuery?: string;
  /**
   * Các khối nội dung dựng sẵn ở phía máy chủ (khám phá theo vùng, mùa vụ…).
   * Truyền xuống dưới dạng nội dung con thay vì import thẳng vào tệp này: đây là
   * client component, import thẳng sẽ đóng gói lại toàn bộ chữ vào tệp JavaScript.
   */
  khoiMayChu?: React.ReactNode;
}

export function HomePage({ farmstays, initialQuery = "", khoiMayChu }: Props) {
  const { d: dk, dv, duong } = useKhung();
  /**
   * Chưa có farmstay THẬT nào ⇒ ẩn toàn bộ bộ máy tìm/lọc/danh sách.
   * Ông ra lệnh 08/08/2026: khung rỗng có tiêu đề còn tệ hơn không có khung.
   * Máy lọc vẫn nằm nguyên trong mã, tự sống lại khi `FARMSTAYS` có dữ liệu thật.
   */
  const hasFarmstays = farmstays.length > 0;
  const [activeChip, setActiveChip] = useState("all");
  const [region, setRegion] = useState("all");
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return farmstays.filter((f) => {
      if (region !== "all" && f.vungSlug !== region) return false;
      if (activeChip !== "all" && !f.traiNghiemSlugs.includes(activeChip))
        return false;
      if (q) {
        const hay =
          `${f.ten} ${f.diaChi} ${f.tinh} ${(f.the ?? []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [farmstays, region, activeChip, query]);

  return (
    /* `id="main"` là đích của liên kết bỏ qua "Chuyển đến nội dung chính" ở / và /tim-kiem,
       và là landmark <main> duy nhất của trang — phải luôn tồn tại kể cả khi chưa có farmstay. */
    <main id="main">
      {/* Hero */}
      {/* plasma-bg = I6 Bong Bóng Huyền Ảo · motif-x = hoa văn X Nút Gold —
          DNA chốt 20260807: cả hai áp cho section nền dark, chồng layer
          (blob z-0, hoa văn nền, nội dung z-1). Trước 08/08 hai lớp này chỉ
          nằm trong globals.css mà chưa gắn vào thẻ nào. */}
      <section
        aria-label={dk("Hero trang chủ")}
        className="plasma-bg motif-x fx-gold-dust nen-rung"
        style={{
          background:
            "linear-gradient(160deg,#143018 0%,#1c4122 50%,#143018 100%)",
          padding: "80px 24px 180px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* shine = I5 Metallic Shine — DNA: áp cho MỌI headline cùng vai trò.
            reveal = nhịp Bộ IV trầm sang, phần tử nổi lên có chủ đích. */}
        <h1
          className="shine reveal"
          style={{
            fontFamily: "var(--font-display), serif",
            fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            lineHeight: 1.2,
            marginBottom: 20,
            maxWidth: 700,
            margin: "0 auto 20px",
          }}
        >
          {/* nbsp giữ từ ghép không bị bẻ đôi ở khổ hẹp (cổng S-1) */}
          {dk("Farmstay Việt\u00a0Nam, cùng lớn trong một")}{" "}
          <em className="fx-gradient-text-gold" style={{ fontStyle: "italic" }}>
            {dk("hệ sinh\u00a0thái")}
          </em>
        </h1>
        {/* Đoạn này phải nói RÕ NGHĨA, không chỉ giàu cảm xúc: người đọc và máy
            tìm kiếm cần biết ngay trang này là gì, phục vụ ai, và không phải gì. */}
        <p
          style={{
            fontSize: "1.05rem",
            color: "var(--text-muted)",
            maxWidth: 640,
            margin: "0 auto 16px",
            lineHeight: 1.75,
          }}
        >
          <strong style={{ color: "var(--text-primary)" }}>
            {dk(
              "vnfarmstay.vn là hạ tầng chung của cộng đồng Farmstay Việt Nam"
            )}
          </strong>{" "}
          —{" "}
          {dk(
            "nơi du khách khám phá điểm đến nông nghiệp đích thực, còn các farmstay được chuẩn hoá hồ sơ, kể câu chuyện vùng đất và kết nối theo những hành trình có ý nghĩa."
          )}
        </p>
        <p
          style={{
            fontSize: "1rem",
            color: "var(--text-dim)",
            maxWidth: 640,
            margin: "0 auto 32px",
            lineHeight: 1.75,
          }}
        >
          {dk(
            "Đây không phải sàn đặt phòng: chúng ta không bán tour, không thu hoa hồng và không giữ tiền của ai. Khách liên hệ và đặt trực tiếp với farmstay mình chọn."
          )}
        </p>

        {/* Hai cửa vào chính — du khách và chủ farmstay. Trước 19/08/2026 trang chủ
            chỉ có MỘT nút, và nút ấy chỉ hiện khi danh bạ rỗng. */}
        <div
          style={{
            display: "flex",
            gap: 14,
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: 36,
          }}
        >
          <a
            href={duong("/tour-farmstay")}
            className="fx-gradient-btn fx-glow"
            style={{
              display: "inline-block",
              padding: "13px 28px",
              borderRadius: 24,
              background: "var(--gold)",
              color: "var(--bg-deep)",
              fontWeight: 700,
              fontSize: "0.9rem",
              textDecoration: "none",
              transition: "var(--transition)",
            }}
          >
            {dk("Khám phá farmstay theo vùng →")}
          </a>
          <a
            href={duong("/chu-farmstay")}
            data-su-kien="join_ecosystem_cta_click"
            data-sk-tu="trang-chu-hero"
            style={{
              display: "inline-block",
              padding: "13px 28px",
              borderRadius: 24,
              border: "1px solid var(--gold-border)",
              color: "var(--gold)",
              fontWeight: 600,
              fontSize: "0.9rem",
              textDecoration: "none",
              transition: "var(--transition)",
            }}
          >
            {dk("Gia nhập hệ sinh thái")}
          </a>
        </div>

        {/* Hero search — chỉ hiện khi có farmstay để tìm */}
        {hasFarmstays && (
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              const input =
                (e.currentTarget.elements.namedItem("q") as HTMLInputElement)
                  ?.value ?? "";
              setQuery(input);
              if (typeof window !== "undefined") {
                const url = new URL(window.location.href);
                url.searchParams.set("q", input);
                window.history.replaceState(null, "", url.toString());
              }
              const el = document.getElementById("main-listing");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              display: "flex",
              maxWidth: 520,
              margin: "0 auto 40px",
              borderRadius: 30,
              overflow: "hidden",
              border: "1px solid var(--gold-border)",
              background: "rgba(255,255,255,0.05)",
            }}
          >
            <label htmlFor="searchInput" className="sr-only">
              {dk("Tìm kiếm farmstay")}
            </label>
            <input
              id="searchInput"
              name="q"
              type="search"
              defaultValue={initialQuery}
              placeholder={dk("Tìm farmstay, vùng đất, trải nghiệm…")}
              autoComplete="off"
              style={{
                flex: 1,
                padding: "14px 20px",
                background: "transparent",
                border: "none",
                outline: "none",
                color: "var(--text-primary)",
                fontSize: "0.95rem",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "14px 28px",
                background: "var(--gold)",
                color: "var(--bg-deep)",
                border: "none",
                fontWeight: 700,
                cursor: "pointer",
                fontSize: "0.88rem",
                transition: "var(--transition)",
              }}
            >
              {dk("Tìm ngay")}
            </button>
          </form>
        )}

        {/* Lời mời thay cho bộ số cũ (500+ farmstay · 63 tỉnh · 12K+ lượt đặt · 4.8★
            — Ông xác nhận 08/08/2026 toàn bộ là số tự chế, đã gỡ, KHÔNG thay số khác) */}
        {!hasFarmstays && (
          <div style={{ maxWidth: 580, margin: "0 auto 60px" }}>
            <p
              style={{
                fontSize: "1rem",
                color: "var(--text-muted)",
                lineHeight: 1.75,
              }}
            >
              {dk(
                "Danh bạ farmstay đang được xây dựng. Chúng ta chỉ đăng những farmstay đã đi tới tận nơi — nên trang này còn trống, và sẽ dày lên từng cái một."
              )}
            </p>
          </div>
        )}

        {/* Địa hình 3 lớp — xa-gần, cao-thấp, tốc độ / chiều khác nhau
            width:300% + translateX(-33.333%) = cuộn 1 container-width → tile liền mạch
            Y giống nhau ở X=0 và X=1200 để không giật khi lặp */}
        {/* Gợi ý cuộn (scrollCue) — hero cao 100vh nên người dùng dễ tưởng
            trang chỉ có bấy nhiêu; chấm gold trôi xuống nói "còn nữa ở dưới". */}
        <div
          className="fx-scroll-cue"
          aria-hidden="true"
          style={{ marginTop: 8 }}
        />
        <div className="hero-waves" aria-hidden="true">
          {/* Lớp 1 — xa nhất, đỉnh cao nhất, chậm nhất */}
          <svg
            className="hero-wave hero-wave-1"
            viewBox="0 0 1200 160"
            preserveAspectRatio="none"
          >
            <path
              d="M0,95 C100,45 260,110 420,38 C550,5 670,100 810,28 C940,2 1080,90 1200,95 L1200,160 L0,160 Z"
              fill="rgba(14,36,16,0.45)"
            />
          </svg>
          {/* Lớp 2 — tầng giữa, ngược chiều, đỉnh vừa */}
          <svg
            className="hero-wave hero-wave-2"
            viewBox="0 0 1200 160"
            preserveAspectRatio="none"
          >
            <path
              d="M0,108 C150,72 310,125 470,85 C620,52 770,118 930,78 C1060,52 1150,100 1200,108 L1200,160 L0,160 Z"
              fill="rgba(14,36,16,0.8)"
            />
          </svg>
          {/* Lớp 3 — gần nhất, đỉnh thấp, che đáy hoàn toàn */}
          <svg
            className="hero-wave hero-wave-3"
            viewBox="0 0 1200 160"
            preserveAspectRatio="none"
          >
            <path
              d="M0,128 C180,112 400,138 600,120 C790,105 980,136 1120,122 C1165,116 1188,125 1200,128 L1200,160 L0,160 Z"
              fill="#f7f3ec"
            />
          </svg>
        </div>
      </section>

      {/* ── Câu chuyện thương hiệu — nguồn: vnfarmstay-nen-tang-thuong-hieu-v2.md
          (Ông cấp 08/08/2026). Du khách chạm trang chủ trước tiên, nên lẽ sống phải
          nói ở đây chứ không đợi họ bấm sang /ve-chung-toi. ── */}
      <section
        aria-label={dk("Lẽ sống của vnfarmstay.vn")}
        data-so="01"
        className="fx-curtain-up so-nen"
        style={{
          background: "var(--bg-deep)",
          padding: "84px 24px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <span className="section-kicker">{dk("Vì sao có trang này")}</span>
          <h2
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(1.5rem, 3.2vw, 2.3rem)",
              fontWeight: 700,
              lineHeight: 1.25,
              color: "var(--text-primary)",
              marginBottom: 26,
            }}
          >
            {dk("Một cây đứng riêng thì đổ.")}
            <br />
            <em style={{ color: "var(--gold)" }}>
              {dk("Một khu rừng thì có tên trên bản đồ.")}
            </em>
          </h2>

          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "1rem",
              lineHeight: 1.85,
              maxWidth: 700,
              margin: "0 auto 20px",
            }}
          >
            {dk(
              "Việt Nam có hàng nghìn farmstay, mỗi nơi giữ một thứ mà không resort nào mua được. Giá trị là thật — nhưng gõ tên lên Google thường không có gì cả. Chúng ta không thua vì thiếu giá trị."
            )}{" "}
            <strong style={{ color: "var(--text-primary)" }}>
              {dk("Chúng ta thua vì đứng rời nhau.")}
            </strong>
          </p>

          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "1rem",
              lineHeight: 1.85,
              maxWidth: 700,
              margin: "0 auto 34px",
            }}
          >
            {dk(
              "vnfarmstay.vn không phải sàn đặt phòng, cũng không phải danh bạ. Đây là"
            )}{" "}
            <strong style={{ color: "var(--text-primary)" }}>
              {dk("hạ tầng chung của cộng đồng Farmstay Việt Nam")}
            </strong>{" "}
            —{" "}
            {dk(
              "nơi mỗi thành viên giữ nguyên bản sắc riêng, nhưng cùng liên kết vào một lõi để tín nhiệm và lượt tiếp cận chảy qua lại giữa mọi mắt xích."
            )}
          </p>

          <div
            className="fx-tilt-glow"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--gold-border)",
              borderRadius: "var(--radius-lg)",
              padding: "32px 30px",
              marginBottom: 32,
            }}
          >
            <div
              style={{
                fontSize: "0.8125rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: 14,
              }}
            >
              {dk("Đích đến chung")}
            </div>
            <p
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "clamp(1.05rem, 2.2vw, 1.35rem)",
                fontWeight: 700,
                lineHeight: 1.55,
                color: "var(--text-primary)",
              }}
            >
              {dk("Đưa Việt Nam định vị thành")}{" "}
              <em style={{ color: "var(--gold)" }}>
                {dk("Quốc Gia Du Lịch Nông Nghiệp")}
              </em>{" "}
              {dk(
                "trên bản đồ thế giới — nơi mỗi vùng đất kể câu chuyện riêng qua nông sản, văn hoá và trải nghiệm bản địa."
              )}
            </p>
          </div>

          <a
            href={duong("/ve-chung-toi")}
            style={{
              display: "inline-block",
              padding: "12px 28px",
              borderRadius: 24,
              border: "1px solid var(--gold-border)",
              color: "var(--gold)",
              fontWeight: 600,
              fontSize: "0.95rem",
              textDecoration: "none",
              transition: "var(--transition)",
            }}
          >
            {dk("Đọc trọn câu chuyện của chúng ta →")}
          </a>
        </div>
      </section>

      {dv(khoiMayChu)}

      {/* ── Câu trả lời ngắn: là gì · không phải gì · khách đặt ở đâu ──
          Ba câu hỏi này người đọc luôn hỏi thầm, và máy tìm kiếm cần thấy câu trả
          lời bằng chữ trên trang. Nội dung lấy từ `SITE_BOUNDARY` — cùng một nguồn
          sự thật với schema và meta description, nên không thể lệch nhau. ── */}
      <section
        className="so-nen"
        data-so="06"
        aria-labelledby="ranh-gioi-heading"
        style={{
          background: "var(--bg-main)",
          padding: "72px 24px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <span className="section-kicker">{dk("Nói cho rõ")}</span>
          <h2
            id="ranh-gioi-heading"
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              fontWeight: 700,
              lineHeight: 1.3,
              color: "var(--text-primary)",
              marginBottom: 28,
            }}
          >
            {dk("vnfarmstay.vn là gì, và không phải gì")}
          </h2>
          <dl
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
              gap: 20,
            }}
          >
            {[
              { t: "Đây là", d: SITE_BOUNDARY.la },
              { t: "Đây không phải", d: SITE_BOUNDARY.khongPhai },
              { t: "Khách đặt ở đâu", d: SITE_BOUNDARY.khachDatODau },
            ].map((item) => (
              <div
                key={item.t}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  padding: "24px 22px",
                }}
              >
                <dt
                  style={{
                    fontSize: "0.8125rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                    marginBottom: 12,
                  }}
                >
                  {dv(item.t)}
                </dt>
                <dd
                  style={{
                    margin: 0,
                    color: "var(--text-muted)",
                    fontSize: "0.95rem",
                    lineHeight: 1.75,
                  }}
                >
                  {dv(item.d)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {hasFarmstays && (
        <>
          {/* Filter chips */}
          <div
            role="toolbar"
            aria-label={dk("Lọc farmstay")}
            style={{
              display: "flex",
              gap: 8,
              padding: "16px 24px",
              overflowX: "auto",
              scrollbarWidth: "none",
              background: "var(--bg-deep)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            {THE_TRAI_NGHIEM.map((chip) => (
              <button
                key={chip.value}
                aria-pressed={activeChip === chip.value}
                onClick={() => setActiveChip(chip.value)}
                style={{
                  padding: "8px 18px",
                  minHeight: 44,
                  borderRadius: 20,
                  border: "1px solid",
                  borderColor:
                    activeChip === chip.value ? "var(--gold)" : "var(--border)",
                  background:
                    activeChip === chip.value ? "var(--gold)" : "transparent",
                  color:
                    activeChip === chip.value
                      ? "var(--bg-deep)"
                      : "var(--text-muted)",
                  fontSize: "0.8125rem",
                  fontWeight: activeChip === chip.value ? 700 : 400,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "var(--transition)",
                }}
              >
                {dk(chip.label)}
              </button>
            ))}
          </div>

          {/* Listing */}
          <div
            id="main-listing"
            style={{ maxWidth: "100%", minHeight: "60vh" }}
          >
            {/* Listings */}
            <section
              style={{ padding: "24px", background: "var(--bg-deep)" }}
              aria-label={dk("Danh sách farmstay")}
            >
              {/* Vùng miền lọc nhanh */}
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  marginBottom: 20,
                  flexWrap: "wrap",
                }}
              >
                {THE_VUNG.map((r) => (
                  <button
                    key={r.value}
                    onClick={() => setRegion(r.value)}
                    style={{
                      padding: "6px 14px",
                      minHeight: 44,
                      borderRadius: 20,
                      border: "1px solid",
                      borderColor:
                        region === r.value ? "var(--gold)" : "var(--border)",
                      background:
                        region === r.value ? "var(--gold-dim)" : "transparent",
                      color:
                        region === r.value
                          ? "var(--gold)"
                          : "var(--text-muted)",
                      fontSize: "0.8125rem",
                      fontWeight: region === r.value ? 600 : 400,
                      cursor: "pointer",
                      transition: "var(--transition)",
                    }}
                  >
                    {dk(r.label)}
                  </button>
                ))}
              </div>

              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--text-muted)",
                  marginBottom: 20,
                }}
              >
                {dv(filtered.length)} farmstay
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
                  gap: 20,
                }}
              >
                {filtered.map((f) => (
                  <FarmstayCard key={f.id} farmstay={f} />
                ))}
              </div>

              {filtered.length === 0 && (
                <div
                  style={{
                    textAlign: "center",
                    padding: "60px 0",
                    color: "var(--text-dim)",
                  }}
                >
                  <p>{dk("Không có farmstay phù hợp với bộ lọc hiện tại.")}</p>
                </div>
              )}

              {filtered.length > 0 && (
                <div style={{ textAlign: "center", marginTop: 32 }}>
                  <button
                    style={{
                      padding: "12px 32px",
                      borderRadius: 20,
                      background: "var(--gold-dim)",
                      border: "1px solid var(--gold-border)",
                      color: "var(--gold)",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontSize: "0.88rem",
                      transition: "var(--transition)",
                    }}
                  >
                    {dk("Xem thêm farmstay ↓")}
                  </button>
                </div>
              )}
            </section>
          </div>
        </>
      )}
    </main>
  );
}
