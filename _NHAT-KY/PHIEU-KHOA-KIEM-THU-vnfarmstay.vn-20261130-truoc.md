# PHIEU-KHOA-KIEM-THU vnfarmstay.vn 20261130 (do nen vong 1, truoc)

CHUA len ban that - dang o nhanh vong/hoan-thien-20261130 tren may nay, commit 8d8bcc4+, xem tai http://localhost:3017 (next start)

Engine: check-luat v5.29 - Vendor md5 a80bd8ff - trung goc (da dong bo o pha 0)
Lenh: node wf.mjs cham vnfarmstay.vn --day-du (anh chup 30/30 route, khop ma; HTML that 30/30; CI success)

TONG: 92 PASS - 50 WARN - 1 FAIL / 143 cong

## FAIL (1)
- a11y.25-contrast: HA TANG, khong phai web sai mau. Thieu thu vien culori trong node_modules (package.json KHONG khai culori; them goi = cho Ong). Tuong phan da do tay tren ban dung that o buoc nhan dien: 0 loi that, con du la chu so trang tri.

## BAO OAN may do (khong tinh loi web)
code.1-manifest, code.3-ci, ops.2-readme, qa.6, qa.11 (tep co that, may do sai goc); a11y.9-khai-ngon-ngu (10 trang /en lang=en dung, may doi chieu locales[0]); content/exp/seo.44-45 thieu site-config.ts (kien truc rieng, KHONG ket luan dat).

## WARN that, web tu sua duoc
layout.18 text-wrap - mot.1 linear (wave/god-rays la vong lap hop le) - perf.4 raw-img (1 tep) - layout.20 measure % - layout.24 spacing - seo.30 title /en 71 ky tu (4 trang) - seo.31 mo ta 8 trang ngoai 120-160 - seo.36 /phap-ly chi 1 lien ket noi bo - aeo.12 1 tra loi FAQ 76 tu - aes.41 kicker dai (/en).

## Cho Ong / ngoai web
DON-SEO 3 viec (Person @id lech giua hai web khac, anchor lap ten, dan tin nhiem tu dulichtratap.vn): viec cua /mang-luoi-seo, khong nam trong ma web nay.

Khoa: CHUA DAT - vi 1 FAIL ha tang + WARN o tren. Khong phai loi hien phap.

SKILL KE: /nang-tc-vn - sua WARN that o muc tren
