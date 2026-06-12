import { InteractiveVideo, Course, GameConfig } from "./types";

export const PRESET_VIDEOS: InteractiveVideo[] = [
  {
    id: "typing-basics",
    title: "Kỹ thuật gõ phím hàng cơ sở (10 Ngón)",
    description: "Bài giảng trực quan giúp học sinh ghi nhớ sơ đồ bàn phím, cách đặt tay lên các phím xuất phát chuẩn mực (A-S-D-F và J-K-L-;).",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-hand-typing-on-a-computer-keyboard-41712-large.mp4",
    duration: 120, // 2 minutes
    questions: [
      {
        id: "tb-q1",
        timestamp: 15,
        type: "multiple_choice",
        question: "Trên bàn phím máy tính thông thường, hai phím cơ sở nào có gờ nổi nhỏ giúp ngón trỏ đặt đúng vị trí định vị?",
        options: ["Phím A và L", "Phím F và J", "Phím S và K", "Phím D và G"],
        correctAnswer: "Phím F và J",
        hint: "Hãy thử sờ phím do ngón trỏ tay trái và ngón trỏ tay phải quản lý xem nhé!"
      },
      {
        id: "tb-q2",
        timestamp: 45,
        type: "true_false",
        question: "Khi nghỉ, tất cả 10 ngón tay của chúng ta đều phải đặt thẳng trên hàng phím số phía trên. Đúng hay Sai?",
        options: ["Đúng", "Sai"],
        correctAnswer: "Sai",
        hint: "Hàng phím cơ sở (home row) mới là nơi đặt tay mặc định chuẩn khi nghỉ gõ phím."
      },
      {
        id: "tb-q3",
        timestamp: 90,
        type: "multiple_choice",
        question: "Ngón tay nào có nhiệm vụ gõ phím khoảng trắng (Spacebar)?",
        options: ["Ngón trỏ trái", "Ngón út phải", "Ngón cái (trái hoặc phải)", "Ngón giữa trái"],
        correctAnswer: "Ngón cái (trái hoặc phải)",
        hint: "Phím khoảng trắng rất dài và nằm ngay phía dưới ngón tay chịu trách nhiệm tự nhiên nhất."
      }
    ]
  },
  {
    id: "scratch-loops",
    title: "Hiểu sâu về Vòng lặp (Loops) trong Scratch",
    description: "Giải thích khái niệm vòng lặp vô hạn, lặp số lần cố định và lặp cho đến khi thỏa mãn điều kiện thông qua nhân vật chú mèo Scratch.",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-software-developer-coding-on-computer-43026-large.mp4",
    duration: 180, // 3 minutes
    questions: [
      {
        id: "sl-q1",
        timestamp: 30,
        type: "multiple_choice",
        question: "Để nhân vật di chuyển liên tục mãi mãi trên sân khấu, chúng ta nên chọn khối lệnh vòng lặp nào?",
        options: ["Lặp lại 10 lần (Repeat 10)", "Liên tục (Forever)", "Lặp lại cho đến khi (Repeat until)", "Nếu - Thì (If - Then)"],
        correctAnswer: "Liên tục (Forever)",
        hint: "Nhớ rằng di chuyển liên tục, không bao giờ dừng lại trừ khi bấm phím Stop màu đỏ."
      },
      {
        id: "sl-q2",
        timestamp: 100,
        type: "multiple_choice",
        question: "Nếu chèn khối lệnh di chuyển 10 bước nằm trong vòng lặp 'Lặp lại 10 lần', nhân vật sẽ di chuyển tổng cộng bao nhiêu bước?",
        options: ["10 bước", "100 bước", "1 bước", "Vô số bước"],
        correctAnswer: "100 bước",
        hint: "Phép nhân đơn giản giữa số lần lặp và số bước đi trong mỗi lượt: 10 lần * 10 bước = ?"
      }
    ]
  },
  {
    id: "solar-system",
    title: "Khám phá Hệ Mặt Trời và Các Hành Tinh",
    description: "Hành trình xuyên vũ trụ bao la, tìm hiểu về Mặt Trời và 8 hành tinh quay xung quanh nó từ Mặt Thủy đến Sao Hải Vương.",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-rotating-planet-earth-in-the-galaxy-31862-large.mp4",
    duration: 150, // 2.5 minutes
    questions: [
      {
        id: "ss-q1",
        timestamp: 25,
        type: "multiple_choice",
        question: "Hành tinh nào nằm gần Mặt Trời nhất và chịu nhiệt độ cực kỳ khắc nghiệt?",
        options: ["Sao Kim", "Sao Hỏa", "Sao Thủy", "Trái Đất"],
        correctAnswer: "Sao Thủy",
        hint: "Hành tinh đầu tiên tính từ Mặt Trời, mang tên thần truyền tin Mercury."
      },
      {
        id: "ss-q2",
        timestamp: 75,
        type: "multiple_choice",
        question: "Hành tinh nào được gọi là 'Hành tinh Đỏ' do có nhiều oxit sắt trên bề mặt?",
        options: ["Sao Mộc", "Sao Hỏa", "Sao Thổ", "Sao Kim"],
        correctAnswer: "Sao Hỏa",
        hint: "Nơi con người đang nghiên cứu để lên định cư trong tương lai gần."
      },
      {
        id: "ss-q3",
        timestamp: 130,
        type: "true_false",
        question: "Sao Thổ là hành tinh duy nhất trong Hệ Mặt Trời sở hữu hệ thống vành đai bụi đá quay xung quanh. Đúng hay Sai?",
        options: ["Đúng", "Sai"],
        correctAnswer: "Sai",
        hint: "Sao Thổ có vành đai lộng lẫy nhất, nhưng các hành tinh khí khác như Sao Mộc, Thiên Vương, Hải Vương cũng có vành đai bụi mờ đấy."
      }
    ]
  }
];

export const PRESET_COURSES: Course[] = [
  {
    id: "digital-skills-comp",
    title: "Khóa học: Chinh phục Tin học trẻ và Tư duy số",
    description: "Bộ lộ trình bài bản gộp các video tương tác đặc sắc, giúp học sinh nắm trọn kỹ năng gõ bàn phím siêu tốc và lập trình tư duy Scratch.",
    coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=300",
    lessons: [
      {
        id: "les-1",
        videoRefId: "typing-basics",
        order: 1,
        title: "Bài 1: Làm quen bàn phím 10 ngón tiêu chuẩn",
        unlocked: true,
        completed: false
      },
      {
        id: "les-2",
        videoRefId: "scratch-loops",
        order: 2,
        title: "Bài 2: Làm chủ cấu trúc Vòng lặp Scratch",
        unlocked: false,
        completed: false
      },
      {
        id: "les-3",
        videoRefId: "solar-system",
        order: 3,
        title: "Bài 3: Khám phá Vũ trụ học (Tích hợp liên môn STEM)",
        unlocked: false,
        completed: false
      }
    ],
    certificateTemplate: {
      signatureName: "TS. Nguyễn Quang Linh",
      signatureRole: "Giám đốc Học thuật GPRO",
      organization: "Hội đồng Khoa học Thiết kế E-Learning QLINHITANA"
    }
  }
];

export const PRESET_GAMES: GameConfig[] = [
  {
    id: "wheel-nature",
    title: "Vòng quay tri thức: Khoa Học Tự Nhiên",
    description: "Quay vòng chiếc kim kì diệu để bốc ngẫu nhiên các câu hỏi thách đố về thế giới tự nhiên lý thú xung quanh ta!",
    type: "spin_wheel",
    questions: [
      {
        id: "g-q1",
        question: "Chất khí nào chiếm tỉ lệ thể tích lớn nhất trong bầu không khí Trái Đất của chúng ta?",
        options: ["Khí Ô-xy", "Khí Ni-tơ", "Khí Các-bô-níc", "Hơi nước"],
        correctAnswer: "Khí Ni-tơ",
        points: 40,
        category: "Khí quyển"
      },
      {
        id: "g-q2",
        question: "Kim loại duy nhất ở dạng chất lỏng trong điều kiện nhiệt độ phòng là gì?",
        options: ["Sắt", "Thủy ngân", "Đồng", "Nhôm"],
        correctAnswer: "Thủy ngân",
        points: 30,
        category: "Hóa học"
      },
      {
        id: "g-q3",
        question: "Cơ quan nào trong cơ thể con người chịu trách nhiệm lọc máu và đào thải tạp chất qua đường bài tiết?",
        options: ["Thận", "Gan", "Phổi", "Dạ dày"],
        correctAnswer: "Thận",
        points: 50,
        category: "Sinh học"
      },
      {
        id: "g-q4",
        question: "Âm thanh truyền đi nhanh nhất trong môi trường vật chất nào?",
        options: ["Chất Khí", "Chất Lỏng", "Chất Rắn", "Chân Không"],
        correctAnswer: "Chất Rắn",
        points: 60,
        category: "Vật lý"
      },
      {
        id: "g-q5",
        question: "Hiện tượng cầu vồng sau cơn mưa xuất phát từ hiện tượng vật lý nào của ánh sáng Mặt Trời?",
        options: ["Khúc xạ và phản xạ ánh sáng", "Giao thoa ánh sáng", "Sự hấp thụ ánh sáng", "Phóng điện"],
        correctAnswer: "Khúc xạ và phản xạ ánh sáng",
        points: 45,
        category: "Quang học"
      },
      {
        id: "g-q6",
        question: "Động vật có vú nào là loài duy nhất có thể bay lượn thực sự trên không trung?",
        options: ["Sóc bay", "Đà điểu", "Con dơi", "Chim cánh cụt"],
        correctAnswer: "Con dơi",
        points: 35,
        category: "Thế giới Động vật"
      }
    ]
  },
  {
    id: "gameshow-math",
    title: "Đại lộ Trí Tuệ: Siêu Trí Tuệ Toán Học",
    description: "Đấu trường kỳ thú kiểm tra khả năng suy luận logic, nhẩm nhanh và những bất ngờ toán học vui nhộn.",
    type: "gameshow",
    questions: [
      {
        id: "gm-q1",
        question: "Một năm nhuận có bao nhiêu ngày trong lịch Gregory thông thường?",
        options: ["365 ngày", "366 ngày", "364 ngày", "360 ngày"],
        correctAnswer: "366 ngày",
        points: 10,
        category: "Lịch pháp"
      },
      {
        id: "gm-q2",
        question: "Số nguyên tố nhỏ nhất là số nào?",
        options: ["Số 0", "Số 1", "Số 2", "Số 3"],
        correctAnswer: "Số 2",
        points: 15,
        category: "Số học"
      },
      {
        id: "gm-q3",
        question: "Nếu có 3 điểm phân biệt không nằm trên một đường thẳng, ta sẽ vẽ được tối đa bao nhiêu hình tam giác?",
        options: ["1 hình tam giác", "2 hình tam giác", "3 hình tam giác", "0 hình tam giác"],
        correctAnswer: "1 hình tam giác",
        points: 20,
        category: "Hình học"
      },
      {
        id: "gm-q4",
        question: "Hình tròn có bao nhiêu trục đối xứng?",
        options: ["1 trục đối xứng", "2 trục đối xứng", "4 trục đối xứng", "Vô số trục đối xứng"],
        correctAnswer: "Vô số trục đối xứng",
        points: 25,
        category: "Hình học"
      }
    ]
  }
];
