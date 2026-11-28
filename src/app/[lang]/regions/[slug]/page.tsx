/** Bản ngoại của /vung/[slug]: dùng lại chính trang gốc, chữ tra bảng dịch (skill /da-ngon-ngu). */
import * as Goc from "@/app/(vi)/vung/[slug]/page";
import { dungTrangNgoai } from "@/lib/trang-ngoai";
export { generateStaticParams } from "@/app/(vi)/vung/[slug]/page";
export const dynamicParams = false;

const { Trang, generateMetadata: gm } = dungTrangNgoai(Goc, "/vung/[slug]");
export const generateMetadata = gm;
export default Trang;
