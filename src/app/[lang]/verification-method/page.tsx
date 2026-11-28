/** Bản ngoại của /phuong-phap-xac-minh: dùng lại chính trang gốc, chữ tra bảng dịch (skill /da-ngon-ngu). */
import * as Goc from "@/app/(vi)/phuong-phap-xac-minh/page";
import { dungTrangNgoai } from "@/lib/trang-ngoai";

const { Trang, generateMetadata: gm } = dungTrangNgoai(
  Goc,
  "/phuong-phap-xac-minh"
);
export const generateMetadata = gm;
export default Trang;
