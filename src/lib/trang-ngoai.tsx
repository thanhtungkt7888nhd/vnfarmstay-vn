/**
 * Dựng trang tiếng ngoại từ trang gốc tiếng Việt (skill /da-ngon-ngu): cùng bố cục, khối, ảnh; chữ tra bảng dịch.
 * Đặt thứ tiếng vào bộ nhớ của lượt dựng trước khi trang gốc chạy, rồi dựng chính trang gốc.
 */
import type { ComponentType } from "react";
import { metadataNgoai } from "@/lib/metadata-ngoai";
import { datThuTieng } from "@/lib/khung-may-chu";

type ThamSoLang = {
  params: Promise<{ lang: string } & Record<string, string>>;
};
type TrangGoc = Parameters<typeof metadataNgoai>[0] & {
  default: ComponentType<never>;
};

export function dungTrangNgoai(goc: TrangGoc, duongGoc: string) {
  const TrangGocTrong = goc.default as ComponentType<Record<string, unknown>>;
  async function Trang(props: ThamSoLang) {
    const { lang } = await props.params;
    datThuTieng(lang);
    return <TrangGocTrong {...props} />;
  }
  async function generateMetadata(props: ThamSoLang) {
    const { lang } = await props.params;
    return metadataNgoai(goc, duongGoc, lang, props);
  }
  return { Trang, generateMetadata };
}
