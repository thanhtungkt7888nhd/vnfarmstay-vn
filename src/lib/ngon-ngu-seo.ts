/**
 * hreflang và sitemap cho web nhiều thứ tiếng (skill /da-ngon-ngu). Tự đủ: chỉ cần GOC_WEB (máy sinh ở src/i18n/goc-web.ts),
 * không đòi web có sẵn SITE_URL hay alternatesFor của template — web cũ dựng trước template vẫn lắp được.
 */
import type { MetadataRoute } from "next";
import { GOC_WEB } from "@/i18n/goc-web";
import { MA_GOC, boDoiUng, duongGocCua, thongTin } from "@/lib/ngon-ngu";

/** { vi: "/x", en: "/en/y" } → { "vi-VN": "https://…/x", en: "https://…/en/y", "x-default": "https://…/x" }. */
export function hreflangCho(
  bo: Record<string, string>,
  goc: string = GOC_WEB
): Record<string, string> {
  const kq: Record<string, string> = {};
  for (const [ma, d] of Object.entries(bo))
    kq[thongTin(ma).hreflang] = `${goc}${d}`;
  if (bo[MA_GOC] !== undefined) kq["x-default"] = `${goc}${bo[MA_GOC]}`;
  return kq;
}

/** Bọc kết quả sitemap có sẵn của web (mọi dạng: phẳng, chia nhiều sơ đồ con): trang có bản dịch thì thêm đủ bản ngoại,
 *  mỗi bản mang xhtml:link hreflang của cả bộ. Trang chưa dịch giữ nguyên. Không trùng URL. */
export function themBanNgoai(ds: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  const ra: MetadataRoute.Sitemap = [];
  const daCo = new Set<string>();
  const them = (m: MetadataRoute.Sitemap[number]) => {
    if (!daCo.has(m.url)) {
      daCo.add(m.url);
      ra.push(m);
    }
  };
  for (const m of ds) {
    let u: URL;
    try {
      u = new URL(m.url);
    } catch {
      them(m);
      continue;
    }
    const goc = duongGocCua(u.pathname);
    const bo = goc === null ? {} : boDoiUng(goc);
    if (Object.keys(bo).length < 2) {
      them(m);
      continue;
    }
    const languages = hreflangCho(bo, u.origin);
    for (const d of Object.values(bo))
      them({
        ...m,
        url: `${u.origin}${d}`,
        alternates: { ...(m.alternates ?? {}), languages },
      });
  }
  return ra;
}
