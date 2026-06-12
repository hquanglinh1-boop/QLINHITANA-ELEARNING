export interface ObjectPreset {
  id: string;
  name: string;
  englishName: string;
  category: 'all' | 'avatar' | 'character' | 'illustration' | 'symbol' | 'science_edu' | 'virtual_lab';
  categoryLabel: string;
  visualIcon: string; // Big symbol/emoji representation
  tags: string[];
  desc: string;
  creator: string; // e.g. "PhET Colorado (Việt hoá)" or "GPRO Studio"
  badgeColor: string; // Tailwind class
  // Configuration details for actual interactive runtime simulation
  simType?: 'lever_balance' | 'area_algebra' | 'light_refraction' | 'circuit_physics' | 'fraction_pizza' | 'gravity_orbit' | 'ph_scale';
  simLabel?: string;
  initialValue?: number;
}

export const OBJECT_LIBRARY_PRESETS: ObjectPreset[] = [
  // --- KHOA HỌC & GIÁO DỤC (PhET Colorado) ---
  {
    id: "phet_lever_balance",
    name: "PhET: Thí nghiệm đòn bẩy & Cân bằng lực",
    englishName: "PhET Balance Point & Lever Simulation",
    category: "science_edu",
    categoryLabel: "Khoa học & giáo dục",
    visualIcon: "⚖️",
    tags: ["phet", "physics", "balance", "lever", "weight", "force", "math"],
    desc: "Mô phỏng cân bằng trọng lực chính xác từ đại học Colorado. Giúp bé tìm hiểu về cánh tay đòn, mô-men lực và luật đòn bẩy.",
    creator: "PhET Colorado (Việt hoá bởi GPRO)",
    badgeColor: "bg-teal-600 border-teal-400 text-teal-100",
    simType: "lever_balance",
    simLabel: "Học cụ Đòn bẩy lực"
  },
  {
    id: "phet_area_algebra",
    name: "PhET: Mô hình Đồ họa diện tích & Đại số",
    englishName: "PhET Area Model Algebra",
    category: "science_edu",
    categoryLabel: "Khoa học & giáo dục",
    visualIcon: "📐",
    tags: ["phet", "math", "area", "algebra", "multiplication", "geometry"],
    desc: "Trực quan hoá phép nhân đa thức, phân số và số tự nhiên thông qua băm nhỏ các mảnh diện tích hình chữ nhật.",
    creator: "PhET Colorado (Việt hoá bởi GPRO)",
    badgeColor: "bg-rose-600 border-rose-400 text-rose-100",
    simType: "area_algebra",
    simLabel: "Bảng diện tích Đại số"
  },
  {
    id: "phet_light_refraction",
    name: "PhET: Định luật Khúc xạ ánh sáng (Ray Bending)",
    englishName: "PhET Bending Light Experiment",
    category: "science_edu",
    categoryLabel: "Khoa học & giáo dục",
    visualIcon: "🔦",
    tags: ["phet", "physics", "light", "refraction", "wave", "laser", "optics"],
    desc: "Chiếu tia laser qua các môi trường không khí, nước, thủy tinh để kiểm chứng định luật Snell và hiện tượng phản xạ toàn phần ảo.",
    creator: "PhET Colorado (Việt hoá)",
    badgeColor: "bg-blue-600 border-blue-400 text-blue-100",
    simType: "light_refraction",
    simLabel: "Hộp quang học khúc xạ"
  },
  {
    id: "phet_circuit_physics",
    name: "PhET: Lắp ráp Mạch điện xoay chiều một chiều",
    englishName: "PhET Circuit Construction Kit",
    category: "science_edu",
    categoryLabel: "Khoa học & giáo dục",
    visualIcon: "🔋",
    tags: ["phet", "physics", "circuit", "electricity", "battery", "resistor", "lightbulb"],
    desc: "Môi trường giả lập đấu nối dây điện, pin, công tắc và bóng đèn chịu tải. Quan sát dòng electron di chuyển trực quan sống động.",
    creator: "PhET Colorado (Việt hoá)",
    badgeColor: "bg-amber-600 border-amber-400 text-amber-100",
    simType: "circuit_physics",
    simLabel: "Bảng dây điện STEM"
  },
  {
    id: "phet_fraction_pizza",
    name: "PhET: Phân chia Phân số hình tròn (Pizza)",
    englishName: "PhET Fractions Shading Simulator",
    category: "science_edu",
    categoryLabel: "Khoa học & giáo dục",
    visualIcon: "🍕",
    tags: ["phet", "math", "fraction", "pizza", "circle", "division", "study"],
    desc: "Visual trực quan từng lát cắt chiếc bánh pizza tròn giúp trẻ nhận thức tức thì khái niệm tử số, mẫu số của toán cấp 1.",
    creator: "PhET Colorado (Việt hoá)",
    badgeColor: "bg-indigo-600 border-indigo-400 text-indigo-100",
    simType: "fraction_pizza",
    simLabel: "Lát phân số Pizza"
  },

  // --- THÍ NGHIỆM ẢO (virtual_lab) ---
  {
    id: "vlab_gravity_orbit",
    name: "VLab: Trọng trường & Quỹ đạo hành tinh",
    englishName: "Virtual Lab Gravity and Orbit Simulator",
    category: "virtual_lab",
    categoryLabel: "Thí nghiệm ảo",
    visualIcon: "🪐",
    tags: ["vlab", "space", "gravity", "orbit", "planet", "earth", "sun"],
    desc: "Điều chỉnh khối lượng Mặt Trời, Trái Đất để coi lực hút vạn vật kéo hành tinh đi vào đúng quỹ đạo elip hay văng ra không gian.",
    creator: "GPRO Virtual Lab",
    badgeColor: "bg-purple-600 border-purple-400 text-purple-100",
    simType: "gravity_orbit",
    simLabel: "Vũ trụ lực giả lập"
  },
  {
    id: "vlab_ph_scale",
    name: "VLab: Thang đo pH dung dịch Axit - Bazơ",
    englishName: "Virtual Lab pH Scale indicator",
    category: "virtual_lab",
    categoryLabel: "Thí nghiệm ảo",
    visualIcon: "🧪",
    tags: ["vlab", "chemistry", "ph", "acid", "water", "base", "indicator"],
    desc: "Nhúng quỳ tím đo độ pH của nước rửa chén, xà phòng, nước lọc hay nước ép cam để phân biệt nhanh độ kiềm tính axit.",
    creator: "GPRO Virtual Labs",
    badgeColor: "bg-emerald-600 border-emerald-400 text-emerald-100",
    simType: "ph_scale",
    simLabel: "Cảm biến điện tử pH"
  },

  // --- NHÂN VẬT (character) ---
  {
    id: "char_wise_owl",
    name: "Cú tri thức thông thái",
    englishName: "Wise Owl Character Assistant",
    category: "character",
    categoryLabel: "Nhân vật",
    visualIcon: "🦉",
    tags: ["wise", "owl", "animal", "assistant", "teacher", "character"],
    desc: "Cú học thuật túc trực chỉ bảo, đưa lời bình luận hóm hỉnh.",
    creator: "GPRO Mascot Studio",
    badgeColor: "bg-yellow-600/30 border-yellow-500/50 text-yellow-350"
  },
  {
    id: "char_stem_dino",
    name: "Khủng long STEM bạo chúa",
    englishName: "STEM Dino mascot",
    category: "character",
    categoryLabel: "Nhân vật",
    visualIcon: "🦕",
    tags: ["dino", "mascot", "tyranno", "history", "character"],
    desc: "Bạn nhỏ thời khủng long tinh nghịch truyền lửa đam mê khảo cổ.",
    creator: "GPRO Mascot Studio",
    badgeColor: "bg-indigo-600/30 border-indigo-500/50 text-indigo-350"
  },
  {
    id: "char_frog",
    name: "Chú ếch xanh hiếu học",
    englishName: "Smart frog student mascot",
    category: "character",
    categoryLabel: "Nhân vật",
    visualIcon: "🐸",
    tags: ["frog", "toad", "nature", "character", "green"],
    desc: "Ếch nhảy bắt câu hỏi ngẫu nhiên và giải toán tư duy siêu tốc.",
    creator: "GPRO Mascot Studio",
    badgeColor: "bg-emerald-600/30 border-emerald-500/50 text-emerald-350"
  },

  // --- ÁNH ĐẠI DIỆN (avatar) ---
  {
    id: "avatar_young_boy",
    name: "Avatar Học sinh chuyên toán",
    englishName: "Young boy student math avatar",
    category: "avatar",
    categoryLabel: "Ảnh đại diện",
    visualIcon: "👦",
    tags: ["avatar", "student", "boy", "kid", "math", "learner"],
    desc: "Ảnh đại diện học sinh chăm ngoan, chuyên rèn luyện thuật toán.",
    creator: "GPRO Avatars",
    badgeColor: "bg-sky-600/30 border-sky-500/40 text-sky-300"
  },
  {
    id: "avatar_smart_girl",
    name: "Avatar Học sinh nữ thông thái",
    englishName: "Smart girl student coding avatar",
    category: "avatar",
    categoryLabel: "Ảnh đại diện",
    visualIcon: "👧",
    tags: ["avatar", "student", "girl", "kid", "tech", "learner"],
    desc: "Học sinh nữ mê lập trình khối Scratch sáng tạo, say đắm đổi mới.",
    creator: "GPRO Avatars",
    badgeColor: "bg-rose-600/30 border-rose-500/40 text-rose-300"
  },
  {
    id: "avatar_robot_ai",
    name: "Avatar Robot GPRO AI trợ lực",
    englishName: "GPRO AI Assistant robot helper avatar",
    category: "avatar",
    categoryLabel: "Ảnh đại diện",
    visualIcon: "🤖",
    tags: ["avatar", "robot", "ai", "hardware", "cyber", "helper"],
    desc: "Bạn robot kim loại sẵn sàng tổng hợp lý thuyết khó chỉ trong 2 giây.",
    creator: "GPRO Avatars",
    badgeColor: "bg-purple-600/30 border-purple-500/40 text-purple-300"
  },

  // --- MINH HỌA (illustration) ---
  {
    id: "ill_solar_system",
    name: "Minh họa Hệ mặt trời vũ trụ",
    englishName: "Solar System galaxy space illustration",
    category: "illustration",
    categoryLabel: "Minh họa",
    visualIcon: "☀️",
    tags: ["galaxy", "solar", "system", "sun", "planets", "illustration", "astronomy"],
    desc: "Mô phỏng vị trí các thiên thể tự quay quanh tâm mặt trời rực rỡ.",
    creator: "GPRO Graphics",
    badgeColor: "bg-amber-600/30 border-amber-500/40 text-amber-300"
  },
  {
    id: "ill_cell_structure",
    name: "Minh họa Cấu trúc tế bào sinh vật",
    englishName: "Biological cell anatomy illustration",
    category: "illustration",
    categoryLabel: "Minh họa",
    visualIcon: "🧫",
    tags: ["cell", "anatomy", "biology", "microscope", "illustration"],
    desc: "Bản đồ phân cắt nhân tế bào, lục lạp và ti thể quang học sắc nét.",
    creator: "GPRO Graphics",
    badgeColor: "bg-green-600/30 border-green-500/40 text-green-300"
  },

  // --- BIỂU TƯỢNG (symbol) ---
  {
    id: "sym_award_trophy",
    name: "Cúp Vàng vô địch danh giá",
    englishName: "Grand winner golden trophy symbol reward",
    category: "symbol",
    categoryLabel: "Biểu tượng",
    visualIcon: "🏆",
    tags: ["trophy", "cup", "gold", "winner", "reward", "star", "symbol"],
    desc: "Chứng nhận thành tích tối cao rèn luyện đạt 100 điểm tuyệt đối.",
    creator: "GPRO Rewards",
    badgeColor: "bg-yellow-600/40 border-yellow-500/50 text-yellow-300"
  },
  {
    id: "sym_diamond_badge",
    name: "Ngôi sao Huy chương Kim Cương",
    englishName: "Diamond shiny precious jewel badge",
    category: "symbol",
    categoryLabel: "Biểu tượng",
    visualIcon: "💎",
    tags: ["diamond", "gem", "jewel", "rich", "premium", "gold", "symbol"],
    desc: "Khen thưởng sự nỗ lực bền bỉ vượt qua khó khăn dũng cảm.",
    creator: "GPRO Rewards",
    badgeColor: "bg-blue-600/40 border-blue-500/50 text-blue-300"
  }
];
