/**
 * Dynamic OG image generator — /api/og?title=...&subtitle=...
 * Dùng @vercel/og (Next.js ImageResponse) để tạo ảnh 1200×630px.
 * Hiển thị logo + tiêu đề + nền gradient xanh rừng (bộ nhận diện 30/11/2026) của vnfarmstay.vn.
 */
import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

/** Trần độ dài — chặn kẻ lạ truyền chữ hàng vạn ký tự để đốt tài nguyên dựng ảnh (Trụ 0, việc 0.2) */
const MAX_TITLE = 120;
const MAX_SUBTITLE = 200;

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title = (searchParams.get("title") ?? "vnfarmstay.vn").slice(
    0,
    MAX_TITLE
  );
  const subtitle = (
    searchParams.get("subtitle") ?? "Trải nghiệm nông nghiệp đích thực Việt Nam"
  ).slice(0, MAX_SUBTITLE);

  return new ImageResponse(
    <div
      style={{
        width: 1200,
        height: 630,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "flex-end",
        padding: "64px 72px",
        background:
          "linear-gradient(135deg, #143018 0%, #1c4122 60%, #2e6d37 100%)",
        fontFamily: "serif",
      }}
    >
      {/* Decorative top bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: "#b1cb08",
        }}
      />

      {/* Logo */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 72,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        {/* ⚠️ "vnfarmstay" chứ không phải "Farmstay" (sửa 19/08/2026). Chân trang đã
            được sửa cùng ngày, nhưng máy sinh ảnh mạng xã hội bị bỏ sót — nên MỌI
            lần chia sẻ trang lên mạng đều phát ra tên thương hiệu sai. Chỉ lộ ra khi
            mở tấm ảnh sinh ra mà NHÌN, đọc mã không thấy. */}
        <span style={{ color: "#f7f3ec", fontSize: 22, fontWeight: 700 }}>
          vnfarmstay
        </span>
        <span style={{ color: "#e8c96a", fontSize: 22, fontWeight: 700 }}>
          .vn
        </span>
      </div>

      {/* Decorative leaf */}
      <div
        style={{
          position: "absolute",
          right: 72,
          top: "50%",
          fontSize: 160,
          opacity: 0.06,
          transform: "translateY(-50%)",
        }}
      >
        X
      </div>

      {/* Title */}
      <div
        style={{
          fontSize: title.length > 60 ? 38 : 48,
          fontWeight: 700,
          color: "#f7f3ec",
          lineHeight: 1.25,
          marginBottom: 20,
          maxWidth: 900,
        }}
      >
        {title}
      </div>

      {/* Subtitle */}
      <div
        style={{
          fontSize: 22,
          color: "#d9e6cf",
          lineHeight: 1.5,
          maxWidth: 760,
        }}
      >
        {subtitle}
      </div>

      {/* Bottom divider */}
      <div
        style={{
          position: "absolute",
          bottom: 48,
          right: 72,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span style={{ color: "#e8c96a", fontSize: 14 }}>vnfarmstay.vn</span>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    }
  );
}
