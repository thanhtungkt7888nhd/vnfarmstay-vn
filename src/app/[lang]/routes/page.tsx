/** Bản ngoại của /tuyen: dùng lại chính trang gốc, chữ tra bảng dịch (skill /da-ngon-ngu). */
import * as Goc from "@/app/(vi)/tuyen/page";
import { dungTrangNgoai } from "@/lib/trang-ngoai";

const { Trang, generateMetadata: gm } = dungTrangNgoai(Goc, "/tuyen");
export const generateMetadata = gm;
export default Trang;
