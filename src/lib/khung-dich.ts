/**
 * Dịch khung chung theo câu gốc tiếng Việt (skill /da-ngon-ngu): d("Liên hệ") → "Contact" ở trang tiếng Anh.
 * Bảng ở src/i18n/dich/<mã>.json do máy dịch sinh; câu chưa có thì giữ nguyên chữ gốc. duong() đổi link nội bộ sang
 * trang đối ứng nếu đã dịch, chưa dịch thì giữ trang gốc.
 * Tệp này KHÔNG import bảng dịch: máy chủ truyền bảng qua khung-may-chu.ts, trình duyệt nhận bảng của đúng thứ tiếng
 * đang xem qua BangDich.tsx, nên gói trình duyệt không phải tải cả các bảng của thứ tiếng khác.
 */
import { createElement, type ReactNode } from "react";
import { MA_GOC, duongDanCua } from "@/lib/ngon-ngu";

export type BangDich = Record<string, string>;

const gon = (s: string) => s.replace(/\s+/g, " ").trim();
const VIET = /[ạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹơưđă]/i;

export function taoKhung(ma: string, bangNgoai?: BangDich) {
  const bang: BangDich | undefined = ma === MA_GOC ? undefined : bangNgoai;
  /** Dịch nguyên câu; giá trị không phải chữ (số, phần tử) trả nguyên. */
  const d = <T>(s: T): T =>
    bang && typeof s === "string" ? ((bang[gon(s)] ?? s) as T) : s;
  /** Chữ lấy từ dữ liệu (tiêu đề bài, trích): có bản dịch thì dịch; không có mà là tiếng Việt thì giữ nguyên nhưng gắn
   *  lang="vi" — bài viết không dịch theo luật skill, đánh dấu để trình đọc màn hình và Google biết đó là tiếng Việt. */
  const dv = (s: unknown): ReactNode => {
    if (!bang || typeof s !== "string") return s as ReactNode;
    const t = bang[gon(s)];
    return t ?? (VIET.test(s) ? createElement("span", { lang: "vi" }, s) : s);
  };
  /** Dịch chuỗi ghép (vd "Về chúng tôi – Tên web"): thay từng câu gốc có trong bảng, câu dài trước.
   *  Chỉ thay khi khoá đứng riêng (hai bên không dính chữ cái): khoá ngắn "Tin" từng phá "Tinh hoa" thành "Newsh hoa".
   *  Dựng RegExp từ chuỗi để tsc với target ES2017 không chặn cờ u / lookbehind. */
  const dichChuoi = (s: string) => {
    if (!bang) return s;
    if (bang[gon(s)]) return bang[gon(s)];
    return Object.keys(bang)
      .sort((a, b) => b.length - a.length)
      .reduce((kq, k) => {
        if (!kq.includes(k)) return kq;
        const re = new RegExp(
          `(?<![\\p{L}\\p{M}])${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{M}])`,
          "gu"
        );
        return kq.replace(re, () => bang[k]);
      }, s);
  };
  const duong = (href: string) => {
    if (ma === MA_GOC || !href.startsWith("/")) return href;
    const [duongDan, neo] = href.split("#");
    const dich = duongDanCua(duongDan || "/", ma);
    return dich ? (neo ? `${dich}#${neo}` : dich) : href;
  };
  return { d, dv, dichChuoi, duong, ma };
}
