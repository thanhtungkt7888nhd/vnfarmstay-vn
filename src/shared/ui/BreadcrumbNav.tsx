import { khungMayChu } from "@/lib/khung-may-chu";
/**
 * Component breadcrumb navigation — dùng trên trang blog, farmstay, danh mục.
 * Không cần JSON-LD ở đây — schema được inject qua JsonLd trong page.tsx.
 */

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbNavProps {
  items: BreadcrumbItem[];
}

/** Render breadcrumb với separator "›" */
export async function BreadcrumbNav({ items }: BreadcrumbNavProps) {
  const { d, dv, duong } = await khungMayChu();
  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        marginBottom: 20,
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 4,
      }}
    >
      <a
        href={duong("/")}
        style={{
          color: "var(--text-dim)",
          fontSize: "0.8125rem",
          textDecoration: "none",
          display: "inline-flex",
          alignItems: "center",
          minHeight: 44,
          minWidth: 44,
        }}
      >
        {d("Trang chủ")}
      </a>
      {items.map((item) => (
        <span
          key={item.href}
          style={{ display: "flex", alignItems: "center", gap: 4 }}
        >
          <span style={{ color: "var(--text-dim)", fontSize: "0.8125rem" }}>
            ›
          </span>
          <a
            href={duong(item.href)}
            style={{
              color: "var(--text-dim)",
              fontSize: "0.8125rem",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              minHeight: 44,
              minWidth: 44,
            }}
          >
            {dv(item.name)}
          </a>
        </span>
      ))}
    </nav>
  );
}
