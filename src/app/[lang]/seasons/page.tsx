/** Bản ngoại của /mua: dùng lại chính trang gốc, chữ tra bảng dịch (skill /da-ngon-ngu). */
import * as Goc from "@/app/(vi)/mua/page";
import { dungTrangNgoai } from "@/lib/trang-ngoai";

const { Trang, generateMetadata: gm } = dungTrangNgoai(Goc, "/mua");
export const generateMetadata = gm;
export default Trang;
