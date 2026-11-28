/**
 * Component render JSON-LD an toàn — Lệnh 17-MEGA.
 * Nhận bất kỳ schema object và render thành <script type="application/ld+json">.
 * Trang bản ngoại (skill /da-ngon-ngu) dùng lại schema của trang gốc: `inLanguage` và địa chỉ
 * trang được đổi sang đúng thứ tiếng của lượt dựng hiện tại.
 */
import { SITE_URL } from "@/lib/site";
import { MA_GOC, duongDanCua } from "@/lib/ngon-ngu";
import { thuTiengHienTai } from "@/lib/khung-may-chu";
import { BANG_DICH } from "@/i18n/dich";

interface JsonLdProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  schema: any | any[];
}

const KIEU_TRANG = new Set([
  "WebPage",
  "AboutPage",
  "ContactPage",
  "CollectionPage",
]);

/** Trường chữ hiển thị được dịch khi KHỚP NGUYÊN VĂN một câu trong bảng dịch; không khớp thì giữ nguyên. */
const TRUONG_CHU = new Set(["name", "description", "text", "headline"]);

function chuyenNgonNgu(node: unknown, ma: string): unknown {
  if (Array.isArray(node)) return node.map((x) => chuyenNgonNgu(x, ma));
  if (!node || typeof node !== "object") return node;
  const bang = BANG_DICH[ma] ?? {};
  const kq: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
    kq[k] =
      TRUONG_CHU.has(k) && typeof v === "string"
        ? (bang[v.replace(/\s+/g, " ").trim()] ?? v)
        : chuyenNgonNgu(v, ma);
  }
  if (kq.inLanguage === "vi-VN") kq.inLanguage = ma;
  const kieu = kq["@type"];
  if (
    typeof kieu === "string" &&
    KIEU_TRANG.has(kieu) &&
    typeof kq.url === "string" &&
    kq.url.startsWith(SITE_URL)
  ) {
    const duong = kq.url.slice(SITE_URL.length) || "/";
    const ban = duongDanCua(duong, ma);
    if (ban) {
      kq.url = `${SITE_URL}${ban}`;
      if (typeof kq["@id"] === "string")
        kq["@id"] = `${SITE_URL}${ban}#webpage`;
    }
  }
  return kq;
}

/** Server component — inject JSON-LD vào <head> hoặc cuối <body> */
export function JsonLd({ schema }: JsonLdProps) {
  const ma = thuTiengHienTai();
  const noiDung = ma === MA_GOC ? schema : chuyenNgonNgu(schema, ma);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(noiDung) }}
    />
  );
}
