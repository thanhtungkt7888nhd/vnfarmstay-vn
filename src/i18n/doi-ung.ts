/** Bảng trang đối ứng: đường trang bản gốc → slug bản ngoại (dùng chung mọi thứ tiếng ngoại, chữ Latin).
 *  Thêm bằng: node Web/CODEWEB/da-ngon-ngu.mjs them-trang … (không sửa tay). */
export const DOI_UNG: Record<string, string> = {
  "/": "/",
  "/farmstay-la-gi": "/what-is-farmstay",
  "/ve-chung-toi": "/about",
  "/lien-he": "/contact",
  "/phuong-phap-xac-minh": "/verification-method",
  "/chu-farmstay": "/for-hosts",
  "/tour-farmstay": "/farmstay-tours",
  "/trai-nghiem": "/experiences",
  "/tuyen": "/routes",
  "/mua": "/seasons",
  "/tuyen/[slug]": "/routes/[slug]",
  "/mua/[slug]": "/seasons/[slug]",
  "/vung/[slug]": "/regions/[slug]",
  "/trai-nghiem/[slug]": "/experiences/[slug]",
};
