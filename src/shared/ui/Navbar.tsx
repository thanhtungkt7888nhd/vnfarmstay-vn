"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { SITE_TAGLINE } from "@/lib/site";

import { useKhung } from "@/shared/ui/da-ngon-ngu/useKhung";
import { CoNgonNgu } from "@/shared/ui/da-ngon-ngu/CoNgonNgu";
import { KIEU_CO } from "@/i18n/cau-hinh";
const navLinks = [
  { href: "/", label: "Farmstay" },
  { href: "/tour-farmstay", label: "Tour Farmstay" },
  { href: "/farmstay-la-gi", label: "Farmstay là gì" },
  { href: "/blog", label: "Câu chuyện" },
  { href: "/cong-dong", label: "Cộng đồng" },
  /* Thêm 27/08/2026 theo lệnh Ông — trước đó chỉ vào được qua chân trang.
     Đặt SAU "Cộng đồng", KHÔNG đưa lên trang chủ: Điều VIII giữ trang chủ cho
     chủ farm, còn menu là điều hướng chung nên hợp lệ. */
  { href: "/nguoi-kien-tao", label: "Người kiến tạo" },
];

export function Navbar() {
  const { d, dv, duong } = useKhung();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Dải băng + thanh điều hướng cùng dính đầu trang (khuôn xuyenvietfarmstay.vn) */}
      <div className="sticky top-0 z-50">
        <div
          className="topbar-dinh-vi"
          style={{
            background: "#1c4122",
            borderBottom: "1px solid rgba(177,203,8,0.18)",
            padding: "6px 28px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-body), sans-serif",
              fontSize: "var(--text-xs, 0.8125rem)",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "rgba(177,203,8,0.9)",
              fontWeight: 700,
            }}
          >
            {dv(SITE_TAGLINE)}
          </span>
        </div>
        <nav
          className={`nav-main flex items-center gap-6 border-b px-6 ${scrolled ? "nav-scrolled" : ""}`}
          style={{
            height: "var(--nav-h)",
            background: "rgba(247,243,236,0.96)",
            backdropFilter: "blur(16px)",
            borderColor: "var(--border)",
            paddingLeft: 28,
            paddingRight: 28,
            transition: "box-shadow var(--dur-base) var(--ease)",
          }}
          aria-label={d("Menu chính")}
        >
          {/* Logo ngang: hình X + chữ vnfarmstay.vn (Be Vietnam Pro, màu --gold) */}
          <Link
            href={duong("/")}
            aria-label={d("vnfarmstay.vn — Trang chủ")}
            className="logo-link"
          >
            <Image
              src="/logo-x.png"
              alt="Vietnam Farmstay"
              width={40}
              height={40}
              priority
              style={{ height: 40, width: 40, objectFit: "contain" }}
            />
            <span
              style={{
                fontFamily:
                  "var(--font-display), 'Be Vietnam Pro', system-ui, sans-serif",
                fontSize: "1.2rem",
                fontWeight: 700,
                letterSpacing: "-0.01em",
                lineHeight: 1,
                color: "var(--gold)",
                marginLeft: 10,
                whiteSpace: "nowrap",
              }}
            >
              vnfarmstay.vn
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden flex-1 list-none items-center gap-0.5 xl:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={duong(link.href)}
                    aria-current={active ? "page" : undefined}
                    className={["nav-link", active ? "active" : ""]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {d(link.label)}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTAs */}
          <div className="ml-auto hidden items-center gap-2 xl:flex">
            {/* Cụm "Thành viên" (Đăng ký thành viên · Khách du lịch · Đăng nhập) đã GỠ
              08/08/2026: web không có hệ thống tài khoản, /dang-nhap chỉ là form câm
              bấm nút không xảy ra gì. Lối vào cho chủ farmstay giữ ở nút ngay dưới đây. */}

            <CoNgonNgu viTri="dau-trang" kieu={KIEU_CO} />

            {/* Chủ farmstay (CTA phụ) */}
            <Link href={duong("/chu-farmstay")} className="nav-ghost">
              {d("Chủ farmstay")}
            </Link>

            {/* Đăng farmstay (CTA chính) */}
            <Link href={duong("/dang-farmstay")} className="nav-cta">
              {d("+ Đăng farmstay")}
            </Link>
          </div>

          <div className="ml-auto xl:hidden">
            <CoNgonNgu viTri="dau-trang" kieu={KIEU_CO} />
          </div>

          {/* Hamburger */}
          <button
            className="nav-burger xl:hidden"
            aria-label={open ? d("Đóng menu") : d("Mở menu")}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span
              style={{
                width: 22,
                height: 2,
                background: "var(--text-muted)",
                display: "block",
                transform: open ? "rotate(45deg) translate(5px,5px)" : "none",
                transition: "var(--transition)",
              }}
            />
            <span
              style={{
                width: 22,
                height: 2,
                background: "var(--text-muted)",
                display: "block",
                opacity: open ? 0 : 1,
                transition: "var(--transition)",
              }}
            />
            <span
              style={{
                width: 22,
                height: 2,
                background: "var(--text-muted)",
                display: "block",
                transform: open ? "rotate(-45deg) translate(5px,-5px)" : "none",
                transition: "var(--transition)",
              }}
            />
          </button>
        </nav>

        {/* Mobile menu — slide down animation */}
        <div
          className="absolute inset-x-0 top-full z-40 xl:hidden"
          style={{
            background: "rgba(247,243,236,0.98)",
            backdropFilter: "blur(16px)",
            overflow: "hidden",
            maxHeight: open ? "480px" : "0",
            transition: "max-height 350ms cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            borderBottom: open ? "1px solid var(--border)" : "none",
          }}
          aria-hidden={!open}
          inert={!open}
        >
          <div className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={duong(link.href)}
                onClick={() => setOpen(false)}
                style={{
                  padding: "12px 16px",
                  borderRadius: "var(--radius-sm)",
                  color:
                    pathname === link.href
                      ? "var(--gold)"
                      : "var(--text-muted)",
                  fontWeight: pathname === link.href ? 600 : 500,
                  fontSize: "0.95rem",
                }}
              >
                {d(link.label)}
              </Link>
            ))}

            <div
              style={{ borderTop: "1px solid var(--border)", margin: "6px 0" }}
            />

            <Link
              href={duong("/chu-farmstay")}
              onClick={() => setOpen(false)}
              style={{
                padding: "12px 16px",
                borderRadius: "var(--radius-sm)",
                color: "var(--gold)",
                fontWeight: 600,
                fontSize: "0.95rem",
              }}
            >
              {d("Chủ farmstay")}
            </Link>

            <Link
              href={duong("/dang-farmstay")}
              onClick={() => setOpen(false)}
              style={{
                padding: "13px 16px",
                margin: "4px 0 8px",
                borderRadius: "var(--radius-sm)",
                background: "var(--cta)",
                color: "var(--cta-on)",
                fontWeight: 700,
                textAlign: "center",
                fontSize: "0.95rem",
              }}
            >
              {d("+ Đăng farmstay")}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
