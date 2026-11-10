# BAI-VIET vnfarmstay.vn 20261110 (pha 5/9 vong-hoan-thien)

MUC TIEU: dua seo.30 (title 30-60) va seo.31 (desc 120-160) ve khoang cho cac trang khong phai phap ly.
DIEU KIEN XONG: tsc 0 loi, build qua, HTML build dung khoang. TRAN: 1 vong.

## Ket luan
Web khong co WARN noi dung bai viet that. Ngoai title/meta khong co can cu, BO phan con lai (khong lam cho co). Khong viet bai moi, khong dung giao dien.

## Da sua (chi doi chu co san, khong them dau lieu)
| Trang | Truoc | Sau (do tren HTML build) |
|---|---|---|
| trang chu title | 61 | 57 (bo "cua") |
| trang chu desc (SITE_DESCRIPTION) | 164 | 159 |
| ve-chung-toi title | 61 | 57 |
| ve-chung-toi desc | 174 | 159 (dao cau, giu nguyen y) |
| dang-farmstay title | 61 | 43 (bo lap ten thuong hieu, hau to tu them) |

Do: cach doc `.next/server/app/<trang>.html`. wf cham --day-du doc HTML song (chua deploy) nen seo.30/31 phan sua chi doi sau deploy.

## Quyet dinh thay Ong: 3
1. Bo "cua" khoi tagline trong title trang chu / ve-chung-toi (khong doi SITE_TAGLINE o noi khac).
2. Doi cau trong desc ve-chung-toi (giu nguyen tu, bo "Cau chuyen va", doi dau "—" thanh dau phay/hai cham).
3. dang-farmstay title bo "len vnfarmstay.vn" vi hau to da co ten.

## Cho Ong: 3
- seo.31 chinh-sach-bao-mat (104) va phap-ly (109): trang phap ly, khong dung.
- seo.36 phap-ly chi 1 link noi bo: trang phap ly, khong dung.

SKILL KE: /kiem-thu-web — do lai seo.30/31 tren ban deploy sau khi Ong cho len.
