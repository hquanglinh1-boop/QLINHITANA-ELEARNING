export interface GamePreset {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'custom' | 'fixed';
  categoryLabel: string;
  gameplayUrl?: string;
  details: string;
  useCase: string;
}

export const GAME_PRESETS: GamePreset[] = [
  // Nhóm 1: Game Tự Do Tùy Biến Nội Dung
  {
    id: "g-millionaire",
    title: "Ai Là Triệu Phú",
    description: "Trắc nghiệm kinh điển với giao diện game show, có các mốc điểm tăng dần. Rất hợp để tổng kết cuối bài/cuối chương với hiệu ứng hồi hộp.",
    icon: "💵",
    category: "custom",
    categoryLabel: "Tùy biến học liệu",
    useCase: "Phù hợp để ôn tập chương, tạo không khí kịch tính, hồi hộp cho học sinh.",
    details: "Hỗ trợ 15 câu hỏi phân cấp độ khó, 3 quyền trợ giúp tiêu chuẩn (50:50, Gọi điện, Khán giả)."
  },
  {
    id: "g-hangman",
    title: "🔤 Đoán Chữ Cái",
    description: "Tìm từ bí ẩn dựa trên gợi ý và số lượng chữ (kiểu trò 'Hangman'). Hợp để ôn luyện từ vựng hoặc củng cố định nghĩa thuật ngữ phức tạp.",
    icon: "🔤",
    category: "custom",
    categoryLabel: "Tùy biến học liệu",
    useCase: "Luyện phát triển vốn từ, ôn thuật ngữ chuyên ngành hoặc kiểm tra chính tả.",
    details: "Giao diện bảng chữ cái tương tác, gợi ý động, theo dõi số lượt đoán sai của học sinh."
  },
  {
    id: "g-escape",
    title: "🎮 Phòng Thoát Hiểm",
    description: "Kéo thả, sắp xếp từ khóa hoặc hình ảnh để 'thoát phòng'. Tạo cảm giác phiêu lưu, hợp khi muốn thiết kế ôn tập dưới dạng chuỗi nhiệm vụ liên hoàn.",
    icon: "🎮",
    category: "custom",
    categoryLabel: "Tùy biến học liệu",
    useCase: "Kích thích tư duy logic, giải quyết vấn đề và học tập qua nhiệm vụ lồng ghép liên tục.",
    details: "Thiết kế 3 phòng thử thách ghép tranh/mật mã, kết hợp đồng hồ đếm ngược kịch tính."
  },
  {
    id: "g-swiper",
    title: "🗺️ Quẹt Thẻ True/False",
    description: "Chạm hoặc quẹt thẻ sang trái/phải để chọn Đúng/Sai cho từng câu hỏi (giao diện kiểu Tinder). Phản xạ cực nhanh, hợp để kiểm định thần tốc kiến thức.",
    icon: "🗺️",
    category: "custom",
    categoryLabel: "Tùy biến học liệu",
    useCase: "Khởi động đầu giờ hoặc ôn tập nhanh gọn, kiểm tra nhận định đúng/sai của lý thuyết vừa học.",
    details: "Cơ chế vuốt thẻ bằng chuột hoặc màn cảm ứng, âm thanh hồi đáp tức thời."
  },
  {
    id: "g-sorting",
    title: "📋 Phân Loại (Thả Giỏ)",
    description: "Học sinh kéo thả các phần tử (thẻ chữ, hình ảnh) vào đúng giỏ / nhóm danh mục tương ứng. Cực kỳ tối ưu cho các bài giảng cần phân loại phân nhóm phân nhánh.",
    icon: "📋",
    category: "custom",
    categoryLabel: "Tùy biến học liệu",
    useCase: "Dùng để ôn tập phân loại (ví dụ: Thực vật/Động vật, Danh từ/Động từ, Chất khí/Chất rắn).",
    details: "Hỗ trợ tối đa 4 giỏ phân mục tiêu, cơ chế tự động trả về vị trí cũ nếu kéo sai."
  },
  {
    id: "g-spell_charm",
    title: "Thử Thách Thần Chú",
    description: "Học sinh đọc phát âm to, chính xác câu 'thần chú' hoặc thuật ngữ xuất hiện trên màn hình để vượt qua quái vật. Cực kỳ hữu dụng khi luyện nói và kiểm soát giọng đọc.",
    icon: "🧙",
    category: "custom",
    categoryLabel: "Tùy biến học liệu",
    useCase: "Luyện phát âm ngoại ngữ, rèn luyện kỹ năng đọc tự tin hoặc ghi nhớ thuật ngữ dài.",
    details: "Sử dụng API Speech Recognition hỗ trợ nhận diện phát âm tiếng Việt/tiếng Anh chuẩn xác."
  },
  {
    id: "g-memory_pair",
    title: "🎯 Lật Thẻ Bài",
    description: "Trò chơi rèn luyện trí nhớ kinh điển kiểu lật thẻ tìm cặp hình ảnh hoặc ghép thẻ chữ với hình tương xứng. Tăng cường khả năng liên tưởng.",
    icon: "🎯",
    category: "custom",
    categoryLabel: "Tùy biến học liệu",
    useCase: "Ghi nhớ từ vựng đi kèm minh họa, ghép cặp khái niệm với công thức định lý.",
    details: "Tự động xáo trộn ngẫu nhiên bảng thẻ 2x4 hoặc 4x4, tính toán thời gian hoàn tất."
  },
  {
    id: "g-exhibition",
    title: "🖼️ Triển Lãm Tranh",
    description: "Giao diện tương tác 3D hoặc băng chuyền trượt mượt mà dùng trưng bày các sản phẩm dự án học tập, tranh vẽ mỹ thuật xuất sắc của học sinh.",
    icon: "🖼️",
    category: "custom",
    categoryLabel: "Tùy biến học liệu",
    useCase: "Vinh danh học sinh, nhận xét bài làm cuối khóa hoặc triển lãm sản phẩm STEM sáng tạo.",
    details: "Khung ảnh ảo sang trọng, hỗ trợ tải lên ảnh tự do và mô tả văn bản sắc nét."
  },

  // Nhóm 2: Mẫu Game Chủ Đề Có Sẵn Chuyên Biệt
  {
    id: "g-eco_kid",
    title: "♻️ Bé Yêu Môi Trường",
    description: "Trò chơi phân loại rác thải vô cơ, chất hữu cơ, rác tái chế có sẵn chủ đề bảo vệ thiên nhiên — Thích hợp lồng ghép giáo dục đạo đức & hoạt động trải nghiệm.",
    icon: "♻️",
    category: "fixed",
    categoryLabel: "Chủ đề có sẵn",
    useCase: "Hoạt động trải nghiệm, giáo dục bảo vệ môi trường mầm non và tiểu học.",
    details: "Không cần tùy biến nội dung. Hệ cơ sở chứa sẵn 30 vật phẩm rác sinh hoạt quen thuộc."
  },
  {
    id: "g-space_explorer",
    title: "🚀 Thám Hiểm Vũ Trụ",
    description: "Hành trình hóa thân thành phi hành gia bay qua các vật cản thiên thạch, vuốt thẻ trả lời nhanh để nạp năng lượng động cơ phản lực phóng nhanh vào dải ngân hà.",
    icon: "🚀",
    category: "fixed",
    categoryLabel: "Chủ đề có sẵn",
    useCase: "Khích lệ tinh thần mê khám phá khoa học vũ trụ, thiên văn học cơ bản.",
    details: "Hệ thống màn chơi phiêu lưu có sẵn, tự động lưu bảng điểm danh vọng của phi hành đoàn."
  },
  {
    id: "g-math_arena",
    title: "🧠 Đấu Trường Toán Học",
    description: "Tốc chiến toán học nhẩm nhanh với các phép cộng, trừ, nhân, chia tăng mức độ khó dồn dập. Giao diện nhấp tích điểm trong vòng 60 giây.",
    icon: "🧠",
    category: "fixed",
    categoryLabel: "Chủ đề có sẵn",
    useCase: "Sử dụng cho các buổi khởi động tiết Toán học, rèn luyện khả năng tính nhẩm chớp nhoáng.",
    details: "Hệ thống tự động sinh câu hỏi ngẫu nhiên vô hạn theo lựa chọn phạm vi (dưới 100, dưới 1000)."
  },
  {
    id: "g-frog_life_cycle",
    title: "Vòng Đời Của Ếch",
    description: "Sắp xếp đúng thứ tự quá trình phát triển của ếch (Trứng → Nòng nọc → Ếch con → Ếch trưởng thành). Cơ chế kéo thả sắp xếp này rất tối ưu để hướng dẫn quy trình, thao tác mẫu.",
    icon: "🐸",
    category: "fixed",
    categoryLabel: "Chủ đề có sẵn",
    useCase: "Dạy Sinh học tự nhiên xã hội hoặc làm mẫu cho bài giảng thực hành thao tác từng bước.",
    details: "Mô tả sinh động bằng hình khối vector, hiển thị phản hồi vị trí đúng lập tức."
  },
  {
    id: "g-poetry_recital",
    title: "📖 Bé Tập Đọc Thơ",
    description: "Luyện phát âm nhấn nhá theo nhịp các bài thơ thiếu nhi nổi tiếng được hiển thị sinh động bằng tranh minh họa ngộ nghĩnh.",
    icon: "📖",
    category: "fixed",
    categoryLabel: "Chủ đề có sẵn",
    useCase: "Dạy phân môn tập đọc, chính tả tiếng Việt mầm non & lớp 1.",
    details: "Tích hợp mẫu 5 bài thơ thiếu nhi kinh điển Việt Nam kèm máy chấm giọng đọc AI vui nhộn."
  },
  {
    id: "g-animal_pair",
    title: "🃏 Ký Ức Động Vật",
    description: "Bảng lật thông minh 4x4 chứa các cặp thẻ hình thú cưng, sinh vật biển hoang dã đáng yêu giúp đánh thức hoạt động não bộ đầu giờ học.",
    icon: "🃏",
    category: "fixed",
    categoryLabel: "Chủ đề có sẵn",
    useCase: "Khởi động nhẹ nhàng cho lớp học mầm non, tăng tính tương tác, tập trung nhìn nhận.",
    details: "Sử dụng bộ hình ảnh minh họa động vật có độ tương phản cao, kích thích giác quan."
  },
  {
    id: "g-fruit_wheel",
    title: "🍉 Chiếc Nón Trái Cây",
    description: "Quay chiếc nón quả ngọt ngẫu nhiên để chọn ra chữ cái ẩn của từ khóa chủ đề nông sản Việt Nam xuất khẩu.",
    icon: "🍉",
    category: "fixed",
    categoryLabel: "Chủ đề có sẵn",
    useCase: "Giáo dục văn hóa vùng miền, dinh dưỡng học đường hoặc hoạt động đố vui cuối tuần.",
    details: "Nhạc đệm vui nhộn, hiệu ứng nổ pháo hoa mừng chiến thắng rực sáng màn hình."
  },
  {
    id: "g-art_museum",
    title: "🎨 Lớp Học Mỹ Thuật",
    description: "Khám phá phòng tranh ảo của các danh họa thế giới (Van Gogh, Da Vinci, Picasso) kèm lời diễn giải nghệ thuật đắm chìm.",
    icon: "🎨",
    category: "fixed",
    categoryLabel: "Chủ đề có sẵn",
    useCase: "Giảng dạy phân môn Mỹ thuật, cảm thụ nghệ thuật hoặc lịch sử văn minh nhân loại.",
    details: "Có thư viện tác phẩm bất hủ độ phân giải lớn kèm thuyết minh chi tiết."
  },
  {
    id: "g-english_hero",
    title: "🔤 Siêu Nhí Tiếng Anh",
    description: "Trò chơi tìm từ tiếng Anh theo chủ đề trường học, gia đình thức ăn. Ôn luyện nhanh dạng flashcard chuyển động.",
    icon: "🇬🇧",
    category: "fixed",
    categoryLabel: "Chủ đề có sẵn",
    useCase: "Thúc đẩy phản xạ giao tiếp và nhận diện mặt chữ tiếng Anh tiểu học.",
    details: "Sẵn có 10 bộ từ vựng thường thức kèm phát âm âm thanh mẫu đạt tiêu chuẩn bản xứ."
  }
];
