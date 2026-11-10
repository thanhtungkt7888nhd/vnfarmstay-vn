pha 0 · dong-bo-doi-web · DAT · DONG-BO-MAY-KIEM-20261110 · 096e656..be90b28 · md5 795db617->46f8a8cc
pha 1 · kiem-thu-web · DAT · PHIEU-KHOA-KIEM-THU-20261110 · 2b3c876..b66f07b · nen 96P/45W/1F
pha 2 · bao-mat-web · BO · viec con lai vung Ong
pha 6,8 · giao-dien/hieu-ung · BO · khong co can cu may bao
pha 7 · bo-cuc-web · HOAN · chua cham duoc kho rong (Chrome that khong ket noi)
pha 5 · nang-cap-bai-viet · DAT · BAI-VIET-20261110 · eaa8c6b..3f00294 · seo.30 3->0 trang, seo.31 4->2 (2 trang phap ly chua) tren ban build
pha 3,4 · nang-tc / seo · HOAN · thi truong chua khai
pha 9 · kiem-thu-web (sau) · DAT · PHIEU-KHOA-KIEM-THU-20261110-sau · 9dd2750..520e13b · GOP 96/45/1 -> 96/45/1 (ma moi 97/44/1)

# KET LUAN VONG: CHUA-XONG
Cai thien that (ma, chua deploy): seo.30 WARN->PASS (3 trang title 61 ky tu -> 57/57/43); seo.31 4 -> 2 trang (con 2 trang phap ly). Khong hoi quy; hien phap 45 trang 0 vi pham, kiem-seo 45/45, vong du khach 33/33, uy tin 27/27. Ban song GOP chua doi vi chua deploy.
Vi sao CHUA-XONG: pha 3,4 chua chay (thi truong chua khai), pha 7 chua cham duoc bo cuc kho rong (Chrome that khong ket noi).
## Quyet dinh thay Ong
- Pha 0: gieo them 2 tep du lieu may (tu-dien-tu-ghep-vn.json, hieu-ung-nang.json)
- Pha 5: bo "cua" o title trang chu + ve-chung-toi; dao cau desc ve-chung-toi; dang-farmstay bo lap ten thuong hieu
- Pha 9: coi 1 luot thu-uy-tin loi phong Google la nhieu mang, chay lai sach
## Cho Ong
- Khai thi truong VN/QT roi /seo-toan-dien (DON-SEO 7 viec, muc 1-5 phai soi hien phap) va nang-tc
- Mo Chrome that kho rong de /bo-cuc-web (layout.18/20/23, ux.18)
- Next 16.2.4 -> 16.4.1, npm audit trong ci.yml, ma Clarity tren Vercel
- 2 trang phap ly: seo.31 (chinh-sach-bao-mat 104, phap-ly 109 ky tu), seo.36 phap-ly 1 link noi bo
- DESIGN-DNA dong "Hieu ung da chon" (mot.9)
- Ung vien vong sau: 5 title, 27 description ngoai khoang tren cac trang ngoai 20 route cua cong seo.30/31
- Deploy de ban song bat kip ma
SKILL KE: /deploy-web (tuy chon, 1 thay doi nho title/meta, chua cai thien lon) hoac /seo-toan-dien sau khi Ong chot thi truong
