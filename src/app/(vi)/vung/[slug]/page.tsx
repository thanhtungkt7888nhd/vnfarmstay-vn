/**
 * Trang đích theo VÙNG ĐẤT — `/vung/[slug]`, dựng 19/08/2026.
 *
 * Đây KHÔNG phải lưới thẻ đổi tên tiêu đề. Mỗi trang có: phần giới thiệu riêng về
 * vùng, nông sản làm nên bản sắc, nhịp mùa vụ, việc nhà nông làm thử được, cách đi
 * và thời điểm phù hợp, cách ứng xử tôn trọng địa phương, rồi dẫn tiếp sang các vùng
 * lân cận theo khoảng cách địa lý thật.
 *
 * Danh sách farmstay của vùng hiện RỖNG (chưa có hồ sơ nào đã đi tới tận nơi) — khối
 * ấy tự ẩn và trang nói thẳng trạng thái, đúng nguyên tắc "thà nói chưa có còn hơn
 * dựng cảnh cho có vẻ đông vui". Trang vẫn đáng index vì phần biên tập vùng đất là
 * nội dung thật và hữu ích, không phụ thuộc vào việc đã có farmstay hay chưa.
 */
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BanDoFarmstay } from "@/features/listing/BanDoFarmstay";
import { Navbar } from "@/shared/ui/Navbar";
import { Footer } from "@/shared/ui/Footer";
import { JsonLd } from "@/shared/ui/JsonLd";
import { BreadcrumbNav } from "@/shared/ui/BreadcrumbNav";
import { buildMetadata } from "@/lib/seo";
import { ogRieng } from "@/lib/site";
import { ghepMoTa } from "@/lib/mo-ta-meta";
import {
  graph,
  collectionPageSchema,
  breadcrumbSchema,
  type CollectionItem,
} from "@/lib/schema";
import {
  VUNG,
  timVung,
  vungLanCan,
  NGAY_CAP_NHAT_VUNG,
} from "@/features/vung/data";
import { FARMSTAYS } from "@/features/listing/data";
import {
  traiNghiemTheoVung,
  muaTheoVung,
  tuyenTheoVung,
} from "@/features/kham-pha/data";
import { KhamPhaTiep, type MucKhamPha } from "@/features/kham-pha/KhamPhaTiep";
import { diemXuyenVietCua } from "@/features/vung/xuyen-viet";
import { ECOSYSTEM } from "@/lib/site";
import { khungMayChu } from "@/lib/khung-may-chu";
import { boDoiUng } from "@/lib/ngon-ngu";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return VUNG.map((v) => ({ slug: v.slug }));
}

/**
 * Chỉ 9 slug trong `generateStaticParams` được phục vụ; mọi slug khác trả HTTP 404 THẬT.
 *
 * ⚠️ Bắt buộc phải có dòng này. Đo 19/08/2026: khi thiếu nó, `/vung/khong-co-that`
 * trả mã **200** kèm trang "Không tìm thấy vùng" — `notFound()` một mình KHÔNG đủ,
 * vì Next vẫn dựng trang theo yêu cầu rồi trả mã thành công. Với máy tìm kiếm đó là
 * "404 mềm": nó tưởng mọi đường dẫn bịa đều là trang thật, và index cả rác.
 */
/* Liên kết ngữ cảnh tới điểm đến của đơn vị khác, mỗi vùng tối đa một. Nguồn: trang chủ
   hai web, đọc 14/11/2026. vnfarmstay.vn không đại diện và chưa xác minh dịch vụ lưu trú của họ. */
const DIEM_DEN_NGOAI: Record<
  string,
  { truoc: string; anchor: string; sau: string; url: string }
> = {
  "duyen-hai-mien-trung": {
    truoc:
      "Từ Đà Nẵng, nếu muốn lên cao hơn vùng ven biển, làng Nóc Tăk Pổ ở xã Trà Tập (TP Đà Nẵng); có một hợp tác xã địa phương lập trang",
    anchor: "giới thiệu làng Nóc Tăk Pổ",
    sau: ". Đó là trang của đơn vị khác; vnfarmstay.vn chưa xác minh dịch vụ lưu trú nào ở đó.",
    url: "https://dulichtratap.vn",
  },
  "cao-nguyen-moc-chau": {
    truoc:
      "Cùng tỉnh Sơn La, xã Mường Cơi có hồ Suối Chiếu và vườn cam, chè; một trang địa phương kể chuyện",
    anchor: "tắm khoáng nóng bên hồ Suối Chiếu",
    sau: ". Đó là trang của đơn vị khác; vnfarmstay.vn chưa xác minh dịch vụ lưu trú nào ở đó.",
    url: "https://dulichmuongcoi.vn",
  },
};

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const vung = timVung(slug);
  if (!vung) return { title: "Không tìm thấy vùng" };

  return buildMetadata({
    doiUng: boDoiUng("/vung/[slug]", await params),
    // Không tự nối đuôi thương hiệu vào đây: `layout.tsx` đã có khuôn
    // `%s | vnfarmstay.vn`, nối thêm sẽ thành hai đuôi chồng nhau và tiêu đề dài
    // quá mức hiển thị trên trang kết quả tìm kiếm.
    title: `Farmstay tại ${vung.ten}`,
    description: ghepMoTa([
      [vung.tomTat],
      [
        `Nông sản: ${vung.nongSan}.`,
        `Nông sản: ${vung.nongSan.split(" · ").slice(0, 3).join(" · ")}.`,
        `Nông sản: ${vung.nongSan.split(" · ").slice(0, 2).join(" · ")}.`,
      ],
      [`${vung.muaDep}.`, `${vung.muaDep.split(";")[0]}.`],
    ]),
    canonical: `/vung/${vung.slug}`,
    ogImage: ogRieng(vung.ten, vung.diaDanh),
    updatedAt: NGAY_CAP_NHAT_VUNG,
    keywords: [
      `farmstay ${vung.ten.toLowerCase()}`,
      "du lịch nông nghiệp",
      ...vung.diaDanh.split(" · ").map((d) => `farmstay ${d.toLowerCase()}`),
    ],
  });
}

export default async function VungPage({ params }: Props) {
  const { d: dk, dv, duong } = await khungMayChu();
  const { slug } = await params;
  const vung = timVung(slug);
  if (!vung) notFound();

  /* Farmstay thuộc vùng này — nối bằng `vungSlug`, khớp thẳng mã với mã.
     ⚠️ Bản cũ so CHUỖI địa danh với tên tỉnh (`vung.diaDanh.includes(f.province)`):
     farm ở "Lâm Đồng" chỉ lọt vào vùng nào có chữ "Lâm Đồng" trong địa danh, sai
     một dấu là rơi khỏi mọi vùng mà build vẫn xanh. Chưa có hồ sơ nào nên mảng
     rỗng và khối tự ẩn — đó là hành vi đúng. */
  const farmTrongVung = FARMSTAYS.filter((f) => f.vungSlug === vung.slug);
  const farmstayCuaVung: CollectionItem[] = farmTrongVung.map((f) => ({
    name: f.ten,
    url: `/farmstay/${f.slug}`,
  }));

  const lanCan = vungLanCan(vung.slug);

  /* Nối theo ngữ cảnh với Xuyên Việt Farmstay, chỉ ở vùng có điểm dừng thật.
     Hiến pháp cấm nối web anh em ở chân trang toàn site; ở đây mỗi liên kết là một nơi cụ thể trong vùng. */
  const diemXuyenViet = diemXuyenVietCua(vung.slug);
  const xuyenViet = ECOSYSTEM.find(
    (e) => e.url === "https://xuyenvietfarmstay.vn"
  );

  /* Mạng lưới hai chiều: trang vùng dẫn sang ba trục kia, và ba trục kia dẫn ngược
     lại đây. Mỗi liên kết kèm lý do nối — không gợi ý ngẫu nhiên để tăng lượt xem. */
  const khamPhaTiep: MucKhamPha[] = [
    ...tuyenTheoVung(vung.slug).map((t) => ({
      href: `/tuyen/${t.slug}`,
      nhan: t.ten,
      loai: "Tuyến",
      vaySao: `${vung.ten} là một điểm dừng trên tuyến này — ${t.doDai.toLowerCase()}.`,
    })),
    ...traiNghiemTheoVung(vung.slug).map((t) => ({
      href: `/trai-nghiem/${t.slug}`,
      nhan: t.ten,
      loai: "Trải nghiệm",
      vaySao: `Làm được ở ${vung.ten}, và ở cả những vùng khác cùng nghề.`,
    })),
    ...muaTheoVung(vung.slug).map((m) => ({
      href: `/mua/${m.slug}`,
      nhan: m.ten,
      loai: "Mùa",
      vaySao: `${m.thang} — quãng ${vung.ten} vào độ đẹp.`,
    })),
  ];

  const schemas = graph([
    collectionPageSchema({
      path: `/vung/${vung.slug}`,
      name: `Farmstay tại ${vung.ten}`,
      description: vung.tomTat,
      items: farmstayCuaVung,
    }),
    breadcrumbSchema([
      { name: "Trang chủ", url: "/" },
      { name: "Bản đồ vùng", url: "/tour-farmstay" },
      { name: vung.ten, url: `/vung/${vung.slug}` },
    ]),
  ]);

  const khoi = [
    { nhan: "Nông sản làm nên bản sắc", noiDung: vung.nongSan },
    { nhan: "Mùa đẹp nhất", noiDung: vung.muaDep },
    { nhan: "Cách đi và thời điểm", noiDung: vung.cachDi },
    { nhan: "Ứng xử tôn trọng địa phương", noiDung: vung.ungXu },
  ];

  return (
    <>
      <Navbar />
      <JsonLd schema={schemas} />
      <main
        id="main"
        data-su-kien-tai="route_view"
        data-sk-vung={vung.slug}
        style={{ background: "var(--bg-deep)" }}
      >
        <section
          className="plasma-bg motif-x nen-rung"
          style={{
            background: "linear-gradient(160deg,#143018,#1c4122 60%,#143018)",
            padding: "64px 24px 72px",
            textAlign: "center",
          }}
        >
          <span className="section-kicker reveal">{dv(vung.diaDanh)}</span>
          <h1
            className="shine reveal"
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(1.9rem, 4vw, 2.9rem)",
              fontWeight: 700,
              marginBottom: 18,
              maxWidth: 820,
              margin: "0 auto 18px",
            }}
          >
            {dk("Farmstay tại")} {dv(vung.ten)}
          </h1>
          <p
            style={{
              color: "var(--text-muted)",
              maxWidth: 640,
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            {dv(vung.tomTat)}
          </p>
        </section>

        <div
          style={{ maxWidth: 880, margin: "0 auto", padding: "36px 24px 88px" }}
        >
          <BreadcrumbNav
            items={[
              { name: "Bản đồ vùng", href: "/tour-farmstay" },
              { name: vung.ten, href: `/vung/${vung.slug}` },
            ]}
          />

          <section style={{ marginBottom: 40 }}>
            <h2
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "1.35rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: 14,
              }}
            >
              {dk("Điều gì làm nên vùng đất này")}
            </h2>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.9 }}>
              {dv(vung.dacTrung)}
            </p>
          </section>

          <section style={{ marginBottom: 40 }}>
            <h2
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "1.35rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: 18,
              }}
            >
              {dk("Cần biết trước khi đi")}
            </h2>
            {/* 4 thẻ ⇒ lưới 2 cột. Trước đó `minmax(260px,1fr)` cho ra 3 cột trong
                khung 880px, nên thẻ thứ tư rơi xuống một mình và để trống hai ô. */}
            <dl
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(340px,100%),1fr))",
                gap: 16,
              }}
            >
              {khoi.map((k) => (
                <div
                  key={k.nhan}
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-lg)",
                    padding: "22px 20px",
                  }}
                >
                  <dt
                    style={{
                      fontSize: "0.8125rem",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--gold)",
                      marginBottom: 10,
                    }}
                  >
                    {dv(k.nhan)}
                  </dt>
                  <dd
                    style={{
                      margin: 0,
                      color: "var(--text-muted)",
                      lineHeight: 1.8,
                      fontSize: "0.95rem",
                    }}
                  >
                    {dv(k.noiDung)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section style={{ marginBottom: 40 }}>
            <h2
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "1.35rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: 14,
              }}
            >
              {dk("Việc nhà nông làm thử được ở đây")}
            </h2>
            <ul style={{ display: "grid", gap: 10 }}>
              {vung.viecNhaNong.map((v) => (
                <li
                  key={v}
                  style={{
                    color: "var(--text-muted)",
                    lineHeight: 1.8,
                    paddingLeft: 18,
                    borderLeft: "2px solid var(--gold-border)",
                  }}
                >
                  {dv(v)}
                </li>
              ))}
            </ul>
          </section>

          {DIEM_DEN_NGOAI[vung.slug] && (
            <p
              style={{
                color: "var(--text-muted)",
                lineHeight: 1.8,
                marginBottom: 40,
              }}
            >
              {dv(DIEM_DEN_NGOAI[vung.slug].truoc)}{" "}
              <a
                href={DIEM_DEN_NGOAI[vung.slug].url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--gold)" }}
              >
                {dv(DIEM_DEN_NGOAI[vung.slug].anchor)}
              </a>
              {dv(DIEM_DEN_NGOAI[vung.slug].sau)}
            </p>
          )}

          {xuyenViet && diemXuyenViet.length > 0 && (
            <section style={{ marginBottom: 40 }}>
              <h2
                style={{
                  fontFamily: "var(--font-display), serif",
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  marginBottom: 14,
                }}
              >
                {dk("Xuyên Việt Farmstay đã ghé vùng này")}
              </h2>
              <p
                style={{
                  color: "var(--text-muted)",
                  lineHeight: 1.85,
                  marginBottom: 18,
                }}
              >
                {xuyenViet.label}: {dv(xuyenViet.vaiTro)}.{" "}
                {dk(
                  "Các chuyến đi đã dừng ở những nơi dưới đây trong vùng; mỗi liên kết mở trang ghi chép của nơi ấy trên xuyenvietfarmstay.vn. vnfarmstay.vn chưa xác minh hồ sơ của các nơi này."
                )}
              </p>
              <ul
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fill,minmax(min(260px,100%),1fr))",
                  gap: 10,
                }}
              >
                {diemXuyenViet.map((d) => (
                  <li key={d.url} style={{ minWidth: 0 }}>
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 12,
                        minHeight: 44,
                        padding: "11px 14px",
                        background: "var(--bg-card)",
                        border: "1px solid var(--border)",
                        borderRadius: "var(--radius-lg)",
                        textDecoration: "none",
                        overflowWrap: "anywhere",
                      }}
                    >
                      <span
                        style={{
                          flexShrink: 0,
                          fontSize: "0.8125rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          color: "var(--gold)",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {d.nam}
                      </span>
                      <span
                        style={{
                          color: "var(--text-primary)",
                          fontSize: "0.95rem",
                          lineHeight: 1.5,
                        }}
                      >
                        {dv(d.ten)}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Danh sách farmstay của vùng — hiện chưa có hồ sơ nào. */}
          <section
            style={{
              marginBottom: 40,
              background: "var(--bg-card)",
              border: "1px solid var(--gold-border)",
              borderRadius: "var(--radius-lg)",
              padding: "26px 24px",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "1.2rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: 12,
              }}
            >
              {dk("Farmstay ở")} {dv(vung.ten)}
            </h2>
            {farmstayCuaVung.length > 0 ? (
              /* Bản đồ + danh sách liên kết đi kèm. Khối tự ẩn khi vùng chưa có
                 farm nào, nên nhánh này chỉ chạy khi thật sự có gì để chỉ. */
              <BanDoFarmstay
                farmstays={farmTrongVung}
                tieuDe={`${dk("Farmstay trên bản đồ")} ${vung.ten}`}
                moTa="Bấm một điểm trên bản đồ để mở hồ sơ farm. Danh sách bên dưới đi tới đúng những nơi ấy."
              />
            ) : (
              <>
                <p
                  style={{
                    color: "var(--text-muted)",
                    lineHeight: 1.85,
                    marginBottom: 16,
                  }}
                >
                  {dk(
                    "Chưa có hồ sơ farmstay nào của vùng này trên trang. Chúng ta chỉ đăng những nơi đã đi tới tận nơi, nên danh sách sẽ dày lên từng cái một chứ không đầy ngay."
                  )}
                </p>
                <a
                  href={duong("/dang-farmstay")}
                  data-su-kien="join_ecosystem_cta_click"
                  data-sk-tu={`vung/${vung.slug}`}
                  style={{
                    display: "inline-block",
                    padding: "11px 22px",
                    borderRadius: 22,
                    border: "1px solid var(--gold-border)",
                    color: "var(--gold)",
                    fontWeight: 600,
                    fontSize: "0.88rem",
                    textDecoration: "none",
                  }}
                >
                  {dk("Bạn có farmstay ở")} {dv(vung.ten)}
                  {dk("? Giới thiệu với chúng ta →")}
                </a>
              </>
            )}
          </section>

          {/* Điểm đến tiếp theo — chọn theo khoảng cách địa lý thật, không ngẫu nhiên */}
          <section>
            <h2
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "1.35rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: 6,
              }}
            >
              {dk("Điểm đến tiếp theo trên hành trình")}
            </h2>
            <p
              style={{
                color: "var(--text-dim)",
                fontSize: "1rem",
                marginBottom: 18,
              }}
            >
              {dk("Hai vùng gần")} {dv(vung.ten)}{" "}
              {dk("nhất — nối được vào cùng một chuyến đi.")}
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
                gap: 16,
              }}
            >
              {lanCan.map((v) => (
                <a
                  key={v.slug}
                  href={`/vung/${v.slug}`}
                  data-su-kien="related_destination_click"
                  data-sk-tu={vung.slug}
                  data-sk-den={v.slug}
                  style={{
                    display: "block",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-lg)",
                    padding: "22px 20px",
                    textDecoration: "none",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display), serif",
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      color: "var(--gold)",
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    {dv(v.ten)}
                  </span>
                  <span
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.9rem",
                      lineHeight: 1.75,
                    }}
                  >
                    {dv(v.tomTat)}
                  </span>
                </a>
              ))}
            </div>

            <KhamPhaTiep
              tieuDe="Điểm đến tiếp theo trên hành trình"
              dan="Gợi ý theo tuyến đi, theo việc nhà nông và theo nhịp mùa — mỗi mục nói rõ vì sao nó liên quan tới vùng này."
              muc={khamPhaTiep}
            />

            <p
              style={{
                marginTop: 28,
                color: "var(--text-dim)",
                fontSize: "1rem",
              }}
            >
              {dk(
                "Nội dung vùng rà soát lần cuối 19/08/2026. Lịch mùa là nhịp chung của vùng — thời tiết mỗi năm mỗi khác, nên hãy hỏi lại chủ farm trước khi đặt vé."
              )}{" "}
              <a
                href={duong("/tour-farmstay")}
                style={{
                  /* ≥44px — đo 26/08/2026 chỉ được 41px. Nằm cuối một đoạn văn
                     nên dùng inline-flex để không đẩy lệch dòng chữ quanh nó. */
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 44,
                  color: "var(--gold)",
                }}
              >
                {dk("Xem bản đồ đủ 9 vùng →")}
              </a>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
