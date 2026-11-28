/** Bản ngoại của /chu-farmstay: dùng lại chính trang gốc, chữ tra bảng dịch (skill /da-ngon-ngu). */
import * as Goc from "@/app/(vi)/chu-farmstay/page";
import { dungTrangNgoai } from "@/lib/trang-ngoai";

const { Trang, generateMetadata: gm } = dungTrangNgoai(Goc, "/chu-farmstay");
export const generateMetadata = gm;
export default Trang;
