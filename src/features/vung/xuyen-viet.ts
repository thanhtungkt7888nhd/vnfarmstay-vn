/**
 * Điểm dừng của Xuyên Việt Farmstay theo vùng, để trang `/vung/[slug]` dẫn sang đúng trang ghi chép.
 * Nguồn: xuyenvietfarmstay-vn/_NHAT-KY/NOI-VNFARMSTAY-xuyenvietfarmstay.vn-20261130.md, đọc 30/11/2026.
 * Ghép vùng theo tỉnh trong `diaDanh` của `data.ts`; chỉ chép tên và URL, không chép mô tả của web kia.
 */
export interface DiemXuyenViet {
  nam: number;
  ten: string;
  url: string;
}

export const DIEM_XUYEN_VIET: Record<string, readonly DiemXuyenViet[]> = {
  "duyen-hai-mien-trung": [
    {
      nam: 2023,
      ten: "Làng Gò Cỏ",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2023/lang-go-co",
    },
    {
      nam: 2023,
      ten: "Nông trại Lò Gạch Cũ",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2023/lo-gach-cu",
    },
    {
      nam: 2023,
      ten: "V-Village Đà Nẵng",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2023/v-village-a-nang",
    },
    {
      nam: 2023,
      ten: "Narasa Hills",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2023/narasa-hills",
    },
    {
      nam: 2023,
      ten: "Thái Gia Trang- The Mosaic of Huế",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2023/thai-gia-trang-garden",
    },
    {
      nam: 2024,
      ten: "Farmstay & Camping Hương Rừng",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/farmstay-camping-huong-rung",
    },
    {
      nam: 2025,
      ten: "Làng Gò Cỏ",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2025/lang-go-co",
    },
    {
      nam: 2025,
      ten: "Thành cổ Quảng Ngãi",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2025/thanh-co-quang-ngai",
    },
    {
      nam: 2025,
      ten: "HTX DLCD Yêu chuộng Hòa bình Sơn Mỹ",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2025/htx-dlcd-yeu-chuong-hoa-binh-son-my",
    },
    {
      nam: 2025,
      ten: "HTX Cộng đồng điều phối Du lịch Bình Châu",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2025/htx-cong-dong-dieu-phoi-du-lich-binh-chau",
    },
    {
      nam: 2025,
      ten: "Làng Củi Lũ Hội An",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2025/lang-cui-lu-hoi-an",
    },
    {
      nam: 2025,
      ten: "Đồi Cừu Hải Vân",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2025/doi-cuu-hai-van",
    },
    {
      nam: 2025,
      ten: "An Hạnh homes",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2025/an-hanh-homes",
    },
    {
      nam: 2026,
      ten: "An Hạnh Homes",
      url: "https://xuyenvietfarmstay.vn/diem-den/an-hanh-home",
    },
    {
      nam: 2026,
      ten: "Làng cổ Lộc Yên",
      url: "https://xuyenvietfarmstay.vn/diem-den/lang-co-loc-yen",
    },
    {
      nam: 2026,
      ten: "Vườn Sâm Ngọc Linh",
      url: "https://xuyenvietfarmstay.vn/diem-den/vuon-sam-ngoc-linh",
    },
    {
      nam: 2026,
      ten: "Leaf Village & Farm Làng Lá",
      url: "https://xuyenvietfarmstay.vn/diem-den/leaf-village-farm-lang-la",
    },
    {
      nam: 2026,
      ten: "Mây Tắk Pổ",
      url: "https://xuyenvietfarmstay.vn/diem-den/may-tak-po",
    },
    {
      nam: 2026,
      ten: "Đền thờ Thần Sâm",
      url: "https://xuyenvietfarmstay.vn/diem-den/den-tho-than-sam",
    },
    {
      nam: 2026,
      ten: "Dak Drinh Lodge",
      url: "https://xuyenvietfarmstay.vn/diem-den/dak-drinh-lodge",
    },
  ],
  "tay-nguyen-ca-phe": [
    {
      nam: 2024,
      ten: "BAZANA Homestay n’ Garden",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/bazana-homestay-n-garden",
    },
    {
      nam: 2024,
      ten: "Biển Hồ Village",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/bien-ho-village",
    },
    {
      nam: 2024,
      ten: "Thành phố Pleiku - Tỉnh Gia Lai",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/thanh-pho-pleiku-tinh-gia-lai",
    },
    {
      nam: 2024,
      ten: "Zin's Homestay Pleiku",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/zin-s-homestay-pleiku",
    },
    {
      nam: 2024,
      ten: "Công Ty Cổ Phần Cội Nguồn Cà Phê Việt",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/cong-ty-co-phan-coi-nguon-ca-phe-viet",
    },
    {
      nam: 2024,
      ten: "Công Ty Nông Sản Sấy Số 1",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/cong-ty-nong-san-say-so-1",
    },
    {
      nam: 2024,
      ten: "HTX Nông nghiệp và Du lịch Phú Nông – Buôn Đôn",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/htx-nong-nghiep-va-du-lich-phu-buon-don",
    },
    {
      nam: 2024,
      ten: "Đảo Thỏ Camping Phú Nông Farm",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/dao-tho-camping-phu-nong-farm",
    },
    {
      nam: 2024,
      ten: "Chí Phèo Homestay",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/chi-pheo-homestay",
    },
    {
      nam: 2024,
      ten: "Lâu Đài Yến - Buôn Đôn",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/lau-dai-yen-buon-don",
    },
    {
      nam: 2024,
      ten: "KDL Sinh Thái Troh Bư Buôn Đôn",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/kdl-sinh-thai-troh-bu-buon-don",
    },
    {
      nam: 2024,
      ten: "Huyện Buôn Đôn - Tỉnh Đăk Lăk",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/huyen-buon-don-tinh-dak-lak",
    },
    {
      nam: 2024,
      ten: "Tỉnh Đăk Lăk",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/tinh-dak-lak",
    },
    {
      nam: 2024,
      ten: "Enjoy Coffee – Xưởng Ca cao",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/enjoy-coffee-xuong-ca-cao",
    },
    {
      nam: 2024,
      ten: "Ngô Gia Trang",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/ngo-gia-trang",
    },
    {
      nam: 2024,
      ten: "Nhà Hàng K'Jang",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/nha-hang-k-jang",
    },
    {
      nam: 2026,
      ten: "Resort Đắk Ke Măng Đen",
      url: "https://xuyenvietfarmstay.vn/diem-den/khach-san-dak-ke",
    },
    {
      nam: 2026,
      ten: "KonKe Ruộng Farmstay",
      url: "https://xuyenvietfarmstay.vn/diem-den/kon-ke-ruong-farmstay",
    },
    {
      nam: 2026,
      ten: "Trang Trại Mọng Nước Măng Đen",
      url: "https://xuyenvietfarmstay.vn/diem-den/trang-trai-mong-nuoc-mang-den",
    },
    {
      nam: 2026,
      ten: "Nhà Rông Làng Kép",
      url: "https://xuyenvietfarmstay.vn/diem-den/nha-rong-lang-kep",
    },
    {
      nam: 2026,
      ten: "Fair Farm Vietnam",
      url: "https://xuyenvietfarmstay.vn/diem-den/fair-farm-vietnam",
    },
    {
      nam: 2026,
      ten: "Hưng Định Eco Farm",
      url: "https://xuyenvietfarmstay.vn/diem-den/hung-dinh-eco-farm",
    },
    {
      nam: 2026,
      ten: "Si Farmstay",
      url: "https://xuyenvietfarmstay.vn/diem-den/si-farmstay",
    },
    {
      nam: 2026,
      ten: "Vườn Chanh dây Global G.A.P",
      url: "https://xuyenvietfarmstay.vn/diem-den/vuon-chanh-day-global-gap",
    },
    {
      nam: 2026,
      ten: "Xưởng rượu The Ricky Distillery",
      url: "https://xuyenvietfarmstay.vn/diem-den/xuong-ruou-ricky-farm",
    },
    {
      nam: 2026,
      ten: "Sky Garden Ẩm Thực Tây Nguyên",
      url: "https://xuyenvietfarmstay.vn/diem-den/sky-garden-future-farm",
    },
    {
      nam: 2026,
      ten: "Homestay Cái Gùi Tà Đùng",
      url: "https://xuyenvietfarmstay.vn/diem-den/cai-gui-ta-dung",
    },
    {
      nam: 2026,
      ten: "Organic Coffee - Future Farm",
      url: "https://xuyenvietfarmstay.vn/diem-den/organic-coffee-future-farm",
    },
    {
      nam: 2026,
      ten: "Enjoy Factory Coffee - EJ Farm",
      url: "https://xuyenvietfarmstay.vn/diem-den/enjoy-factory-coffee",
    },
  ],
  "cao-nguyen-lam-vien": [
    {
      nam: 2024,
      ten: "Kala Campark",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/kala-campark",
    },
    {
      nam: 2024,
      ten: "Cat’s Farm",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2024/cat-s-farm",
    },
    {
      nam: 2026,
      ten: "Cao Lan Hamlet",
      url: "https://xuyenvietfarmstay.vn/diem-den/cao-lan-hamlet",
    },
    {
      nam: 2026,
      ten: "Cat Farm",
      url: "https://xuyenvietfarmstay.vn/diem-den/cats-farm",
    },
    {
      nam: 2026,
      ten: "Future Coffee Farm",
      url: "https://xuyenvietfarmstay.vn/diem-den/future-coffee-farm",
    },
  ],
  "nang-gio-nam-trung-bo": [
    {
      nam: 2023,
      ten: "Me Homestay",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2023/me-homestay",
    },
    {
      nam: 2023,
      ten: "Coffee panorama Mũi Dinh",
      url: "https://xuyenvietfarmstay.vn/ky-niem/diem-don-2023/coffee-panorama-mui-dinh",
    },
    {
      nam: 2026,
      ten: "Farm Ba Tường Suối Tiên",
      url: "https://xuyenvietfarmstay.vn/diem-den/farm-ba-tuong-suoi-tien",
    },
  ],
};

export function diemXuyenVietCua(slug: string): readonly DiemXuyenViet[] {
  return DIEM_XUYEN_VIET[slug] ?? [];
}
