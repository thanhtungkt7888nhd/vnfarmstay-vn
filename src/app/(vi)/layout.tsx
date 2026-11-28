/**
 * Bố cục gốc tiếng Việt (bản gốc, không tiền tố) — tĩnh, `<html lang="vi">`, không đọc headers(). Skill /da-ngon-ngu.
 */
import "../globals.css";
import type { Metadata, Viewport } from "next";
import {
  ThanTrang,
  metadataGoc,
  viewportGoc,
} from "@/components/layout/ThanTrang";
import { MA_GOC } from "@/lib/ngon-ngu";

export const metadata: Metadata = metadataGoc;
export const viewport: Viewport = viewportGoc;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <ThanTrang ma={MA_GOC}>{children}</ThanTrang>;
}
