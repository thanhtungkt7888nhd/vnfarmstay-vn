"use client";
/** Bảng dịch của đúng thứ tiếng trang đang xem, do layout máy chủ truyền xuống (trang tiếng Việt không có bảng). */
import { createContext, useContext, type ReactNode } from "react";
import type { BangDich } from "@/lib/khung-dich";

const NguCanh = createContext<{ ma: string; bang?: BangDich }>({ ma: "" });

export function BangDichProvider({
  ma,
  bang,
  children,
}: {
  ma: string;
  bang?: BangDich;
  children: ReactNode;
}) {
  return <NguCanh.Provider value={{ ma, bang }}>{children}</NguCanh.Provider>;
}

export function useBangDich() {
  return useContext(NguCanh);
}
