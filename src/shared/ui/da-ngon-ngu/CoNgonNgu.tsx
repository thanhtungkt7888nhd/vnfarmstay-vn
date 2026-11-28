"use client";

/**
 * Nút đổi ngôn ngữ bằng cờ (skill /da-ngon-ngu). Dẫn sang TRANG ĐỐI ỨNG, không về trang chủ.
 * Danh sách link luôn nằm trong HTML (ẩn bằng `hidden` khi đóng) để máy tìm kiếm và kiem-da-ngon-ngu.mjs đọc được.
 * viTri: "dau-trang" đặt trong thanh menu · "goc-*" nổi cố định ở một góc màn hình.
 * kieu: "xo" (một nút, bấm xổ danh sách) · "hang" (cờ xếp hàng, hợp khi ≤3 thứ tiếng).
 */
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { DS_MA, duongDoiSang, tachDuongDan, thongTin } from "@/lib/ngon-ngu";
import { CoQuocGia } from "./CoQuocGia";
import "./da-ngon-ngu.css";

export type ViTriCo =
  | "dau-trang"
  | "goc-tren-phai"
  | "goc-tren-trai"
  | "goc-duoi-phai"
  | "goc-duoi-trai";

const NHAN: Record<string, string> = {
  vi: "Chọn ngôn ngữ",
  en: "Choose language",
  zh: "选择语言",
  ko: "언어 선택",
  ja: "言語を選択",
  th: "เลือกภาษา",
  lo: "ເລືອກພາສາ",
  km: "ជ្រើសរើសភាសា",
  id: "Pilih bahasa",
  fr: "Choisir la langue",
  de: "Sprache wählen",
  ru: "Выбрать язык",
  es: "Elegir idioma",
  it: "Scegli la lingua",
  pt: "Escolher idioma",
  nl: "Taal kiezen",
  pl: "Wybierz język",
  uk: "Обрати мову",
  cs: "Vyberte jazyk",
  hu: "Nyelv kiválasztása",
  ro: "Alegeți limba",
  el: "Επιλογή γλώσσας",
  sv: "Välj språk",
  no: "Velg språk",
  da: "Vælg sprog",
  fi: "Valitse kieli",
  tr: "Dil seçin",
  ar: "اختر اللغة",
  hi: "भाषा चुनें",
  bn: "ভাষা বেছে নিন",
  ms: "Pilih bahasa",
  fil: "Pumili ng wika",
  my: "ဘာသာစကား ရွေးပါ",
};

export function CoNgonNgu({
  viTri = "dau-trang",
  kieu = "xo",
}: {
  viTri?: ViTriCo;
  kieu?: "xo" | "hang";
}) {
  const pathname = usePathname() || "/";
  const hienTai = thongTin(tachDuongDan(pathname).ma);
  const [mo, setMo] = useState(false);
  const goc = useRef<HTMLDivElement>(null);
  const nut = useRef<HTMLButtonElement>(null);
  const idDs = useId();
  const nhan = NHAN[hienTai.ma] ?? NHAN.en;

  // <html lang dir> do layout máy chủ đặt; chuyển trang mềm (next/link) giữa trang ngoại và trang gốc không dựng lại layout,
  // nên lang/dir của trang cũ bị giữ sai. Nút cờ có ở mọi trang nên đồng bộ lại ở đây.
  useEffect(() => {
    document.documentElement.lang = hienTai.htmlLang;
    document.documentElement.dir = hienTai.phaiSangTrai ? "rtl" : "ltr";
  }, [hienTai.ma, hienTai.htmlLang, hienTai.phaiSangTrai]);

  useEffect(() => {
    if (!mo) return;
    const ngoai = (e: PointerEvent) => {
      if (!goc.current?.contains(e.target as Node)) setMo(false);
    };
    const phim = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMo(false);
        nut.current?.focus();
      }
    };
    document.addEventListener("pointerdown", ngoai);
    document.addEventListener("keydown", phim);
    return () => {
      document.removeEventListener("pointerdown", ngoai);
      document.removeEventListener("keydown", phim);
    };
  }, [mo]);

  const link = (ma: string) => {
    const t = thongTin(ma);
    const dangXem = ma === hienTai.ma;
    return (
      <a
        key={ma}
        href={duongDoiSang(pathname, ma)}
        hrefLang={t.hreflang}
        lang={t.htmlLang}
        aria-current={dangXem ? "true" : undefined}
        aria-label={kieu === "hang" ? t.ten : undefined}
        className="cnn-muc"
        onClick={() => setMo(false)}
      >
        <CoQuocGia co={t.co} />
        {kieu === "xo" && <span className="cnn-ten">{t.ten}</span>}
      </a>
    );
  };

  return (
    <div
      ref={goc}
      className="cnn"
      data-co-ngon-ngu={hienTai.ma}
      data-vi-tri={viTri}
      data-kieu={kieu}
      data-nhieu={DS_MA.length > 8 ? "" : undefined}
    >
      {kieu === "hang" ? (
        <nav aria-label={nhan} className="cnn-hang">
          {DS_MA.map(link)}
        </nav>
      ) : (
        <>
          <button
            ref={nut}
            type="button"
            className="cnn-nut"
            aria-expanded={mo}
            aria-controls={idDs}
            aria-label={`${nhan}: ${hienTai.ten}`}
            onClick={() => setMo((v) => !v)}
          >
            <CoQuocGia co={hienTai.co} />
            <span className="cnn-ma">{hienTai.ma.toUpperCase()}</span>
            <svg
              className="cnn-mui"
              viewBox="0 0 10 6"
              width={10}
              height={6}
              aria-hidden="true"
            >
              <path
                d="M1 1l4 4 4-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
              />
            </svg>
          </button>
          <nav id={idDs} aria-label={nhan} className="cnn-ds" hidden={!mo}>
            {DS_MA.map(link)}
          </nav>
        </>
      )}
    </div>
  );
}
