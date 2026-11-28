/**
 * 404 toàn cục: hai bố cục gốc (tiếng Việt, tiếng ngoại) không có layout chung nên địa chỉ không khớp tuyến nào dựng ở đây.
 * Cần `experimental.globalNotFound` trong next.config. Dựng lại đúng khung gốc để giữ phông, menu, chân trang. Skill /da-ngon-ngu.
 */
import "./globals.css";
import type { Metadata } from "next";
import NotFound, { metadata as metadataKhongThay } from "@/app/(vi)/not-found";
import { ThanTrang } from "@/components/layout/ThanTrang";
import { MA_GOC } from "@/lib/ngon-ngu";

export const metadata: Metadata = metadataKhongThay;

export default function GlobalNotFound() {
  return (
    <ThanTrang ma={MA_GOC}>
      <NotFound />
    </ThanTrang>
  );
}
