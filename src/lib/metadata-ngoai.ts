/**
 * Metadata cho trang ngoại dùng lại trang gốc (skill /da-ngon-ngu): lấy metadata của trang gốc, dịch tiêu đề và mô tả
 * theo bảng dịch, đặt canonical tự trỏ, hreflang đủ bộ, og:locale đúng thứ tiếng.
 */
import type { Metadata } from "next";
import { GOC_WEB } from "@/i18n/goc-web";
import { hreflangCho } from "@/lib/ngon-ngu-seo";
import { boDoiUng, thongTin } from "@/lib/ngon-ngu";
import { khungCho } from "@/lib/khung-may-chu";

type TrangGoc = {
  metadata?: Metadata;
  generateMetadata?: (...a: never[]) => Promise<Metadata> | Metadata;
};
type Props = { params?: Promise<Record<string, string | string[]>> };

/** Trang động (`/dich-vu/[slug]`): truyền props của route để trang gốc nhận đúng params, hreflang điền đúng slug. */
export async function metadataNgoai(
  goc: TrangGoc,
  duongGoc: string,
  ma: string,
  props: Props = {}
): Promise<Metadata> {
  const thamSo = props.params ? await props.params : {};
  const md: Metadata =
    goc.metadata ??
    (goc.generateMetadata
      ? await (goc.generateMetadata as (p: Props) => Promise<Metadata>)({
          ...props,
          params: Promise.resolve(thamSo),
        })
      : {});
  const { dichChuoi } = khungCho(ma);
  const t = (x: unknown) => (typeof x === "string" ? dichChuoi(x) : undefined);
  const bo = boDoiUng(duongGoc, thamSo);
  const url = `${GOC_WEB}${bo[ma] ?? ""}`;
  // title.absolute (trang gốc né khuôn "%s | Tên web") phải giữ absolute ở bản dịch, không thì tên web bị cộng hai lần.
  const tieuDeGoc = md.title as
    | { default?: string; absolute?: string }
    | string
    | null
    | undefined;
  const tuyetDoi = typeof tieuDeGoc === "object" && !!tieuDeGoc?.absolute;
  const tieuDe =
    typeof tieuDeGoc === "string"
      ? t(tieuDeGoc)
      : t(tieuDeGoc?.absolute ?? tieuDeGoc?.default);
  const moTa = t(md.description);
  // Thẻ chia sẻ X/Twitter chỉ dịch khi trang gốc có khai, không tự đẻ thêm thẻ.
  const tw = md.twitter as
    | { title?: unknown; description?: unknown }
    | null
    | undefined;
  const twTieuDe = tw ? (t(tw.title) ?? tieuDe) : undefined;
  const twMoTa = tw ? (t(tw.description) ?? moTa) : undefined;
  return {
    ...md,
    ...(tieuDe && { title: tuyetDoi ? { absolute: tieuDe } : tieuDe }),
    ...(moTa && { description: moTa }),
    alternates: { canonical: url, languages: hreflangCho(bo) },
    openGraph: {
      ...(md.openGraph ?? {}),
      url,
      locale: thongTin(ma).ogLocale,
      ...(tieuDe && { title: tieuDe }),
      ...(moTa && { description: moTa }),
    },
    ...(md.twitter && {
      twitter: {
        ...md.twitter,
        ...(twTieuDe && { title: twTieuDe }),
        ...(twMoTa && { description: twMoTa }),
      },
    }),
  };
}
