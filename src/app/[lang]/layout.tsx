/**
 * Bố cục gốc tiếng ngoại — `lang`/`dir` lấy từ tham số đường dẫn, không từ headers(). Mã ngoài danh sách thứ tiếng trả 404
 * (dynamicParams = false). Skill /da-ngon-ngu.
 */
import "../globals.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import {
  ThanTrang,
  metadataGoc,
  viewportGoc,
} from "@/components/layout/ThanTrang";
import { MA_NGOAI } from "@/lib/ngon-ngu";
import { datThuTieng } from "@/lib/khung-may-chu";

export const metadata: Metadata = metadataGoc;
export const viewport: Viewport = viewportGoc;
export const dynamicParams = false;

export function generateStaticParams() {
  return MA_NGOAI.map((lang) => ({ lang }));
}

export default async function RootLayoutNgoai({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!MA_NGOAI.includes(lang)) notFound();
  datThuTieng(lang);
  return <ThanTrang ma={lang}>{children}</ThanTrang>;
}
