/**
 * Ghép mô tả meta 120-160 ký tự từ chữ ĐÃ CÓ trên trang, không thêm dữ kiện mới.
 * Vì sao: cổng seo.31 bắt mô tả quá ngắn/dài; mô tả dài bị Google cắt giữa câu.
 */

const TOI_DA = 160;

/** Mỗi nhóm là các phương án xếp dài → ngắn; lấy phương án đầu tiên còn vừa khung. */
export function ghepMoTa(nhom: string[][], toiDa = TOI_DA): string {
  let ket = "";
  for (const phuongAn of nhom) {
    const chon = phuongAn.find(
      (p) => p && (ket ? `${ket} ${p}` : p).length <= toiDa
    );
    if (chon) ket = ket ? `${ket} ${chon}` : chon;
  }
  return ket;
}

/** Chữ cái đầu viết thường, để nối vào giữa câu. */
export function haChu(s: string): string {
  return s ? s.charAt(0).toLowerCase() + s.slice(1) : s;
}

/** Tên vùng rút gọn: bỏ phần sau dấu gạch dài ("Tây Nguyên — thủ phủ cà phê" → "Tây Nguyên"). */
export function tenVungNgan(ten: string): string {
  return ten.split(" — ")[0];
}

/**
 * Rút lời tự khai về ≤160 ký tự bằng cách cắt ở ranh giới câu rồi ranh giới mệnh đề.
 * Chỉ giữ nguyên văn phần đầu, không viết lại. Lời đã vừa khung thì trả nguyên.
 */
export function rutLoiTuKhai(loi: string, toiDa = TOI_DA): string {
  if (loi.length <= toiDa) return loi;
  const cau = loi.split(/(?<=[.!?])\s+/);
  let ket = "";
  let dung = 0;
  for (const c of cau) {
    const thu = ket ? `${ket} ${c}` : c;
    if (thu.length > toiDa) break;
    ket = thu;
    dung += 1;
  }
  const tiep = cau[dung];
  if (tiep && ket.length < 120) {
    const menhDe = tiep.replace(/[.!?]$/, "").split(/,\s+/);
    let them = "";
    for (const m of menhDe) {
      const thu = them ? `${them}, ${m}` : m;
      if ((ket ? `${ket} ${thu}.` : `${thu}.`).length > toiDa) break;
      them = thu;
    }
    if (them) ket = ket ? `${ket} ${them}.` : `${them}.`;
  }
  return ket;
}

/** Tiêu đề tuyến: đuôi dài chỉ giữ khi cả tiêu đề (đã nối " | vnfarmstay.vn", 15 ký tự) còn ≤60. */
export function tieuDeTuyen(ten: string): string {
  const dai = `${ten} — hành trình farmstay`;
  return dai.length + 15 <= 60 ? dai : `${ten} · hành trình`;
}
