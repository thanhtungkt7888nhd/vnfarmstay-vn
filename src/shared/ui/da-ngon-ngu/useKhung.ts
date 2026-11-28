/** Móc cho thành phần chạy ở trình duyệt: lấy d()/duong() theo thứ tiếng của đường dẫn đang xem (skill /da-ngon-ngu). */
import { usePathname } from "next/navigation";
import { tachDuongDan } from "@/lib/ngon-ngu";
import { taoKhung } from "@/lib/khung-dich";
import { useBangDich } from "./BangDich";

export function useKhung() {
  const ma = tachDuongDan(usePathname() || "/").ma;
  const nguCanh = useBangDich();
  // Bảng chỉ dùng khi khớp thứ tiếng của đường dẫn; lệch (điều hướng phía trình duyệt) thì giữ chữ gốc
  return taoKhung(ma, nguCanh.ma === ma ? nguCanh.bang : undefined);
}
