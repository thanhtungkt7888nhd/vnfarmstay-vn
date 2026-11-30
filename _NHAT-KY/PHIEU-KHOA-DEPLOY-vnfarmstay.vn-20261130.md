# PHIEU-KHOA-DEPLOY vnfarmstay.vn 20261130

DA LEN BAN THAT: https://vnfarmstay.vn - main b4a098d (gop 3 vong, 2 cha cdbade6 + 3364e5e), Vercel vnfarmstay-axthgsh4g READY, tao 16:03 ICT.
Duong B, Ong chon A (gop roi day). origin/main..HEAD = 0 truoc do sau.

Do sau deploy (do-sau-deploy.mjs): 12 DAT, 1 CANH BAO, 0 ROT, 0 CHUA DO.
Trang chu 200 596 ms, sitemap 71 URL (truoc 71), Lighthouse di dong HN 96 / TC 100 / TH 100 / SEO 100, LCP 2807 ms, CLS 0, TBT 56 ms, GA4 + Clarity CO.
CANH BAO: may bao "public/ khong co tep khoa IndexNow" trong khi public/vnfarmstay2026indexnow.txt ton tai (may do khong nhan ten khoa khong phai hex) - bao oan, ghi cho /bao-tri-luat.
Mat tren ban that: trang chu 1440 va /vung/tay-nguyen-ca-phe 390 hien dung nhan dien moi (nen nga, hero xanh rung, logo X, Lora + Lato).

KE HOACH LUI: diem lui vnfarmstay-ip5picuko (19h truoc). Lenh (chi chay khi Ong noi "lui di"): vercel rollback https://vnfarmstay-ip5picuko-thanhtungkt7888nhds-projects.vercel.app
Lui khi: trang chu/sitemap/robots khong 200, sitemap < 71, loi console moi, form chinh hong.

CON MO: 4 goi high qua next-sanity (cho Ong), buoc npm audit trong CI, DON-SEO cap mang, bien Vercel thieu (SANITY_WEBHOOK_SECRET, TELEGRAM_*, VNFARMSTAY_SHEET_URL, GSC_SERVICE_ACCOUNT_JSON), phong tieu de Lora hay Be Vietnam Pro.
Registry: HO-KHAU-WEB va ENTITY-GRAPH da co san vnfarmstay.vn (khong can ghi them).

SKILL KE: /van-hanh-web - T+1, T+7, T+28
