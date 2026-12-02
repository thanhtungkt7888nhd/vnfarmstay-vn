/** Khối "Hoạch định thử" dẫn về hoachdinh.vn — chỉ hiện ở trang chủ tiếng Việt. */
import { MA_GOC } from "@/lib/ngon-ngu";
import { thuTiengHienTai } from "@/lib/khung-may-chu";

const LINK =
  "https://hoachdinh.vn/?utm_source=vnfarmstay&utm_medium=referral&utm_campaign=kho-90-ngay&utm_content=WEB-VNF-KHOI";

export function KhoiHoachDinhThu() {
  if (thuTiengHienTai() !== MA_GOC) return null;

  return (
    <section
      aria-labelledby="hoach-dinh-thu-heading"
      style={{
        background: "var(--bg-deep)",
        padding: "72px 24px",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          background: "var(--bg-card)",
          border: "1px solid var(--gold-border)",
          borderRadius: "var(--radius-lg)",
          padding: "clamp(28px, 5vw, 48px)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          <h2
            id="hoach-dinh-thu-heading"
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              fontWeight: 700,
              lineHeight: 1.3,
              color: "var(--text-primary)",
              marginBottom: 12,
            }}
          >
            Hoạch định thử khu đất của bạn
          </h2>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.85, maxWidth: 620, margin: 0, textAlign: "left" }}>
            Phần mềm Hoạch Định của Nhà Hoạch Định Phạm Thanh Tùng phân tích khu đất farmstay theo vùng
            miền. Báo cáo lần đầu miễn phí.
          </p>
        </div>
        <a
          href={LINK}
          target="_blank"
          rel="noopener"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 48,
            padding: "13px 28px",
            borderRadius: "var(--radius-sm)",
            background: "var(--cta)",
            color: "var(--cta-on)",
            fontWeight: 700,
            fontSize: "1rem",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          Bắt đầu miễn phí
        </a>
      </div>
    </section>
  );
}
