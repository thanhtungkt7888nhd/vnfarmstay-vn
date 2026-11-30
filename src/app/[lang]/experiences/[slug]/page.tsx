/** Bản ngoại của /trai-nghiem/[slug]: dùng lại chính trang gốc, chữ tra bảng dịch (skill /da-ngon-ngu). */
import * as Goc from "@/app/(vi)/trai-nghiem/[slug]/page";
import { dungTrangNgoai } from "@/lib/trang-ngoai";
export { generateStaticParams } from "@/app/(vi)/trai-nghiem/[slug]/page";
export const dynamicParams = false;

const { Trang, generateMetadata: gm } = dungTrangNgoai(Goc, "/trai-nghiem/[slug]");
export const generateMetadata = gm;
export default Trang;
