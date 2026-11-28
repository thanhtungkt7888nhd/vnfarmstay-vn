/**
 * Bảng ngôn ngữ + đổi đường dẫn giữa các bản (skill /da-ngon-ngu).
 * Ngôn ngữ đầu tiên trong `NGON_NGU` là bản gốc, nằm ở gốc web không tiền tố; bản khác nằm ở `/<mã>/<slug>`.
 * Hàm thuần, không React: dùng được ở middleware, layout, sitemap, seo.ts và nút cờ.
 */
import { NGON_NGU, type MaCo } from "@/i18n/cau-hinh";
import { DOI_UNG } from "@/i18n/doi-ung";

export type { MaCo };

export interface ThongTinNgonNgu {
  /** Tên tự gọi, hiện trong nút cờ. */
  ten: string;
  /** Tên tiếng Việt, cho Ông đọc. */
  tenViet: string;
  hreflang: string;
  htmlLang: string;
  ogLocale: string;
  coMacDinh: MaCo;
  /** Viết từ phải sang trái (Ả Rập): <html dir="rtl">. */
  phaiSangTrai?: boolean;
}

export const BANG_NGON_NGU: Record<string, ThongTinNgonNgu> = {
  vi: {
    ten: "Tiếng Việt",
    tenViet: "Tiếng Việt",
    hreflang: "vi-VN",
    htmlLang: "vi",
    ogLocale: "vi_VN",
    coMacDinh: "vn",
  },
  en: {
    ten: "English",
    tenViet: "Tiếng Anh",
    hreflang: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    coMacDinh: "gb",
  },
  zh: {
    ten: "中文",
    tenViet: "Tiếng Trung (giản thể)",
    hreflang: "zh-Hans",
    htmlLang: "zh-Hans",
    ogLocale: "zh_CN",
    coMacDinh: "cn",
  },
  ko: {
    ten: "한국어",
    tenViet: "Tiếng Hàn",
    hreflang: "ko",
    htmlLang: "ko",
    ogLocale: "ko_KR",
    coMacDinh: "kr",
  },
  ja: {
    ten: "日本語",
    tenViet: "Tiếng Nhật",
    hreflang: "ja",
    htmlLang: "ja",
    ogLocale: "ja_JP",
    coMacDinh: "jp",
  },
  th: {
    ten: "ไทย",
    tenViet: "Tiếng Thái",
    hreflang: "th",
    htmlLang: "th",
    ogLocale: "th_TH",
    coMacDinh: "th",
  },
  lo: {
    ten: "ລາວ",
    tenViet: "Tiếng Lào",
    hreflang: "lo",
    htmlLang: "lo",
    ogLocale: "lo_LA",
    coMacDinh: "la",
  },
  km: {
    ten: "ខ្មែរ",
    tenViet: "Tiếng Khmer",
    hreflang: "km",
    htmlLang: "km",
    ogLocale: "km_KH",
    coMacDinh: "kh",
  },
  id: {
    ten: "Bahasa Indonesia",
    tenViet: "Tiếng Indonesia",
    hreflang: "id",
    htmlLang: "id",
    ogLocale: "id_ID",
    coMacDinh: "id",
  },
  fr: {
    ten: "Français",
    tenViet: "Tiếng Pháp",
    hreflang: "fr",
    htmlLang: "fr",
    ogLocale: "fr_FR",
    coMacDinh: "fr",
  },
  de: {
    ten: "Deutsch",
    tenViet: "Tiếng Đức",
    hreflang: "de",
    htmlLang: "de",
    ogLocale: "de_DE",
    coMacDinh: "de",
  },
  ru: {
    ten: "Русский",
    tenViet: "Tiếng Nga",
    hreflang: "ru",
    htmlLang: "ru",
    ogLocale: "ru_RU",
    coMacDinh: "ru",
  },
  es: {
    ten: "Español",
    tenViet: "Tiếng Tây Ban Nha",
    hreflang: "es",
    htmlLang: "es",
    ogLocale: "es_ES",
    coMacDinh: "es",
  },
  it: {
    ten: "Italiano",
    tenViet: "Tiếng Ý",
    hreflang: "it",
    htmlLang: "it",
    ogLocale: "it_IT",
    coMacDinh: "it",
  },
  pt: {
    ten: "Português",
    tenViet: "Tiếng Bồ Đào Nha",
    hreflang: "pt",
    htmlLang: "pt",
    ogLocale: "pt_PT",
    coMacDinh: "pt",
  },
  nl: {
    ten: "Nederlands",
    tenViet: "Tiếng Hà Lan",
    hreflang: "nl",
    htmlLang: "nl",
    ogLocale: "nl_NL",
    coMacDinh: "nl",
  },
  pl: {
    ten: "Polski",
    tenViet: "Tiếng Ba Lan",
    hreflang: "pl",
    htmlLang: "pl",
    ogLocale: "pl_PL",
    coMacDinh: "pl",
  },
  uk: {
    ten: "Українська",
    tenViet: "Tiếng Ukraina",
    hreflang: "uk",
    htmlLang: "uk",
    ogLocale: "uk_UA",
    coMacDinh: "ua",
  },
  cs: {
    ten: "Čeština",
    tenViet: "Tiếng Séc",
    hreflang: "cs",
    htmlLang: "cs",
    ogLocale: "cs_CZ",
    coMacDinh: "cz",
  },
  hu: {
    ten: "Magyar",
    tenViet: "Tiếng Hungary",
    hreflang: "hu",
    htmlLang: "hu",
    ogLocale: "hu_HU",
    coMacDinh: "hu",
  },
  ro: {
    ten: "Română",
    tenViet: "Tiếng Romania",
    hreflang: "ro",
    htmlLang: "ro",
    ogLocale: "ro_RO",
    coMacDinh: "ro",
  },
  el: {
    ten: "Ελληνικά",
    tenViet: "Tiếng Hy Lạp",
    hreflang: "el",
    htmlLang: "el",
    ogLocale: "el_GR",
    coMacDinh: "gr",
  },
  sv: {
    ten: "Svenska",
    tenViet: "Tiếng Thụy Điển",
    hreflang: "sv",
    htmlLang: "sv",
    ogLocale: "sv_SE",
    coMacDinh: "se",
  },
  no: {
    ten: "Norsk",
    tenViet: "Tiếng Na Uy",
    hreflang: "no",
    htmlLang: "no",
    ogLocale: "nb_NO",
    coMacDinh: "no",
  },
  da: {
    ten: "Dansk",
    tenViet: "Tiếng Đan Mạch",
    hreflang: "da",
    htmlLang: "da",
    ogLocale: "da_DK",
    coMacDinh: "dk",
  },
  fi: {
    ten: "Suomi",
    tenViet: "Tiếng Phần Lan",
    hreflang: "fi",
    htmlLang: "fi",
    ogLocale: "fi_FI",
    coMacDinh: "fi",
  },
  tr: {
    ten: "Türkçe",
    tenViet: "Tiếng Thổ Nhĩ Kỳ",
    hreflang: "tr",
    htmlLang: "tr",
    ogLocale: "tr_TR",
    coMacDinh: "tr",
  },
  ar: {
    ten: "العربية",
    tenViet: "Tiếng Ả Rập",
    hreflang: "ar",
    htmlLang: "ar",
    ogLocale: "ar_AR",
    coMacDinh: "ae",
    phaiSangTrai: true,
  },
  hi: {
    ten: "हिन्दी",
    tenViet: "Tiếng Hindi",
    hreflang: "hi",
    htmlLang: "hi",
    ogLocale: "hi_IN",
    coMacDinh: "in",
  },
  bn: {
    ten: "বাংলা",
    tenViet: "Tiếng Bengal",
    hreflang: "bn",
    htmlLang: "bn",
    ogLocale: "bn_BD",
    coMacDinh: "bd",
  },
  ms: {
    ten: "Bahasa Melayu",
    tenViet: "Tiếng Mã Lai",
    hreflang: "ms",
    htmlLang: "ms",
    ogLocale: "ms_MY",
    coMacDinh: "my",
  },
  fil: {
    ten: "Filipino",
    tenViet: "Tiếng Philippines",
    hreflang: "fil",
    htmlLang: "fil",
    ogLocale: "fil_PH",
    coMacDinh: "ph",
  },
  my: {
    ten: "မြန်မာ",
    tenViet: "Tiếng Myanmar",
    hreflang: "my",
    htmlLang: "my",
    ogLocale: "my_MM",
    coMacDinh: "mm",
  },
};

export const MA_GOC = NGON_NGU[0].ma;
export const DS_MA = NGON_NGU.map((n) => n.ma);
/** Các thứ tiếng ngoại (mọi mã trừ bản gốc): tập hợp hợp lệ của tham số `[lang]`. */
export const MA_NGOAI = DS_MA.filter((m) => m !== MA_GOC);

export function thongTin(
  ma: string
): ThongTinNgonNgu & { ma: string; co: MaCo } {
  const cauHinh = NGON_NGU.find((n) => n.ma === ma) ?? NGON_NGU[0];
  return { ...BANG_NGON_NGU[cauHinh.ma], ma: cauHinh.ma, co: cauHinh.co };
}

const bo = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

/** Tách `/en/about` → { ma: "en", slug: "/about" }; đường không có tiền tố ngôn ngữ thuộc bản gốc. */
export function tachDuongDan(pathname: string): { ma: string; slug: string } {
  const p = bo(pathname || "/");
  const dau = p.split("/")[1] ?? "";
  if (dau && dau !== MA_GOC && DS_MA.includes(dau)) {
    return { ma: dau, slug: bo(p.slice(dau.length + 1) || "/") };
  }
  return { ma: MA_GOC, slug: p };
}

type ThamSo = Record<string, string | string[] | undefined>;

/** Trang động: "/dich-vu/[slug]" khớp "/dich-vu/a" → { slug: "a" }; null nếu không khớp. */
function khop(mau: string, duong: string): ThamSo | null {
  const ten: string[] = [];
  const than = bo(mau)
    .split("/")
    .map((d) => {
      const t = d.match(/^\[([\w-]+)\]$/);
      if (t) {
        ten.push(t[1]);
        return "([^/]+)";
      }
      return d.replace(/[.*+?^$(){}|\\]/g, "\\$&");
    });
  const re = new RegExp(`^${than.join("/")}$`);
  const m = bo(duong).match(re);
  return m ? Object.fromEntries(ten.map((t, i) => [t, m[i + 1]])) : null;
}

/** Điền tham số vào mẫu đường dẫn: điền("/dich-vu/[slug]", { slug: "a" }) → "/dich-vu/a". */
export function dien(mau: string, thamSo: ThamSo = {}): string {
  return mau.replace(/\[([\w-]+)\]/g, (m, t: string) => {
    const v = thamSo[t];
    return v === undefined ? m : String(Array.isArray(v) ? v.join("/") : v);
  });
}

/** Đường dẫn của một trang gốc ở ngôn ngữ `ma`; null nếu trang đó chưa dịch. Nhận cả trang động đã điền tham số. */
export function duongDanCua(duongGoc: string, ma: string): string | null {
  if (ma === MA_GOC) return duongGoc;
  let slug = DOI_UNG[duongGoc];
  if (slug === undefined) {
    for (const g of Object.keys(DOI_UNG)) {
      const t = g.includes("[") ? khop(g, duongGoc) : null;
      if (t) {
        slug = dien(DOI_UNG[g], t);
        break;
      }
    }
  }
  if (slug === undefined) return null;
  return slug === "/" ? `/${ma}` : `/${ma}${slug}`;
}

/** Trang gốc ứng với đường dẫn đang xem (bất kể ngôn ngữ); null nếu không có trong bảng đối ứng. */
export function duongGocCua(pathname: string): string | null {
  const { ma, slug } = tachDuongDan(pathname);
  if (ma === MA_GOC) return slug;
  for (const g of Object.keys(DOI_UNG)) {
    if (bo(DOI_UNG[g]) === slug) return g;
    const t = DOI_UNG[g].includes("[") ? khop(DOI_UNG[g], slug) : null;
    if (t) return dien(g, t);
  }
  return null;
}

/** Nơi nút cờ dẫn tới: trang đối ứng nếu có, không thì trang chủ của ngôn ngữ đó. */
export function duongDoiSang(pathname: string, maDich: string): string {
  const goc = duongGocCua(pathname);
  return (
    (goc !== null && duongDanCua(goc, maDich)) ||
    (duongDanCua("/", maDich) ?? "/")
  );
}

/** Bộ đối ứng đủ mọi ngôn ngữ đã dịch của một trang gốc: { vi: "/x", en: "/en/y", … }. Trang động: truyền tham số (await params). */
export function boDoiUng(
  duongGoc: string,
  thamSo?: ThamSo
): Record<string, string> {
  const kq: Record<string, string> = {};
  const goc = dien(duongGoc, thamSo);
  for (const ma of DS_MA) {
    const d = duongDanCua(goc, ma);
    if (d) kq[ma] = d;
  }
  return kq;
}
