export interface ButtonPreset {
  id: string;
  label: string;
  icon: 'arrow' | 'play' | 'star' | 'check' | 'download' | 'cart' | 'none';
  style: 'gradient' | 'solid' | 'outline' | '3d';
  color: 'blue' | 'red' | 'orange' | 'purple' | 'green' | 'pink' | 'teal' | 'emerald' | 'amber' | 'sky';
  action: 'start' | 'next' | 'prev' | 'complete';
  description: string;
}

export const BUTTON_PRESETS: ButtonPreset[] = [
  // --- 1. GRADIENT BUTTONS (13 items) ---
  {
    id: "g-bat-dau-blue",
    label: "Bắt đầu ngay",
    icon: "play",
    style: "gradient",
    color: "blue",
    action: "start",
    description: "Màu chuyển sắc tươi mát của đại dương trẻ trung. Nút bấm chính, đặt ở Trang Bìa để khởi động cuộc đua."
  },
  {
    id: "g-choi-game-purple",
    label: "Chơi trò chơi",
    icon: "star",
    style: "gradient",
    color: "purple",
    action: "next",
    description: "Chuyển sắc tím mộng mơ huyền bí. Thúc đẩy mở minigame hoặc vòng quay tri thức vũ trụ kích thích học tập."
  },
  {
    id: "g-xem-ngay-teal",
    label: "Xem ngay",
    icon: "arrow",
    style: "gradient",
    color: "teal",
    action: "next",
    description: "Nhũ ngọc chuyển sắc hiện đại. Điều hướng liền mạch sang trang chứa kiến thức mấu chốt của buổi học."
  },
  {
    id: "g-truy-cap-pink",
    label: "Truy cập bài học",
    icon: "arrow",
    style: "gradient",
    color: "pink",
    action: "next",
    description: "Chuyển sắc hồng năng động hợp thời. Điều hướng sang chương kiến thức STEM tiếp theo để giữ nhịp độ."
  },
  {
    id: "g-kich-hoat-orange",
    label: "Kích hoạt",
    icon: "play",
    style: "gradient",
    color: "orange",
    action: "next",
    description: "Màu cam rực rỡ nhiệt huyết. Thường dùng khởi chạy một thành phần tương tác hoặc trình phát âm thanh."
  },
  {
    id: "g-dang-ky-emerald",
    label: "Đăng ký ngay",
    icon: "check",
    style: "gradient",
    color: "emerald",
    action: "next",
    description: "Gradient xanh lục mướt đại diện cho kết quả sinh trưởng tốt lành. Phù hợp cho biểu mẫu đăng ký học phần."
  },
  {
    id: "g-tai-xuong-sky",
    label: "Tải xuống",
    icon: "download",
    style: "gradient",
    color: "sky",
    action: "next",
    description: "Gradient xanh bầu trời phóng khoáng mát rượi. Dẫn hướng tải tệp tin SCORM, PDF hướng dẫn bài giảng."
  },
  {
    id: "g-gio-hang-red",
    label: "Giỏ hàng",
    icon: "cart",
    style: "gradient",
    color: "red",
    action: "next",
    description: "Màu chuyển sắc đỏ bừng thu hút tuyệt đối ánh mắt học sinh. Chèn liên kết mua sắm học bạ hoặc dụng cụ học ngoại khóa."
  },
  {
    id: "g-quay-lai-amber",
    label: "Quay lại",
    icon: "arrow",
    style: "gradient",
    color: "amber",
    action: "prev",
    description: "Vàng hổ phách rực rỡ, tinh tế. Hành động quay về màn hình trước đó để bé đọc lại lý thuyết dễ chịu."
  },
  {
    id: "g-bo-qua-green",
    label: "Bỏ qua thử thách",
    icon: "check",
    style: "gradient",
    color: "green",
    action: "next",
    description: "Chuyển sắc xanh hi vọng. Bỏ qua câu đố khó để chuyển tiếp bài viết khi học sinh muốn đi tiếp."
  },
  {
    id: "g-lam-bai-blue",
    label: "Làm bài tập",
    icon: "check",
    style: "gradient",
    color: "blue",
    action: "next",
    description: "Bộ đôi xanh dương trầm sẫm chuyên phục vụ bài tập tư duy tin học và khoa học nghiêm túc."
  },
  {
    id: "g-kham-pha-pink",
    label: "Khám phá vũ trụ",
    icon: "star",
    style: "gradient",
    color: "pink",
    action: "next",
    description: "Chuyển sắc dâu tây hồng nồng nhiệt bừng sáng. Thúc giục bé bấm vào để xem mô hình không gian 3D."
  },
  {
    id: "g-hoan-thanh-emerald",
    label: "Hoàn thành buổi học",
    icon: "check",
    style: "gradient",
    color: "emerald",
    action: "complete",
    description: "Sắc xanh ngọc bảo của sự thành công. Đóng bài học và yêu cầu in cấp bằng chứng nhận GPRO mộc đỏ."
  },

  // --- 2. SOLID BUTTONS (13 items) ---
  {
    id: "s-bat-dau-blue",
    label: "Bắt đầu",
    icon: "play",
    style: "solid",
    color: "blue",
    action: "start",
    description: "Xanh dương phẳng, gọn gàng, trung tính. Phù hợp làm nút nhấn truyền thống định dạng chuẩn của Microsoft."
  },
  {
    id: "s-tiep-tuc-green",
    label: "Tiếp tục",
    icon: "arrow",
    style: "solid",
    color: "green",
    action: "next",
    description: "Xanh lá cây phẳng đơn sắc. Mang cảm giác an tâm, thư thái, biểu đạt chương trình hoàn toàn hợp lý."
  },
  {
    id: "s-quay-lai-red",
    label: "Quay lại",
    icon: "arrow",
    style: "solid",
    color: "red",
    action: "prev",
    description: "Đỏ phẳng vững chãi. Cho phép lùi trang, thiết kế tối giản không tranh giành sự chú ý của họa tiết trung tâm."
  },
  {
    id: "s-choi-game-purple",
    label: "Chơi trò chơi",
    icon: "star",
    style: "solid",
    color: "purple",
    action: "next",
    description: "Tím hoa anh thảo sắc sảo. Thích hợp mở các hộp kho báu minigame học tập phẳng."
  },
  {
    id: "s-kich-hoat-orange",
    label: "Kích hoạt",
    icon: "play",
    style: "solid",
    color: "orange",
    action: "next",
    description: "Màu cam đặc rực rỡ, lôi cuốn. Khởi động các câu hỏi đố vui hoặc tóm tắt lý thuyết."
  },
  {
    id: "s-dang-ky-pink",
    label: "Đăng ký ngay",
    icon: "check",
    style: "solid",
    color: "pink",
    action: "next",
    description: "Khối hồng phấn phẳng mịn màng, thanh lịch. Thích hợp cho học sinh nữ đăng ký các câu lạc bộ nghệ thuật."
  },
  {
    id: "s-tai-xuong-teal",
    label: "Tải xuống hướng dẫn",
    icon: "download",
    style: "solid",
    color: "teal",
    action: "next",
    description: "Xanh mòng két dịu mát. Thu hút vừa đủ để tải tài liệu tham khảo hỗ trợ làm bài thi."
  },
  {
    id: "s-gio-hang-emerald",
    label: "Thêm vào giỏ hàng",
    icon: "cart",
    style: "solid",
    color: "emerald",
    action: "next",
    description: "Màu xanh ngọc lục bảo phẳng trơn tru. Thúc đẩy các giao dịch sách toán tiểu học, logo sticker."
  },
  {
    id: "s-hoan-tat-amber",
    label: "Nộp bài thi",
    icon: "check",
    style: "solid",
    color: "amber",
    action: "complete",
    description: "Vàng hổ phách đầm ấm. Thúc đẩy đóng học phần của học viên để tổng kết điểm telemetry xAPI."
  },
  {
    id: "s-bo-qua-sky",
    label: "Bỏ qua bài học",
    icon: "arrow",
    style: "solid",
    color: "sky",
    action: "next",
    description: "Xanh da trời tự do nhẹ nhõm. Đi nhanh qua trang sau mà không cần trả lời trắc nghiệm rườm rà."
  },
  {
    id: "s-xem-them-blue",
    label: "Xem lời giải chi tiết",
    icon: "star",
    style: "solid",
    color: "blue",
    action: "next",
    description: "Xanh nước biển sạch sẽ. Xem phần lý giải cho bài toán tin học trẻ đầy tính tư duy bồi dưỡng."
  },
  {
    id: "s-tham-gia-purple",
    label: "Tham gia cuộc thi",
    icon: "play",
    style: "solid",
    color: "purple",
    action: "next",
    description: "Khối tím phẳng vững chãi, khơi gợi tinh thần học thuật, hợp tác thi tài và làm bài nhóm."
  },
  {
    id: "s-xac-thuc-green",
    label: "Xác thực cấp bằng",
    icon: "check",
    style: "solid",
    color: "green",
    action: "complete",
    description: "Lớp xanh lá sáng phẳng chuẩn mực hoàn thiện. Cấp phát vinh danh và lưu dữ liệu giáo án cục bộ."
  },

  // --- 3. OUTLINE BUTTONS (13 items) ---
  {
    id: "o-quay-lai-blue",
    label: "Quay lại",
    icon: "arrow",
    style: "outline",
    color: "blue",
    action: "prev",
    description: "Nút viền mỏng xanh dương dịu nhẹ. Hợp lý làm nút phụ lùi trang không chiếm sự chú ý."
  },
  {
    id: "o-bo-qua-red",
    label: "Bỏ qua",
    icon: "none",
    style: "outline",
    color: "red",
    action: "next",
    description: "Nút viền đỏ tinh tế nhẹ bẫng. Dùng cho 'Bỏ qua' hoặc 'Từ chối' khi nền trang đã đầy ắp màu sắc sặc sỡ."
  },
  {
    id: "o-xem-them-orange",
    label: "Xem thêm chi tiết",
    icon: "arrow",
    style: "outline",
    color: "orange",
    action: "next",
    description: "Đường viền cam thanh thoát. Xem tư liệu thêm bổ sung cho trang kiến thức vũ trụ khoa học tự nhiên."
  },
  {
    id: "o-tai-ve-purple",
    label: "Tải tài liệu PDF",
    icon: "download",
    style: "outline",
    color: "purple",
    action: "next",
    description: "Đường viền tím nho thanh khiết. Phụ tá tải thêm tài liệu phụ đề tham khảo cho học viên chăm chỉ."
  },
  {
    id: "o-dat-lai-green",
    label: "Học lại từ đầu",
    icon: "play",
    style: "outline",
    color: "green",
    action: "start",
    description: "Khung xanh lá trong suốt thanh thoát. Đưa bé quay lại slide bìa để ôn tập và trải nghiệm lại."
  },
  {
    id: "o-dang-he-pink",
    label: "Đăng ký khóa hè",
    icon: "check",
    style: "outline",
    color: "pink",
    action: "next",
    description: "Đường viền hồng xinh xắn thơ ngây. Một lối rẽ nhẹ nhàng để đăng ký nhận lời khuyên hè thú học."
  },
  {
    id: "o-xem-qua-teal",
    label: "Xem lướt lý thuyết",
    icon: "arrow",
    style: "outline",
    color: "teal",
    action: "next",
    description: "Khung xanh ngọc bích sang trọng, mỏng dính. Phù hợp lướt qua nhanh các slide giới thiệu quy chuẩn."
  },
  {
    id: "o-tim-hieu-emerald",
    label: "Tìm hiểu thêm",
    icon: "star",
    style: "outline",
    color: "emerald",
    action: "next",
    description: "Viền ngọc lục bảo cực thon gọn, lịch sự. Hợp với mục mở rộng tri thức dành cho tinh anh tò mò."
  },
  {
    id: "o-tuy-chon-amber",
    label: "Cấu hình tùy chọn",
    icon: "none",
    style: "outline",
    color: "amber",
    action: "next",
    description: "Vàng hổ phách viền mảnh rạng rỡ. Không có icon quấy rầy, đặt làm nút phụ cực tốt."
  },
  {
    id: "o-tro-truoc-sky",
    label: "Trang trước đó",
    icon: "arrow",
    style: "outline",
    color: "sky",
    action: "prev",
    description: "Khung xanh da trời thanh mát, dẹp hẳn sự xao lãng để bé tập trung vào đề giải câu đố chính."
  },
  {
    id: "o-dung-thu-blue",
    label: "Thợ săn thử thách",
    icon: "star",
    style: "outline",
    color: "blue",
    action: "next",
    description: "Nét viền xanh dương mảnh dẻ, đầy hiện đại, thích hợp điều hướng phụ cho những nội dung đọc thêm."
  },
  {
    id: "o-mua-them-pink",
    label: "Mua thêm sticker",
    icon: "cart",
    style: "outline",
    color: "pink",
    action: "next",
    description: "Nét khía hồng dễ thương chỉ có đường viền. Nút bấm mang tính thương mại nhẹ nhàng, không dồn dập dọa dẫm học sinh."
  },
  {
    id: "o-hoc-tiep-emerald",
    label: "Tiếp tục bài học",
    icon: "play",
    style: "outline",
    color: "emerald",
    action: "next",
    description: "Viền xanh lá tươi mỏng mảnh, thanh nhã. Phối hợp với nền tối Carbon mang lại cảm giác cực kỳ hi-tech."
  },

  // --- 4. 3D BUTTONS (13 items) ---
  {
    id: "3d-chien-ngay-blue",
    label: "Bắt đầu chinh phục",
    icon: "play",
    style: "3d",
    color: "blue",
    action: "start",
    description: "Nút nổi khối 3D màu xanh dương siêu rực rỡ. Có độ dày đổ bóng như phím bấm của bàn điện tử thật, kích thích học sinh tiểu học bấm!"
  },
  {
    id: "3d-thach-dau-red",
    label: "Vào thách đấu toán",
    icon: "star",
    style: "3d",
    color: "red",
    action: "next",
    description: "Độ nảy 3D đỏ rực lửa kịch tính. Sẵn sàng tham gia đại lộ thi đấu toán học hoặc giải đố tốc độ cao."
  },
  {
    id: "3d-quay-so-orange",
    label: "Quay ngay",
    icon: "play",
    style: "3d",
    color: "orange",
    action: "next",
    description: "Bấm bập bênh cam nổi khối mạnh mẽ. Tạo cảm xúc hành động bấm quay vòng quay kì ảo cực kỳ chân thực."
  },
  {
    id: "3d-giai-ma-purple",
    label: "Giải mã bí mật",
    icon: "star",
    style: "3d",
    color: "purple",
    action: "next",
    description: "Chân khối tím sẫm dày cộp bí ẩn. Thích hợp cho các trò chơi nhập vai thợ săn kho báu của bé thơ."
  },
  {
    id: "3d-nhan-qua-green",
    label: "Nhận chứng chỉ",
    icon: "check",
    style: "3d",
    color: "green",
    action: "complete",
    description: "Nổi khối xanh lá nảy tưng bừng. Mang lại trải nghiệm chiến thắng phấn chấn tột cùng cho bé cuối bài học."
  },
  {
    id: "3d-click-pink",
    label: "Kích hoạt minigame",
    icon: "play",
    style: "3d",
    color: "pink",
    action: "next",
    description: "3D hồng phấn thời trang nổi bần bật. Kích thích thị giác học sinh bùng nổ, muốn nhấn để chơi game ngay."
  },
  {
    id: "3d-load-teal",
    label: "Tải tệp Scorm",
    icon: "download",
    style: "3d",
    color: "teal",
    action: "next",
    description: "Sắc xanh ngọc rực rỡ có độ nảy nổi hòn như khối lego đồ chơi cao cấp cực sống động."
  },
  {
    id: "3d-sticker-emerald",
    label: "Tích lũy sticker",
    icon: "check",
    style: "3d",
    color: "emerald",
    action: "next",
    description: "3D xanh ngọc lục tươi nảy cực vui tai và bám sâu tầm ngắm. Hãy nhấn để ghi nhận học tập thành tích."
  },
  {
    id: "3d-buy-amber",
    label: "Đặt rương báu",
    icon: "cart",
    style: "3d",
    color: "amber",
    action: "next",
    description: "Phím Amber nảy bập bạt 3D chân thực, biến hóa giao diện phẳng nhàm chán thành máy chơi game thùng thơ ấu."
  },
  {
    id: "3d-quay-lui-sky",
    label: "Lỡ tay! Quay lại",
    icon: "arrow",
    style: "3d",
    color: "sky",
    action: "prev",
    description: "3D xanh da trời nổi bật để quay đầu nhanh chóng, giúp giao diện học thêm vui nhộn giống game Mario."
  },
  {
    id: "3d-bo-qua-blue",
    label: "Bỏ qua màn này",
    icon: "check",
    style: "3d",
    color: "blue",
    action: "next",
    description: "Nút bấm dày xanh dương bồng bềnh tuyệt đẹp. Giúp học sinh cảm giác lướt màn vui vẻ như chơi điện tử."
  },
  {
    id: "3d-tiep-tuc-orange",
    label: "Nhấn ga đi tiếp",
    icon: "arrow",
    style: "3d",
    color: "orange",
    action: "next",
    description: "Cam cháy bập bùng, có chân nút đổ bóng nảy tưng bừng, hoàn hảo để tạo hưng phấn tư duy cho trẻ nhỏ."
  },
  {
    id: "3d-chi-vinh-danh-purple",
    label: "Khai mở kho báu",
    icon: "star",
    style: "3d",
    color: "purple",
    action: "complete",
    description: "Tím độc đắc nổi hòn cực nét rực rỡ. Rất thích hợp đặt ở slide kết quả cuối để chào mừng bé đại thắng!"
  }
];
