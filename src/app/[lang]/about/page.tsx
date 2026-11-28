/** Bản ngoại của /ve-chung-toi: dùng lại chính trang gốc, chữ tra bảng dịch (skill /da-ngon-ngu). */
import * as Goc from "@/app/(vi)/ve-chung-toi/page";
import { dungTrangNgoai } from "@/lib/trang-ngoai";

const { Trang, generateMetadata: gm } = dungTrangNgoai(Goc, "/ve-chung-toi");
export const generateMetadata = gm;
export default Trang;
