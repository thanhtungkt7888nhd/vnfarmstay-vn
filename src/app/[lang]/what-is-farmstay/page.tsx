/** Bản ngoại của /farmstay-la-gi: dùng lại chính trang gốc, chữ tra bảng dịch (skill /da-ngon-ngu). */
import * as Goc from "@/app/(vi)/farmstay-la-gi/page";
import { dungTrangNgoai } from "@/lib/trang-ngoai";

const { Trang, generateMetadata: gm } = dungTrangNgoai(Goc, "/farmstay-la-gi");
export const generateMetadata = gm;
export default Trang;
