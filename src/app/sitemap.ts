/**
 * Sitemap động — bao gồm trang tĩnh + farmstay + bài viết từ Sanity.
 * Webhook kích hoạt revalidatePath("/sitemap.xml") để làm mới ngay.
 */
import type { MetadataRoute } from "next";
import { FARMSTAYS } from "@/features/listing/data";
import { NGUOI_KIEN_TAO } from "@/features/nguoi-kien-tao/data";
import {
  fetchPostSlugs,
  fetchPostsByCategory,
  isSanityConfigured,
} from "@/lib/sanity-queries";
import { CATEGORY_LABELS, type PostCategory } from "@/features/blog/types";
import { SITE_URL } from "@/lib/site";
import { TRAI_NGHIEM, MUA, TUYEN } from "@/features/kham-pha/data";
import { VUNG, NGAY_CAP_NHAT_VUNG } from "@/features/vung/data";
import { themBanNgoai } from "@/lib/ngon-ngu-seo";

export const revalidate = 3600;

async function sitemapGoc(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, priority: 1.0, changeFrequency: "daily" },
    // /tim-kiem ĐÃ GỠ 19/08/2026 — trang kết quả tìm kiếm nội bộ nay là `noindex`,
    // sitemap chỉ được chứa URL indexable (trước đó khai với mức ưu tiên 0.9).
    { url: `${SITE_URL}/blog`, priority: 0.9, changeFrequency: "daily" },
    // Hai trụ nội dung cốt lõi — thêm 08/08/2026
    {
      url: `${SITE_URL}/tour-farmstay`,
      priority: 0.9,
      changeFrequency: "weekly",
    },
    {
      url: `${SITE_URL}/farmstay-la-gi`,
      priority: 0.9,
      changeFrequency: "monthly",
    },
    // Cửa vào của chủ farmstay — trước 08/08/2026 bị SÓT khỏi sitemap dù là trang cốt lõi
    {
      url: `${SITE_URL}/chu-farmstay`,
      priority: 0.8,
      changeFrequency: "monthly",
    },
    { url: `${SITE_URL}/cong-dong`, priority: 0.7, changeFrequency: "weekly" },
    { url: `${SITE_URL}/phap-ly`, priority: 0.7, changeFrequency: "monthly" },
    {
      url: `${SITE_URL}/ve-chung-toi`,
      priority: 0.6,
      changeFrequency: "monthly",
    },
    {
      url: `${SITE_URL}/dang-farmstay`,
      priority: 0.8,
      changeFrequency: "monthly",
    },
    { url: `${SITE_URL}/dieu-khoan`, priority: 0.3, changeFrequency: "yearly" },
    {
      url: `${SITE_URL}/chinh-sach-bao-mat`,
      priority: 0.3,
      changeFrequency: "yearly",
    },
    // Hai trang niềm tin — thêm 19/08/2026
    { url: `${SITE_URL}/lien-he`, priority: 0.5, changeFrequency: "monthly" },
    {
      url: `${SITE_URL}/chinh-sach-bien-tap`,
      priority: 0.5,
      changeFrequency: "monthly",
    },
    /* Trang trả lời "vì sao tin được dữ liệu ở đây" — thêm 24/08/2026 (Trụ D).
       Ưu tiên cao vì mọi nhãn cấp xác minh trên hồ sơ farm đều dẫn về đây; thiếu
       nó thì bốn cấp chỉ là nhãn dán vô nghĩa. */
    {
      url: `${SITE_URL}/phuong-phap-xac-minh`,
      priority: 0.8,
      changeFrequency: "monthly",
    },
    /* Người kiến tạo — Master Prompt §9 Trục 7. Trang tổng + hồ sơ từng chuyên gia. */
    {
      url: `${SITE_URL}/nguoi-kien-tao`,
      priority: 0.7,
      changeFrequency: "monthly",
    },
    ...NGUOI_KIEN_TAO.map((n) => ({
      url: `${SITE_URL}/nguoi-kien-tao/${n.slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
    })),
  ];

  // 9 trang vùng — mỗi trang có nội dung biên tập riêng, thêm 19/08/2026.
  // `lastModified` lấy từ ngày rà soát nội dung THẬT, không phải ngày build:
  // đổi lastmod mỗi lần dựng lại là nói dối máy tìm kiếm rằng nội dung vừa đổi.
  const vungPages: MetadataRoute.Sitemap = VUNG.map((v) => ({
    url: `${SITE_URL}/vung/${v.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
    lastModified: new Date(NGAY_CAP_NHAT_VUNG),
  }));

  /* Ba trục khám phá còn lại — thêm 19/08/2026. Mỗi trang gom ≥2 vùng thật, có
     nội dung biên tập riêng; van `kiemTraDuDay()` canh không đẻ trang mỏng. */
  const khamPhaPages: MetadataRoute.Sitemap = [
    /* Ba trang tổng — cấp cha thật của ba trục. Trước khi có chúng, breadcrumb của
       trang con phải mượn tạm /tour-farmstay làm cấp cha. */
    {
      url: `${SITE_URL}/trai-nghiem`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${SITE_URL}/mua`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${SITE_URL}/tuyen`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    ...TRAI_NGHIEM.map((t) => ({
      url: `${SITE_URL}/trai-nghiem/${t.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    ...MUA.map((m) => ({
      url: `${SITE_URL}/mua/${m.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    })),
    ...TUYEN.map((t) => ({
      url: `${SITE_URL}/tuyen/${t.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
  ];

  // Farmstay pages từ static data
  const farmstayPages: MetadataRoute.Sitemap = FARMSTAYS.map((f) => ({
    url: `${SITE_URL}/farmstay/${f.slug}`,
    priority: 0.8,
    changeFrequency: "weekly" as const,
    lastModified: new Date(),
  }));

  // Blog pages — CHỈ lấy từ Sanity.
  //
  // ⚠️ 19/08/2026 gỡ nhánh dự phòng `MOCK_POSTS`: sáu bài mẫu không có thân bài
  // (render ra "Nội dung đang được cập nhật...") nhưng vẫn được mời Google vào
  // index qua sitemap. Sitemap chỉ được chứa URL đáng index; bài mẫu nay mang
  // `noindex` nên càng không có chỗ ở đây. Khi Sanity có bài thật, nhánh này tự sống lại.
  let blogPages: MetadataRoute.Sitemap = [];
  try {
    const source = await fetchPostSlugs();

    blogPages = source.map((s) => ({
      url: `${SITE_URL}/blog/${s.slug}`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
      lastModified:
        "updatedAt" in s && s.updatedAt
          ? new Date(s.updatedAt as string)
          : s.publishedAt
            ? new Date(s.publishedAt)
            : new Date(),
    }));
  } catch {
    // Không thể fetch — bỏ qua, không crash
  }

  // Trang danh mục /danh-muc/[slug] — CHỈ danh mục CÓ bài thật.
  //
  // ⚠️ Cổng seo.24 (đo 05/10/2026) bắt đúng: route này có `generateStaticParams`
  // mà sitemap không hề nhắc tới. Nhưng lời khuyên của cổng — "thêm URL các trang
  // này vào sitemap.ts" — làm nguyên văn là SAI: `blogPages` ngay trên chỉ lấy bài
  // từ Sanity, mà Sanity chưa cấu hình nên kho bài đang RỖNG. Đổ cả 8 danh mục vào
  // sitemap lúc này là mời Google vào 8 trang trống, lặp đúng sai lầm 19/08/2026 mà
  // chú thích `blogPages` phía trên vừa cảnh báo. Nên lọc theo bài thật: danh mục
  // nào có bài thì vào, kho rỗng thì không URL nào — khi Sanity có bài, nhánh này
  // tự sống lại y như `blogPages`.
  const danhMucPages: MetadataRoute.Sitemap = [];
  if (isSanityConfigured()) {
    const cacDanhMuc = Object.keys(CATEGORY_LABELS) as PostCategory[];
    const ketQua = await Promise.all(
      cacDanhMuc.map(async (cat) => {
        try {
          return { cat, soBai: (await fetchPostsByCategory(cat)).length };
        } catch {
          return { cat, soBai: 0 };
        }
      })
    );
    for (const { cat, soBai } of ketQua) {
      if (soBai > 0) {
        danhMucPages.push({
          url: `${SITE_URL}/danh-muc/${cat}`,
          priority: 0.6,
          changeFrequency: "weekly" as const,
          lastModified: new Date(),
        });
      }
    }
  }

  return [
    ...staticPages,
    ...vungPages,
    ...khamPhaPages,
    ...farmstayPages,
    ...blogPages,
    ...danhMucPages,
  ];
}

/** Thêm bản ngoại + xhtml:link hreflang cho trang có bản dịch (skill /da-ngon-ngu); trang chưa dịch giữ nguyên. */
export default async function sitemap(
  ...thamSo: Parameters<typeof sitemapGoc>
) {
  return themBanNgoai(await sitemapGoc(...thamSo));
}
