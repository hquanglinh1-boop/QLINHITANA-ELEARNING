export interface AssetPreset {
  id: string;
  name: string;
  englishName: string;
  category: 'ui_office' | 'sticker_cartoon' | 'school_subject' | 'career' | 'fluent_3d' | 'noto_emoji';
  categoryLabel: string;
  symbol: string; // The emoji char, custom SVG path, or high-quality illustration representation
  tags: string[]; // English tags for easy English search
  desc: string;
  color: string; // Gradient color theme for high quality rendering
}

export const ASSET_PRESETS: AssetPreset[] = [
  // --- nhóm 1: UI & văn phòng (ui_office) ---
  {
    id: "asset-laptop",
    name: "Máy tính xách tay",
    englishName: "Laptop computer",
    category: "ui_office",
    categoryLabel: "UI & Văn phòng",
    symbol: "💻",
    tags: ["laptop", "computer", "screen", "keyboard", "coding", "tech", "office", "workstation"],
    desc: "Biểu tượng máy tính văn phòng, phục vụ đắc lực học tập lập trình.",
    color: "from-slate-700 to-slate-900"
  },
  {
    id: "asset-keyboard",
    name: "Bàn phím cơ chuyên nghiệp",
    englishName: "Mechanical keyboard",
    category: "ui_office",
    categoryLabel: "UI & Văn phòng",
    symbol: "⌨️",
    tags: ["keyboard", "typing", "input", "hardware", "click", "keys"],
    desc: "Bàn phím cơ khí cho các mô-đun rèn luyện gõ phím nhanh 10 ngón.",
    color: "from-zinc-700 to-zinc-900"
  },
  {
    id: "asset-textbook",
    name: "Sách giáo khoa tự chọn",
    englishName: "Stack of textbooks",
    category: "ui_office",
    categoryLabel: "UI & Văn phòng",
    symbol: "📚",
    tags: ["books", "textbook", "read", "library", "study", "education", "literature"],
    desc: "Chồng sách giáo trình tích lũy học vấn, lật mở tri thức mới.",
    color: "from-amber-600 to-yellow-500"
  },
  {
    id: "asset-pencil",
    name: "Bút chì phác thảo",
    englishName: "Pencil sketch",
    category: "ui_office",
    categoryLabel: "UI & Văn phòng",
    symbol: "✏️",
    tags: ["pencil", "pen", "write", "draw", "sketch", "note", "creative"],
    desc: "Bút chì phác họa ý tưởng bản kế hoạch đầu đời của bé.",
    color: "from-orange-500 to-amber-400"
  },
  {
    id: "asset-ruler",
    name: "Thước đo khoảng cách",
    englishName: "Ruler layout",
    category: "ui_office",
    categoryLabel: "UI & Văn phòng",
    symbol: "📐",
    tags: ["ruler", "measure", "math", "geometry", "triangle", "scale"],
    desc: "Thước kẻ tam giác đắc lực cho các bài toán dựng hình học.",
    color: "from-teal-500 to-emerald-400"
  },
  {
    id: "asset-folder",
    name: "Thư mục hệ thống",
    englishName: "System folder directory",
    category: "ui_office",
    categoryLabel: "UI & Văn phòng",
    symbol: "🗂️",
    tags: ["folder", "directory", "file", "index", "storage", "organize"],
    desc: "Sắp xếp ngăn nắp học liệu thành chuyên đề gọn gàng.",
    color: "from-blue-600 to-cyan-500"
  },
  {
    id: "asset-paperclip",
    name: "Kẹp giấy liên kết",
    englishName: "Paperclip link",
    category: "ui_office",
    categoryLabel: "UI & Văn phòng",
    symbol: "🖇️",
    tags: ["paperclip", "clip", "attach", "link", "join", "office"],
    desc: "Kết nối tài liệu, đính kèm bảng tự đánh giá rèn luyện.",
    color: "from-neutral-500 to-neutral-700"
  },
  {
    id: "asset-backpack",
    name: "Balo đến trường",
    englishName: "School backpack",
    category: "ui_office",
    categoryLabel: "UI & Văn phòng",
    symbol: "🎒",
    tags: ["backpack", "bag", "school", "kids", "travel", "supplies"],
    desc: "Chiếc balo chứa đựng hành lý kiến thức tiến thẳng tương lai.",
    color: "from-rose-600 to-pink-500"
  },

  // --- nhóm 2: Hoạt hình & Nhãn dán (sticker_cartoon) ---
  {
    id: "asset-wise-owl",
    name: "Cú tri thức khôn ngoan",
    englishName: "Wise smart owl sticker",
    category: "sticker_cartoon",
    categoryLabel: "Hoạt hình & Nhãn dán",
    symbol: "🦉",
    tags: ["owl", "bird", "wise", "smart", "teacher", "avatar", "sticker"],
    desc: "Truyền đạt sự thông thái, kiên định hỗ trợ giải quyết bài tập khó.",
    color: "from-amber-700 to-amber-900"
  },
  {
    id: "asset-studying-frog",
    name: "Chú ếch xanh hiếu học",
    englishName: "Smart frog student sticker",
    category: "sticker_cartoon",
    categoryLabel: "Hoạt hình & Nhãn dán",
    symbol: "🐸",
    tags: ["frog", "toad", "nature", "green", "sticker", "cute", "mascot"],
    desc: "Đại sứ môi trường, nhạy bén và yêu thích khám phá sinh học.",
    color: "from-emerald-600 to-green-500"
  },
  {
    id: "asset-stem-dino",
    name: "Khủng long STEM bạo chúa",
    englishName: "Cute dino sticker",
    category: "sticker_cartoon",
    categoryLabel: "Hoạt hình & Nhãn dán",
    symbol: "🦕",
    tags: ["dino", "dinosaur", "stem", "dragon", "extinct", "history", "sticker"],
    desc: "Bạn nhỏ thời tiền sử, truyền trí tò mò khảo cổ học khoa học vũ trụ.",
    color: "from-indigo-600 to-blue-500"
  },
  {
    id: "asset-creative-unicorn",
    name: "Kỳ lân ước mơ rực sỡ",
    englishName: "Rainbow magical unicorn sticker",
    category: "sticker_cartoon",
    categoryLabel: "Hoạt hình & Nhãn dán",
    symbol: "🦄",
    tags: ["unicorn", "pony", "magic", "dream", "rainbow", "creative", "sticker"],
    desc: "Khen thưởng sự phá cách vượt bậc, khát vọng tạo điều phi thường.",
    color: "from-fuchsia-500 to-pink-400"
  },
  {
    id: "asset-clever-fox",
    name: "Cáo đỏ mưu lược tinh ranh",
    englishName: "Clever orange fox sticker",
    category: "sticker_cartoon",
    categoryLabel: "Hoạt hình & Nhãn dán",
    symbol: "🦊",
    tags: ["fox", "clever", "agent", "strategy", "orange", "mammal", "sticker"],
    desc: "Mascot khéo léo giải các bài tập tình huống lập trình logic.",
    color: "from-orange-600 to-red-500"
  },
  {
    id: "asset-panda-reader",
    name: "Gấu trúc đọc sách mộc mạc",
    englishName: "Comical panda reader sticker",
    category: "sticker_cartoon",
    categoryLabel: "Hoạt hình & Nhãn dán",
    symbol: "🐼",
    tags: ["panda", "bear", "read", "book", "cute", "bamboo", "sticker"],
    desc: "Kêu gọi tự học rèn luyện bền bỉ mỗi ngày, không ngại gian khó.",
    color: "from-slate-600 to-slate-800"
  },
  {
    id: "asset-rocket-launcher",
    name: "Tên lửa bứt phá tốc độ",
    englishName: "Rocket spaceship launching sticker",
    category: "sticker_cartoon",
    categoryLabel: "Hoạt hình & Nhãn dán",
    symbol: "🚀",
    tags: ["rocket", "space", "launch", "fly", "speed", "success", "future"],
    desc: "Học tập không giới hạn, bứt phá bục vinh quang vươn tầm ngân hà.",
    color: "from-red-600 to-orange-500"
  },
  {
    id: "asset-palette-sticker",
    name: "Bảng sắc màu thăng hoa",
    englishName: "Artist palette custom sticker",
    category: "sticker_cartoon",
    categoryLabel: "Hoạt hình & Nhãn dán",
    symbol: "🎨",
    tags: ["palette", "paint", "art", "creative", "color", "brush", "sticker"],
    desc: "Nhấn mạnh tinh thần hội họa phong phú đa sắc màu cuộc sống.",
    color: "from-violet-600 to-rose-400"
  },

  // --- nhóm 3: Môn học & Trường học (school_subject) ---
  {
    id: "asset-abacus",
    name: "Toán Số học & Bàn tính",
    englishName: "Math abacus tool",
    category: "school_subject",
    categoryLabel: "Môn học & Trường học",
    symbol: "🗮",
    tags: ["math", "abacus", "calculator", "numbers", "arithmetic", "count"],
    desc: "Toán tư duy siêu tốc, rèn nếp tập trung tính toán đỉnh cao.",
    color: "from-amber-500 to-yellow-600"
  },
  {
    id: "asset-testtube",
    name: "Lọ Thí nghiệm Hóa Học",
    englishName: "Chemical test tube experiment",
    category: "school_subject",
    categoryLabel: "Môn học & Trường học",
    symbol: "🧪",
    tags: ["chemistry", "science", "experiment", "tube", "liquid", "lab", "biology"],
    desc: "Hóa học diệu kỳ khai phóng, tạo hợp chất kiến thức tuyệt vời.",
    color: "from-emerald-500 to-lime-500"
  },
  {
    id: "asset-globe",
    name: "Địa lý & Quả địa cầu",
    englishName: "Geography world globe rotation",
    category: "school_subject",
    categoryLabel: "Môn học & Trường học",
    symbol: "🌍",
    tags: ["geography", "globe", "earth", "world", "map", "space", "nature"],
    desc: "Địa lý địa hình và lịch sử thế giới, mở mang tầm nhìn năm châu.",
    color: "from-blue-500 to-sky-400"
  },
  {
    id: "asset-dna",
    name: "Sinh học & Chuỗi DNA",
    englishName: "Biology DNA double helix chain",
    category: "school_subject",
    categoryLabel: "Môn học & Trường học",
    symbol: "🧬",
    tags: ["biology", "dna", "gene", "science", "life", "cell", "research"],
    desc: "Bản đồ tế bào sinh vật học, trân trọng vạn vật đời sống.",
    color: "from-teal-600 to-green-400"
  },
  {
    id: "asset-history-bow",
    name: "Lịch sử & Cung tên cổ",
    englishName: "History ancient bow arrow conflict",
    category: "school_subject",
    categoryLabel: "Môn học & Trường học",
    symbol: "🏹",
    tags: ["history", "bow", "arrow", "ancient", "warrior", "sử thi", "vietnam"],
    desc: "Ôn lại những trang oanh liệt dựng nước, hào hùng bất khuất.",
    color: "from-amber-800 to-yellow-900"
  },
  {
    id: "asset-literature-book",
    name: "Văn học & Cuốn sách mở",
    englishName: "Literature open book novel poetry",
    category: "school_subject",
    categoryLabel: "Môn học & Trường học",
    symbol: "📖",
    tags: ["literature", "book", "poetry", "read", "writer", "lessons"],
    desc: "Thắp lửa tâm hồn, mài giũa phong cách hành văn mượt mà đầy ý văn.",
    color: "from-rose-500 to-orange-400"
  },

  // --- nhóm 4: Nghề nghiệp (career) ---
  {
    id: "asset-coder",
    name: "Lập trình viên tương lai",
    englishName: "Developer software engineer coder",
    category: "career",
    categoryLabel: "Nghề nghiệp",
    symbol: "🧑‍💻",
    tags: ["coder", "programmer", "developer", "engineer", "software", "ai", "keyboard"],
    desc: "Làm chủ máy tính, chỉ huy các thuật toán robot biến ước mơ thành hiện thực.",
    color: "from-cyan-600 to-blue-700"
  },
  {
    id: "asset-astronaut",
    name: "Phi hành gia vũ trụ",
    englishName: "Astronaut space explorer cosmos",
    category: "career",
    categoryLabel: "Nghề nghiệp",
    symbol: "🧑‍🚀",
    tags: ["astronaut", "space", "cosmos", "rocket", "stars", "planet", "explorer"],
    desc: "Chinh phục khoảng không vô tận, đáp xuống những vùng đất tinh tú.",
    color: "from-indigo-600 to-purple-700"
  },
  {
    id: "asset-scientist",
    name: "Nhà khoa học phát minh",
    englishName: "Laboratory scientist research micro",
    category: "career",
    categoryLabel: "Nghề nghiệp",
    symbol: "🧑‍🔬",
    tags: ["scientist", "lab", "research", "microscope", "chemistry", "inventor"],
    desc: "Tìm tòi nguyên lý tự nhiên, tạo ra những phát minh đột phá nâng tầm nhân loại.",
    color: "from-emerald-600 to-teal-700"
  },
  {
    id: "asset-artist",
    name: "Họa sĩ kiến thiết mỹ thuật",
    englishName: "Creative artist designer painter",
    category: "career",
    categoryLabel: "Nghề nghiệp",
    symbol: "🧑‍🎨",
    tags: ["artist", "paint", "canvas", "designer", "brush", "creative", "draw"],
    desc: "Vẽ bức tranh muôn màu rực rỡ, trang trí thế gian thêm rộn rã yêu đời.",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: "asset-doctor",
    name: "Bác sĩ tận tâm cứu người",
    englishName: "Medical doctor health stetho provider",
    category: "career",
    categoryLabel: "Nghề nghiệp",
    symbol: "🧑‍⚕️",
    tags: ["doctor", "cardio", "health", "nurse", "clinic", "hospital", "stetho"],
    desc: "Y bác sĩ túc trực chở che, xoa dịu những nỗi đau cứu giúp bao cuộc đời.",
    color: "from-emerald-500 to-blue-600"
  },
  {
    id: "asset-teacher",
    name: "Giáo viên dẫn dắt tài năng",
    englishName: "Teacher school guide math history",
    category: "career",
    categoryLabel: "Nghề nghiệp",
    symbol: "🧑‍🏫",
    tags: ["teacher", "instructor", "lesson", "mentor", "school", "lecture"],
    desc: "Ngọn hải đăng khai sáng học thức, uốn nắn từng mầm non tinh hoa quốc gia.",
    color: "from-blue-600 to-cyan-600"
  },

  // --- nhóm 5: 3D Emojis (fluent_3d) ---
  {
    id: "asset-diamond-3d",
    name: "Kim cương đá quý 3D",
    englishName: "Shiny 3D crystal diamond premium badge",
    category: "fluent_3d",
    categoryLabel: "3D Emojis (Fluent)",
    symbol: "💎",
    tags: ["diamond", "crystal", "gem", "3d", "shiny", "bright", "badge", "reward"],
    desc: "Phần thưởng đá quý lửng lơ rực sắc đại diện cho sự kiên trì quý báu.",
    color: "from-blue-400 to-cyan-300"
  },
  {
    id: "asset-cup-3d",
    name: "Cúp Vàng vô địch 3D",
    englishName: "3D gold cup winner trophy prize reward",
    category: "fluent_3d",
    categoryLabel: "3D Emojis (Fluent)",
    symbol: "🏆",
    tags: ["trophy", "cup", "winner", "gold", "prize", "3d", "glory", "champion"],
    desc: "Biểu trưng bảng vàng vinh danh nhà vô địch, nhận số điểm tuyệt đối.",
    color: "from-yellow-400 to-amber-500"
  },
  {
    id: "asset-target-3d",
    name: "Bia mục tiêu tiêu điểm 3D",
    englishName: "3D arrow target bullseye focal point focus",
    category: "fluent_3d",
    categoryLabel: "3D Emojis (Fluent)",
    symbol: "🎯",
    tags: ["target", "bullseye", "arrow", "focus", "aim", "goal", "3d", "accuracy"],
    desc: "Cam kết tinh thần tập trung không sao lãng, thẳng tiến tới mục tiêu.",
    color: "from-red-500 to-orange-400"
  },
  {
    id: "asset-bulb-3d",
    name: "Ý tưởng Bóng đèn 3D",
    englishName: "3D glowing yellow lightbulb idea inspiration",
    category: "fluent_3d",
    categoryLabel: "3D Emojis (Fluent)",
    symbol: "💡",
    tags: ["bulb", "lightbulb", "idea", "creative", "spark", "inspiration", "3d"],
    desc: "Vực dậy trí óc linh hoạt, lóe lên sáng kiến cải tiến thần kỳ.",
    color: "from-yellow-300 to-amber-400"
  },
  {
    id: "asset-rocket-3d",
    name: "Tên lửa vũ trụ 3D",
    englishName: "3D space rocket booster launch startup",
    category: "fluent_3d",
    categoryLabel: "3D Emojis (Fluent)",
    symbol: "🚀",
    tags: ["rocket", "3d", "space", "launch", "flight", "boost", "startup"],
    desc: "Mô phỏng 3D tên lửa nổi bật, bay cao đưa bài giảng lột xác sinh động.",
    color: "from-rose-500 to-orange-500"
  },
  {
    id: "asset-gamepad-3d",
    name: "Tay cầm điều khiển 3D",
    englishName: "3D retro gaming gamepad controller play",
    category: "fluent_3d",
    categoryLabel: "3D Emojis (Fluent)",
    symbol: "🎮",
    tags: ["gamepad", "controller", "play", "game", "retro", "playstation", "3d"],
    desc: "Đánh dấu thử thách minigame kịch tính bùng nổ của GPRO Playtech.",
    color: "from-purple-500 to-indigo-500"
  },

  // --- nhóm 6: Noto Emojis (noto_emoji) ---
  {
    id: "asset-puzzle-noto",
    name: "Mảnh ghép xếp hình Noto",
    englishName: "Flat colorful puzzle piece logic game",
    category: "noto_emoji",
    categoryLabel: "Noto Emojis",
    symbol: "🧩",
    tags: ["puzzle", "piece", "jigsaw", "logic", "noto", "kids", "cooperation"],
    desc: "Sự liên kết chiến thuật tư duy đồng đội phản hồi tốt.",
    color: "from-sky-500 to-indigo-500"
  },
  {
    id: "asset-noto-crown",
    name: "Vương miện hoàng gia Noto",
    englishName: "Google Noto gold royal crown success reward",
    category: "noto_emoji",
    categoryLabel: "Noto Emojis",
    symbol: "👑",
    tags: ["crown", "royal", "queen", "king", "noto", "gold", "success"],
    desc: "Phù hiệu tôn vinh thành tích xuất sắc rạng ngời của học sinh.",
    color: "from-amber-400 to-yellow-500"
  },
  {
    id: "asset-noto-bell",
    name: "Chuông vàng báo thức Noto",
    englishName: "Yellow alert notification school bell sound",
    category: "noto_emoji",
    categoryLabel: "Noto Emojis",
    symbol: "🔔",
    tags: ["bell", "alarm", "ring", "school", "noto", "sound", "notification"],
    desc: "Chuông reo báo hiệu thời gian đếm ngược học bài đã hết.",
    color: "from-amber-500 to-yellow-400"
  },
  {
    id: "asset-noto-teddy",
    name: "Gấu bông ấm áp Noto",
    englishName: "Brown fuzzy teddy bear cute toy kid",
    category: "noto_emoji",
    categoryLabel: "Noto Emojis",
    symbol: "🧸",
    tags: ["teddy", "bear", "toy", "cute", "kids", "noto", "brown"],
    desc: "Mascot xoa dịu áp lực tâm lý học tập cho học sinh Tiểu học.",
    color: "from-amber-700 to-amber-800"
  },
  {
    id: "asset-noto-candy",
    name: "Kẹo mút dâu ngọt Noto",
    englishName: "Sweet lollipop strawberry candy snack",
    category: "noto_emoji",
    categoryLabel: "Noto Emojis",
    symbol: "🍭",
    tags: ["lollipop", "candy", "sweet", "strawberry", "kids", "noto", "snack"],
    desc: "Quà tặng ngọt ngào kẹo ngọt khích lệ bé vượt qua chặng đường dài.",
    color: "from-pink-500 to-rose-450"
  },
  {
    id: "asset-noto-balloon",
    name: "Bóng bay rực rỡ Noto",
    englishName: "Red floating party celebration balloon air",
    category: "noto_emoji",
    categoryLabel: "Noto Emojis",
    symbol: "🎈",
    tags: ["balloon", "party", "celebration", "red", "air", "noto", "sky"],
    desc: "Bóng bay bay bổng chào mừng buổi lễ tuyên dương trạng nguyên nhỏ.",
    color: "from-rose-600 to-red-400"
  }
];
