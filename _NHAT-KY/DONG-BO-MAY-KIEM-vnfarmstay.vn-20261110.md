# DONG BO MAY KIEM - vnfarmstay.vn - 20261110

- Ban vendor: SO-TAY/ (khong co SO-TAY-MAY-KIEM, khong ket)
- check-luat.mjs md5: 795db617 -> 46f8a8cc (= goc CODEWEB)
- snapshot-routes.mjs: 21fde76c, da trung goc, bo qua
- Gieo them 2 tep du lieu cua may (thieu thi layout.43 tu PASS N/A): tu-dien-tu-ghep-vn.json, hieu-ung-nang.json
- Khong chep: luat-pairs.json, luat.mjs, site-config
- wf cham (--source-only): 26 PASS, 5 WARN, 1 FAIL
  - FAIL a11y.25-contrast la HONG HA TANG: thieu culori (can npm ci), khong phai web sai mau. Khong cai theo gioi han quyen.
  - 4 WARN exp.* do khong thay site-config.ts (web khong dung dang nay), 1 WARN sec.7 npm audit trong CI: co san truoc dong bo, ngoai pham vi.
- Doi chung 2 chieu: may moi chay duoc tren web that; --doi-chung rieng khong ap dung (check-luat khong co co do).

SKILL KE: /kiem-thu-web - do lai bang may moi (wf cham --day-du) sau npm ci
