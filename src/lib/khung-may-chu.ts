/**
 * Móc cho thành phần chạy ở máy chủ: thứ tiếng nằm trong bộ nhớ theo từng lượt dựng trang (React cache),
 * KHÔNG đọc headers() — đọc headers() biến mọi trang thành dựng động: trang tiếng Việt mất bản dựng sẵn và địa chỉ
 * không tồn tại trả 200/500 thay vì 404. Bố cục/trang tiếng ngoại gọi `datThuTieng(lang)` trước khi dựng con;
 * nơi nào không gọi thì là tiếng Việt (bản gốc).
 */
import { cache } from "react";
import { MA_GOC } from "@/lib/ngon-ngu";
import { taoKhung } from "@/lib/khung-dich";
import { BANG_DICH } from "@/i18n/dich";

const kho = cache(() => ({ ma: MA_GOC }));

export function datThuTieng(ma: string) {
  kho().ma = ma;
}

/** Mã thứ tiếng của lượt dựng trang hiện tại (mặc định là tiếng gốc). */
export function thuTiengHienTai() {
  return kho().ma;
}

/** Chỉ dùng ở máy chủ: có đủ bảng mọi thứ tiếng. */
export function khungCho(ma: string) {
  return taoKhung(ma, BANG_DICH[ma]);
}

export async function khungMayChu() {
  return khungCho(kho().ma);
}
