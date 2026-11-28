/** Các thứ tiếng của web (skill /da-ngon-ngu). Thứ tiếng ĐẦU là bản gốc, nằm ở gốc web không tiền tố.
 *  Sửa bằng: node Web/CODEWEB/da-ngon-ngu.mjs cai <web> --tieng … (không sửa tay). */
export type MaCo =
  | "vn"
  | "gb"
  | "us"
  | "cn"
  | "kr"
  | "jp"
  | "th"
  | "la"
  | "kh"
  | "id"
  | "fr"
  | "de"
  | "ru"
  | "es"
  | "it"
  | "pt"
  | "br"
  | "nl"
  | "pl"
  | "ua"
  | "cz"
  | "hu"
  | "ro"
  | "gr"
  | "se"
  | "no"
  | "dk"
  | "fi"
  | "tr"
  | "ae"
  | "in"
  | "bd"
  | "my"
  | "ph"
  | "mm";
export const NGON_NGU: readonly { ma: string; co: MaCo }[] = [
  { ma: "vi", co: "vn" },
  { ma: "en", co: "us" },
];
/** Chỗ đặt nút cờ, chọn theo bảng ở tham-khao/02 của skill, có ảnh chụp cho Ông. */
export const VI_TRI_CO = "goc-duoi-trai" as const;
export const KIEU_CO = "hang" as const;
