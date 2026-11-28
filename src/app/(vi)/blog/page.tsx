/**
 * Trang danh sách bài viết /blog — ISR 1 giờ.
 * Hiển thị tất cả bài từ Sanity hoặc mock data khi chưa cấu hình.
 */
import type { Metadata } from "next";
import { Navbar } from "@/shared/ui/Navbar";
import { Footer } from "@/shared/ui/Footer";
import { JsonLd } from "@/shared/ui/JsonLd";
import { graph, webPageSchema, breadcrumbSchema } from "@/lib/schema";
import { PostCard } from "@/features/blog/ui/PostCard";
import { MOCK_POSTS } from "@/features/blog/mock-posts";
import { buildMetadata } from "@/lib/seo";
import { fetchPosts, isSanityConfigured } from "@/lib/sanity-queries";
import { CATEGORY_LABELS } from "@/features/blog/types";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Blog & Hướng dẫn Farmstay",
  description:
    "Kinh nghiệm vận hành farmstay, hướng dẫn pháp lý, review địa điểm và tin tức nông nghiệp du lịch Việt Nam, dành cho chủ farmstay và du khách.",
  canonical: "/blog",
  keywords: [
    "blog farmstay",
    "hướng dẫn farmstay",
    "kinh nghiệm nông nghiệp",
    "pháp lý farmstay",
  ],
});

/* Dữ liệu có cấu trúc — thêm 19/08/2026 sau khi `scripts/kiem-seo.mjs` phát hiện
   trang này không phát khối JSON-LD nào, nên máy tìm kiếm không nối được nó vào
   thực thể vnfarmstay.vn. */
const pageSchema = graph([
  webPageSchema({
    path: "/blog",
    name: "Câu chuyện & Blog — vnfarmstay.vn",
    description:
      "Bài viết về farmstay, du lịch nông nghiệp và câu chuyện vùng đất Việt Nam.",
  }),
  breadcrumbSchema([
    { name: "Trang chủ", url: "/" },
    { name: "Câu chuyện", url: "/blog" },
  ]),
]);

export default async function BlogPage() {
  const liveData = await fetchPosts();
  const posts = isSanityConfigured() ? liveData : MOCK_POSTS;

  return (
    <>
      <Navbar />
      <JsonLd schema={pageSchema} />
      <main id="main">
        {/* Hero */}
        <section
          className="plasma-bg motif-x"
          style={{
            background: "var(--bg-deep)",
            padding: "72px 24px 48px",
            textAlign: "center",
          }}
        >
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <span className="section-kicker reveal">Blog & Hướng dẫn</span>
            <h1
              className="shine reveal"
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "clamp(2rem,5vw,2.8rem)",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: 16,
              }}
            >
              Kiến thức{" "}
              <em
                className="fx-gradient-text-gold"
                style={{ fontStyle: "italic" }}
              >
                Farmstay
              </em>
            </h1>
            <p
              className="fx-blur-in"
              style={{
                color: "var(--text-muted)",
                fontSize: "1rem",
                lineHeight: 1.7,
              }}
            >
              Hướng dẫn pháp lý, kinh nghiệm vận hành, review điểm đến và
              insight nông nghiệp du lịch.
            </p>
          </div>
        </section>

        {/* Danh mục nhanh */}
        <section
          style={{
            background: "var(--bg-card)",
            borderBottom: "1px solid var(--border)",
            padding: "16px 24px",
          }}
        >
          <div
            style={{
              maxWidth: 1160,
              margin: "0 auto",
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontSize: "0.8125rem",
                color: "var(--text-dim)",
                marginRight: 4,
              }}
            >
              Danh mục:
            </span>
            {(Object.entries(CATEGORY_LABELS) as [string, string][]).map(
              ([slug, label]) => (
                <a
                  key={slug}
                  href={`/danh-muc/${slug}`}
                  className="fx-hover-lift fx-clip-reveal"
                  style={{
                    /* ≥44px — đây là HÀNG NÚT LỌC đứng riêng, không phải chữ lẫn
                       trong câu, nên phải đủ lớn để ngón tay chạm. Đo 26/08/2026:
                       trước đó chỉ cao 30px. */
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: 44,
                    background: "var(--bg-main)",
                    border: "1px solid var(--border)",
                    color: "var(--text-muted)",
                    fontSize: "0.8125rem",
                    padding: "4px 14px",
                    borderRadius: 20,
                    textDecoration: "none",
                    transition: "var(--transition)",
                  }}
                >
                  {label}
                </a>
              )
            )}
          </div>
        </section>

        {/* Posts grid */}
        <section
          style={{
            background: "var(--bg-main)",
            padding: "56px 24px 80px",
          }}
        >
          <div style={{ maxWidth: 1160, margin: "0 auto" }}>
            {posts.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "80px 24px",
                  color: "var(--text-dim)",
                }}
              >
                <p style={{ fontSize: "1.1rem" }}>
                  Chưa có bài viết nào. Vui lòng quay lại sau.
                </p>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fill, minmax(min(320px,100%), 1fr))",
                  gap: 28,
                }}
              >
                {posts.map((post) => (
                  <PostCard
                    key={post._id}
                    post={post}
                    categoryLabel={
                      post.category ? CATEGORY_LABELS[post.category] : undefined
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
