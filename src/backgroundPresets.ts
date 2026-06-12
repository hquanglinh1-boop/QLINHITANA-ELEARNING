export interface BackgroundPreset {
  id: string;
  name: string;
  category: 'abstract' | 'science' | 'creative' | 'history' | 'nature';
  categoryLabel: string;
  url: string; // The CSS background-image url or dataURI
  previewUrl: string; // URL or CSS value for rendering the preview in the grid
  isLight: boolean; // if true, dark text. if false, white text.
  recommendation: string;
}

// Low resource SVG creators with robust base64 encoding to support all browsers safely.
const makeSvgUri = (svgMarkup: string) => {
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svgMarkup)))}`;
};

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  // --- CHỦ ĐỀ 1: MÀU SẮC & TRỪU TƯỢNG (ABSTRACT) ---
  {
    id: "bg-abstract-gradient-default",
    name: "Gradient Cầu Vồng Nhạt",
    category: "abstract",
    categoryLabel: "Màu sắc & Trừu tượng",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fdf2f8"/>
            <stop offset="30%" stop-color="#f0fdf4"/>
            <stop offset="70%" stop-color="#eff6ff"/>
            <stop offset="100%" stop-color="#fefce8"/>
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#g)"/>
        <circle cx="200" cy="150" r="300" fill="#fbcfe8" opacity="0.15" filter="blur(80px)"/>
        <circle cx="1000" cy="650" r="400" fill="#fed7aa" opacity="0.15" filter="blur(100px)"/>
      </svg>
    `),
    previewUrl: "linear-gradient(135deg, #fdf2f8 0%, #f0fdf4 30%, #eff6ff 70%, #fefce8 100%)",
    isLight: true,
    recommendation: "Cọ bản nguyên sơ, nhẹ nhàng, thích hợp làm nền chung cho mọi loại bài giảng."
  },
  {
    id: "bg-mint-wave", // Hàng 1 Cột 2 (Xanh Mint Nhạt)
    name: "Sóng Xanh Mint Mát Lạnh",
    category: "abstract",
    categoryLabel: "Màu sắc & Trừu tượng",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#f0fdf4"/>
        <path d="M0,800 L0,500 Q300,550 600,450 T1200,600 L1200,800 Z" fill="#d1fae5" opacity="0.6"/>
        <path d="M0,800 L0,550 Q350,480 700,580 T1200,500 L1200,800 Z" fill="#a7f3d0" opacity="0.4"/>
      </svg>
    `),
    previewUrl: "linear-gradient(180deg, #f0fdf4 60%, #bbf7d0 100%)",
    isLight: true,
    recommendation: "Ô hàng 1 cột 2 khuyên dùng! Cực kỳ dịu mắt cho học sinh lớp 2, phối với nút cam 3D cực nổi."
  },
  {
    id: "bg-cream-wave", // Hàng 1 Cột 4 (Vàng Kem)
    name: "Sóng Bơ Vàng Kem",
    category: "abstract",
    categoryLabel: "Màu sắc & Trừu tượng",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#fefce8"/>
        <path d="M0,800 L0,450 Q300,550 700,400 T1200,550 L1200,800 Z" fill="#fef08a" opacity="0.5"/>
        <path d="M0,800 L0,520 Q350,460 650,560 T1200,480 L1200,800 Z" fill="#fde047" opacity="0.3"/>
      </svg>
    `),
    previewUrl: "linear-gradient(180deg, #fefce8 60%, #fef08a 100%)",
    isLight: true,
    recommendation: "Ô hàng 1 cột 4 khuyên dùng! Tạo cảm giác ấm áp, thân thiện và tràn đầy năng lượng tươi sáng."
  },
  {
    id: "bg-pink-wave", // Hàng 4 Cột 2 (Hồng Nhạt)
    name: "Sóng Hồng Kẹo Bông",
    category: "abstract",
    categoryLabel: "Màu sắc & Trừu tượng",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#fdf2f8"/>
        <path d="M0,800 L0,480 Q250,580 600,420 T1200,520 L1200,800 Z" fill="#fbcfe8" opacity="0.5"/>
        <path d="M0,800 L0,550 Q350,490 700,590 T1200,490 L1200,800 Z" fill="#f472b6" opacity="0.2"/>
      </svg>
    `),
    previewUrl: "linear-gradient(180deg, #fdf2f8 60%, #fbcfe8 100%)",
    isLight: true,
    recommendation: "Ô hàng 4 cột 2 khuyên dùng! Ngọt ngào và lãng mạn, kích thích bán cầu não nghệ thuật của học sinh."
  },
  {
    id: "bg-lavender-wave",
    name: "Khúc Hoa Oải Hương (Lavender)",
    category: "abstract",
    categoryLabel: "Màu sắc & Trừu tượng",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#faf5ff"/>
        <path d="M0,800 L0,530 Q300,450 600,550 T1200,455 L1200,800 Z" fill="#f3e8ff" opacity="0.7"/>
        <path d="M0,800 L0,580 Q300,510 650,600 T1200,520 L1200,800 Z" fill="#e9d5ff" opacity="0.4"/>
      </svg>
    `),
    previewUrl: "linear-gradient(180deg, #faf5ff 60%, #e9d5ff 100%)",
    isLight: true,
    recommendation: "Sóng tím nhạt sang trọng, kích thích sự tập trung và tư duy sâu lắng."
  },
  {
    id: "bg-coral-soft",
    name: "San Hô Mùa Hè",
    category: "abstract",
    categoryLabel: "Màu sắc & Trừu tượng",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#fff5f5"/>
        <path d="M0,800 L0,500 Q300,550 600,450 T1200,600 L1200,800 Z" fill="#ffe3e3" opacity="0.7"/>
        <path d="M0,800 L0,560 Q350,480 700,580 T1200,510 L1200,800 Z" fill="#ffc9c9" opacity="0.4"/>
      </svg>
    `),
    previewUrl: "linear-gradient(180deg, #fff5f5 60%, #ffc9c9 100%)",
    isLight: true,
    recommendation: "Tone cam đào coral dịu dàng, tạo nét tươi mầm cho mẫu bài học hoạt động ngoài trời."
  },

  // --- CHỦ ĐỀ 2: TOÁN HỌC & KHOA HỌC (SCIENCE) ---
  {
    id: "bg-science-grid",
    name: "Lưới Ô Vuông Khoa Học",
    category: "science",
    categoryLabel: "Toán học & Khoa học",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#f8fafc"/>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)"/>
        <circle cx="100" cy="100" r="15" fill="none" stroke="#94a3b8" stroke-width="1.5" opacity="0.4"/>
        <path d="M200,80 L230,120 L170,120 Z" fill="none" stroke="#94a3b8" stroke-width="1.5" opacity="0.4"/>
        <text x="1000" y="100" font-family="monospace" font-size="28" fill="#94a3b8" opacity="0.25">E=mc²</text>
        <text x="1050" y="300" font-family="monospace" font-size="24" fill="#94a3b8" opacity="0.25">f(x)=√x</text>
        <path d="M 800,200 Q 850,150 900,250 T 1100,200" fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.3"/>
        <circle cx="1050" cy="550" r="30" fill="none" stroke="#cbd5e1" stroke-width="1" opacity="0.4"/>
        <circle cx="1050" cy="550" r="10" fill="#94a3b8" opacity="0.3"/>
        <circle cx="1020" cy="530" r="5" fill="#38bdf8" opacity="0.5"/>
      </svg>
    `),
    previewUrl: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
    isLight: true,
    recommendation: "Lưới tọa độ tích hợp ký tự toán lý hóa nhạt, chuẩn chỉ chuyên hiệu cho các bài toán số học."
  },
  {
    id: "bg-science-blueprint",
    name: "Bản Phác Thảo Công Nghệ",
    category: "science",
    categoryLabel: "Toán học & Khoa học",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#0f172a"/>
        <defs>
          <pattern id="bGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#1e293b" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bGrid)"/>
        <text x="50" y="80" font-family="monospace" font-size="14" fill="#38bdf8" opacity="0.4">SYS_INIT_ONLINE // 100%</text>
        <path d="M0,800 Q300,500 600,700 T1200,600 L1200,800 Z" fill="#0369a1" opacity="0.2"/>
        <circle cx="600" cy="400" r="150" fill="none" stroke="#0284c7" stroke-width="1" stroke-dasharray="5,5" opacity="0.5"/>
        <circle cx="600" cy="400" r="80" fill="none" stroke="#38bdf8" stroke-width="1.5" opacity="0.3"/>
        <!-- Hexagon -->
        <polygon points="600,350 643,375 643,425 600,450 557,425 557,375" fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.4"/>
      </svg>
    `),
    previewUrl: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    isLight: false,
    recommendation: "Nền tối lập trình siêu ảo diệu, phù hợp với các mô đun Tin học trẻ, Lập trình Scratch và AI."
  },

  // --- CHỦ ĐỀ 3: NGHỆ THUẬT & SÁNG TẠO (CREATIVE) ---
  {
    id: "bg-creative-memphis",
    name: "Sáng Tạo Memphis Vui Ve",
    category: "creative",
    categoryLabel: "Nghệ thuật & Sáng tạo",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#fafaf9"/>
        {/* Memphis shapes */}
        <circle cx="100" cy="150" r="40" fill="#fecdd3" opacity="0.8"/>
        <polygon points="1050,100 1100,180 1000,180" fill="#fde047" opacity="0.7"/>
        <rect x="80" y="600" width="60" height="60" rx="10" transform="rotate(15 110 630)" fill="#bfdbfe" opacity="0.7"/>
        <path d="M950,600 Q980,550 1010,600 T1070,600" fill="none" stroke="#f43f5e" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
        <circle cx="600" cy="200" r="8" fill="#bc13fe" opacity="0.5"/>
        <circle cx="550" cy="550" r="12" fill="#10b981" opacity="0.5"/>
        <path d="M400,100 L450,120" stroke="#78716c" stroke-width="3" stroke-linecap="round"/>
        <path d="M410,130 L440,110" stroke="#78716c" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `),
    previewUrl: "linear-gradient(135deg, #fafaf9 0%, #f5f5f4 100%)",
    isLight: true,
    recommendation: "Cơ cấu hình thù tinh nghịch mầm non, kích hoạt sự tò mò và sáng tạo tối đa học đường."
  },
  {
    id: "bg-art-palette",
    name: "Vệt Bút Màu Cảm Thụ",
    category: "creative",
    categoryLabel: "Nghệ thuật & Sáng tạo",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#fffbeb"/>
        <!-- Paint splashes -->
        <path d="M100,200 C150,150 250,220 200,300 C180,350 120,380 90,320 Z" fill="#fbcfe8" opacity="0.5"/>
        <path d="M1000,150 C1050,110 1120,200 1080,250 C1040,300 950,230 1000,150 Z" fill="#fef08a" opacity="0.5"/>
        <path d="M850,550 Q950,580 900,680 T800,650 Z" fill="#bfdbfe" opacity="0.5"/>
        <circle cx="200" cy="600" r="120" fill="#a7f3d0" opacity="0.4" filter="blur(30px)"/>
        <!-- Pencil lines -->
        <path d="M500,50 L700,120" stroke="#eab308" stroke-width="2" stroke-dasharray="10,5" fill="none" opacity="0.6"/>
      </svg>
    `),
    previewUrl: "linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)",
    isLight: true,
    recommendation: "Màu nước loang và hạt hòa trộn bay bổng hoàn mỹ cho các tiết học Mỹ thuật, Âm nhạc."
  },

  // --- CHỦ ĐỀ 4: VĂN HỌC & LỊCH SỬ (HISTORY) ---
  {
    id: "bg-history-parchment",
    name: "Giấy Da Cổ Điển",
    category: "history",
    categoryLabel: "Văn học & Lịch sử",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#faf6ef"/>
        <!-- Old map elements -->
        <rect x="30" y="30" width="1140" height="740" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="8,4" opacity="0.3"/>
        <circle cx="1050" cy="200" r="50" fill="none" stroke="#b45309" stroke-width="1.5" opacity="0.4"/>
        <path d="M1050,140 L1050,260 M990,200 L1110,200" stroke="#b45309" stroke-width="1" opacity="0.3"/>
        <text x="1060" y="190" font-family="serif" font-size="12" fill="#b45309" opacity="0.5">N</text>
        <path d="M100,600 Q150,590 200,650 T300,610" fill="none" stroke="#b45309" stroke-width="1.5" stroke-linecap="round" opacity="0.3"/>
        <text x="100" y="580" font-family="serif" font-style="italic" font-size="14" fill="#78350f" opacity="0.4">Đại Việt quốc đồ</text>
      </svg>
    `),
    previewUrl: "linear-gradient(135deg, #faf6ef 0%, #f0e6d2 100%)",
    isLight: true,
    recommendation: "Map giả cổ nhuốm màu sử thi, cực kỳ tôn vinh bài học Lịch sử, Địa lý và Văn học cổ học cổ học."
  },
  {
    id: "bg-literature-poetry-lines",
    name: "Thi Ca Khuông Dòng Kẻ",
    category: "history",
    categoryLabel: "Văn học & Lịch sử",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#fcfaf2"/>
        <!-- Ruled manuscript lines -->
        <line x1="100" y1="150" x2="1100" y2="150" stroke="#f1e3c3" stroke-width="1.5"/>
        <line x1="100" y1="230" x2="1100" y2="230" stroke="#f1e3c3" stroke-width="1.5"/>
        <line x1="100" y1="310" x2="1100" y2="310" stroke="#f1e3c3" stroke-width="1.5"/>
        <line x1="100" y1="390" x2="1100" y2="390" stroke="#f1e3c3" stroke-width="1.5"/>
        <line x1="100" y1="470" x2="1100" y2="470" stroke="#f1e3c3" stroke-width="1.5"/>
        <line x1="100" y1="550" x2="1100" y2="550" stroke="#f1e3c3" stroke-width="1.5"/>
        <line x1="100" y1="630" x2="1100" y2="630" stroke="#f1e3c3" stroke-width="1.5"/>
        <line x1="100" y1="710" x2="1100" y2="710" stroke="#f1e3c3" stroke-width="1.5"/>
        <!-- Book sketch -->
        <path d="M1000,650 C1030,650 1050,670 1080,670 L1100,670 L1100,750 L1080,750 C1050,750 1030,730 1000,730 Z" fill="none" stroke="#d97706" stroke-width="2" opacity="0.25"/>
      </svg>
    `),
    previewUrl: "linear-gradient(180deg, #fcfaf2 0%, #f9f5e8 100%)",
    isLight: true,
    recommendation: "Các vết dòng kẻ bản thảo thanh lịch tinh tế định vị tâm trạng cho ngâm thơ tiếng Việt."
  },

  // --- CHỦ ĐỀ 5: THIÊN NHIÊN & ĐỜI SỐNG (NATURE) ---
  {
    id: "bg-notebook-ruled-page",
    name: "Trang Vở Ô Ly Học Sinh",
    category: "nature",
    categoryLabel: "Thiên nhiên & Đời sống",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#ffffff"/>
        <!-- Red margin line on the left -->
        <line x1="120" y1="0" x2="120" y2="800" stroke="#fda4af" stroke-width="2"/>
        <line x1="124" y1="0" x2="124" y2="800" stroke="#fda4af" stroke-width="1"/>
        <!-- Blue horizontal lines representing student notebook -->
        <defs>
          <pattern id="lines" width="100" height="30" patternUnits="userSpaceOnUse">
            <line x1="0" y1="30" x2="100" y2="30" stroke="#bfdbfe" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#lines)"/>
      </svg>
    `),
    previewUrl: "linear-gradient(90deg, #ffe4e6 10%, #ffffff 10%)",
    isLight: true,
    recommendation: "Thiết kế y hệt vở ô ly tiểu học, thân thuộc với con trẻ và tuyệt hảo nhất để đọc chép."
  },
  {
    id: "bg-notebook-kraft",
    name: "Giấy Kraft Ghi Chép Đậm",
    category: "nature",
    categoryLabel: "Thiên nhiên & Đời sống",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <rect width="100%" height="100%" fill="#e7d4b4"/>
        <defs>
          <pattern id="kDots" width="25" height="25" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1.2" fill="#c4a484" opacity="0.6"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#kDots)"/>
      </svg>
    `),
    previewUrl: "linear-gradient(135deg, #e7d4b4 0%, #dbbf94 100%)",
    isLight: true,
    recommendation: "Chất giấy Kraft xưa mộc mạc, tạo bối cảnh lý tưởng cho trải nghiệm hoạt động nhóm."
  },
  {
    id: "bg-board-green-clean",
    name: "Bảng Xanh Phớt Phấn",
    category: "nature",
    categoryLabel: "Thiên nhiên & Đời sống",
    url: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
        <defs>
          <linearGradient id="boardG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#064e3b"/>
            <stop offset="100%" stop-color="#022c22"/>
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#boardG)"/>
        <!-- Chalk dust effect -->
        <circle cx="300" cy="200" r="250" fill="#ffffff" opacity="0.04" filter="blur(60px)"/>
        <circle cx="900" cy="600" r="300" fill="#ffffff" opacity="0.03" filter="blur(80px)"/>
        <!-- Fine grids -->
        <defs>
          <pattern id="boardGrid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#047857" stroke-width="0.8" opacity="0.4"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#boardGrid)"/>
      </svg>
    `),
    previewUrl: "linear-gradient(135deg, #064e3b 0%, #022c22 100%)",
    isLight: false,
    recommendation: "Gợi không khí bảng lớp thân quen với phấn trắng bảng xanh chân thực nhất cho bục giảng."
  }
];
