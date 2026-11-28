/** Bản ngoại của /trai-nghiem: dùng lại chính trang gốc, chữ tra bảng dịch (skill /da-ngon-ngu). */
import * as Goc from "@/app/(vi)/trai-nghiem/page";
import { dungTrangNgoai } from "@/lib/trang-ngoai";

const { Trang, generateMetadata: gm } = dungTrangNgoai(Goc, "/trai-nghiem");
export const generateMetadata = gm;
export default Trang;
