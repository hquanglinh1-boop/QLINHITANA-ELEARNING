import React, { useState, useEffect } from "react";
import { 
  Award, Lock, Unlock, CheckCircle2, ChevronRight, Play, 
  HelpCircle, Sparkles, Printer, Share2, ArrowLeft, RefreshCw, 
  Eye, BookOpen, Star, FileText, Check, X, Plus, Trash2, 
  Sliders, Volume2, Film, Image, MousePointer, Sigma, Box, 
  Gamepad2, Settings, Send, Layout, ChevronLeft, ArrowUp, ArrowDown, Type,
  Download, ShoppingCart, Search, Layers, Palette, Globe
} from "lucide-react";
import { Course, InteractiveVideo, HubPage, PageElement } from "../types";
import { BUTTON_PRESETS, ButtonPreset } from "../buttonPresets";
import katex from "katex";
import { 
  MATH_PRESETS_COMMON, 
  MATH_PRESETS_ALGEBRA, 
  MATH_PRESETS_GEOMETRY, 
  MATH_PRESETS_SYMBOLS,
  MathPreset
} from "../mathPresets";
import { GAME_PRESETS, GamePreset } from "../gamePresets";
import InteractiveGameWidget from "./InteractiveGameWidget";
import { BACKGROUND_PRESETS, BackgroundPreset } from "../backgroundPresets";
import { ASSET_PRESETS, AssetPreset } from "../assetPresets";
import { OBJECT_LIBRARY_PRESETS, ObjectPreset } from "../objectLibraryPresets";
import InteractiveObjectWidget from "./InteractiveObjectWidget";
import InteractiveWebObjectWidget from "./InteractiveWebObjectWidget";

// Dynamic tone generator for click / completion feedbacks
const playTone = (freq: number, type: OscillatorType = "sine", duration: number = 0.2) => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
};

interface CourseHubProps {
  onBack: () => void;
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
  videos: InteractiveVideo[];
}

interface xAPIStatement {
  id: string;
  timestamp: string;
  actor: string;
  verb: string;
  object: string;
  result?: string;
  type: "success" | "info" | "warn";
}

export default function CourseHub({ onBack, courses, setCourses, videos }: CourseHubProps) {
  // Select active course
  const [selectedCourse, setSelectedCourse] = useState<Course>(() => {
    const defaultCourse = courses[0];
    if (defaultCourse && defaultCourse.pages && defaultCourse.pages.length > 0) {
      return defaultCourse;
    }
    
    // Auto-bootstrap sample page layouts if none exist to avoid raw blank screen
    const samplePages: HubPage[] = [
      {
        id: "page-1-cov",
        title: "Trang Đầu: Bìa Chào Mừng",
        type: "tag_cover",
        coverTitle: "CHINH PHỤC TIN HỌC TRẺ & STEM",
        coverSubtitle: "Lộ trình rèn luyện kỹ năng gõ phím 10 ngón & tư duy vũ trụ số lý thú",
        coverIllustration: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400",
        elements: [
          {
            id: "elem-cov-btn",
            type: "button",
            content: "BẮT ĐẦU CHẶNG ĐƯỜNG",
            extraConfig: { buttonAction: "next" }
          }
        ]
      },
      {
        id: "page-2-con",
        title: "Trang 2: Kiến thức gõ phím",
        type: "tag_content",
        elements: [
          {
            id: "elem-con-txt-1",
            type: "text",
            content: "🌟 Chào mừng các nhà thám hiểm nhí! Hôm nay chúng mình sẽ cùng học nguyên tắc đặt tay lên hàng phím cơ sở (Home Row). Đây là cái nôi nuôi dưỡng đôi tay gõ phím siêu tốc đấy! \n\n👉 Ngón trỏ tay trái nằm trên phím F, ngón trỏ tay phải nằm trên phím J. Hai phím này đặc biệt vì có gờ nổi lồi lên để bé dò vị trí dễ dàng mà không cần phải nhìn xuống bàn phím đâu nha!"
          },
          {
            id: "elem-con-math",
            type: "math",
            content: "Tốc\\_độ \\\\ (WPM) = \\frac{Tổng\\\\ số\\\\ phím\\\\ đã\\\\ gõ}{5 \\times Thời\\\\ gian\\\\ (phút)} \\ge 40"
          },
          {
            id: "elem-con-img",
            type: "image",
            content: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600"
          },
          {
            id: "elem-con-btn",
            type: "button",
            content: "BÉ ĐÃ HIỂU - TIẾP THU TRẮC NGHIỆM &rarr;",
            extraConfig: { buttonAction: "next" }
          }
        ]
      },
      {
        id: "page-3-int",
        title: "Trang 3: Vượt qua câu đố",
        type: "tag_interactive",
        elements: [
          {
            id: "elem-int-txt",
            type: "text",
            content: "Hãy gõ và chọn câu trả lời đúng bên dưới để kích hoạt tín hiệu telemetry truyền dọc mạng lưới xAPI của thầy cô nhé! 🚀"
          }
        ],
        questionConfig: {
          questionText: "Hai phím cơ sở định vị có gờ nổi nhỏ là cặp phím nào sau đây?",
          options: ["Phím G và H", "Phím F và J", "Phím S và L", "Phím A và Enter"],
          correctAnswer: "Phím F và J",
          scorePoints: 100,
          explanation: "Hoàn hảo! Phím F và J mang hai nấc sần đặc trưng là linh hồn giúp chúng ta gõ phím 10 ngón tự tin nhất."
        }
      },
      {
        id: "page-4-game",
        title: "Trang 4: Học liệu Game ôn tập",
        type: "tag_content",
        elements: [
          {
            id: "elem-game-txt",
            type: "text",
            content: "🎈 Để rèn luyện phản xạ, chúng mình cùng xoay chiếc Vòng Quay Khoa Học Tự Nhiên kịch tính ngay dưới đây nào!"
          },
          {
            id: "elem-game-play",
            type: "game",
            content: "wheel-nature",
            extraConfig: { gameType: "spin_wheel", gameIdRef: "wheel-nature" }
          },
          {
            id: "elem-game-btn",
            type: "button",
            content: "TIẾP TỤC ĐẾN TỔNG KẾT",
            extraConfig: { buttonAction: "next" }
          }
        ]
      },
      {
        id: "page-5-end",
        title: "Trang Cuối: Tuyên dương & Chứng chỉ",
        type: "tag_ending",
        elements: [
          {
            id: "elem-end-txt",
            type: "text",
            content: "🎉 Cung hỉ! Bé đã về đích xuất sắc, thu thập tối đa điểm tinh hoa học tập e-learning. Nhấn nút bên dưới để khai quang Chứng chỉ Vinh danh số từ GPRO nhé!"
          },
          {
            id: "elem-end-btn",
            type: "button",
            content: "XÁC MINH CẤP CHỨNG CHỈ SỐ",
            extraConfig: { buttonAction: "complete" }
          }
        ]
      }
    ];

    const bootstrapCourse = defaultCourse ? {
      ...defaultCourse,
      hubBgImage: defaultCourse.hubBgImage || "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=1200",
      pages: defaultCourse.pages || samplePages
    } : {
      id: "custom-hub-course",
      title: "Khóa học: Chinh phục Tin học trẻ và Tư duy số",
      description: "Lộ trình bài giảng kết hợp trang trí sinh động, minigame lôi cuốn và chấm điểm xAPI telemetry chính xác.",
      coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=300",
      hubBgImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=1200",
      pages: samplePages,
      lessons: []
    };

    return bootstrapCourse;
  });

  // Selected Hub page state
  const [activePageIndex, setActivePageIndex] = useState<number>(0);
  
  // Workspace Mode: 'edit' or 'preview'
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  
  // Custom dialogs & state indicators
  const [studioStatus, setStudioStatus] = useState<string>("Bảng soạn thảo hoạt động ổn định");
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  
  // AI assist state
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResponseText, setAiResponseText] = useState("");
  const [aiGenerating, setAiGenerating] = useState(false);

  // Tools Panel & logic locking
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [logicLockEnabled, setLogicLockEnabled] = useState(true);
  const [minPassScore, setMinPassScore] = useState(80);
  const [customCourseTheme, setCustomCourseTheme] = useState<string>("dark_carbon");

  // Export panel
  const [exportOpen, setExportOpen] = useState(false);

  // Button Library states
  const [btnLibraryOpen, setBtnLibraryOpen] = useState(false);
  const [btnSearchTerm, setBtnSearchTerm] = useState("");
  const [selectedStyleFilter, setSelectedStyleFilter] = useState<'all' | 'gradient' | 'solid' | 'outline' | '3d'>('all');
  const [selectedColorFilter, setSelectedColorFilter] = useState<'all' | 'blue' | 'red' | 'orange' | 'purple' | 'green' | 'pink' | 'teal' | 'emerald' | 'amber' | 'sky'>('all');

  // Math Library states
  const [mathLibraryOpen, setMathLibraryOpen] = useState(false);
  const [mathActiveTab, setMathActiveTab] = useState<'common' | 'algebra' | 'geometry' | 'symbols'>('common');
  const [mathSearchTerm, setMathSearchTerm] = useState("");

  // Game Library states
  const [gameLibraryOpen, setGameLibraryOpen] = useState(false);
  const [gameActiveTab, setGameActiveTab] = useState<'custom' | 'fixed'>('custom');
  const [gameSearchTerm, setGameSearchTerm] = useState("");

  // Vector Backgrounds Library states
  const [bgLibraryOpen, setBgLibraryOpen] = useState(false);
  const [bgActiveTab, setBgActiveTab] = useState<'abstract' | 'science' | 'creative' | 'history' | 'nature'>('abstract');
  const [bgSearchTerm, setBgSearchTerm] = useState("");

  // Asset, Icon & Sticker Library (AI Integrated) States
  const [assetLibraryOpen, setAssetLibraryOpen] = useState(false);
  const [assetActiveTab, setAssetActiveTab] = useState<'ui_office' | 'sticker_cartoon' | 'school_subject' | 'career' | 'fluent_3d' | 'noto_emoji'>('ui_office');
  const [assetSearchTerm, setAssetSearchTerm] = useState("");
  const [suggestedAssetKeywords, setSuggestedAssetKeywords] = useState<string[]>([]);
  const [isSuggestingAssets, setIsSuggestingAssets] = useState(false);

  // Object Library Presets States
  const [objLibraryOpen, setObjLibraryOpen] = useState(false);
  const [objActiveTab, setObjActiveTab] = useState<'all' | 'avatar' | 'character' | 'illustration' | 'symbol' | 'science_edu' | 'virtual_lab'>('all');
  const [objSearchTerm, setObjSearchTerm] = useState("");

  // Playback/Previewing States
  const [previewScore, setPreviewScore] = useState(0);
  const [previewAnswers, setPreviewAnswers] = useState<Record<string, string>>({});
  const [playedPagesCompleted, setPlayedPagesCompleted] = useState<string[]>([]);
  const [studentPreviewName, setStudentPreviewName] = useState("Nguyễn Hoàng Lâm");
  const [activePlayQuizFeedback, setActivePlayQuizFeedback] = useState<{isCorrect: boolean; show: boolean} | null>(null);

  // xAPI telemetry log queue state
  const [xAPILogs, setXAPILogs] = useState<xAPIStatement[]>([
    {
      id: "xapi-init-1",
      timestamp: new Date(Date.now() - 40000).toLocaleTimeString(),
      actor: "Hệ thống Studio",
      verb: "đã khởi tạo",
      object: "Dự án Thiết Kế Bài Giảng Hub",
      result: "Thành công",
      type: "info"
    }
  ]);

  // Cert popup
  const [certReadyName, setCertReadyName] = useState<string | null>(null);
  const [generatedCertId, setGeneratedCertId] = useState<string | null>(null);

  // Wallpapers List
  const PRESET_WALLPAPERS = [
    { name: "Chalkboard Forest", url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200" },
    { name: "Cyberpunk Grid", url: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&q=80&w=1200" },
    { name: "Ocean Whisper", url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&q=80&w=1200" },
    { name: "Sunset Gold", url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&q=80&w=1200" },
    { name: "Deep Space Space", url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=1200" },
    { name: "Carbon Slate", url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200" }
  ];

  // Helper trigger xAPI log generator
  const logxAPI = (actor: string, verb: string, object: string, result?: string, type: "success" | "info" | "warn" = "info") => {
    const newLog: xAPIStatement = {
      id: `xapi-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toLocaleTimeString(),
      actor,
      verb,
      object,
      result,
      type
    };
    setXAPILogs(prev => [newLog, ...prev].slice(0, 50));
  };

  // Sync back state to courses array in parent whenever edited
  useEffect(() => {
    setCourses(prev => prev.map(c => c.id === selectedCourse.id ? selectedCourse : c));
  }, [selectedCourse, setCourses]);

  useEffect(() => {
    (window as any)._openObjectLibraryFromEl = () => {
      setObjLibraryOpen(true);
      playTone(523.25, "sine", 0.08);
    };
    return () => {
      delete (window as any)._openObjectLibraryFromEl;
    };
  }, []);

  const getButtonClasses = (style: string = 'solid', color: string = 'blue') => {
    const base = "px-5 py-2.5 font-extrabold text-xs uppercase tracking-wider select-none cursor-pointer transition font-mono inline-flex items-center justify-center gap-2 rounded-sm shadow-md h-10 group ";
    
    // Style configurations
    if (style === 'gradient') {
      switch(color) {
        case 'blue': return base + "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-500/10 hover:shadow-blue-500/20";
        case 'red': return base + "bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-red-500/10 hover:shadow-red-500/20";
        case 'orange': return base + "bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white shadow-orange-500/10 hover:shadow-orange-500/20";
        case 'purple': return base + "bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-purple-500/10 hover:shadow-purple-500/20";
        case 'green': return base + "bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-400 hover:to-teal-500 text-white shadow-green-500/10 hover:shadow-green-500/20";
        case 'pink': return base + "bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white shadow-pink-500/10 hover:shadow-pink-500/20";
        case 'teal': return base + "bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white shadow-teal-500/10 hover:shadow-teal-500/20";
        case 'emerald': return base + "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white shadow-emerald-500/10 hover:shadow-emerald-500/20";
        case 'amber': return base + "bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-white shadow-amber-500/10 hover:shadow-amber-500/20";
        case 'sky': return base + "bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-sky-500/10 hover:shadow-sky-500/20";
        default: return base + "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white";
      }
    } else if (style === 'outline') {
      switch(color) {
        case 'blue': return base + "border-2 border-blue-500/50 hover:border-blue-500 text-blue-400 hover:text-blue-300 bg-blue-500/5 hover:bg-blue-500/10";
        case 'red': return base + "border-2 border-red-500/50 hover:border-red-500 text-red-400 hover:text-red-300 bg-red-500/5 hover:bg-red-500/10";
        case 'orange': return base + "border-2 border-orange-500/50 hover:border-orange-500 text-orange-400 hover:text-orange-300 bg-orange-500/5 hover:bg-orange-500/10";
        case 'purple': return base + "border-2 border-purple-500/50 hover:border-purple-500 text-purple-400 hover:text-purple-300 bg-purple-500/5 hover:bg-purple-500/10";
        case 'green': return base + "border-2 border-green-500/50 hover:border-green-500 text-green-400 hover:text-green-300 bg-green-500/5 hover:bg-green-500/10";
        case 'pink': return base + "border-2 border-pink-500/50 hover:border-pink-500 text-pink-400 hover:text-pink-300 bg-pink-500/5 hover:bg-pink-500/10";
        case 'teal': return base + "border-2 border-teal-500/50 hover:border-teal-500 text-teal-400 hover:text-teal-300 bg-teal-500/5 hover:bg-teal-500/10";
        case 'emerald': return base + "border-2 border-emerald-500/50 hover:border-emerald-500 text-emerald-400 hover:text-emerald-300 bg-emerald-500/5 hover:bg-emerald-500/10";
        case 'amber': return base + "border-2 border-amber-500/50 hover:border-amber-500 text-amber-400 hover:text-amber-300 bg-amber-500/5 hover:bg-amber-500/10";
        case 'sky': return base + "border-2 border-sky-500/50 hover:border-sky-500 text-sky-400 hover:text-sky-300 bg-sky-500/5 hover:bg-sky-500/10";
        default: return base + "border-2 border-blue-500/50 text-blue-400";
      }
    } else if (style === '3d') {
      const tdBase = "px-5 py-2 hover:py-2 active:py-2.5 font-extrabold text-xs uppercase tracking-wider select-none cursor-pointer duration-75 font-mono inline-flex items-center justify-center gap-2 rounded-sm active:translate-y-1 active:border-b-0 h-10 transition-all ";
      switch(color) {
        case 'blue': return tdBase + "bg-blue-600 hover:bg-blue-500 border-b-4 border-blue-800 text-white";
        case 'red': return tdBase + "bg-red-600 hover:bg-red-500 border-b-4 border-red-800 text-white";
        case 'orange': return tdBase + "bg-orange-600 hover:bg-orange-500 border-b-4 border-orange-800 text-white";
        case 'purple': return tdBase + "bg-purple-600 hover:bg-purple-500 border-b-4 border-purple-800 text-white";
        case 'green': return tdBase + "bg-green-600 hover:bg-green-500 border-b-4 border-green-800 text-white";
        case 'pink': return tdBase + "bg-pink-600 hover:bg-pink-500 border-b-4 border-pink-800 text-white";
        case 'teal': return tdBase + "bg-teal-600 hover:bg-teal-500 border-b-4 border-teal-800 text-white";
        case 'emerald': return tdBase + "bg-emerald-600 hover:bg-emerald-500 border-b-4 border-emerald-800 text-white";
        case 'amber': return tdBase + "bg-amber-500 hover:bg-amber-450 border-b-4 border-amber-700 text-white";
        case 'sky': return tdBase + "bg-sky-600 hover:bg-sky-500 border-b-4 border-sky-800 text-white";
        default: return tdBase + "bg-blue-600 hover:bg-blue-500 border-b-4 border-blue-800 text-white";
      }
    } else { // solid
      switch(color) {
        case 'blue': return base + "bg-blue-600 hover:bg-blue-500 text-white";
        case 'red': return base + "bg-red-600 hover:bg-red-500 text-white";
        case 'orange': return base + "bg-orange-500 hover:bg-orange-400 text-white";
        case 'purple': return base + "bg-purple-600 hover:bg-purple-500 text-white";
        case 'green': return base + "bg-green-600 hover:bg-green-500 text-white";
        case 'pink': return base + "bg-pink-600 hover:bg-pink-500 text-white";
        case 'teal': return base + "bg-teal-600 hover:bg-teal-500 text-white";
        case 'emerald': return base + "bg-emerald-600 hover:bg-emerald-500 text-white";
        case 'amber': return base + "bg-amber-500 hover:bg-amber-400 text-white";
        case 'sky': return base + "bg-sky-600 hover:bg-sky-500 text-white";
        default: return base + "bg-blue-600 hover:bg-blue-500 text-white";
      }
    }
  };

  const renderButtonIcon = (iconName: string = 'none', btnAction: string = 'next') => {
    const cls = "w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ";
    switch (iconName) {
      case 'arrow':
        if (btnAction === 'prev') {
          return <ArrowLeft className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />;
        }
        return <ChevronRight className={cls} />;
      case 'play':
        return <Play className="w-4 h-4 shrink-0 fill-current" />;
      case 'star':
        return <Star className="w-4 h-4 shrink-0 fill-current" />;
      case 'check':
        return <Check className="w-4 h-4 shrink-0 stroke-[3]" />;
      case 'download':
        return <Download className="w-4 h-4 shrink-0" />;
      case 'cart':
        return <ShoppingCart className="w-4 h-4 shrink-0" />;
      default:
        return null;
    }
  };

  // Page management functions
  const handleAddPage = () => {
    playTone(523.25, "sine", 0.1);
    const pagesList = selectedCourse.pages || [];
    const newPageIdx = pagesList.length + 1;
    const newPageId = `page-custom-${Date.now()}`;
    const newPage: HubPage = {
      id: newPageId,
      title: `Trang nội dung số ${newPageIdx}`,
      type: "tag_content",
      elements: [
        {
          id: `elem-txt-${Date.now()}`,
          type: "text",
          content: "Hãy kích chuột tại đây để sửa đổi nội dung hướng dẫn của trang bài học mới tinh..."
        }
      ]
    };
    setSelectedCourse(prev => ({
      ...prev,
      pages: [...(prev.pages || []), newPage]
    }));
    setActivePageIndex(pagesList.length);
    setStudioStatus(`Đã thêm mới Một Trang học tập (Màn ${newPageIdx})`);
    logxAPI("Teacher Designer", "đã thêm", `Trang: ${newPage.title}`, "Thành công", "info");
  };

  const handleDeletePage = (indexToDelete: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const pagesList = selectedCourse.pages || [];
    if (pagesList.length <= 1) {
      setStudioStatus("⚠️ Hãy giữ lại ít nhất một trang để duy trì bố cục khóa học!");
      return;
    }
    const targetPage = pagesList[indexToDelete];
    const updatedPages = pagesList.filter((_, idx) => idx !== indexToDelete);
    
    setSelectedCourse(prev => ({
      ...prev,
      pages: updatedPages
    }));
    setActivePageIndex(prev => {
      if (prev >= updatedPages.length) return updatedPages.length - 1;
      return prev;
    });

    playTone(329.63, "triangle", 0.15);
    setStudioStatus(`Đã gỡ bỏ Trang: ${targetPage?.title}`);
    logxAPI("Teacher Designer", "đã xóa", `Trang: ${targetPage?.title}`, "Hoàn tất", "warn");
  };

  const handleMovePage = (index: number, direction: 'up' | 'down') => {
    const pagesList = selectedCourse.pages || [];
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === pagesList.length - 1) return;

    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    const updated = [...pagesList];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;

    setSelectedCourse(prev => ({ ...prev, pages: updated }));
    setActivePageIndex(targetIdx);
    playTone(587.33, "sine", 0.08);
    setStudioStatus("Đã đổi vị thế thứ tự Trang thành công!");
  };

  const handleUpdatePageType = (id: string, newType: HubPage['type']) => {
    setSelectedCourse(prev => {
      const updatedPages = (prev.pages || []).map(p => {
        if (p.id === id) {
          // If initializing interactive first time, ensure config
          const questionConfig = p.questionConfig || {
            questionText: "Cơ quan nào sinh ra lực đẩy ác si mét?",
            options: ["Nước lã", "Trọng lực trái đất", "Chất lỏng hoặc chất khí bao quanh vật", "Không khí nóng"],
            correctAnswer: "Chất lỏng hoặc chất khí bao quanh vật",
            scorePoints: 20
          };
          
          return { 
            ...p, 
            type: newType,
            coverTitle: p.coverTitle || (newType === 'tag_cover' ? "Bìa mở đầu khóa học" : undefined),
            coverSubtitle: p.coverSubtitle || (newType === 'tag_cover' ? "Nhập mô tả tóm tắt lớp học tại đây" : undefined),
            questionConfig: newType === 'tag_interactive' ? questionConfig : undefined
          };
        }
        return p;
      });
      return { ...prev, pages: updatedPages };
    });
    setStudioStatus("Thay đổi phân loại Trang thành công!");
  };

  const handleUpdatePageMeta = (field: 'title' | 'coverTitle' | 'coverSubtitle' | 'coverIllustration', val: string) => {
    setSelectedCourse(prev => {
      const updated = (prev.pages || []).map((p, idx) => {
        if (idx === activePageIndex) {
          return { ...p, [field]: val };
        }
        return p;
      });
      return { ...prev, pages: updated };
    });
  };

  // Background cover management
  const handleUpdateHubBg = (url: string) => {
    setSelectedCourse(prev => ({ ...prev, hubBgImage: url }));
    setStudioStatus("Đã áp dụng ảnh nền động cho Hub!");
    logxAPI("Teacher Designer", "đã cập nhật", "Tải ảnh nền cho Hub", "Đã lưu", "info");
  };

  // Elements management within active page
  const handleAddElement = (type: PageElement['type']) => {
    playTone(659.25, "sine", 0.1);
    const elemId = `elem-${type}-${Date.now()}`;
    let initialContent = "";
    let extraConfig = {};

    switch(type) {
      case "text":
        initialContent = "Nhập văn bản học thuật cần truyền đạt tại đây...";
        break;
      case "image":
        initialContent = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400";
        break;
      case "video":
        initialContent = "https://assets.mixkit.co/videos/preview/mixkit-software-developer-coding-on-computer-43026-large.mp4";
        extraConfig = { videoDuration: 120 };
        break;
      case "button":
        initialContent = "NÚT BẤM ĐIỀU HƯỚNG";
        extraConfig = { buttonAction: "next" };
        break;
      case "audio":
        initialContent = "Học liệu nhạc thính phòng / giọng AI đọc thuyết minh";
        extraConfig = { audioAutoplay: false };
        break;
      case "math":
        initialContent = "S\\_{(hinh\\\\ tròn)} = \\pi \\times r^2 = 3.14 \\times r^2";
        break;
      case "library":
        initialContent = "character_wise_owl"; // keys
        break;
      case "game":
        initialContent = "wheel-nature";
        extraConfig = { gameType: "spin_wheel", gameIdRef: "wheel-nature" };
        break;
      case "web_object":
        initialContent = "https://phet.colorado.edu/sims/html/fractions-intro/latest/fractions-intro_all.html";
        extraConfig = {
          webObjectTab: "web",
          webObjectUrl: "https://phet.colorado.edu/sims/html/fractions-intro/latest/fractions-intro_all.html",
          webObjectLocalPath: "/examples/simulation.html"
        };
        break;
    }

    const newElement: PageElement = {
      id: elemId,
      type,
      content: initialContent,
      extraConfig
    };

    setSelectedCourse(prev => {
      const updated = (prev.pages || []).map((p, idx) => {
        if (idx === activePageIndex) {
          return { ...p, elements: [...p.elements, newElement] };
        }
        return p;
      });
      return { ...prev, pages: updated };
    });

    setSelectedElementId(elemId);
    setStudioStatus(`Đã chèn thành phần: [${type === 'text' ? 'Chữ' : type.toUpperCase()}] vào trang!`);
  };

  const handleAddButtonPreset = (preset: ButtonPreset) => {
    playTone(700, "sine", 0.08);
    const elemId = `elem-button-${Date.now()}`;
    const newElement: PageElement = {
      id: elemId,
      type: 'button',
      content: preset.label,
      extraConfig: {
        buttonAction: preset.action,
        buttonStyle: preset.style,
        buttonColor: preset.color,
        buttonIcon: preset.icon
      }
    };

    setSelectedCourse(prev => {
      const updated = (prev.pages || []).map((p, idx) => {
        if (idx === activePageIndex) {
          return { ...p, elements: [...p.elements, newElement] };
        }
        return p;
      });
      return { ...prev, pages: updated };
    });

    setSelectedElementId(elemId);
    setBtnLibraryOpen(false);
    setStudioStatus(`Đã chèn nút mẫu "${preset.label}" từ thư viện thành công!`);
    logxAPI("Teacher Designer", "đọc thư viện nút & đã chèn nút", preset.label, `Màu ${preset.color}, Kiểu ${preset.style}`, "success");
  };

  const handleAddMathPreset = (preset: MathPreset) => {
    playTone(720, "sine", 0.08);
    const elemId = `elem-math-${Date.now()}`;
    const newElement: PageElement = {
      id: elemId,
      type: 'math',
      content: preset.latex,
    };

    setSelectedCourse(prev => {
      const updated = (prev.pages || []).map((p, idx) => {
        if (idx === activePageIndex) {
          return { ...p, elements: [...p.elements, newElement] };
        }
        return p;
      });
      return { ...prev, pages: updated };
    });

    setSelectedElementId(elemId);
    setMathLibraryOpen(false);
    setStudioStatus(`Đã chèn công thức "${preset.label}" từ thư viện thành công!`);
    logxAPI("Teacher Designer", "đại lộ toán học & đã chèn công thức", preset.label, preset.latex, "success");
  };

  const handleAddGamePreset = (preset: GamePreset) => {
    playTone(740, "sine", 0.08);
    const elemId = `elem-game-${Date.now()}`;
    const newElement: PageElement = {
      id: elemId,
      type: 'game',
      content: preset.id,
      extraConfig: {
        gameType: preset.category === 'custom' ? 'gameshow' : 'spin_wheel',
        gameIdRef: preset.id
      }
    };

    setSelectedCourse(prev => {
      const updated = (prev.pages || []).map((p, idx) => {
        if (idx === activePageIndex) {
          return { ...p, elements: [...p.elements, newElement] };
        }
        return p;
      });
      return { ...prev, pages: updated };
    });

    setSelectedElementId(elemId);
    setGameLibraryOpen(false);
    setStudioStatus(`Đã chèn trò chơi "${preset.title}" từ thư viện thành công!`);
    logxAPI("Teacher Designer", "đại lộ trò chơi & đã nhúng trò chơi", preset.title, preset.id, "success");
  };

  const handleDeleteElement = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedCourse(prev => {
      const updated = (prev.pages || []).map((p, idx) => {
        if (idx === activePageIndex) {
          return { ...p, elements: p.elements.filter(el => el.id !== id) };
        }
        return p;
      });
      return { ...prev, pages: updated };
    });
    setSelectedElementId(null);
    playTone(392, "triangle", 0.08);
  };

  const handleUpdateElementContent = (elemId: string, text: string) => {
    setSelectedCourse(prev => {
      const updated = (prev.pages || []).map((p, idx) => {
        if (idx === activePageIndex) {
          return {
            ...p,
            elements: p.elements.map(el => el.id === elemId ? { ...el, content: text } : el)
          };
        }
        return p;
      });
      return { ...prev, pages: updated };
    });
  };

  const handleUpdateElementConfig = (elemId: string, cfg: any) => {
    setSelectedCourse(prev => {
      const updated = (prev.pages || []).map((p, idx) => {
        if (idx === activePageIndex) {
          return {
            ...p,
            elements: p.elements.map(el => el.id === elemId ? { ...el, extraConfig: { ...el.extraConfig, ...cfg } } : el)
          };
        }
        return p;
      });
      return { ...prev, pages: updated };
    });
  };

  const handleUpdatePageQuestionConfig = (field: string, val: any) => {
    setSelectedCourse(prev => {
      const updated = (prev.pages || []).map((p, idx) => {
        if (idx === activePageIndex) {
          const qc = p.questionConfig || { questionText: "", options: [], correctAnswer: "", scorePoints: 10 };
          return {
            ...p,
            questionConfig: { ...qc, [field]: val }
          };
        }
        return p;
      });
      return { ...prev, pages: updated };
    });
  };

  // AI Generation content with wand 🪄 using server-side endpoint
  const handleTriggerAiContentWriter = async () => {
    if (!aiPrompt.trim()) return;
    setAiGenerating(true);
    setAiResponseText("");
    
    try {
      const res = await fetch("/api/gemini/generate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: aiPrompt,
          audience: "Học sinh tiểu học đam mê khám phá khoa học",
          lengthLevel: "full"
        })
      });
      const data = await res.json();
      if (data.success && data.text) {
        setAiResponseText(data.text);
        playTone(783.99, "sine", 0.15);
        playTone(987.77, "sine", 0.2);
      } else {
        throw new Error(data.error || "Không nhận được phản hồi");
      }
    } catch(err: any) {
      // Offline fallback tailored generator
      const cleanPrompt = aiPrompt.toLowerCase();
      let fallbackText = `🍀 Trợ lý GPRO AI bồi dưỡng sáng tạo học liệu: \n` +
        `Chúng mình cùng khám phá đề bài "${aiPrompt}": \n\n` +
        `- Bạn biết đấy, mọi điều tự nhiên đều ẩn chứa những bí mật diệu kỳ! 🌟 \n` +
        `- Mỗi phép toán hay phím bấm đều rèn cho trí óc bé thêm sắc bén và phản xạ nhanh như chớp. \n` +
        `- Hãy luôn tò mò, khám phá và chinh phục mốc điểm cao bằng cách hoàn thiện bài học nhé! 🚀`;
      
      if (cleanPrompt.includes("toán")) {
        fallbackText = `🌟 Chữ số diệu kỳ: Khám phá bí ẩn toán học về "${aiPrompt}" 🌟\n\n` +
          `- Toán học như chiếc chìa khóa vạn năng của thế giới vậy! 🗝️\n` +
          `- Bé có biết diện tích hình tròn giống như chiếc bánh pizza béo ngậy được chia đều không?\n` +
          `- Công thức $S = \\pi \\times r^2$ chính là phép thuật toán học kỳ lạ giúp kiểm tra độ khủng của chiếc bánh đấy! Thật là thú vị dào dạt đúng không nào? 🎉`;
      } else if (cleanPrompt.includes("vũ trụ") || cleanPrompt.includes("hành tinh")) {
        fallbackText = `🚀 Tàu vũ trụ GPRO du hành không gian về "${aiPrompt}" 🚀\n\n` +
          `- Chào các phi hành gia nhí! Chúng ta đang bay vượt qua tầng mây dày để ngắm Sao Hỏa có màu đỏ như kẹo dâu tây vậy! 🍓\n` +
          `- Trái Đất của chúng mình là đốm xanh lam lung linh tràn đầy nước biển mát rượi. Hãy nhớ giữ lấy bầu không khí sạch bằng cách trồng thật nhiều cây xanh nhé! 🌍`;
      }
      
      setAiResponseText(fallbackText);
      playTone(440, "sine", 0.35);
    } finally {
      setAiGenerating(false);
    }
  };

  const handleApplyAiGeneratedText = () => {
    if (!aiResponseText) return;
    const elemId = `elem-ai-txt-${Date.now()}`;
    const newElement: PageElement = {
      id: elemId,
      type: "text",
      content: aiResponseText
    };

    setSelectedCourse(prev => {
      const updated = (prev.pages || []).map((p, idx) => {
        if (idx === activePageIndex) {
          return { ...p, elements: [...p.elements, newElement] };
        }
        return p;
      });
      return { ...prev, pages: updated };
    });

    setSelectedElementId(elemId);
    setAiModalOpen(false);
    setStudioStatus("Đã nhúng văn bản giáo án tuyệt đỉnh viết bởi GPRO AI!");
    logxAPI("GPRO AI Assistant", "đã chấp bút", `Nội dung học liệu bám sát "${aiPrompt}"`, "Thành công", "success");
  };

  // AI-Powered English search term suggestions for stickers & assets
  const handleSuggestAssetKeywords = async () => {
    setIsSuggestingAssets(true);
    setSuggestedAssetKeywords([]);
    try {
      const activePage = (selectedCourse.pages || [])[activePageIndex];
      const slideTitle = activePage ? (activePage.title || activePage.coverTitle || "") : "";
      const slideDesc = activePage ? activePage.elements.map(el => el.content).join(" ") : "";
      
      const res = await fetch("/api/gemini/suggest-assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slideTitle, slideDescription: slideDesc })
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.suggestions)) {
        setSuggestedAssetKeywords(data.suggestions);
        playTone(523.25, "sine", 0.08); // C5
        playTone(659.25, "sine", 0.08); // E5
      } else {
        throw new Error(data.error || "Giao thức phản hồi không đúng");
      }
    } catch (err: any) {
      // Intelligent Offline / Key-absent Fallback list based on current slide content keywords
      const activePage = (selectedCourse.pages || [])[activePageIndex];
      const combinedText = activePage 
        ? `${activePage.title || ''} ${activePage.coverTitle || ''} ${activePage.elements ? activePage.elements.map(el => el.content).join(" ") : ""}`.toLowerCase()
        : "";
      
      let fallback: string[] = [];
      if (combinedText.includes("toán") || combinedText.includes("math") || combinedText.includes("số")) {
        fallback = ["math", "abacus", "ruler", "target", "bulb"];
      } else if (combinedText.includes("scratch") || combinedText.includes("tin") || combinedText.includes("lập trình") || combinedText.includes("code")) {
        fallback = ["laptop", "keyboard", "coder", "rocket", "target"];
      } else if (combinedText.includes("vẽ") || combinedText.includes("mỹ thuật") || combinedText.includes("họa") || combinedText.includes("nghệ thuật")) {
        fallback = ["palette", "unicorn", "artist", "balloon", "candy"];
      } else if (combinedText.includes("khoa học") || combinedText.includes("sinh") || combinedText.includes("hóa") || combinedText.includes("địa lý") || combinedText.includes("lịch sử")) {
        fallback = ["testtube", "dna", "scientist", "nature", "globe"];
      } else {
        fallback = ["backpack", "pencil", "wise", "frog", "balloon"];
      }
      setSuggestedAssetKeywords(fallback);
      playTone(440, "sine", 0.15);
    } finally {
      setIsSuggestingAssets(false);
    }
  };

  // Student Playing Simulator & xAPI actions
  const handleStudentTriggerAction = (elem: PageElement) => {
    if (viewMode === 'edit') return; // interact only in preview
    
    playTone(700, "sine", 0.05);

    const pagesList = selectedCourse.pages || [];
    const currentSlide = pagesList[activePageIndex];

    if (elem.type === 'button') {
      const act = elem.extraConfig?.buttonAction || 'next';
      
      if (act === 'next') {
        if (activePageIndex < pagesList.length - 1) {
          // If logic lock enabled and current is interactive, must be answered
          if (logicLockEnabled && currentSlide.type === 'tag_interactive') {
            const isCompleted = playedPagesCompleted.includes(currentSlide.id);
            if (!isCompleted) {
              playTone(250, "triangle", 0.3);
              setStudioStatus("⚠️ Khóa điều hướng! Bạn phải trả lời câu đố tương tác chính xác mới được mở khóa trang tiếp theo.");
              logxAPI(studentPreviewName, "bị từ chối điều hướng do chưa giải câu đố ở", currentSlide.title, "Đã chặn", "warn");
              return;
            }
          }

          logxAPI(studentPreviewName, "đã bấm chuyển tiếp từ trang", currentSlide.title, "Màn hình kế", "info");
          setActivePageIndex(prev => prev + 1);
        }
      } else if (act === 'prev') {
        if (activePageIndex > 0) {
          logxAPI(studentPreviewName, "quay lại trang trước từ", currentSlide.title, "Màn hình trước", "info");
          setActivePageIndex(prev => prev - 1);
        }
      } else if (act === 'start') {
        if (pagesList.length > 1) {
          logxAPI(studentPreviewName, "bắt đầu buổi học tại", pagesList[0].title, "Mở bài giảng", "info");
          setActivePageIndex(1);
        }
      } else if (act === 'complete') {
        // Complete current course preview run
        handleCompleteWholeHub();
      }
    }
  };

  const handleStudentSubmitAnswer = (choice: string) => {
    const pagesList = selectedCourse.pages || [];
    const currentSlide = pagesList[activePageIndex];
    if (!currentSlide || !currentSlide.questionConfig) return;

    const qc = currentSlide.questionConfig;
    const isCorrect = choice.trim().toLowerCase() === qc.correctAnswer.trim().toLowerCase();

    // Sound and overlay feedback
    if (isCorrect) {
      playTone(880, "sine", 0.15);
      playTone(1320, "sine", 0.25);
      setPreviewScore(prev => prev + qc.scorePoints);
      setPlayedPagesCompleted(prev => [...(prev.includes(currentSlide.id) ? prev : [...prev, currentSlide.id])]);
      setActivePlayQuizFeedback({ isCorrect: true, show: true });
      logxAPI(studentPreviewName, "đáp chính xác câu đố tại", currentSlide.title, `Điểm thưởng + ${qc.scorePoints}`, "success");
    } else {
      playTone(300, "sawtooth", 0.3);
      setActivePlayQuizFeedback({ isCorrect: false, show: true });
      logxAPI(studentPreviewName, "đáp sai câu đố tại", currentSlide.title, "Đánh giá thử lại", "warn");
    }

    setPreviewAnswers(prev => ({ ...prev, [currentSlide.id]: choice }));
  };

  const handleCompleteWholeHub = () => {
    // Check points
    playTone(523.25, "sine", 0.1);
    playTone(659.25, "sine", 0.1);
    playTone(783.99, "sine", 0.1);
    playTone(1046.5, "sine", 0.45);

    const pointsEarned = previewScore;
    logxAPI(studentPreviewName, "hoàn thiện lộ trình học e-learning của Hub", selectedCourse.title, `Tổng Điểm Đạt: ${pointsEarned}`, "success");

    // Open Scholastic Cert ready banner
    setCertReadyName(studentPreviewName);
    setGeneratedCertId(`GPRO-HUB-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const handleRestartPlayingSimulation = () => {
    setActivePageIndex(0);
    setPreviewScore(0);
    setPreviewAnswers({});
    setPlayedPagesCompleted([]);
    setActivePlayQuizFeedback(null);
    setCertReadyName(null);
    setGeneratedCertId(null);
    playTone(523.25, "sine", 0.15);
    logxAPI(studentPreviewName, "đã đặt lại và bắt đầu xem thử học tập", selectedCourse.title, "Đặt lại trạng thái", "info");
  };

  const currentPagesList = selectedCourse.pages || [];
  const activePage = currentPagesList[activePageIndex];

  return (
    <div className="w-full bg-neutral-950 min-h-screen pb-12 text-white bg-grid-white-pattern font-sans text-left" id="qlinhi-course-hub-creator">
      
      {/* Top Header Workspace Navigation */}
      <div className="bg-neutral-950 border-b border-white/10 px-6 py-4 sticky top-0 z-10 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack}
              className="p-2 cursor-pointer hover:bg-neutral-900 border border-white/10 rounded-sm text-neutral-400 hover:text-white transition"
              id="back-btn-top"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <span className="text-[9px] border border-rose-500/30 bg-rose-500/10 text-rose-400 font-extrabold px-1.5 py-0.5 rounded-sm font-mono tracking-widest">
                GPRO EDUCATION CODESPACE
              </span>
              <h1 className="text-sm md:text-base font-black uppercase text-white tracking-wider flex items-center gap-2 mt-1">
                Studio Thiết Kế Bài Giảng Hub & Học Liệu Tương Tác
              </h1>
            </div>
          </div>

          {/* Mode Switcher and Premium Controller Center */}
          <div className="flex flex-wrap items-center gap-2">
            
            {/* Chỉnh sửa / Xem trước */}
            <div className="bg-neutral-900 border border-white/15 p-1 rounded-sm flex">
              <button
                onClick={() => {
                  setViewMode('edit');
                  playTone(587.33, "sine", 0.08);
                }}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold tracking-wider rounded-sm transition cursor-pointer select-none ${
                  viewMode === 'edit'
                    ? "bg-rose-600 text-white font-extrabold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>CHỈNH SỬA</span>
              </button>

              <button
                onClick={() => {
                  setViewMode('preview');
                  handleRestartPlayingSimulation();
                  playTone(783.99, "sine", 0.08);
                }}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold tracking-wider rounded-sm transition cursor-pointer select-none ${
                  viewMode === 'preview'
                    ? "bg-rose-600 text-white font-extrabold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>XEM TRƯỚC</span>
              </button>
            </div>

            {/* Bộ công cụ */}
            <button
              onClick={() => {
                setSettingsOpen(!settingsOpen);
                playTone(493.88, "sine", 0.08);
              }}
              className={`px-3 py-1.5 border hover:bg-neutral-800 rounded-sm text-xs font-bold font-mono uppercase tracking-wider cursor-pointer flex items-center gap-1 transition ${
                settingsOpen ? "border-rose-500 bg-rose-500/10 text-rose-400" : "border-white/20 text-neutral-400"
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Bộ Công Cụ</span>
            </button>

            {/* Giao diện XB / Xem trước XB */}
            <button
              onClick={() => {
                setExportOpen(true);
                playTone(523.25, "sine", 0.1);
              }}
              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-550 text-white border border-white/10 rounded-sm text-xs font-extrabold font-mono uppercase tracking-wider cursor-pointer flex items-center gap-1 select-none"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Xuất Bản XB</span>
            </button>

          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-6">
        
        {/* Status Line */}
        <div className="bg-neutral-900 border border-white/10 px-4 py-2 rounded-sm text-xs text-neutral-400 font-mono flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Trạng thái Studio: <strong className="text-white">{studioStatus}</strong></span>
          </div>
          <div className="hidden sm:block text-[11px] text-neutral-500">
            Khóa học ID: <strong className="text-neutral-300 font-mono">{selectedCourse.id}</strong>
          </div>
        </div>

        {/* Global settings Drawer / Panel */}
        {settingsOpen && (
          <div className="bg-neutral-900 border border-rose-500/20 p-5 rounded-sm mb-6 animate-fade-in grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
            <div className="space-y-1.5">
              <h4 className="font-extrabold text-[11px] text-rose-400 uppercase tracking-widest font-mono">🔧 Logic Khóa Trang</h4>
              <p className="text-[11px] text-neutral-400">Ngăn học sinh sao nhãng lướt trang tiếp nếu chưa giải đúng câu đố.</p>
              <label className="flex items-center gap-2 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={logicLockEnabled}
                  onChange={(e) => setLogicLockEnabled(e.target.checked)}
                  className="w-4 h-4 accent-rose-600 cursor-pointer"
                />
                <span className="text-xs font-bold text-white uppercase font-mono">Bật khóa nghiêm ngặt</span>
              </label>
            </div>

            <div className="space-y-1.5">
              <h4 className="font-extrabold text-[11px] text-rose-400 uppercase tracking-widest font-mono">📈 Điểm qua môn tối thiểu</h4>
              <p className="text-[11px] text-neutral-400">Cố định giới hạn điểm để in chứng nhận học tập mộc đỏ.</p>
              <div className="flex items-center gap-2 pt-1 font-mono">
                <input
                  type="number"
                  value={minPassScore}
                  onChange={(e) => setMinPassScore(Number(e.target.value))}
                  className="w-20 px-2 py-1 bg-neutral-950 border border-white/10 rounded-sm text-xs text-center text-rose-400 font-bold focus:outline-none"
                />
                <span className="text-xs text-neutral-400">Điểm tối đa: 100đ</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <h4 className="font-extrabold text-[11px] text-rose-400 uppercase tracking-widest font-mono">🎨 Giao Diện Personalize</h4>
              <p className="text-[11px] text-neutral-400">Sắc độ phối cảnh bài học e-learning.</p>
              <select
                value={customCourseTheme}
                onChange={(e) => setCustomCourseTheme(e.target.value)}
                className="w-full mt-1.5 px-2 py-1 bg-neutral-950 border border-white/10 rounded-sm text-xs text-neutral-200 focus:outline-none"
              >
                <option value="dark_carbon">Dark Carbon Premium (Mặc định)</option>
                <option value="soft_coral">Chalkboard Sunset (Vàng ấm)</option>
                <option value="school_green">Classic Classroom Woodgreen (Xanh lá bảng)</option>
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <button
                onClick={() => setSettingsOpen(false)}
                className="w-full py-2 bg-rose-600 hover:bg-rose-550 border border-white/10 text-white rounded-sm text-xs font-black uppercase tracking-wider font-mono cursor-pointer transition select-none text-center"
              >
                LƯU ĐIỀU CHỈNH
              </button>
            </div>
          </div>
        )}

        {/* 3-Column Studio Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* COLUMN 1: LEFT SIDEBAR - Course Selection & Screen hierarchy */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Pages Layout list & + THÊM button */}
            <div className="bg-neutral-900 border border-white/10 rounded-sm p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                <div className="text-left">
                  <h3 className="font-extrabold text-white text-xs md:text-sm uppercase font-mono tracking-widest">
                    Cấu Trúc Trang Hub
                  </h3>
                  <p className="text-[10px] text-neutral-400 mt-0.5">Danh sách các màn hình bài học tuần tự</p>
                </div>

                {/* + THÊM Button */}
                <button
                  onClick={handleAddPage}
                  disabled={viewMode === 'preview'}
                  className="px-3 py-1.5 bg-rose-600 hover:bg-rose-550 disabled:opacity-50 text-white rounded-sm text-[10px] font-black uppercase tracking-widest cursor-pointer flex items-center gap-1 select-none transition"
                  id="add-page-btn"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>THÊM</span>
                </button>
              </div>

              {/* Page Rows List */}
              <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
                {currentPagesList.map((p, idx) => {
                  const isSelected = activePageIndex === idx;
                  const typeLabel = 
                    p.type === 'tag_cover' ? "Bìa" :
                    p.type === 'tag_content' ? "Nội dung" :
                    p.type === 'tag_interactive' ? "Tương tác" : "Kết thúc";

                  return (
                    <div
                      key={p.id}
                      onClick={() => {
                        setActivePageIndex(idx);
                        setSelectedElementId(null);
                        playTone(400, "sine", 0.05);
                      }}
                      className={`p-3 rounded-sm border transition cursor-pointer text-left flex items-center justify-between ${
                        isSelected
                          ? "border-rose-500 bg-rose-500/5 text-white"
                          : "border-white/10 bg-neutral-950 hover:bg-neutral-850"
                      }`}
                    >
                      <div className="space-y-1 flex-1 pr-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] bg-neutral-900 text-rose-400 border border-rose-500/10 font-bold px-1.5 py-0.5 rounded-sm uppercase font-mono">
                            MÀN {idx + 1}
                          </span>
                          <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-1 py-0.2 rounded-sm ${
                            p.type === 'tag_cover' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/25' :
                            p.type === 'tag_content' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/25' :
                            p.type === 'tag_interactive' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/25' :
                            'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                          }`}>
                            {typeLabel}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-xs tracking-wide line-clamp-1 text-neutral-200 uppercase font-mono mt-1">
                          {p.title}
                        </h4>
                      </div>

                      {/* Control buttons inside index */}
                      <div className="flex items-center gap-1 flex-shrink-0" onClick={e=>e.stopPropagation()}>
                        <button
                          onClick={() => handleMovePage(idx, 'up')}
                          disabled={idx === 0}
                          className="p-1 hover:text-white text-neutral-500 disabled:opacity-20 cursor-pointer"
                          title="Lên trên"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleMovePage(idx, 'down')}
                          disabled={idx === currentPagesList.length - 1}
                          className="p-1 hover:text-white text-neutral-500 disabled:opacity-20 cursor-pointer"
                          title="Xuống dưới"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => handleDeletePage(idx, e)}
                          className="p-1 hover:text-rose-500 text-neutral-500 cursor-pointer transition"
                          title="Xóa màn hình"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* xAPI Telemetry Logs Live Monitor (Fulfills the prompt "Đây là trang tạo ra dữ liệu cho xAPI Dashboard") */}
            <div className="bg-neutral-900 border border-white/10 rounded-sm p-4 space-y-3.5">
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <div className="text-left">
                  <h3 className="font-black text-xs uppercase tracking-widest text-indigo-400 font-mono flex items-center gap-1.5">
                    <Star className="w-4 h-4 fill-indigo-400 text-indigo-400" />
                    Đấu Trường xAPI Telemetry
                  </h3>
                  <p className="text-[10px] text-neutral-500 font-mono">Stream dữ liệu thời gian thực</p>
                </div>
                <button
                  onClick={() => {
                    setXAPILogs([]);
                    playTone(300, "sine", 0.05);
                  }}
                  className="text-[9px] font-bold uppercase tracking-wider text-neutral-400 hover:text-white cursor-pointer hover:underline"
                >
                  Xóa log
                </button>
              </div>

              {/* Logs Viewlist */}
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {xAPILogs.length === 0 ? (
                  <p className="text-[10px] text-neutral-600 font-mono italic text-center py-4">Chưa phát hiện hành động telemetry tương tác học tập nào.</p>
                ) : (
                  xAPILogs.map((log) => (
                    <div 
                      key={log.id} 
                      className={`p-2.5 rounded-sm border text-[10px] text-left font-mono leading-relaxed transition ${
                        log.type === 'success' 
                          ? "bg-emerald-950/20 border-emerald-500/10 text-emerald-400"
                          : log.type === 'warn'
                          ? "bg-rose-950/20 border-rose-500/10 text-rose-400"
                          : "bg-neutral-950 border-white/5 text-slate-300"
                      }`}
                    >
                      <div className="flex justify-between text-[9px] text-neutral-500 font-bold mb-1">
                        <span>ACTOR: {log.actor}</span>
                        <span>{log.timestamp}</span>
                      </div>
                      <p>
                        <span className="text-indigo-400 font-bold">{log.verb}</span> {log.object}
                      </p>
                      {log.result && (
                        <div className="mt-1 pt-0.5 border-t border-white/5 text-[9px] text-neutral-400 flex items-center justify-between">
                          <span>KẾT QUẢ:</span>
                          <span className="text-white font-extrabold">{log.result}</span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

          {/* COLUMN 2: CENTER VIEWPORT - Interactive Slide Design Canvas */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Backdrop Image Settings Center ("Ô giữa màn hình đang yêu cầu 'Tải ảnh nền cho Hub'..." & list stock presets) */}
            {viewMode === 'edit' && (
              <div className="bg-neutral-900 border border-white/10 rounded-sm p-4 text-left space-y-3.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-3">
                  <div>
                    <h4 className="font-extrabold text-[11px] text-white uppercase tracking-widest font-mono flex items-center gap-2">
                      🖼️ Thiết Lập Mỹ Thuật & Ảnh Nền Hub
                    </h4>
                    <p className="text-[11px] text-neutral-400 mt-1">
                      Dán link ảnh tĩnh JPG/PNG mịn, hoặc bốc nhanh kho nền stock cực nét của Học viện.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBgLibraryOpen(true);
                      playTone(600, "sine", 0.08);
                    }}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 border border-indigo-400 text-white rounded-sm text-[10px] font-bold uppercase font-mono tracking-wider flex items-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-950/50 transition shrink-0 animate-pulse"
                  >
                    ✨ Thư Viện Nền Vector SVG Siêu Nhẹ
                  </button>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={selectedCourse.hubBgImage || ""}
                    onChange={(e) => handleUpdateHubBg(e.target.value)}
                    placeholder="URL ảnh nền tĩnh JPG hoặc PNG"
                    className="flex-1 px-3 py-2 bg-neutral-950 border border-white/10 text-white rounded-sm text-xs focus:outline-none focus:border-rose-500 font-sans"
                  />
                  <button
                    onClick={() => handleUpdateHubBg("https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=1200")}
                    className="px-3.5 py-2 bg-neutral-950 border border-white/15 rounded-sm text-xs hover:text-white hover:border-white cursor-pointer font-mono"
                  >
                    Mặc định
                  </button>
                </div>

                {/* Stock Wallpapers click List */}
                <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                  {PRESET_WALLPAPERS.map((wp, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleUpdateHubBg(wp.url)}
                      className={`p-1 bg-neutral-950 border rounded-sm text-[10px] text-center font-mono hover:border-rose-500 cursor-pointer truncate ${
                        selectedCourse.hubBgImage === wp.url ? 'border-rose-500 text-rose-400 font-bold' : 'border-white/10 text-neutral-500'
                      }`}
                    >
                      {wp.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Elements Addition Toolbar (Active in edit mode only on topmost canvas) */}
            {viewMode === 'edit' && activePage && (
              <div className="bg-neutral-900 border border-white/10 rounded-sm p-3.5 text-left">
                <span className="text-[9px] font-bold text-rose-400 uppercase tracking-widest font-mono">
                  🛠️ Thanh Công Cụ (Bổ sung học liệu vào màn {activePageIndex + 1})
                </span>
                
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-2 mt-2">
                  
                  {/* Chữ (kèm Magic Wand AI) */}
                  <button
                    onClick={() => {
                      setAiPrompt(activePage.title);
                      setAiModalOpen(true);
                      setAiResponseText("");
                      playTone(587.33, "sine", 0.1);
                    }}
                    className="p-2 bg-neutral-950 hover:bg-rose-950/20 border border-white/10 rounded-sm flex flex-col items-center justify-center gap-1.5 transition text-neutral-300 hover:text-rose-400 group cursor-pointer"
                    title="Viết chữ thủ công hoặc nhờ trợ lý AI chấp bút"
                  >
                    <div className="flex gap-0.5 items-center">
                      <Type className="w-3.5 h-3.5 text-rose-400" />
                      <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                    </div>
                    <span className="text-[10px] font-bold font-mono">Chữ 🪄</span>
                  </button>

                  {/* Ảnh */}
                  <button
                    onClick={() => handleAddElement("image")}
                    className="p-2 bg-neutral-950 hover:bg-rose-950/20 border border-white/10 rounded-sm flex flex-col items-center justify-center gap-1.5 transition text-neutral-300 hover:text-rose-400 cursor-pointer"
                    title="Chèn ảnh tĩnh minh họa học tập"
                  >
                    <Image className="w-4 h-4 text-rose-400" />
                    <span className="text-[10px] font-bold font-mono">Khối Ảnh</span>
                  </button>

                  {/* Sticker (Thư viện Asset, Icon & Sticker Tích hợp AI) */}
                  <button
                    onClick={() => {
                      setAssetLibraryOpen(true);
                      playTone(659.25, "sine", 0.08);
                    }}
                    className="p-2 bg-neutral-950 hover:bg-orange-950/20 border border-amber-500/30 rounded-sm flex flex-col items-center justify-center gap-1.5 transition text-amber-100 hover:text-amber-400 cursor-pointer"
                    title="Mở Thư viện Asset, Icon & Sticker rời chèn vào trang (Tích hợp AI)"
                  >
                    <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                    <span className="text-[10px] font-bold font-mono">Sticker ✨</span>
                  </button>

                  {/* Video */}
                  <button
                    onClick={() => handleAddElement("video")}
                    className="p-2 bg-neutral-950 hover:bg-rose-950/20 border border-white/10 rounded-sm flex flex-col items-center justify-center gap-1.5 transition text-neutral-300 hover:text-rose-400 cursor-pointer"
                    title="Chèn Video bài giảng trực tiếp"
                  >
                    <Film className="w-4 h-4 text-rose-400" />
                    <span className="text-[10px] font-bold font-mono">Video</span>
                  </button>

                  {/* Thư viện nút */}
                  <button
                    onClick={() => {
                      setBtnLibraryOpen(true);
                      playTone(600, "sine", 0.08);
                    }}
                    className="p-2 bg-neutral-950 hover:bg-rose-950/20 border-2 border-rose-500/30 rounded-sm flex flex-col items-center justify-center gap-1.5 transition text-neutral-100 hover:text-rose-400 cursor-pointer animate-pulse"
                    title="Mở Thư viện 50+ Nút lệnh chuyên nghiệp"
                  >
                    <MousePointer className="w-4 h-4 text-rose-400" />
                    <span className="text-[10px] font-bold font-mono text-rose-300">Kho Nút 50+</span>
                  </button>

                  {/* Âm thanh */}
                  <button
                    onClick={() => handleAddElement("audio")}
                    className="p-2 bg-neutral-950 hover:bg-rose-950/20 border border-white/10 rounded-sm flex flex-col items-center justify-center gap-1.5 transition text-neutral-300 hover:text-rose-400 cursor-pointer"
                    title="Nhúng nhạc nền / giọng thuyết minh"
                  >
                    <Volume2 className="w-4 h-4 text-rose-400" />
                    <span className="text-[10px] font-bold font-mono">Âm Thanh</span>
                  </button>

                  {/* Công thức toán */}
                  <button
                    onClick={() => {
                      setMathLibraryOpen(true);
                      playTone(580, "sine", 0.08);
                    }}
                    className="p-2 bg-neutral-950 hover:bg-rose-950/20 border-2 border-indigo-500/30 rounded-sm flex flex-col items-center justify-center gap-1.5 transition text-indigo-100 hover:text-rose-400 cursor-pointer animate-pulse"
                    title="Chèn công thức Latex toán lý hóa chuẩn chỉnh sách giáo khoa"
                  >
                    <Sigma className="w-4 h-4 text-rose-400" />
                    <span className="text-[10px] font-bold font-mono text-indigo-300">C.Thức Toán</span>
                  </button>

                  {/* Thư viện đối tượng */}
                  <button
                    onClick={() => {
                      setObjLibraryOpen(true);
                      playTone(523.25, "sine", 0.08);
                    }}
                    className="p-2 bg-neutral-950 hover:bg-orange-950/20 border border-orange-500/35 rounded-sm flex flex-col items-center justify-center gap-1.5 transition text-neutral-300 hover:text-orange-400 cursor-pointer animate-pulse"
                    title="Mở Thư viện đối tượng tương tác (Mô phỏng PhET, hoạt hình, thí nghiệm ảo)"
                  >
                    <Box className="w-4 h-4 text-orange-400" />
                    <span className="text-[10px] font-bold font-mono text-orange-200">Đối Tượng ✨</span>
                  </button>

                  {/* Trò chơi */}
                  <button
                    onClick={() => {
                      setGameLibraryOpen(true);
                      playTone(620, "sine", 0.08);
                    }}
                    className="p-2 bg-neutral-950 hover:bg-rose-950/20 border-2 border-indigo-500/30 rounded-sm flex flex-col items-center justify-center gap-1.5 transition text-indigo-100 hover:text-rose-400 cursor-pointer animate-pulse"
                    title="Mở Thư viện 16+ Trò chơi tương tác kịch tính"
                  >
                    <Gamepad2 className="w-4 h-4 text-rose-400" />
                    <span className="text-[10px] font-bold font-mono text-indigo-300">Trò Chơi</span>
                  </button>

                  {/* Nhúng Web (Web Object) */}
                  <button
                    onClick={() => handleAddElement("web_object")}
                    className="p-2 bg-neutral-950 hover:bg-blue-950/20 border border-blue-500/35 rounded-sm flex flex-col items-center justify-center gap-1.5 transition text-blue-100 hover:text-blue-400 cursor-pointer animate-pulse"
                    title="Chèn đối tượng nhúng Web động (YouTube, PhET, Wikipedia, Google Maps, local file)"
                  >
                    <Globe className="w-4 h-4 text-blue-400" />
                    <span className="text-[10px] font-bold font-mono text-blue-300">Nhúng Web 🌐</span>
                  </button>

                </div>
              </div>
            )}

            {/* THE VISUAL CANVAS BODY */}
            {activePage ? (
              <div 
                className={`border-4 rounded-sm relative shadow-2xl p-6 md:p-8 text-left transition overflow-hidden min-h-[500px] flex flex-col justify-between ${
                  customCourseTheme === 'soft_coral' ? 'border-amber-700/60' :
                  customCourseTheme === 'school_green' ? 'border-emerald-800/80 bg-emerald-900/40' :
                  'border-white/15'
                }`}
                style={{
                  backgroundImage: selectedCourse.hubBgImage ? `linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.85)), url(${selectedCourse.hubBgImage})` : 'none',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                
                {/* Canvas watermark layout top */}
                <div className="flex justify-between items-start border-b border-white/10 pb-3 mb-6 relative z-10 font-mono">
                  <div>
                    <h5 className="text-[10px] text-rose-400 font-extrabold uppercase tracking-widest">
                      {viewMode === 'edit' ? "MỸ THUẬT CANVAS SOẠN THẢO" : `PREVIEW MODE RUNNING — MÀN ${activePageIndex + 1}/${currentPagesList.length}`}
                    </h5>
                    
                    {/* Header page title direct change */}
                    {viewMode === 'edit' ? (
                      <input
                        type="text"
                        value={activePage.title}
                        onChange={(e) => handleUpdatePageMeta('title', e.target.value)}
                        className="bg-transparent text-white font-black text-sm uppercase tracking-wider border-b border-transparent focus:border-rose-500 focus:outline-none min-w-[200px]"
                      />
                    ) : (
                      <h4 className="font-extrabold text-sm uppercase text-neutral-100 tracking-wide">
                        {activePage.title}
                      </h4>
                    )}
                  </div>

                  {/* 4 Type Selector dropdown (Right-top of canvas in edit mode) */}
                  {viewMode === 'edit' ? (
                    <div>
                      <label className="block text-[8px] text-neutral-400 uppercase tracking-wider text-right mb-1">Cấu hình phân loại tủ sách</label>
                      <select
                        value={activePage.type}
                        onChange={(e) => handleUpdatePageType(activePage.id, e.target.value as HubPage['type'])}
                        className="bg-neutral-950 border border-white/15 text-white py-1 px-2.5 rounded-sm text-[10px] font-bold font-mono focus:outline-none focus:border-rose-500"
                      >
                        <option value="tag_cover">📌 Trang Bìa – Bắt đầu</option>
                        <option value="tag_content">📖 Trang Nội Dung – Thuyết minh lý thuyết</option>
                        <option value="tag_interactive">⚡ Trang Tương Tác – Giải đố trắc nghiệm</option>
                        <option value="tag_ending">🏁 Trang Kết Thúc – Tổng kết phát quà</option>
                      </select>
                    </div>
                  ) : (
                    <span className="text-[9px] bg-rose-500/10 border border-rose-500/30 text-rose-400 px-2 py-0.5 rounded-sm uppercase font-bold">
                      {activePage.type === 'tag_cover' ? 'Trang khởi động' :
                       activePage.type === 'tag_content' ? 'Truyền tải lý thuyết' :
                       activePage.type === 'tag_interactive' ? 'Học sinh giải đố' :
                       'Cột mốc kết thúc'}
                    </span>
                  )}
                </div>

                {/* THE CORE CONTENT AREA */}
                <div className="space-y-6 flex-1 relative z-10 py-2">
                  
                  {/* TYPE A: TRANG BÌA */}
                  {activePage.type === 'tag_cover' && (
                    <div className="flex flex-col md:flex-row items-center gap-6 justify-between text-left py-4">
                      <div className="space-y-4 max-w-md">
                        {viewMode === 'edit' ? (
                          <>
                            <div>
                              <label className="block text-[9px] font-bold text-neutral-400 uppercase">Tiêu đề bìa chào mừng</label>
                              <input
                                type="text"
                                value={activePage.coverTitle || ""}
                                onChange={(e) => handleUpdatePageMeta('coverTitle', e.target.value)}
                                className="w-full mt-1 px-3 py-1.5 bg-neutral-950 border border-white/10 rounded-sm text-xs font-bold font-mono text-white focus:outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] font-bold text-neutral-400 uppercase">Mô tả kèm theo</label>
                              <textarea
                                value={activePage.coverSubtitle || ""}
                                onChange={(e) => handleUpdatePageMeta('coverSubtitle', e.target.value)}
                                rows={2}
                                className="w-full mt-1 px-3 py-1.5 bg-neutral-950 border border-white/10 rounded-sm text-xs font-sans text-neutral-300 focus:outline-none"
                              />
                            </div>
                          </>
                        ) : (
                          <>
                            <h2 className="text-xl md:text-3xl font-black text-rose-400 uppercase leading-none font-mono">
                              {activePage.coverTitle || "LỚP HỌC MÃ HÓA"}
                            </h2>
                            <p className="text-xs md:text-sm text-neutral-300 leading-relaxed max-w-sm">
                              {activePage.coverSubtitle || "Chào mừng bạn đến với lộ trình tư duy số."}
                            </p>
                          </>
                        )}
                      </div>

                      <div className="space-y-3">
                        {viewMode === 'edit' && (
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase">Hình minh họa của bìa</label>
                            <input
                              type="text"
                              value={activePage.coverIllustration || ""}
                              onChange={(e) => handleUpdatePageMeta('coverIllustration', e.target.value)}
                              className="w-full mt-1 px-2.5 py-1.5 bg-neutral-950 border border-white/10 rounded-sm text-xs text-neutral-300 focus:outline-none font-mono"
                            />
                          </div>
                        )}
                        <img
                          src={activePage.coverIllustration || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400"}
                          alt="illustration"
                          className="w-48 h-32 object-cover border border-white/10 rounded-sm shadow-md"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  )}

                  {/* TYPE B: TRANG NỘI DUNG & ELEMENTS LIST */}
                  {(activePage.type === 'tag_content' || activePage.type === 'tag_cover' || activePage.type === 'tag_ending') && (
                    <div className="space-y-4">
                      {activePage.elements.length === 0 ? (
                        <div className="text-center py-10 border border-dashed border-white/10 text-neutral-500 rounded-sm text-xs font-mono">
                          Canvas trống rỗng. Hãy bấm vào các biểu tượng chèn ở Thanh công cụ phía trên để bồi đắp học liệu vào màn này nhé!
                        </div>
                      ) : (
                        activePage.elements.map((el) => {
                          const isElSelected = selectedElementId === el.id;
                          
                          return (
                            <div
                              key={el.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (viewMode === 'edit') setSelectedElementId(el.id);
                              }}
                              className={`p-3.5 rounded-sm relative transition group ${
                                viewMode === 'edit'
                                  ? isElSelected
                                    ? "border border-rose-500 bg-rose-500/5 cursor-pointer"
                                    : "border border-dashed border-white/5 bg-neutral-900/30 hover:border-white/20 cursor-pointer"
                                  : ""
                              }`}
                            >
                              
                              {/* Edit delete floats */}
                              {viewMode === 'edit' && (
                                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition flex items-center gap-1 z-20">
                                  <span className="text-[8px] bg-rose-500 text-white font-mono px-1 py-0.2 rounded-sm uppercase">
                                    {el.type}
                                  </span>
                                  <button
                                    onClick={(e) => handleDeleteElement(el.id, e)}
                                    className="p-0.5 bg-neutral-950 text-neutral-400 hover:text-white rounded-sm cursor-pointer"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              )}

                              {/* Element Output Renderer */}
                              <div>
                                {el.type === 'text' && (
                                  <div className="text-left font-sans text-xs md:text-sm text-neutral-200 leading-relaxed whitespace-pre-line">
                                    {el.content}
                                  </div>
                                )}

                                {el.type === 'image' && (
                                  <div>
                                    {el.content && el.content.startsWith("http") ? (
                                      <img
                                        src={el.content || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400"}
                                        alt="content static picture"
                                        className="max-h-56 object-cover rounded-sm border border-white/15 my-1"
                                        referrerPolicy="no-referrer"
                                      />
                                    ) : (
                                      /* Beautiful interactive Sticker Badge display! */
                                      <div className="my-1.5 flex items-center justify-center">
                                        <div className="bg-neutral-950/60 p-4 rounded-xl border border-white/5 shadow-2xl relative flex flex-col items-center justify-center gap-2 max-w-sm w-full select-none overflow-hidden group">
                                          {/* Glowing background */}
                                          <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500/10 to-orange-500/10 rounded-xl blur-lg group-hover:scale-105 transition duration-300" />
                                          
                                          {/* Symbol itself */}
                                          <div className="w-16 h-16 rounded-full bg-white/[0.04] flex items-center justify-center text-4xl shadow-inner relative z-10 animate-bounce duration-1000">
                                            {el.content}
                                          </div>
                                          
                                          {/* Label info if it matches an asset preset */}
                                          {(() => {
                                            const preset = ASSET_PRESETS.find(p => p.symbol === el.content);
                                            if (preset) {
                                              return (
                                                <div className="text-center relative z-10">
                                                  <span className="text-[10px] font-bold text-indigo-400 font-mono uppercase tracking-wide">
                                                    {preset.name}
                                                  </span>
                                                  <p className="text-[8px] text-neutral-500 font-mono mt-0.5">
                                                    {preset.categoryLabel} ({preset.englishName})
                                                  </p>
                                                </div>
                                              );
                                            } else {
                                              return (
                                                <div className="text-center relative z-10">
                                                  <span className="text-[10px] font-bold text-amber-400 font-mono uppercase tracking-wide">
                                                    Nhãn dán Tùy biến
                                                  </span>
                                                </div>
                                              );
                                            }
                                          })()}
                                        </div>
                                      </div>
                                    )}
                                    {isElSelected && viewMode === 'edit' && (
                                      <div className="flex gap-2 items-center mt-2">
                                        <input
                                          type="text"
                                          value={el.content}
                                          onChange={(e) => handleUpdateElementContent(el.id, e.target.value)}
                                          className="flex-1 px-2 py-1 bg-neutral-950 border border-white/10 rounded-sm text-xs font-mono text-white focus:outline-none"
                                          placeholder="Nhập đường dẫn ảnh mới hoặc ký tự sticker..."
                                        />
                                        <button
                                          onClick={() => {
                                            setAssetLibraryOpen(true);
                                            playTone(520, "sine", 0.05);
                                          }}
                                          className="text-[10px] bg-orange-600 hover:bg-orange-500 text-white font-bold font-mono px-2 py-1.5 rounded-sm shrink-0 cursor-pointer"
                                        >
                                          Mở Thư Viện Sticker
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                )}

                                {el.type === 'video' && (
                                  <div className="my-1 text-left space-y-2">
                                    <div className="aspect-video w-full max-w-md bg-neutral-950 border border-white/10 rounded-sm flex flex-col items-center justify-center p-3 text-center">
                                      <Film className="w-8 h-8 text-neutral-600 mb-2 animate-pulse" />
                                      <span className="text-[10px] text-neutral-400 font-mono">Simulated Video Player</span>
                                      <p className="text-[11px] text-neutral-300 truncate mt-1 max-w-[280px]">{el.content}</p>
                                    </div>
                                    {isElSelected && viewMode === 'edit' && (
                                      <input
                                        type="text"
                                        value={el.content}
                                        onChange={(e) => handleUpdateElementContent(el.id, e.target.value)}
                                        className="w-full px-2 py-1 bg-neutral-950 border border-white/10 rounded-sm text-xs font-mono text-white focus:outline-none"
                                        placeholder="Dán link Video URL (.mp4)"
                                      />
                                    )}
                                  </div>
                                )}

                                {el.type === 'math' && (
                                  <div className="bg-neutral-950/90 border border-indigo-500/30 px-6 py-4 my-3 text-center rounded-sm font-semibold text-rose-300 text-xs md:text-sm font-mono overflow-auto shadow-lg shadow-indigo-950/25">
                                    <span className="text-[9px] block text-indigo-400 font-bold mb-2 tracking-widest font-mono uppercase">📐 CÔNG THỨC TOÁN STANDARD</span>
                                    <div className="p-3 px-6 tracking-wider bg-neutral-900/85 border border-white/5 rounded-sm inline-block min-w-[120px] max-w-full">
                                      {(() => {
                                        try {
                                          const html = katex.renderToString(el.content || "", {
                                            throwOnError: false,
                                            displayMode: true,
                                          });
                                          return <div className="katex-display text-white filter brightness-110 select-all" dangerouslySetInnerHTML={{ __html: html }} />;
                                        } catch (err) {
                                          return <span className="text-rose-400">{el.content || "Chưa có công thức"}</span>;
                                        }
                                      })()}
                                    </div>
                                    {isElSelected && viewMode === 'edit' && (
                                      <div className="mt-3 space-y-2 text-left">
                                        <label className="text-[10px] font-bold text-neutral-400 font-mono uppercase">Biểu thức soạn thảo (LaTeX)</label>
                                        <input
                                          type="text"
                                          value={el.content}
                                          onChange={(e) => handleUpdateElementContent(el.id, e.target.value)}
                                          className="w-full px-2 py-1.5 bg-neutral-900 border border-white/10 rounded-sm text-xs font-mono text-white focus:outline-none focus:border-indigo-500"
                                          placeholder="Nhập biểu thức toán (Ví dụ: E = mc^2)"
                                        />
                                        <p className="text-[9px] text-neutral-500">Mẹo: Sử dụng nút "C.Thức Toán" trên thanh công cụ để lấy nhanh công thức mẫu chuẩn.</p>
                                      </div>
                                    )}
                                  </div>
                                )}

                                {el.type === 'audio' && (
                                  <div className="bg-neutral-950/80 border border-white/5 p-3 my-1 rounded-sm flex items-center justify-between text-xs font-mono text-neutral-400">
                                    <div className="flex items-center gap-2">
                                      <Volume2 className="w-4 h-4 text-emerald-400 animate-bounce" />
                                      <span>NGHE AUDIO: <strong>"{el.content}"</strong></span>
                                    </div>
                                    <span className="text-[9px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-1.5 py-0.2 rounded-sm">PCM 24kHz</span>
                                    {isElSelected && viewMode === 'edit' && (
                                      <input
                                        type="text"
                                        value={el.content}
                                        onChange={(e) => handleUpdateElementContent(el.id, e.target.value)}
                                        className="w-full mt-2 px-2 py-1 bg-neutral-950 border border-white/10 rounded-sm text-xs font-mono text-white focus:outline-none"
                                      />
                                    )}
                                  </div>
                                )}

                                {el.type === 'library' && (
                                  <InteractiveObjectWidget
                                    el={el}
                                    viewMode={viewMode}
                                    isElSelected={isElSelected}
                                    onUpdateContent={(newVal) => handleUpdateElementContent(el.id, newVal)}
                                  />
                                )}

                                {el.type === 'game' && (
                                  <InteractiveGameWidget
                                    el={el}
                                    viewMode={viewMode}
                                    isElSelected={isElSelected}
                                    onUpdateContent={(newVal) => handleUpdateElementContent(el.id, newVal)}
                                  />
                                )}

                                {el.type === 'web_object' && (
                                  <InteractiveWebObjectWidget
                                    el={el}
                                    viewMode={viewMode}
                                    isElSelected={isElSelected}
                                    onUpdateContent={(newVal, extraConfig) => {
                                      handleUpdateElementContent(el.id, newVal);
                                      if (extraConfig) {
                                        handleUpdateElementConfig(el.id, extraConfig);
                                      }
                                    }}
                                  />
                                )}

                                {false && el.type === 'game' && (
                                  <div className="border border-indigo-500/20 bg-neutral-950/90 rounded-sm p-4 text-center my-2 max-w-md mx-auto space-y-4">
                                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                      <span className="text-[9px] font-mono text-indigo-400 font-bold bg-indigo-500/10 border border-indigo-500/25 px-2 py-0.5 rounded-sm uppercase tracking-wider flex items-center gap-1">
                                        <Gamepad2 className="w-3.5 h-3.5 animate-pulse" /> MINIGAME LIÊN KẾT NHÚNG TRỰC TIẾP
                                      </span>
                                      <span className="text-[9px] font-mono text-neutral-400 uppercase">GPRO Playtech</span>
                                    </div>

                                    {/* Small interactive spinning simulator inside hub slide! */}
                                    <div className="p-4 bg-neutral-900 rounded-sm border border-white/5 flex flex-col items-center justify-center space-y-2">
                                      <div className="w-14 h-14 bg-rose-600/10 border-4 border-dashed border-rose-500 rounded-full flex items-center justify-center animate-spin text-sm text-rose-400">
                                        🎯
                                      </div>
                                      <h5 className="text-xs font-black uppercase text-neutral-100 font-mono">
                                        {el.content === 'wheel-nature' ? "VÒNG QUAY TRI THỨC VŨ TRỤ" : "GIẢI TRÍ SIÊU TOÁN HỌC"}
                                      </h5>
                                      <p className="text-[10px] text-neutral-400 font-mono">Học sinh sẽ quay và bốc câu hỏi ngẫu nhiên trực tiếp.</p>
                                    </div>

                                    {isElSelected && viewMode === 'edit' && (
                                      <select
                                        value={el.content}
                                        onChange={(e) => handleUpdateElementContent(el.id, e.target.value)}
                                        className="w-full bg-neutral-950 border border-white/10 text-white rounded-sm p-1 text-xs font-mono"
                                      >
                                        <option value="wheel-nature">Vòng quay: Khoa học tự nhiên kỳ bí</option>
                                        <option value="gameshow-math">Gameshow: Siêu Toán học thách đố</option>
                                      </select>
                                    )}
                                  </div>
                                )}

                                {el.type === 'button' && (
                                  <div className="my-2">
                                    <button
                                      type="button"
                                      onClick={() => handleStudentTriggerAction(el)}
                                      className={getButtonClasses(
                                        el.extraConfig?.buttonStyle || 'solid', 
                                        el.extraConfig?.buttonColor || 'blue'
                                      )}
                                    >
                                      <span>{el.content || "NÚT BẤM"}</span>
                                      {renderButtonIcon(
                                        el.extraConfig?.buttonIcon || 'arrow',
                                        el.extraConfig?.buttonAction || 'next'
                                      )}
                                    </button>

                                    {isElSelected && viewMode === 'edit' && (
                                      <div className="mt-3 p-3 bg-neutral-950 border border-white/10 rounded-sm space-y-2 text-left">
                                        <div>
                                          <label className="block text-[9px] font-bold text-neutral-400 uppercase">Nhãn ghi trên Nút</label>
                                          <input
                                            type="text"
                                            value={el.content}
                                            onChange={(e) => handleUpdateElementContent(el.id, e.target.value)}
                                            className="w-full mt-1 px-2.5 py-1.5 bg-neutral-900 border border-white/10 rounded-sm text-xs text-white focus:outline-none"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-[9px] font-bold text-neutral-400 uppercase font-mono">Hành động của Nút khi Click</label>
                                          <select
                                            value={el.extraConfig?.buttonAction || 'next'}
                                            onChange={(e) => handleUpdateElementConfig(el.id, { buttonAction: e.target.value })}
                                            className="w-full bg-neutral-900 border border-white/10 text-white p-1 text-[11px] font-mono"
                                          >
                                            <option value="next">Chuyển sang trang tiếp theo (Kế tiếp)</option>
                                            <option value="prev">Quay lại trang trước đó (Lùi lại)</option>
                                            <option value="start">Chuyển sang trang đầu tiên</option>
                                            <option value="complete">Hoàn tất buổi học lập tức & Nhận chứng chỉ</option>
                                          </select>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 mt-1">
                                          <div>
                                            <label className="block text-[9px] font-bold text-neutral-400 uppercase font-mono">Kiểu mẫu (Style)</label>
                                            <select
                                              value={el.extraConfig?.buttonStyle || 'solid'}
                                              onChange={(e) => handleUpdateElementConfig(el.id, { buttonStyle: e.target.value })}
                                              className="w-full bg-neutral-900 border border-white/10 text-white p-1 text-[11px] font-mono"
                                            >
                                              <option value="gradient">Gradient (Chuyển sắc)</option>
                                              <option value="solid">Solid (Màu đặc)</option>
                                              <option value="outline">Outline (Chỉ viền)</option>
                                              <option value="3d">3D (Nổi khối)</option>
                                            </select>
                                          </div>
                                          
                                          <div>
                                            <label className="block text-[9px] font-bold text-neutral-400 uppercase font-mono">Sắc màu (Color)</label>
                                            <select
                                              value={el.extraConfig?.buttonColor || 'blue'}
                                              onChange={(e) => handleUpdateElementConfig(el.id, { buttonColor: e.target.value })}
                                              className="w-full bg-neutral-900 border border-white/10 text-white p-1 text-[11px] font-mono"
                                            >
                                              <option value="blue">Blue (Xanh dương)</option>
                                              <option value="red">Red (Đỏ cực)</option>
                                              <option value="orange">Orange (Cam ấm)</option>
                                              <option value="purple">Purple (Tím tiên)</option>
                                              <option value="green">Green (Xanh lục)</option>
                                              <option value="pink">Pink (Hồng phấn)</option>
                                              <option value="teal">Teal (Xanh ngọc)</option>
                                              <option value="emerald">Emerald (Ngọc bảo)</option>
                                              <option value="amber">Amber (Hổ phách)</option>
                                              <option value="sky">Sky (Da trời)</option>
                                            </select>
                                          </div>
                                        </div>

                                        <div>
                                          <label className="block text-[9px] font-bold text-neutral-400 uppercase font-mono">Biểu tượng (Icon)</label>
                                          <select
                                            value={el.extraConfig?.buttonIcon || 'none'}
                                            onChange={(e) => handleUpdateElementConfig(el.id, { buttonIcon: e.target.value })}
                                            className="w-full bg-neutral-900 border border-white/10 text-white p-1 text-[11px] font-mono"
                                          >
                                            <option value="none font-mono">Không dùng icon</option>
                                            <option value="arrow font-mono">Mũi tên điều hướng</option>
                                            <option value="play font-mono">Play (Khởi động)</option>
                                            <option value="star font-mono">Sao sáng (Game)</option>
                                            <option value="check font-mono">Vết tích (Check)</option>
                                            <option value="download font-mono">Tải về (Download)</option>
                                            <option value="cart font-mono">Giỏ hàng (Cart)</option>
                                          </select>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>

                            </div>
                          );
                        })
                      )}
                    </div>
                  )}

                  {/* TYPE C: TRANG TƯƠNG TÁC (QUIZ ELEMENT) */}
                  {activePage.type === 'tag_interactive' && activePage.questionConfig && (
                    <div className="space-y-4 max-w-xl mx-auto py-2">
                      
                      {/* Designer interactive editor form (Visible in edit mode) */}
                      {viewMode === 'edit' ? (
                        <div className="bg-neutral-950/75 border border-white/10 rounded-sm p-5 space-y-4 text-left">
                          <span className="text-[9px] font-mono text-rose-400 font-bold tracking-wider block uppercase border-b border-white/5 pb-1">
                            CẤU HÌNH CÂU HỎI TRẮC NGHIỆM TELEMETRY ĐO LƯỜNG xAPI
                          </span>

                          <div className="space-y-1">
                            <label className="block text-[10px] text-neutral-400 font-bold uppercase font-mono">Nội dung câu hỏi đố vui *</label>
                            <input
                              type="text"
                              value={activePage.questionConfig.questionText}
                              onChange={(e) => handleUpdatePageQuestionConfig('questionText', e.target.value)}
                              className="w-full px-3 py-2 bg-neutral-900 border border-white/10 rounded-sm text-xs text-white focus:outline-none focus:border-rose-500"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] text-neutral-400 font-bold uppercase font-mono">Các lựa chọn trắc nghiệm (Tối đa 4 phương án, chia bởi dấu phẩy)</label>
                            <input
                              type="text"
                              value={activePage.questionConfig.options.join(", ")}
                              onChange={(e) => {
                                const ops = e.target.value.split(",").map(x => x.trim()).filter(Boolean);
                                handleUpdatePageQuestionConfig('options', ops);
                              }}
                              className="w-full px-3 py-2 bg-neutral-900 border border-white/10 rounded-sm text-xs text-neutral-100 focus:outline-none focus:border-rose-500 font-sans"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="block text-[10px] text-neutral-400 font-bold uppercase font-mono">Đáp án đúng (Phải trùng khớp hoàn toàn)</label>
                              <input
                                type="text"
                                value={activePage.questionConfig.correctAnswer}
                                onChange={(e) => handleUpdatePageQuestionConfig('correctAnswer', e.target.value)}
                                className="w-full px-3 py-2 bg-neutral-900 border border-white/10 rounded-sm text-xs text-white focus:outline-none"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="block text-[10px] text-neutral-400 font-bold uppercase font-mono">Điểm số xAPI telemetry</label>
                              <input
                                type="number"
                                value={activePage.questionConfig.scorePoints}
                                onChange={(e) => handleUpdatePageQuestionConfig('scorePoints', Number(e.target.value))}
                                className="w-full px-3 py-2 bg-neutral-900 border border-white/10 rounded-sm text-xs text-white focus:outline-none"
                              />
                            </div>
                          </div>

                          <div className="space-y-1 pt-1">
                            <label className="block text-[10px] text-neutral-400 font-bold uppercase font-mono">Gợi ý học tập bám sát / Giải thích đáp án</label>
                            <input
                              type="text"
                              value={activePage.questionConfig.explanation || ""}
                              onChange={(e) => handleUpdatePageQuestionConfig('explanation', e.target.value)}
                              placeholder="Trích dẫn đoạn kiến thức hoặc lý giải lý thú..."
                              className="w-full px-3 py-2 bg-neutral-900 border border-white/10 rounded-sm text-xs text-neutral-300 focus:outline-none"
                            />
                          </div>
                        </div>
                      ) : (
                        
                        /* Student Real Gameplay / Previewing interaction */
                        <div className="bg-neutral-900/90 border border-white/10 rounded-sm p-6 space-y-6 text-left">
                          
                          <div className="space-y-1">
                            <span className="text-[9px] bg-rose-500/10 border border-rose-500/30 text-rose-400 font-mono font-bold px-2 py-0.5 rounded-sm uppercase tracking-widest">
                              CÂU ĐỐ TRẢ LỜI ĐỂ QUA CHƯƠNG LỘ TRÌNH (Trị giá {activePage.questionConfig.scorePoints}đ)
                            </span>
                            <h3 className="text-base md:text-lg font-black text-white mt-2 leading-relaxed">
                              {activePage.questionConfig.questionText}
                            </h3>
                          </div>

                          {/* Options grid selectors list */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
                            {activePage.questionConfig.options.map((option, keyIdx) => {
                              const ansSubmitted = previewAnswers[activePage.id];
                              const isSelected = ansSubmitted === option;
                              
                              return (
                                <button
                                  key={keyIdx}
                                  onClick={() => handleStudentSubmitAnswer(option)}
                                  disabled={!!ansSubmitted}
                                  className={`p-4 text-left rounded-sm border cursor-pointer font-bold text-xs uppercase tracking-wide transition flex items-center justify-between ${
                                    ansSubmitted
                                      ? option.trim().toLowerCase() === activePage.questionConfig?.correctAnswer.trim().toLowerCase()
                                        ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400"
                                        : isSelected
                                        ? "bg-rose-500/10 border-rose-500/40 text-rose-400"
                                        : "bg-neutral-950/40 border-white/5 text-neutral-500"
                                      : isSelected
                                      ? "bg-rose-500/5 border-rose-500 text-white shadow-md scale-[1.01]"
                                      : "bg-neutral-950 border-white/10 hover:border-rose-500 text-neutral-300 hover:text-white"
                                  }`}
                                >
                                  <span>{option}</span>
                                  <span className="font-mono text-[10px] text-neutral-500">#{keyIdx + 1}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Student answering feedback layout inline */}
                          {previewAnswers[activePage.id] && (
                            <div className="p-4 bg-neutral-950 border border-white/5 rounded-sm text-left animate-fade-in font-sans space-y-1.5">
                              <h5 className="font-extrabold text-xs uppercase font-mono tracking-wider text-rose-400 flex items-center gap-1.5">
                                {previewAnswers[activePage.id].trim().toLowerCase() === activePage.questionConfig.correctAnswer.trim().toLowerCase()
                                  ? "🎉 CHÍNH XÁC QUÁ ĐỈNH!"
                                  : "❌ CẦN CỐ GẮNG BÁM SÁT LẠI!"}
                              </h5>
                              <p className="text-xs text-neutral-400 leading-relaxed">
                                {activePage.questionConfig.explanation || "Hãy kiên định rèn luyện, đáp án chuẩn để tích luỹ telemetry!"}
                              </p>
                              
                              <div className="pt-2 flex justify-end">
                                <button
                                  onClick={() => {
                                    if (activePageIndex < currentPagesList.length - 1) {
                                      setActivePageIndex(prev => prev + 1);
                                    } else {
                                      handleCompleteWholeHub();
                                    }
                                  }}
                                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-550 text-white rounded-sm font-bold font-mono text-[10px] uppercase tracking-wider"
                                >
                                  TIẾP TỤC HỌC &rarr;
                                </button>
                              </div>
                            </div>
                          )}

                        </div>
                      )}

                    </div>
                  )}

                  {/* TYPE D: TRANG KẾT THÚC (CERT Vinh Danh) */}
                  {activePage.type === 'tag_ending' && (
                    <div className="max-w-xl mx-auto text-center py-6 space-y-6">
                      <div className="w-16 h-16 bg-rose-500/10 border-2 border-rose-500 rounded-full flex items-center justify-center mx-auto text-2xl text-rose-400 animate-bounce">
                        🎓
                      </div>
                      
                      <div className="space-y-2">
                        <h2 className="text-xl md:text-2xl font-black text-rose-400 uppercase font-mono">
                          XIN CHÚC MỪNG HOÀN THÀNH CHẶNG ĐƯỜNG!
                        </h2>
                        <p className="text-xs text-neutral-400">
                          Bé đã hoàn thiện tất cả các slide giáo trình số, tích lũy điểm tinh hoa xuất sắc.
                        </p>
                      </div>

                      {viewMode === 'preview' ? (
                        <div className="bg-neutral-950 border border-white/10 rounded-sm p-4 space-y-4 max-w-sm mx-auto">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                              Xác minh Họ & Tên Học Sinh để in Bằng:
                            </label>
                            <input
                              type="text"
                              value={studentPreviewName}
                              onChange={(e) => setStudentPreviewName(e.target.value)}
                              className="w-full px-3 py-2 bg-neutral-900 border border-white/10 text-white rounded-sm text-xs font-bold text-center focus:outline-none"
                              placeholder="Nhập tên học sinh"
                            />
                          </div>

                          <button
                            onClick={handleCompleteWholeHub}
                            className="w-full py-2.5 bg-rose-600 hover:bg-rose-550 text-white font-extrabold text-xs uppercase tracking-wider rounded-sm cursor-pointer shadow-md inline-block"
                          >
                            Cấp Chứng Chỉ GPRO Ngay
                          </button>
                        </div>
                      ) : (
                        <p className="text-xs text-neutral-500 font-mono italic">
                          [Chế độ Soạn: Học sinh trong preview có thể nhập tên và nhận bằng tốt nghiệp của Hub]
                        </p>
                      )}
                    </div>
                  )}

                </div>

                {/* BOTTOM CANVAS CONTROLLER / SLIDE BAR */}
                <div className="mt-8 border-t border-white/10 pt-4 flex items-center justify-between relative z-10 font-mono text-[11px] text-neutral-400">
                  <span>Trang chủ: <strong className="text-neutral-200">QLINHITANA</strong></span>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        if (activePageIndex > 0) setActivePageIndex(prev => prev - 1);
                        setSelectedElementId(null);
                        playTone(400, "sine", 0.05);
                      }}
                      disabled={activePageIndex === 0}
                      className="px-3 py-1 bg-neutral-950 hover:bg-neutral-850 rounded-sm border border-white/10 disabled:opacity-30 cursor-pointer text-white"
                    >
                      &larr; Lùi
                    </button>
                    
                    <span className="px-3 py-1 bg-neutral-950 border border-white/10 text-white rounded-sm font-bold">
                      Slide {activePageIndex + 1} / {currentPagesList.length}
                    </span>

                    <button
                      onClick={() => {
                        if (activePageIndex < currentPagesList.length - 1) setActivePageIndex(prev => prev + 1);
                        setSelectedElementId(null);
                        playTone(500, "sine", 0.05);
                      }}
                      disabled={activePageIndex === currentPagesList.length - 1}
                      className="px-3 py-1 bg-neutral-950 hover:bg-neutral-850 rounded-sm border border-white/10 disabled:opacity-30 cursor-pointer text-white"
                    >
                      Tiếp &rarr;
                    </button>
                  </div>

                  <span>Điểm thi: <strong className="text-indigo-400">{previewScore}đ</strong></span>
                </div>

              </div>
            ) : (
              <div className="bg-neutral-900 border border-white/10 rounded-sm py-16 px-6 text-center select-none shadow-sm">
                <BookOpen className="w-12 h-12 text-neutral-700 mx-auto mb-4 animate-pulse" />
                <h3 className="text-sm font-extrabold uppercase font-mono tracking-wider text-white">Chưa chọn Hoạt động học tập</h3>
                <p className="text-xs text-neutral-400 mt-2 max-w-sm mx-auto leading-relaxed">
                  Vui lòng thêm một thiết kế trang mới hoặc bốc mẫu lớp học từ danh mục cấu trúc bên trái để khởi tạo đấu trường!
                </p>
              </div>
            )}

            {/* Simulated certificate presentation when finished */}
            {certReadyName && generatedCertId && (
              <div className="bg-amber-50 border-8 border-double border-amber-800 rounded-sm p-6 md:p-12 shadow-2xl relative overflow-hidden text-center max-w-2xl mx-auto animate-fade-in text-neutral-900 font-serif my-6" id="certified-diploma">
                
                {/* Artistic Watermark design */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
                  <Award className="w-[300px] h-[300px] text-amber-900" />
                </div>

                <div className="space-y-2 border-b border-amber-900/15 pb-4 mb-4">
                  <h2 className="font-bold text-[14px] md:text-[18px] text-amber-800 uppercase tracking-widest">
                    HỆ THỐNG GIÁO DỤC SỐ QLINHITANA_LEARNING GPRO
                  </h2>
                  <p className="text-[9px] md:text-[11px] text-slate-500 uppercase tracking-widest font-mono">
                    Hội đồng kiểm định xAPI Telemetry & Học liệu thông minh
                  </p>
                </div>

                <div className="space-y-6 pt-2">
                  <span className="italic text-xs md:text-sm text-slate-500 block">Chứng nhận vinh danh này được long trọng trao cho</span>
                  
                  <div>
                    <h1 className="text-xl md:text-3xl font-extrabold text-amber-950 border-b-2 border-amber-900/20 max-w-md mx-auto pb-1 uppercase tracking-tight">
                      {certReadyName}
                    </h1>
                  </div>

                  <p className="max-w-xl mx-auto text-[11px] md:text-xs text-slate-600 leading-relaxed font-sans">
                    Đã xuất sắc hoàn thiện lộ trình học tập, vượt qua {currentPagesList.filter(p=>p.type==='tag_interactive').length} mốc kiểm tra tư duy xAPI và chiến thắng minigame lý thú bám sát khóa học:
                    <br />
                    <strong className="text-slate-800 text-xs md:text-sm italic block mt-1.5 font-bold">
                      "{selectedCourse.title}"
                    </strong>
                  </p>

                  <p className="text-[9px] md:text-[10px] text-slate-400 font-mono block">
                    Secured ID: <span className="text-amber-800 font-bold">{generatedCertId}</span> | Điểm thi: <span className="text-indigo-600 font-black">{previewScore}đ</span> | Năm học: 2026
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6 mt-4 border-t border-amber-900/10 items-end font-sans">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-red-600 flex items-center justify-center p-0.5 text-[8px] font-black text-red-600 rotate-12 select-none">
                      XÁC MINH GPRO
                    </div>
                  </div>

                  <div className="text-right text-[10px] space-y-0.5 font-serif">
                    <p className="italic text-slate-800 font-bold">TS. Nguyễn Quang Linh</p>
                    <p className="text-[8px] text-slate-500 uppercase">Giám đốc học thuật GPRO</p>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200/60 pt-4 flex gap-2 justify-center text-xs">
                  <button
                    onClick={() => window.print()}
                    className="px-3 py-1.5 border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 rounded-sm text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                  >
                    In chứng nhận
                  </button>
                  <button
                    onClick={() => {
                      setCertReadyName(null);
                      setActivePageIndex(0);
                    }}
                    className="px-3 py-1.5 bg-neutral-900 text-white hover:bg-black rounded-sm text-[9px] font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Đóng [X]
                  </button>
                </div>

              </div>
            )}

          </div>

          {/* COLUMN 3: RIGHT PANEL - Property element configurations & stocks panel */}
          {viewMode === 'edit' && activePage && (
            <div className="lg:col-span-12 bg-neutral-900 border border-white/10 rounded-sm p-4 text-left">
              <h3 className="font-extrabold text-white text-xs uppercase font-mono tracking-wider border-b border-white/5 pb-2">
                📂 Quản Lý Chi Tiết Thành Phần Bạn Đang Chọn
              </h3>

              {selectedElementId ? (
                (() => {
                  const el = activePage.elements.find(x => x.id === selectedElementId);
                  if (!el) return <p className="text-xs text-neutral-500 font-mono italic mt-4">Vui lòng nhấp vào một dòng hoặc khối học thuật ở khung giữa để tùy biến.</p>;
                  
                  return (
                    <div className="space-y-4 pt-4">
                      <div className="flex justify-between items-center bg-neutral-950 p-2.5 rounded-sm border border-white/5">
                        <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase">
                          PHÂN LOẠI ELEMENT: {el.type.toUpperCase()}
                        </span>
                        <span className="text-[9px] text-neutral-500 font-mono">{el.id}</span>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] text-neutral-400 font-bold uppercase font-mono">Nhập sửa hạt nhân dữ liệu học cụ</label>
                        <textarea
                          value={el.content}
                          onChange={(e) => handleUpdateElementContent(el.id, e.target.value)}
                          rows={4}
                          placeholder="Chữ truyền tải, link ảnh hoặc LaTeX"
                          className="w-full px-3 py-2 bg-neutral-950 border border-white/10 rounded-sm text-xs text-white focus:outline-none focus:border-rose-500 font-sans"
                        />
                      </div>

                      {el.type === 'button' && (
                        <div className="bg-neutral-950 p-3 rounded-sm border border-white/5 space-y-3 my-2 text-xs">
                          <span className="block text-[9px] font-bold text-neutral-400 uppercase font-mono tracking-wider text-rose-400">
                            CẤU HÌNH THỜI TRANG & HÀNH ĐỘNG NÚT CHI TIẾT
                          </span>
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase font-mono">Hành động khi nhấn</label>
                            <select
                              value={el.extraConfig?.buttonAction || 'next'}
                              onChange={(e) => handleUpdateElementConfig(el.id, { buttonAction: e.target.value })}
                              className="w-full mt-1 bg-neutral-900 border border-white/10 text-white p-1 text-[11px] font-mono"
                            >
                              <option value="next">Chuyển sang trang tiếp theo (Kế tiếp)</option>
                              <option value="prev">Quay lại trang trước đó (Lùi lại)</option>
                              <option value="start">Chuyển sang trang đầu tiên</option>
                              <option value="complete">Hoàn tất buổi học lập tức & Nhận chứng chỉ</option>
                            </select>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[9px] font-bold text-neutral-400 uppercase font-mono">Kiểu nút</label>
                              <select
                                value={el.extraConfig?.buttonStyle || 'solid'}
                                onChange={(e) => handleUpdateElementConfig(el.id, { buttonStyle: e.target.value })}
                                className="w-full mt-1 bg-neutral-900 border border-white/10 text-white p-1 text-[11px] font-mono"
                              >
                                <option value="gradient">Gradient (Chuyển sắc)</option>
                                <option value="solid">Solid (Màu đặc)</option>
                                <option value="outline">Outline (Chỉ viền)</option>
                                <option value="3d">3D (Nổi khối)</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[9px] font-bold text-neutral-400 uppercase font-mono">Sắc màu</label>
                              <select
                                value={el.extraConfig?.buttonColor || 'blue'}
                                onChange={(e) => handleUpdateElementConfig(el.id, { buttonColor: e.target.value })}
                                className="w-full mt-1 bg-neutral-900 border border-white/10 text-white p-1 text-[11px] font-mono"
                              >
                                <option value="blue">Blue (Xanh dương)</option>
                                <option value="red">Red (Đỏ cực)</option>
                                <option value="orange">Orange (Cam ấm)</option>
                                <option value="purple">Purple (Tím tiên)</option>
                                <option value="green">Green (Xanh lục)</option>
                                <option value="pink">Pink (Hồng phấn)</option>
                                <option value="teal">Teal (Xanh ngọc)</option>
                                <option value="emerald">Emerald (Ngọc bảo)</option>
                                <option value="amber">Amber (Hổ phách)</option>
                                <option value="sky">Sky (Da trời)</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase font-mono">Biểu tượng đi kèm</label>
                            <select
                              value={el.extraConfig?.buttonIcon || 'none'}
                              onChange={(e) => handleUpdateElementConfig(el.id, { buttonIcon: e.target.value })}
                              className="w-full mt-1 bg-neutral-900 border border-white/10 text-white p-1 text-[11px] font-mono"
                            >
                              <option value="none">Không dùng icon</option>
                              <option value="arrow">Mũi tên điều hướng</option>
                              <option value="play font-mono">Play (Khởi động)</option>
                              <option value="star font-mono">Sao sáng (Game)</option>
                              <option value="check font-mono">Vết tích (Check)</option>
                              <option value="download font-mono">Tải về (Download)</option>
                              <option value="cart font-mono">Giỏ hàng (Cart)</option>
                            </select>
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedElementId(null)}
                          className="px-3 py-1.5 border border-white/15 text-neutral-400 hover:text-white rounded-sm text-xs font-bold font-mono cursor-pointer transition text-center"
                        >
                          Hủy chọn
                        </button>
                        <button
                          onClick={(e) => { handleDeleteElement(el.id, e); }}
                          className="px-4 py-1.5 bg-rose-950/40 border border-rose-500/20 text-rose-400 hover:bg-rose-900/30 rounded-sm text-xs font-bold font-mono cursor-pointer transition text-center"
                        >
                          Xóa khỏi slide
                        </button>
                      </div>
                    </div>
                  );
                })()
              ) : (
                <p className="text-xs text-neutral-500 font-mono italic mt-4">
                  Chưa chọn khối học liệu cụ thể nào trên canvas. Nhấp đúp hoặc bấm chuột vào một đoạn Chữ, Nút hoặc Ảnh trên trang ở giữa để mở bảng chỉnh sửa chi tiết các tham số dải rộng tại đây.
                </p>
              )}
            </div>
          )}

        </div>

      </div>

      {/* GEMINI AI MAGIC GOLD WAND ASSIST MODAL */}
      {aiModalOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in font-sans">
          <div className="bg-neutral-900 border border-white/10 rounded-sm max-w-lg w-full p-6 text-left shadow-2xl relative space-y-4">
            
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="text-[10px] font-bold tracking-[0.2em] text-amber-400 uppercase flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 animate-pulse text-amber-400" />
                Trợ Lý GPRO AI Soạn Học Liệu Lớp Học
              </span>
              <button 
                onClick={() => setAiModalOpen(false)}
                className="text-neutral-500 hover:text-white text-xs font-bold p-1 cursor-pointer"
              >
                [X] ĐÓNG
              </button>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              Nhập chủ đề khoa học hoặc yêu cầu kiến thức (ví dụ: "Sự bay hơi của nước", "Quy tắc gõ phím ngón út", "Hệ mặt trời"). Trí tuệ nhân tạo Gemini sẽ ngay lập tức phác họa một đoạn văn giảng sinh động cho nhi đồng bám chuẩn khung năng lực số!
            </p>

            <div className="space-y-1">
              <label className="block text-[9px] font-bold text-neutral-400 uppercase font-mono">Chủ đề mong muốn giảng giải</label>
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ví dụ: Lực đẩy Ác si mét vui vẻ"
                className="w-full px-3 py-2.5 bg-neutral-950 border border-white/10 text-white rounded-sm text-xs focus:outline-none focus:border-rose-500 font-sans"
              />
            </div>

            <button
              onClick={handleTriggerAiContentWriter}
              disabled={aiGenerating}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-550 text-white border border-white/10 rounded-sm text-xs font-bold uppercase tracking-wider transition disabled:opacity-50 select-none cursor-pointer text-center"
            >
              <Sparkles className="w-3.5 h-3.5 inline-block mr-1.5" />
              <span>{aiGenerating ? "Đang nhờ GPRO AI soạn bài..." : "Nhờ GPRO AI soạn bài thảo"}</span>
            </button>

            {aiResponseText && (
              <div className="space-y-3 pt-2">
                <label className="block text-[9px] font-bold text-amber-400 uppercase font-mono">Kết quả soạn thảo từ GPRO AI:</label>
                <div className="max-h-48 overflow-y-auto p-3.5 bg-neutral-950 border border-white/5 rounded-sm text-xs text-neutral-300 leading-relaxed whitespace-pre-line font-sans">
                  {aiResponseText}
                </div>
                
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setAiResponseText("")}
                    className="px-3 py-1.5 border border-white/10 text-neutral-400 hover:text-white rounded-sm text-[10px] uppercase font-mono font-bold"
                  >
                    Soạn lại
                  </button>
                  <button
                    onClick={handleApplyAiGeneratedText}
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-550 text-white rounded-sm text-[10px] uppercase font-mono font-bold"
                  >
                    Chèn Văn Bản Này
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* EXPORT / XB MODAL */}
      {exportOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in font-sans">
          <div className="bg-neutral-900 border border-white/10 rounded-sm max-w-lg w-full p-6 text-left shadow-2xl relative space-y-4">
            
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5 text-indigo-400" />
                Chứng nhận Xuất Bản & Tải Gói XB-scorm
              </span>
              <button 
                onClick={() => setExportOpen(false)}
                className="text-neutral-500 hover:text-white text-xs font-bold cursor-pointer"
              >
                [X]
              </button>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              Bạn có thể dễ dàng nhúng bài giảng Hub này vào bất kỳ website giáo án hoặc LMS trường học nào (đáp ứng tiêu chuẩn chấm điểm và truyền tín hiệu telemetry cho xAPI Dashboard):
            </p>

            <div className="space-y-1.5">
              <label className="block text-[9px] font-mono font-bold text-neutral-400 uppercase">Mã Nhúng Iframe Học Tập XB</label>
              <textarea
                readOnly
                rows={2}
                value={`<iframe src="https://ais-pre-learning.gpro/course/${selectedCourse.id}?preview=true" width="100%" height="600" frameborder="0"></iframe>`}
                className="w-full px-3 py-2 bg-neutral-950 border border-white/10 rounded-sm text-[10px] font-mono text-indigo-300 focus:outline-none select-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[9px] font-mono font-bold text-neutral-400 uppercase">Gói JSON lưu cấu trúc Hub Course</label>
              <textarea
                readOnly
                rows={3}
                value={JSON.stringify(selectedCourse, null, 2)}
                className="w-full px-3 py-2 bg-neutral-950 border border-white/10 rounded-sm text-[9px] font-mono text-neutral-400 focus:outline-none select-all"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  playTone(523.25, "sine", 0.1);
                  setStudioStatus("Gói SCORM/XB lưu trữ cục bộ thành công!");
                  setExportOpen(false);
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-550 text-white rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Tải Gói XB (.ZIP)
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 50+ BUTTON PRESETS LIBRARY MODAL */}
      {btnLibraryOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/85 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in font-sans">
          <div className="bg-neutral-900 border border-white/10 rounded-sm max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-left">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 p-4 bg-neutral-950">
              <div className="flex items-center gap-2">
                <MousePointer className="w-5 h-5 text-rose-400 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-white text-xs md:text-sm uppercase font-mono tracking-wider">
                    Thư Viện 50+ Nút Lệnh Tương Tác Chuyên Nghiệp
                  </h3>
                  <p className="text-[10px] text-neutral-400 font-sans">
                    Chọn nhanh các mẫu nút lệnh thiết kế sẵn để kiểm soát chương trình rẽ nhánh hoặc kết thúc buổi học.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setBtnLibraryOpen(false)}
                className="text-neutral-500 hover:text-white text-xs font-bold font-mono p-1 cursor-pointer hover:bg-neutral-800 rounded px-2"
              >
                [X] ĐÓNG CHỈ MỤC
              </button>
            </div>

            {/* Filter controls panel */}
            <div className="p-4 bg-neutral-950/50 border-b border-white/5 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Search Term */}
                <div className="relative">
                  <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={btnSearchTerm}
                    onChange={(e) => setBtnSearchTerm(e.target.value)}
                    placeholder="Tìm nút bấm: 'play', 'xanh', '3d', 'tải về'..."
                    className="w-full pl-9 pr-3 py-2 bg-neutral-900 border border-white/10 rounded-sm text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-rose-500 font-sans"
                  />
                  {btnSearchTerm && (
                    <button 
                      onClick={() => setBtnSearchTerm("")}
                      className="absolute right-3 top-2.5 text-[10px] text-neutral-400 font-mono hover:text-white"
                    >
                      Xóa
                    </button>
                  )}
                </div>

                {/* Filter Style */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-neutral-500 font-mono shrink-0 uppercase">Kiểu nút:</span>
                  <select
                    value={selectedStyleFilter}
                    onChange={(e: any) => setSelectedStyleFilter(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/10 text-white rounded-sm py-2 px-2 text-xs font-mono"
                  >
                    <option value="all">Tất cả kiểu (All styles)</option>
                    <option value="gradient">Gradient (Chuyển sắc tươi trẻ)</option>
                    <option value="solid">Solid (Màu phẳng sắc nét)</option>
                    <option value="outline">Outline (Đường viền tối giản)</option>
                    <option value="3d">3D (Nổi khối bập bênh)</option>
                  </select>
                </div>

                {/* Filter Color */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-neutral-500 font-mono shrink-0 uppercase">Màu lọc:</span>
                  <select
                    value={selectedColorFilter}
                    onChange={(e: any) => setSelectedColorFilter(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/10 text-white rounded-sm py-2 px-2 text-xs font-mono"
                  >
                    <option value="all">Tất cả màu sắc</option>
                    <option value="blue">Blue (Xanh lam)</option>
                    <option value="red">Red (Đỏ bừng)</option>
                    <option value="orange">Orange (Cam cháy)</option>
                    <option value="purple">Purple (Tím tiên)</option>
                    <option value="green">Green (Xanh lá)</option>
                    <option value="pink">Pink (Hồng phấn)</option>
                    <option value="teal">Teal (Xanh ngọc)</option>
                    <option value="emerald">Emerald (Bảo ngọc)</option>
                    <option value="amber">Amber (Hổ phách)</option>
                    <option value="sky">Sky (Vòm trời)</option>
                  </select>
                </div>
              </div>

              {/* Tag suggestions */}
              <div className="flex flex-wrap gap-1 items-center pt-1">
                <span className="text-[10px] text-neutral-500 font-mono font-bold uppercase mr-1">Tìm nhanh:</span>
                {[
                  { tag: "Bắt đầu", label: "🔑 Bắt đầu" },
                  { tag: "Trò chơi", label: "🎮 Trò chơi" },
                  { tag: "Tải xuống", label: "💾 Tải xuống" },
                  { tag: "Giỏ hàng", label: "🛒 Mua sắm" },
                  { tag: "Quay lại", label: "↩️ Quay lại" },
                  { tag: "Hoàn thành", label: "🏆 Hoàn thành" },
                  { tag: "3d", label: "🎲 Nút 3D" },
                  { tag: "gradient", label: "✨ Chuyển sắc" }
                ].map(item => (
                  <button
                    key={item.tag}
                    onClick={() => {
                      setBtnSearchTerm(item.tag);
                      playTone(600, "sine", 0.05);
                    }}
                    className={`px-2 py-0.5 rounded-full text-[9px] font-mono border transition ${
                      btnSearchTerm.toLowerCase() === item.tag.toLowerCase()
                        ? "bg-rose-500/20 border-rose-500 text-rose-300"
                        : "bg-neutral-900 border-white/5 text-neutral-400 hover:text-white hover:border-white/10"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Presets Grid */}
            <div className="flex-1 overflow-y-auto p-4 bg-neutral-900/40">
              {/* Count Indicator */}
              <div className="text-[10px] text-neutral-400 font-mono mb-3 uppercase tracking-wider flex justify-between">
                <span>Kết quả: {
                  BUTTON_PRESETS.filter(p => {
                    const term = btnSearchTerm.toLowerCase();
                    const matchSearch = p.label.toLowerCase().includes(term) || 
                                        p.description.toLowerCase().includes(term) ||
                                        p.color.toLowerCase().includes(term) || 
                                        p.style.toLowerCase().includes(term);
                    const matchStyle = selectedStyleFilter === 'all' || p.style === selectedStyleFilter;
                    const matchColor = selectedColorFilter === 'all' || p.color === selectedColorFilter;
                    return matchSearch && matchStyle && matchColor;
                  }).length
                } / {BUTTON_PRESETS.length} mẫu nút khả dụng</span>
                <span>Bấm trực tiếp vào nút để chèn ngay vào slide hiện tại</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {BUTTON_PRESETS.filter(p => {
                  const term = btnSearchTerm.toLowerCase();
                  const matchSearch = p.label.toLowerCase().includes(term) || 
                                      p.description.toLowerCase().includes(term) ||
                                      p.color.toLowerCase().includes(term) || 
                                      p.style.toLowerCase().includes(term);
                  const matchStyle = selectedStyleFilter === 'all' || p.style === selectedStyleFilter;
                  const matchColor = selectedColorFilter === 'all' || p.color === selectedColorFilter;
                  return matchSearch && matchStyle && matchColor;
                }).map(preset => (
                  <div 
                    key={preset.id}
                    onClick={() => handleAddButtonPreset(preset)}
                    className="border border-white/5 hover:border-rose-500/30 bg-neutral-950/70 hover:bg-neutral-900 p-4 rounded-sm flex flex-col justify-between cursor-pointer group transition duration-150 shadow-md hover:shadow-rose-500/5 select-none"
                  >
                    <div className="mb-4">
                      {/* Badge Metadata */}
                      <div className="flex gap-1 items-center mb-1.5 flex-wrap">
                        <span className="text-[8px] font-mono font-bold uppercase px-1.5 py-0.2 bg-neutral-900 border border-white/5 text-neutral-400">
                          {preset.style}
                        </span>
                        <span className="text-[8px] font-mono font-bold uppercase px-1.5 py-0.2 bg-neutral-900 border border-white/5 text-neutral-400">
                          Color: {preset.color}
                        </span>
                        <span className="text-[8px] font-mono font-bold uppercase tracking-wide px-1.5 py-0.2 bg-indigo-950 text-indigo-400 border border-indigo-500/10">
                          Sự kiện: {preset.action === 'start' ? 'Trang đầu' : preset.action === 'next' ? 'Slide sau' : preset.action === 'prev' ? 'Trang trước' : 'Kết thúc'}
                        </span>
                      </div>
                      
                      <p className="text-[10px] text-neutral-400 leading-relaxed font-sans">
                        {preset.description}
                      </p>
                    </div>

                    {/* Pre-rendered Interactive Preview of the button style */}
                    <div className="flex justify-center items-center py-2 bg-neutral-900/60 rounded-sm border border-white/2">
                      <button
                        type="button"
                        className={getButtonClasses(preset.style, preset.color)}
                        style={{ pointerEvents: "none" }}
                      >
                        <span>{preset.label}</span>
                        {renderButtonIcon(preset.icon, preset.action)}
                      </button>
                    </div>
                  </div>
                ))}

                {BUTTON_PRESETS.filter(p => {
                  const term = btnSearchTerm.toLowerCase();
                  const matchSearch = p.label.toLowerCase().includes(term) || 
                                      p.description.toLowerCase().includes(term) ||
                                      p.color.toLowerCase().includes(term) || 
                                      p.style.toLowerCase().includes(term);
                  const matchStyle = selectedStyleFilter === 'all' || p.style === selectedStyleFilter;
                  const matchColor = selectedColorFilter === 'all' || p.color === selectedColorFilter;
                  return matchSearch && matchStyle && matchColor;
                }).length === 0 && (
                  <div className="col-span-full text-center py-12 bg-neutral-950/30 rounded border border-dashed border-white/5">
                    <HelpCircle className="w-8 h-8 text-neutral-600 mx-auto mb-2 animate-bounce" />
                    <p className="text-xs text-neutral-400 font-mono">Không tìm thấy mẫu nút nào khớp với từ khóa/lọc của bạn.</p>
                    <button 
                      onClick={() => { setBtnSearchTerm(""); setSelectedStyleFilter("all"); setSelectedColorFilter("all"); }}
                      className="mt-3 px-3 py-1 bg-rose-600 hover:bg-rose-550 text-white rounded-sm text-[10px] font-bold uppercase font-mono tracking-wider cursor-pointer"
                    >
                      Đặt lại toàn bộ tiêu chí
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Footer with counts and tips */}
            <div className="p-3 border-t border-white/5 bg-neutral-950 text-[10px] text-neutral-500 font-mono flex flex-col sm:flex-row justify-between items-center gap-2">
              <span>Đại lộ GPRO Powertech - Trải nghiệm nảy khối, chuyển sắc và viền trong suốt tương thích SCORM & xAPI Telemetry</span>
              <span>Phiên bản 2.1 (52 Khối nút mẫu có sẵn)</span>
            </div>

          </div>
        </div>
      )}

      {/* 4-TAB MATH FORMULA LIBRARY MODAL */}
      {mathLibraryOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/90 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in font-sans">
          <div className="bg-neutral-900 border border-indigo-500/30 rounded-sm max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-left">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 p-4 bg-neutral-950">
              <div className="flex items-center gap-2.5">
                <Sigma className="w-5 h-5 text-indigo-400 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-white text-xs md:text-sm uppercase font-mono tracking-wider">
                    Cửa Sổ Chọn Mẫu Công Thức Toán Học (Math LaTeX)
                  </h3>
                  <p className="text-[10px] text-neutral-400 font-sans">
                    Nhấp chọn các công thức mẫu soạn thảo sẵn bằng phương pháp khoa học LaTeX. Chuẩn xác, trực quan sắc nét hoàn hảo như sách giáo khoa.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setMathLibraryOpen(false)}
                className="text-neutral-500 hover:text-white text-xs font-bold font-mono p-1 cursor-pointer hover:bg-neutral-800 rounded px-2"
              >
                [X] ĐÓNG
              </button>
            </div>

            {/* Controls panel (Tabs & Search) */}
            <div className="p-4 bg-neutral-950/50 border-b border-white/5 space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                
                {/* Search */}
                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={mathSearchTerm}
                    onChange={(e) => setMathSearchTerm(e.target.value)}
                    placeholder="Tìm nhanh công thức: 'fraction', 'lim', 'sin'..."
                    className="w-full pl-9 pr-3 py-2 bg-neutral-900 border border-white/10 rounded-sm text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500 font-sans"
                  />
                  {mathSearchTerm && (
                    <button 
                      onClick={() => setMathSearchTerm("")}
                      className="absolute right-3 top-2.5 text-[10px] text-neutral-400 font-mono hover:text-white"
                    >
                      Xóa
                    </button>
                  )}
                </div>

                {/* Tabs */}
                <div className="flex bg-neutral-950 border border-white/5 p-1 rounded-sm overflow-x-auto gap-0.5 shrink-0">
                  {[
                    { id: 'common', name: 'Thường dùng' },
                    { id: 'algebra', name: 'Đại số & Giải tích' },
                    { id: 'geometry', name: 'Hình học & Lượng giác' },
                    { id: 'symbols', name: 'Ký hiệu rời' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setMathActiveTab(tab.id as any);
                        playTone(550, "sine", 0.05);
                      }}
                      className={`px-3 py-1.5 text-[10px] uppercase font-bold font-mono rounded-xs transition tracking-wide cursor-pointer ${
                        mathActiveTab === tab.id
                          ? "bg-indigo-600 text-white shadow-indigo-500/20 shadow-md"
                          : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900"
                      }`}
                    >
                      {tab.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Suggestions */}
              <div className="flex flex-wrap gap-1 items-center pt-1">
                <span className="text-[10px] text-neutral-500 font-mono font-bold uppercase mr-1">Phổ biến:</span>
                {[
                  { tag: "frac", label: "÷ Phân số" },
                  { tag: "sqrt", label: "√ Căn bậc" },
                  { tag: "quad", label: "PTrình Bậc 2" },
                  { tag: "sum", label: "Σ Tổng số" },
                  { tag: "int", label: "∫ Tích phân" },
                  { tag: "sin", label: "📐 Lượng giác" },
                  { tag: "alpha", label: "α Kí hiệu" },
                  { tag: "mathbb", label: "ℝ Tập số" }
                ].map(item => (
                  <button
                    key={item.tag}
                    onClick={() => {
                      setMathSearchTerm(item.tag);
                      playTone(500, "sine", 0.05);
                    }}
                    className={`px-2 py-0.5 rounded-full text-[9px] font-mono border transition ${
                      mathSearchTerm.toLowerCase() === item.tag.toLowerCase()
                        ? "bg-indigo-500/20 border-indigo-500 text-indigo-300"
                        : "bg-neutral-900 border-white/5 text-neutral-400 hover:text-white hover:border-white/10"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Presets Grid */}
            <div className="flex-1 overflow-y-auto p-4 bg-neutral-900/40">
              
              {/* If viewing symbols tab and not searching, show structured groupings of 5 groups! */}
              {mathActiveTab === 'symbols' && !mathSearchTerm ? (
                <div className="space-y-6">
                  {[
                    {
                      title: "Nhóm 1: Chữ cái Hy lạp & Số PI (α, β, γ, π)",
                      presets: MATH_PRESETS_SYMBOLS.slice(0, 4)
                    },
                    {
                      title: "Nhóm 2: Vô cực, Xấp xỉ, Thuật toán quan hệ (∞, ≈, ≠, ≤)",
                      presets: MATH_PRESETS_SYMBOLS.slice(4, 8)
                    },
                    {
                      title: "Nhóm 3: So sánh lớn hơn, Phép toán cộng trừ nhân chia (≥, ±, ×, ÷)",
                      presets: MATH_PRESETS_SYMBOLS.slice(8, 12)
                    },
                    {
                      title: "Nhóm 4: Độ lượng giác, Tập rỗng và Quan hệ tập hợp (90°, ∈, ∉, ∅)",
                      presets: MATH_PRESETS_SYMBOLS.slice(12, 16)
                    },
                    {
                      title: "Nhóm 5: Tập hợp số Bản Thể (ℝ, ℤ, ℕ, ℚ)",
                      presets: MATH_PRESETS_SYMBOLS.slice(16, 20)
                    }
                  ].map((gp, gIdx) => (
                    <div key={gIdx} className="space-y-2">
                      <span className="block text-[10px] font-bold text-indigo-400 font-mono uppercase tracking-wider">
                        {gp.title}
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {gp.presets.map(item => (
                          <div
                            key={item.id}
                            onClick={() => handleAddMathPreset(item)}
                            className="border border-white/5 hover:border-indigo-500/40 bg-neutral-950/60 hover:bg-neutral-900/80 p-3 rounded-sm flex flex-col justify-between cursor-pointer group transition duration-150 select-none shadow-sm"
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[10px] font-bold text-neutral-400">{item.label}</span>
                              <code className="text-[8px] font-mono text-neutral-500 bg-black/40 px-1 py-0.2 rounded">
                                {item.latex}
                              </code>
                            </div>
                            <div className="py-2.5 flex items-center justify-center bg-black/30 rounded border border-white/2 min-h-[44px]">
                              {(() => {
                                try {
                                  const html = katex.renderToString(item.latex, { throwOnError: false });
                                  return <span className="text-white text-base filter brightness-110" dangerouslySetInnerHTML={{ __html: html }} />;
                                } catch (e) {
                                  return <span className="text-neutral-400 font-mono text-xs">{item.latex}</span>;
                                }
                              })()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Standard grid search & tabs view */
                <div>
                  <div className="text-[10px] text-neutral-400 font-mono mb-3 uppercase tracking-wider flex justify-between">
                    <span>
                      Dòng kết quả bảo chứng: {
                        (() => {
                          const list = mathSearchTerm
                            ? [
                                ...MATH_PRESETS_COMMON,
                                ...MATH_PRESETS_ALGEBRA,
                                ...MATH_PRESETS_GEOMETRY,
                                ...MATH_PRESETS_SYMBOLS
                              ].filter(p => {
                                const term = mathSearchTerm.toLowerCase();
                                return p.label.toLowerCase().includes(term) || 
                                       p.latex.toLowerCase().includes(term);
                              })
                            : (
                                mathActiveTab === 'common' ? MATH_PRESETS_COMMON :
                                mathActiveTab === 'algebra' ? MATH_PRESETS_ALGEBRA :
                                mathActiveTab === 'geometry' ? MATH_PRESETS_GEOMETRY :
                                MATH_PRESETS_SYMBOLS
                              );
                          return list.length;
                        })()
                      } mẫu công thức phù hợp
                    </span>
                    <span>Bấm trực tiếp để chèn ngay vào slide hiện tại</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {(() => {
                      const list = mathSearchTerm
                        ? [
                            ...MATH_PRESETS_COMMON,
                            ...MATH_PRESETS_ALGEBRA,
                            ...MATH_PRESETS_GEOMETRY,
                            ...MATH_PRESETS_SYMBOLS
                          ].filter(p => {
                            const term = mathSearchTerm.toLowerCase();
                            return p.label.toLowerCase().includes(term) || 
                                   p.latex.toLowerCase().includes(term);
                          })
                        : (
                            mathActiveTab === 'common' ? MATH_PRESETS_COMMON :
                            mathActiveTab === 'algebra' ? MATH_PRESETS_ALGEBRA :
                            mathActiveTab === 'geometry' ? MATH_PRESETS_GEOMETRY :
                            MATH_PRESETS_SYMBOLS
                          );

                      return list.map(preset => (
                        <div
                          key={preset.id}
                          onClick={() => handleAddMathPreset(preset)}
                          className="border border-white/5 hover:border-indigo-500/40 bg-neutral-950/60 hover:bg-neutral-900/80 p-3 rounded-sm flex flex-col justify-between cursor-pointer group transition duration-150 select-none shadow-md hover:shadow-indigo-500/5"
                        >
                          <div className="mb-2">
                            <div className="flex items-center justify-between mb-1 text-[10px] font-bold text-neutral-300">
                              <span>{preset.label}</span>
                              <span className="text-[8px] bg-neutral-900 border border-white/5 text-neutral-500 font-mono px-1.5 py-0.2 uppercase rounded">
                                {mathSearchTerm ? "Tìm kiếm" : (
                                  mathActiveTab === 'common' ? "Thường" :
                                  mathActiveTab === 'algebra' ? "Đại số" :
                                  mathActiveTab === 'geometry' ? "Hình học" : "Ký hiệu"
                                )}
                              </span>
                            </div>
                            <code className="block text-[8px] font-mono text-neutral-500 bg-black/40 px-1.5 py-1 rounded truncate select-all">
                              {preset.latex}
                            </code>
                          </div>

                          <div className="py-3 flex items-center justify-center bg-black/30 rounded border border-white/2 min-h-[50px] overflow-hidden">
                            {(() => {
                              try {
                                const html = katex.renderToString(preset.example, { throwOnError: false, displayMode: true });
                                return <div className="text-white text-sm filter brightness-110 scale-95" dangerouslySetInnerHTML={{ __html: html }} />;
                              } catch (e) {
                                return <span className="text-rose-400 font-mono text-[10px]">{preset.latex}</span>;
                              }
                            })()}
                          </div>
                        </div>
                      ));
                    })()}

                    {/* No results */}
                    {mathSearchTerm && [
                      ...MATH_PRESETS_COMMON,
                      ...MATH_PRESETS_ALGEBRA,
                      ...MATH_PRESETS_GEOMETRY,
                      ...MATH_PRESETS_SYMBOLS
                    ].filter(p => {
                      const term = mathSearchTerm.toLowerCase();
                      return p.label.toLowerCase().includes(term) || p.latex.toLowerCase().includes(term);
                    }).length === 0 && (
                      <div className="col-span-full text-center py-12 bg-neutral-950/30 rounded border border-dashed border-white/5">
                        <HelpCircle className="w-8 h-8 text-neutral-600 mx-auto mb-2 animate-bounce" />
                        <p className="text-xs text-neutral-400 font-mono">Không tìm thấy mẫu công thức nào khớp với từ khóa "{mathSearchTerm}"</p>
                        <button 
                          onClick={() => setMathSearchTerm("")}
                          className="mt-3 px-3 py-1 bg-indigo-600 hover:bg-indigo-550 text-white rounded-sm text-[10px] font-bold uppercase font-mono tracking-wider cursor-pointer"
                        >
                          Đặt lại tìm kiếm
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>

            {/* Footer */}
            <div className="p-3 border-t border-white/5 bg-neutral-950 text-[10px] text-neutral-500 font-mono flex flex-col sm:flex-row justify-between items-center gap-2">
              <span>Đại lộ GPRO Math LaTeX - Thầy Cô Soạn Thảo Đơn Giản, Trực Quan và Sắc Nét Với Trình Biên Dịch KaTeX Siêu Tốc</span>
              <span>Phiên bản 3.0 (48+ Mẫu Công Thức & Nhóm Kí Hiệu)</span>
            </div>

          </div>
        </div>
      )}

      {/* 16+ INTERACTIVE GAMES LIBRARY MODAL */}
      {gameLibraryOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/90 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in font-sans">
          <div className="bg-neutral-900 border border-indigo-500/30 rounded-sm max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-left">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 p-4 bg-neutral-950">
              <div className="flex items-center gap-2.5">
                <Gamepad2 className="w-5 h-5 text-indigo-400 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-white text-xs md:text-sm uppercase font-mono tracking-wider">
                    Thư Viện 16+ Trò Chơi Tương Tác Lớp Học
                  </h3>
                  <p className="text-[10px] text-neutral-400 font-sans">
                    Nhấp chọn các mẫu trò chơi giáo dục kịch tính. Tích hợp trực tiếp vào bài giảng giúp kích thích tinh thần đua tranh, củng cố kiến thức tuyệt đối.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setGameLibraryOpen(false)}
                className="text-neutral-500 hover:text-white text-xs font-bold font-mono p-1 cursor-pointer hover:bg-neutral-800 rounded px-2"
              >
                [X] ĐÓNG
              </button>
            </div>

            {/* Controls panel (Tabs & Search) */}
            <div className="p-4 bg-neutral-950/50 border-b border-white/5 space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                
                {/* Search */}
                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={gameSearchTerm}
                    onChange={(e) => setGameSearchTerm(e.target.value)}
                    placeholder="Tìm nhanh trò chơi: 'triệu phú', 'rác', 'ếch'..."
                    className="w-full pl-9 pr-3 py-2 bg-neutral-900 border border-white/10 rounded-sm text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500 font-sans"
                  />
                  {gameSearchTerm && (
                    <button 
                      onClick={() => setGameSearchTerm("")}
                      className="absolute right-3 top-2.5 text-[10px] text-neutral-400 font-mono hover:text-white cursor-pointer"
                    >
                      Xóa
                    </button>
                  )}
                </div>

                {/* Tabs */}
                <div className="flex bg-neutral-950 border border-white/5 p-1 rounded-sm overflow-x-auto gap-0.5 shrink-0">
                  {[
                    { id: 'custom', name: 'Tùy biến học liệu (8 Mẫu)' },
                    { id: 'fixed', name: 'Chủ đề sẵn có (9 Mẫu)' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setGameActiveTab(tab.id as any);
                        playTone(550, "sine", 0.05);
                      }}
                      className={`px-3 py-1.5 text-[10px] uppercase font-bold font-mono rounded-xs transition tracking-wide cursor-pointer ${
                        gameActiveTab === tab.id
                          ? "bg-rose-600 text-white shadow-rose-500/20 shadow-md"
                          : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900"
                      }`}
                    >
                      {tab.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[50vh]">
              
              <div className="text-[10px] text-neutral-400 font-mono mb-1 uppercase tracking-wider flex justify-between">
                <span>Tìm thấy {
                  GAME_PRESETS.filter(g => {
                    const matchesTab = g.category === gameActiveTab;
                    const matchesSearch = gameSearchTerm
                      ? g.title.toLowerCase().includes(gameSearchTerm.toLowerCase()) ||
                        g.description.toLowerCase().includes(gameSearchTerm.toLowerCase()) ||
                        g.useCase.toLowerCase().includes(gameSearchTerm.toLowerCase())
                      : true;
                    return matchesTab && matchesSearch;
                  }).length
                } mẫu trò chơi giáo dục thích hợp</span>
                <span>Bấm trực tiếp vào thẻ game để nhúng ngay vào slide hiện tại</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {GAME_PRESETS.filter(g => {
                  const matchesTab = g.category === gameActiveTab;
                  const matchesSearch = gameSearchTerm
                    ? g.title.toLowerCase().includes(gameSearchTerm.toLowerCase()) ||
                      g.description.toLowerCase().includes(gameSearchTerm.toLowerCase()) ||
                      g.useCase.toLowerCase().includes(gameSearchTerm.toLowerCase())
                    : true;
                  return matchesTab && matchesSearch;
                }).map(preset => (
                  <div
                    key={preset.id}
                    onClick={() => handleAddGamePreset(preset)}
                    className="border border-white/5 hover:border-rose-500/40 bg-neutral-950/60 hover:bg-neutral-900/80 p-4 rounded-sm flex gap-3 cursor-pointer group transition duration-150 select-none shadow-md hover:shadow-rose-500/5 items-start"
                  >
                    <div className="text-3xl shrink-0 p-2.5 bg-neutral-900 border border-white/5 rounded-sm group-hover:scale-110 transition duration-150">
                      {preset.icon}
                    </div>
                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center gap-2">
                        <h4 className="font-extrabold text-neutral-100 text-xs sm:text-sm uppercase font-mono tracking-wide group-hover:text-rose-400 transition">
                          {preset.title}
                        </h4>
                        <span className="text-[8px] bg-indigo-950 text-indigo-300 font-mono font-bold px-1 py-0.2 rounded uppercase border border-indigo-500/10 shrink-0">
                          {preset.id}
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-300 font-sans leading-relaxed">
                        {preset.description}
                      </p>
                      <div className="pt-2 border-t border-white/5 text-[9px] text-neutral-400 font-mono space-y-1">
                        <div>💡 <strong>Khuyên dùng:</strong> {preset.useCase}</div>
                        <div>⚡ <strong>Chi tiết cơ chế:</strong> {preset.details}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Empty state for search */}
              {GAME_PRESETS.filter(g => {
                const matchesTab = g.category === gameActiveTab;
                const matchesSearch = gameSearchTerm
                  ? g.title.toLowerCase().includes(gameSearchTerm.toLowerCase()) ||
                    g.description.toLowerCase().includes(gameSearchTerm.toLowerCase()) ||
                    g.useCase.toLowerCase().includes(gameSearchTerm.toLowerCase())
                  : true;
                return matchesTab && matchesSearch;
              }).length === 0 && (
                <div className="text-center py-12 bg-neutral-950/30 rounded border border-dashed border-white/5">
                  <Gamepad2 className="w-8 h-8 text-neutral-600 mx-auto mb-2 animate-bounce" />
                  <p className="text-xs text-neutral-400 font-mono">Không tìm thấy trò chơi nào khớp với từ khóa "{gameSearchTerm}"</p>
                  <button 
                    onClick={() => setGameSearchTerm("")}
                    className="mt-3 px-3 py-1 bg-rose-600 hover:bg-rose-550 text-white rounded-sm text-[10px] font-bold uppercase font-mono tracking-wider cursor-pointer"
                  >
                    Đặt lại bộ tìm kiếm
                  </button>
                </div>
              )}

            </div>

            {/* Footer with telemetry info */}
            <div className="p-3 border-t border-white/5 bg-neutral-950 text-[10px] text-neutral-500 font-mono flex flex-col sm:flex-row justify-between items-center gap-2">
              <span>Đại lộ GPRO Playtech Arcade - Trải nghiệm kịch tính sinh động tối đa hóa tinh thần tự học của học sinh tiểu học & trung học</span>
              <span>Phiên bản 4.5 (16+ Mẫu Trò Chơi Giáo Dục Bảng Vàng)</span>
            </div>

          </div>
        </div>
      )}

      {/* THƯ VIỆN NỀN VECTOR SVG EXPERT MODAL */}
      {bgLibraryOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/90 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in font-sans">
          <div className="bg-neutral-900 border border-indigo-500/30 rounded-sm max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-left">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 p-4 bg-neutral-950">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-white text-xs md:text-sm uppercase font-mono tracking-wider">
                    Thư Viện Nền Vector SVG (Siêu Nhẹ & Load Tức Thì)
                  </h3>
                  <p className="text-[10px] text-neutral-400 font-sans">
                    Kho học liệu ảnh hình sóng (wave), giấy vở viết và sơ đồ khoa học mượt mà sắc nét ở mọi độ phân giải.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setBgLibraryOpen(false)}
                className="text-neutral-500 hover:text-white text-xs font-bold font-mono p-1 cursor-pointer hover:bg-neutral-800 rounded px-2"
              >
                [X] ĐÓNG
              </button>
            </div>

            {/* Main Area divided into Left (Themes) and Right (Grid) */}
            <div className="flex flex-col md:flex-row flex-1 overflow-hidden min-h-[50vh] max-h-[65vh]">
              
              {/* Left Sidebar: 5 Theme categories */}
              <div className="w-full md:w-64 bg-neutral-950 p-4 border-r border-white/5 flex flex-col justify-between shrink-0 gap-4">
                <div className="space-y-2">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest font-mono block mb-2">chủ đề mỹ thuật</span>
                  {[
                    { id: 'abstract', name: 'Màu sắc & Trừu tượng', desc: 'Gradient & sóng phẳng nhẹ', icon: <Layers className="w-4 h-4" /> },
                    { id: 'science', name: 'Toán học & Khoa học', desc: 'Lưới toạ độ & biểu thức', icon: <Sigma className="w-4 h-4" /> },
                    { id: 'creative', name: 'Nghệ thuật & Sáng tạo', desc: 'Dòng kẻ vẽ, vệt loang', icon: <Palette className="w-4 h-4" /> },
                    { id: 'history', name: 'Văn học & Lịch sử', desc: 'Trực quan giấy giả cổ sử thi', icon: <BookOpen className="w-4 h-4" /> },
                    { id: 'nature', name: 'Thiên nhiên & Đời sống', desc: 'Vở ô ly & bảng viết phấn', icon: <FileText className="w-4 h-4" /> },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setBgActiveTab(tab.id as any);
                        playTone(520, "sine", 0.05);
                      }}
                      className={`w-full text-left p-2.5 rounded-sm transition flex gap-2.5 items-start cursor-pointer border ${
                        bgActiveTab === tab.id
                          ? "bg-indigo-600/15 border-indigo-500/40 text-indigo-300"
                          : "border-transparent text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900"
                      }`}
                    >
                      <div className={`p-1.5 rounded-xs ${bgActiveTab === tab.id ? 'bg-indigo-600 text-white' : 'bg-neutral-900 border border-white/5'}`}>
                        {tab.id === 'abstract' ? <Layout className="w-3.5 h-3.5" /> : 
                         tab.id === 'science' ? <Sigma className="w-3.5 h-3.5" /> :
                         tab.id === 'creative' ? <Palette className="w-3.5 h-3.5" /> :
                         tab.id === 'history' ? <BookOpen className="w-3.5 h-3.5" /> :
                         <FileText className="w-3.5 h-3.5" />}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold uppercase font-mono tracking-wide truncate">{tab.name}</div>
                        <div className="text-[9px] text-neutral-500 truncate">{tab.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Educational advice card */}
                <div className="p-3 bg-indigo-950/20 border border-indigo-500/10 rounded-sm space-y-2">
                  <span className="text-[9px] font-bold text-indigo-400 font-mono uppercase tracking-wide">💡 Tối Ưu Cho Trẻ Em</span>
                  <p className="text-[10px] text-neutral-300 leading-relaxed font-sans">
                    Nên chọn các <strong>ảnh nền sóng (wave) phẳng sáng màu</strong> để chữ đen & nút nổi luôn rõ nét, dễ tương tác nhất cho học sinh lớp 2-5.
                  </p>
                </div>
              </div>

              {/* Right Side: Search and Background Grid */}
              <div className="flex-1 flex flex-col bg-neutral-900">
                
                {/* Search Header */}
                <div className="p-3 bg-neutral-950/40 border-b border-white/5 flex items-center justify-between gap-3">
                  <div className="relative w-full max-w-xs">
                    <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-2.5" />
                    <input
                      type="text"
                      className="w-full bg-neutral-900 border border-white/10 rounded-sm text-[11px] pl-8 pr-3 py-1.5 text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500 font-sans"
                      placeholder="Tìm nền vector..."
                      value={bgSearchTerm}
                      onChange={(e) => setBgSearchTerm(e.target.value)}
                    />
                    {bgSearchTerm && (
                      <button 
                        onClick={() => setBgSearchTerm("")}
                        className="absolute right-2.5 top-2 text-[10px] text-neutral-400 font-mono hover:text-white"
                      >
                        Xóa
                      </button>
                    )}
                  </div>
                  <div className="text-[9px] text-neutral-400 font-mono uppercase shrink-0">
                    Chọn nền đồng bộ cho bài giảng sinh động
                  </div>
                </div>

                {/* Grid container */}
                <div className="flex-1 overflow-y-auto p-4 max-h-[50vh]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {BACKGROUND_PRESETS.filter(p => {
                      const matchesCategory = p.category === bgActiveTab;
                      const matchesSearch = bgSearchTerm
                        ? p.name.toLowerCase().includes(bgSearchTerm.toLowerCase()) || 
                          p.recommendation.toLowerCase().includes(bgSearchTerm.toLowerCase())
                        : true;
                      return matchesCategory && matchesSearch;
                    }).map((preset) => {
                      const isMint = preset.id === 'bg-mint-wave';
                      const isCream = preset.id === 'bg-cream-wave';
                      const isPink = preset.id === 'bg-pink-wave';
                      const isSelected = selectedCourse.hubBgImage === preset.url;

                      return (
                        <div
                          key={preset.id}
                          onClick={() => {
                            handleUpdateHubBg(preset.url);
                            playTone(450, "sine", 0.1);
                          }}
                          className={`border rounded-sm overflow-hidden bg-neutral-950 cursor-pointer group hover:scale-[1.01] transition duration-150 relative ${
                            isSelected 
                              ? 'border-indigo-500 ring-1 ring-indigo-500/50 shadow-indigo-950/20' 
                              : 'border-white/5 hover:border-indigo-500/40'
                          }`}
                        >
                          {/* Miniature Preview Box */}
                          <div 
                            className="h-28 relative flex items-end p-2"
                            style={{
                              backgroundImage: `url(${preset.url})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center'
                            }}
                          >
                            <div className="absolute inset-0 bg-neutral-950/5 group-hover:bg-transparent transition duration-150" />
                            
                            {/* Recommendations Badge */}
                            {(isMint || isCream || isPink) && (
                              <span className="absolute top-2 left-2 bg-rose-600 border border-rose-400 text-white text-[8px] uppercase font-bold px-1.5 py-0.5 rounded-sm font-mono tracking-wider animate-pulse shadow-md select-none">
                                {isMint ? "Khuyên dùng - Hàng 1 Cột 2" :
                                 isCream ? "Khuyên dùng - Hàng 1 Cột 4" :
                                 "Khuyên dùng - Hàng 4 Cột 2"}
                              </span>
                            )}

                            {/* Applied badge */}
                            {isSelected && (
                              <span className="absolute top-2 right-2 bg-emerald-600 text-white text-[8px] uppercase font-bold px-1.5 py-0.5 rounded-sm font-mono tracking-wider">
                                Đang chọn
                              </span>
                            )}

                            {/* Visual simulation of typography content reading readability */}
                            <div className="w-full bg-white/75 backdrop-blur-xs p-1.5 rounded-xs border border-white/20 shadow-sm relative z-10 text-left">
                              <div className="font-mono text-[9px] font-extrabold text-neutral-900">
                                ABC Lớp 2 - Bài giảng mẫu
                              </div>
                              <div className="w-2/3 h-1 bg-neutral-400/40 rounded-xs mt-1" />
                            </div>
                          </div>

                          {/* Info panel below image */}
                          <div className="p-3 space-y-1 bg-neutral-950/60 border-t border-white/5">
                            <div className="flex justify-between items-center">
                              <span className="font-extrabold text-neutral-200 text-[11px] font-mono uppercase tracking-wide group-hover:text-indigo-400 transition">
                                {preset.name}
                              </span>
                              <span className="text-[8px] bg-neutral-900 border border-white/5 text-neutral-500 font-mono px-1 rounded">
                                SVG
                              </span>
                            </div>
                            <p className="text-[10px] text-neutral-400 leading-relaxed font-sans">
                              {preset.recommendation}
                            </p>
                          </div>
                        </div>
                      );
                    })}

                    {/* Empty search fallback */}
                    {BACKGROUND_PRESETS.filter(p => {
                      const matchesCategory = p.category === bgActiveTab;
                      const matchesSearch = bgSearchTerm
                        ? p.name.toLowerCase().includes(bgSearchTerm.toLowerCase()) || 
                          p.recommendation.toLowerCase().includes(bgSearchTerm.toLowerCase())
                        : true;
                      return matchesCategory && matchesSearch;
                    }).length === 0 && (
                      <div className="col-span-2 text-center py-16 bg-neutral-950/30 rounded border border-dashed border-white/5">
                        <Sparkles className="w-8 h-8 text-neutral-600 mx-auto mb-2" />
                        <p className="text-xs text-neutral-400 font-mono">Không tìm thấy nền nào khớp với "{bgSearchTerm}"</p>
                        <button 
                          onClick={() => setBgSearchTerm("")}
                          className="mt-3 px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-sm text-[10px] font-bold uppercase font-mono tracking-wider cursor-pointer"
                        >
                          Đặt lại tìm kiếm
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer instructions & Palette suggestion */}
                <div className="p-3 border-t border-white/5 bg-neutral-950/80 text-[10px] text-neutral-400 font-mono flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 text-rose-400">
                    <span>⚡ CO-DESIGN SUGGESTION:</span>
                    <span>Hãy chọn <strong>"Sóng Xanh Mint Mát Lạnh"</strong> phối hợp với Nút 3D Cam và Nút Outline Xanh Lá để đạt tỷ lệ tương phản tốt nhất!</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-white/5 bg-neutral-950 text-[10px] text-neutral-500 font-mono flex flex-col sm:flex-row justify-between items-center gap-2">
              <span>Hệ thống thiết kế Vector Engine - Tối ưu hóa dung lượng truyền tải, load ngay lập tức</span>
              <span>Học viện Sáng Tạo Số Trải Nghiệm Lớp 2 Việt Nam</span>
            </div>

          </div>
        </div>
      )}

      {/* 1.8. THƯ VIỆN ASSET, ICON & STICKER TÍCH HỢP AI */}
      {assetLibraryOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/90 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in font-sans">
          <div className="bg-neutral-900 border border-orange-500/30 rounded-sm max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-left">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 p-4 bg-neutral-950">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-orange-400 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-white text-xs md:text-sm uppercase font-mono tracking-wider">
                    Thư Viện Asset, Icon & Sticker Rời (Tích hợp GPRO AI 🪄)
                  </h3>
                  <p className="text-[10px] text-neutral-400 font-sans">
                    Kho hình ảnh, icon và sticker ngộ nghĩnh dạng vector siêu nhẹ giúp trang trí bài giảng mầm non & tiểu học thêm sinh động.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setAssetLibraryOpen(false)}
                className="text-neutral-500 hover:text-white text-xs font-bold font-mono p-1 cursor-pointer hover:bg-neutral-800 rounded px-2"
              >
                [X] ĐÓNG
              </button>
            </div>

            {/* Layout divided into Left (Categories) and Right (Grid) */}
            <div className="flex flex-col md:flex-row flex-1 overflow-hidden min-h-[50vh] max-h-[65vh]">
              
              {/* Left Sidebar: 6 Theme categories */}
              <div className="w-full md:w-64 bg-neutral-950 p-4 border-r border-white/5 flex flex-col justify-between shrink-0 gap-4 overflow-y-auto">
                <div className="space-y-2">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest font-mono block mb-2">DANH MỤC TẬP HỢP</span>
                  {[
                    { id: 'ui_office', name: 'UI & Văn phòng', desc: 'Máy tính, bàn phím, sách, bút...', icon: "💻" },
                    { id: 'sticker_cartoon', name: 'Hoạt hình & Nhãn dán', desc: 'Sticker mascot siêu dễ thương', icon: "🦉" },
                    { id: 'school_subject', name: 'Môn học & Trường học', desc: 'Toán, Văn, Khoa học, Sử địa...', icon: "🧪" },
                    { id: 'career', name: 'Nghề nghiệp', desc: 'Coder, bác sĩ, kĩ sư, phi công...', icon: "🧑‍💻" },
                    { id: 'fluent_3d', name: '3D Emojis (Fluent)', desc: 'Icon xu hướng 3D bóng bẩy', icon: "💎" },
                    { id: 'noto_emoji', name: 'Noto Emojis', desc: 'Emoji phẳng Google chuẩn sắc nét', icon: "🧩" },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setAssetActiveTab(tab.id as any);
                        playTone(587.33, "sine", 0.05);
                      }}
                      className={`w-full text-left p-2.5 rounded-sm transition flex gap-2.5 items-start cursor-pointer border ${
                        assetActiveTab === tab.id
                          ? "bg-orange-600/15 border-orange-500/40 text-orange-300"
                          : "border-transparent text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900"
                      }`}
                    >
                      <div className={`p-1 w-7 h-7 shrink-0 rounded-xs flex items-center justify-center text-sm ${assetActiveTab === tab.id ? 'bg-orange-600 text-white' : 'bg-neutral-900 border border-white/5'}`}>
                        {tab.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold uppercase font-mono tracking-wide truncate">{tab.name}</div>
                        <div className="text-[9px] text-neutral-500 truncate">{tab.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* AI Advice corner */}
                <div className="p-3 bg-orange-950/20 border border-orange-500/15 rounded-sm space-y-2">
                  <span className="text-[9px] font-bold text-orange-400 font-mono uppercase tracking-wide flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-orange-400 animate-pulse" /> Gợi Ý Thiết Kế Trực Quan
                  </span>
                  <p className="text-[10px] text-neutral-300 leading-relaxed font-sans">
                    Nên đặt sticker ở đầu mỗi đoạn lý thuyết hoặc góc phải màn học liệu làm mốc nhận diện cho học sinh nhỏ tuổi dễ định vị khu vực quan trọng.
                  </p>
                </div>
              </div>

              {/* Right Side: Search, AI Suggestions and Assets list */}
              <div className="flex-1 flex flex-col bg-neutral-900">
                
                {/* Search Header */}
                <div className="p-3 bg-neutral-950/40 border-b border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  {/* Search bar in English */}
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-2.5" />
                    <input
                      type="text"
                      className="w-full bg-neutral-900 border border-white/10 rounded-sm text-[11px] pl-8 pr-12 py-1.5 text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 font-sans"
                      placeholder="Tìm kiếm bằng tiếng Anh (ví dụ: laptop, owl, math, rocket)..."
                      value={assetSearchTerm}
                      onChange={(e) => setAssetSearchTerm(e.target.value)}
                    />
                    {assetSearchTerm && (
                      <button 
                        onClick={() => setAssetSearchTerm("")}
                        className="absolute right-2.5 top-2 text-[10px] text-neutral-400 font-mono hover:text-white"
                      >
                        Xóa
                      </button>
                    )}
                  </div>

                  {/* AI search suggest trigger */}
                  <button
                    onClick={handleSuggestAssetKeywords}
                    disabled={isSuggestingAssets}
                    className="px-3.5 py-1.5 bg-orange-600 hover:bg-orange-500 disabled:bg-orange-850 hover:scale-[1.01] active:scale-[0.99] transition text-white rounded-sm text-[10px] font-bold uppercase font-mono tracking-wider cursor-pointer flex items-center justify-center gap-1.5 select-none shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-yellow-350 animate-bounce" />
                    {isSuggestingAssets ? "Đang đề xuất..." : "Nhận gợi ý tìm kiếm AI"}
                  </button>
                </div>

                {/* AI Suggestions Chips Container */}
                {suggestedAssetKeywords.length > 0 && (
                  <div className="px-4 py-2 bg-neutral-950 border-b border-white/5 flex flex-wrap items-center gap-2">
                    <span className="text-[8px] text-amber-400 font-mono font-bold uppercase tracking-wider">Từ khóa đề xuất cho Slide này:</span>
                    {suggestedAssetKeywords.map((kw, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setAssetSearchTerm(kw);
                          playTone(493.88, "sine", 0.05);
                        }}
                        className="px-2 py-0.5 bg-neutral-900 hover:bg-orange-600 border border-white/10 hover:border-orange-500 rounded text-[9px] text-neutral-300 hover:text-white font-mono transition cursor-pointer"
                      >
                        #{kw}
                      </button>
                    ))}
                    <button 
                      onClick={() => setSuggestedAssetKeywords([])}
                      className="text-[8px] text-neutral-500 hover:text-neutral-300 font-mono ml-auto"
                    >
                      [Xóa gợi ý]
                    </button>
                  </div>
                )}

                {/* Grid container */}
                <div className="flex-1 overflow-y-auto p-4 max-h-[50vh]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {ASSET_PRESETS.filter(p => {
                      const matchesCategory = p.category === assetActiveTab;
                      const matchesSearch = assetSearchTerm
                        ? p.name.toLowerCase().includes(assetSearchTerm.toLowerCase()) || 
                          p.englishName.toLowerCase().includes(assetSearchTerm.toLowerCase()) || 
                          p.tags.some(t => t.toLowerCase().includes(assetSearchTerm.toLowerCase()))
                        : true;
                      return matchesCategory && matchesSearch;
                    }).map((asset) => {
                      const activePage = (selectedCourse.pages || [])[activePageIndex];
                      const selectedElement = activePage?.elements.find(el => el.id === selectedElementId);
                      const isImageSelected = selectedElement && selectedElement.type === 'image';

                      return (
                        <div
                          key={asset.id}
                          className="border border-white/5 rounded-sm p-2.5 bg-neutral-950/80 hover:border-orange-500/40 group transition duration-150 relative flex flex-col justify-between gap-2 text-left"
                        >
                          {/* Miniature Preview Box */}
                          <div className={`h-24 bg-gradient-to-br ${asset.color} rounded-sm flex items-center justify-center text-4xl select-none relative shadow-inner overflow-hidden group-hover:scale-[1.02] transition duration-200`}>
                            {asset.symbol}
                            <span className="absolute bottom-1 right-1 text-[8px] bg-neutral-950/60 rounded px-1 text-white/50 font-mono">
                              ENG: {asset.tags[0]}
                            </span>
                          </div>

                          {/* Info panel */}
                          <div className="space-y-1">
                            <div className="flex justify-between items-center min-w-0">
                              <span className="font-extrabold text-neutral-200 text-[10px] font-mono uppercase tracking-wide truncate">
                                {asset.name}
                              </span>
                            </div>
                            <p className="text-[10px] text-neutral-400 line-clamp-2 leading-tight font-sans">
                              {asset.desc}
                            </p>
                          </div>

                          {/* Action area */}
                          <div className="border-t border-white/5 pt-2 flex flex-col gap-1.5">
                            {isImageSelected ? (
                              <button
                                onClick={() => {
                                  handleUpdateElementContent(selectedElement.id, asset.symbol);
                                  playTone(880, "sine", 0.15);
                                  logxAPI("Teacher Designer", "thay thế ảnh", `bằng sticker "${asset.name}"`, "Thành công", "success");
                                  setAssetLibraryOpen(false);
                                }}
                                className="w-full py-1 bg-indigo-650 hover:bg-indigo-600 border border-indigo-500/40 text-white rounded-xs text-[9px] font-bold uppercase font-mono tracking-wider cursor-pointer text-center"
                              >
                                🔄 GHI ĐÈ ẢNH ĐANG CHỌN
                              </button>
                            ) : null}
                            <button
                              onClick={() => {
                                // Add as fresh image element containing symbol
                                const elemId = `elem-image-sticker-${Date.now()}`;
                                const newElement: PageElement = {
                                  id: elemId,
                                  type: "image",
                                  content: asset.symbol
                                };
                                setSelectedCourse(prev => {
                                  const updated = (prev.pages || []).map((p, idx) => {
                                    if (idx === activePageIndex) {
                                      return { ...p, elements: [...p.elements, newElement] };
                                    }
                                    return p;
                                  });
                                  return { ...prev, pages: updated };
                                });
                                setSelectedElementId(elemId);
                                playTone(659.25, "sine", 0.08);
                                playTone(783.99, "sine", 0.12);
                                logxAPI("Teacher Designer", "chèn sticker", `"${asset.name}" làm phần tử mới`, "Thành công", "success");
                                setAssetLibraryOpen(false);
                              }}
                              className="w-full py-1 bg-neutral-900 hover:bg-orange-650 border border-white/10 hover:border-orange-500 text-neutral-300 hover:text-white rounded-xs text-[9px] font-bold uppercase font-mono tracking-wider cursor-pointer text-center transition"
                            >
                              ✨ CHÈN LÀM STICKER MỚI
                            </button>
                          </div>
                        </div>
                      );
                    }).slice(0, 40)}

                    {/* Empty search fallback */}
                    {ASSET_PRESETS.filter(p => {
                      const matchesCategory = p.category === assetActiveTab;
                      const matchesSearch = assetSearchTerm
                        ? p.name.toLowerCase().includes(assetSearchTerm.toLowerCase()) || 
                          p.englishName.toLowerCase().includes(assetSearchTerm.toLowerCase()) || 
                          p.tags.some(t => t.toLowerCase().includes(assetSearchTerm.toLowerCase()))
                        : true;
                      return matchesCategory && matchesSearch;
                    }).length === 0 && (
                      <div className="col-span-1 sm:col-span-2 md:col-span-3 text-center py-16 bg-neutral-950/30 rounded border border-dashed border-white/5">
                        <Sparkles className="w-8 h-8 text-neutral-600 mx-auto mb-2" />
                        <p className="text-xs text-neutral-400 font-mono">Không tìm thấy sticker nào phù hợp "{assetSearchTerm}"</p>
                        <p className="text-[10px] text-neutral-500 font-sans mt-1">Hãy bấm vào nút "Nhận gợi ý tìm kiếm AI" để được đề xuất từ khóa chuẩn nhất!</p>
                        <button 
                          onClick={() => setAssetSearchTerm("")}
                          className="mt-3 px-3 py-1 bg-orange-600 hover:bg-orange-500 text-white rounded-sm text-[10px] font-bold uppercase font-mono tracking-wider cursor-pointer"
                        >
                          Xóa tìm kiếm
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer instructions/tips */}
                <div className="p-3 border-t border-white/5 bg-neutral-950/80 text-[10px] text-neutral-400 font-mono flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-orange-400 truncate">
                    <span>💡 INTEL TRỰC QUAN GPRO:</span>
                    <span>Hệ thống tự động đồng bộ hóa thẻ tìm kiếm tiếng Anh để bảo đảm khớp kho dữ liệu trực quan chuẩn Microsoft & Google!</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-white/5 bg-neutral-950 text-[10px] text-neutral-500 font-mono flex flex-col sm:flex-row justify-between items-center gap-2">
              <span>Độc quyền bản quyền tài nguyên thông minh - Hệ sinh thái QLINHITANA_LEARNING GPRO Việt Nam</span>
              <span>Lớp Học Trải Nghiệm Tiểu Học Số 2</span>
            </div>

          </div>
        </div>
      )}

      {/* 1.9. THƯ VIỆN ĐỐI TƯỢNG HOÀT HÌNH & MÔ PHỎNG PHET TƯƠNG TÁC */}
      {objLibraryOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in font-sans">
          <div className="bg-neutral-900 border border-indigo-500/35 rounded-md max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-left">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 p-4 bg-neutral-950">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <Box className="w-5 h-5 animate-spin" />
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-xs md:text-sm uppercase font-mono tracking-wider flex items-center gap-2">
                    Kho Đối Tượng Học Tập & Giả Lập Tương Tác PhET Colorado 🧪
                  </h3>
                  <p className="text-[10px] text-neutral-400 font-sans">
                    Tích hợp các mô-đun thí nghiệm ảo thông minh, hình mẫu STEM, nhân vật đại diện hoạt họa cuốn hút học sinh học tập tự chủ.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setObjLibraryOpen(false)}
                className="text-neutral-400 hover:text-white text-xs font-bold font-mono p-1 px-3 cursor-pointer hover:bg-neutral-800 rounded transition border border-white/10"
              >
                [X] ĐÓNG THƯ VIỆN
              </button>
            </div>

            {/* Layout Split: Left Filters (7 tabs) & Right Grid area */}
            <div className="flex flex-col md:flex-row flex-1 overflow-hidden min-h-[50vh] max-h-[65vh]">
              
              {/* Left Sidebar: 7 Filter Tabs */}
              <div className="w-full md:w-64 bg-neutral-950 p-4 border-r border-white/5 flex flex-col justify-between shrink-0 gap-4 overflow-y-auto">
                <div className="space-y-1.5">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest font-mono block mb-2.5">BỘ LỌC TẬP HỢP (7 NHÓM)</span>
                  {[
                    { id: 'all', name: 'Tất cả đối tượng', desc: 'Toàn bộ kho đối tượng giả lập', icon: "💎", color: 'text-indigo-400' },
                    { id: 'avatar', name: 'Ảnh đại diện', desc: 'Avatar học sinh chuyên toán, robot', icon: "👦", color: 'text-sky-400' },
                    { id: 'character', name: 'Nhân vật Mascot', desc: 'Cú khôn ngoan, Ếch học tập', icon: "🦉", color: 'text-emerald-400' },
                    { id: 'illustration', name: 'Hình ảnh Minh hoa', desc: 'Hệ mặt trời, sinh học phân bào', icon: "☀️", color: 'text-yellow-400' },
                    { id: 'symbol', name: 'Huy hiệu biểu tượng', desc: 'Cúp vàng vô địch, huân chương', icon: "🏆", color: 'text-amber-400' },
                    { id: 'science_edu', name: 'Khoa học & Giáo dục', desc: 'Thí nghiệm ảo PhET Colorado Việt hoá', icon: "🧪", color: 'text-rose-450 font-black animate-pulse' },
                    { id: 'virtual_lab', name: 'Thí nghiệm ảo khác', desc: 'Đo pH quỳ tím, quỹ đạo Vũ trụ', icon: "🪐", color: 'text-purple-400' },
                  ].map(tab => {
                    // Count items in preset mapping
                    const count = OBJECT_LIBRARY_PRESETS.filter(p => tab.id === 'all' || p.category === tab.id).length;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setObjActiveTab(tab.id as any);
                          playTone(523.25, "sine", 0.05);
                        }}
                        className={`w-full text-left p-2 rounded transition flex gap-2.5 items-start cursor-pointer border ${
                          objActiveTab === tab.id
                            ? "bg-indigo-600/15 border-indigo-500/40 text-indigo-300 shadow-sm"
                            : "border-transparent text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900"
                        }`}
                      >
                        <div className={`p-1.5 w-7 h-7 shrink-0 rounded flex items-center justify-center text-sm ${objActiveTab === tab.id ? 'bg-indigo-600 text-white' : 'bg-neutral-900 border border-white/5'}`}>
                          <span className={tab.color}>{tab.icon}</span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between items-center gap-1">
                            <span className="text-[11px] font-bold uppercase font-mono tracking-wide truncate">{tab.name}</span>
                            <span className="text-[8px] bg-neutral-900/60 text-neutral-500 border border-white/5 rounded px-1">{count}</span>
                          </div>
                          <div className="text-[9px] text-neutral-500 truncate leading-tight mt-0.5">{tab.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Educational Advice */}
                <div className="p-3 bg-indigo-950/15 border border-indigo-500/15 rounded space-y-2">
                  <span className="text-[9px] font-bold text-indigo-400 font-mono uppercase tracking-wide flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-indigo-400" /> THÔNG TIN PHET VIỆT HOÁ:
                  </span>
                  <p className="text-[9px] text-neutral-400 leading-normal font-sans">
                    Các mô-đun đập chất lượng cao kế thừa từ chuẩn PhET Colorado khuyên dùng cho lứa tuổi mầm non-học sinh phổ thông, giúp bài giảng số thêm năng nổ tăng tương tác trực quan.
                  </p>
                </div>
              </div>

              {/* Right panel: Search & matching presets list */}
              <div className="flex-1 flex flex-col bg-neutral-900">
                
                {/* Search Bar */}
                <div className="p-3 bg-neutral-950/40 border-b border-white/5 flex items-center justify-between gap-3">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      className="w-full bg-neutral-950 border border-white/10 rounded text-xs pl-9 pr-12 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500 font-sans"
                      placeholder="Tìm kiếm đối tượng giả lập PhET, nhân vật bằng Tiếng Việt hoặc Tiếng Anh (ví dụ: lực, ph, pizza, owl, boy)..."
                      value={objSearchTerm}
                      onChange={(e) => setObjSearchTerm(e.target.value)}
                    />
                    {objSearchTerm && (
                      <button 
                        onClick={() => setObjSearchTerm("")}
                        className="absolute right-3 top-2 text-[10px] text-neutral-405 font-mono hover:text-white"
                      >
                        XÓA
                      </button>
                    )}
                  </div>
                </div>

                {/* Main scroll list */}
                <div className="flex-1 overflow-y-auto p-4 max-h-[50vh]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {OBJECT_LIBRARY_PRESETS.filter(p => {
                      const matchesCategory = objActiveTab === 'all' || p.category === objActiveTab;
                      const matchesSearch = objSearchTerm
                        ? p.name.toLowerCase().includes(objSearchTerm.toLowerCase()) || 
                          p.englishName.toLowerCase().includes(objSearchTerm.toLowerCase()) || 
                          p.desc.toLowerCase().includes(objSearchTerm.toLowerCase()) || 
                          p.tags.some(t => t.toLowerCase().includes(objSearchTerm.toLowerCase()))
                        : true;
                      return matchesCategory && matchesSearch;
                    }).map((asset) => {
                      const activePage = (selectedCourse.pages || [])[activePageIndex];
                      const selectedElement = activePage?.elements.find(el => el.id === selectedElementId);
                      const isLibrarySelected = selectedElement && selectedElement.type === 'library';

                      return (
                        <div
                          key={asset.id}
                          className="border border-white/5 rounded p-3 bg-neutral-950 hover:border-indigo-500/40 group transition duration-150 relative flex flex-col justify-between gap-3 text-left"
                        >
                          {/* Miniature Graphic display box */}
                          <div className="h-28 bg-gradient-to-br from-neutral-900 to-indigo-950/40 rounded border border-white/5 flex items-center justify-center text-5xl select-none relative shadow-inner overflow-hidden group-hover:scale-[1.01] transition">
                            <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-500/5 to-purple-500/5 rounded blur opacity-0 group-hover:opacity-100 transition duration-300" />
                            <span className="relative z-10 animate-pulse">{asset.visualIcon}</span>
                            <span className="absolute bottom-1 right-2 text-[8px] bg-neutral-900/80 rounded border border-white/5 px-1.5 py-0.2 text-neutral-500 font-mono text-right capitalize">
                              {asset.creator}
                            </span>
                          </div>

                          {/* Info descriptions block */}
                          <div className="space-y-1">
                            <span className="font-extrabold text-neutral-100 text-xs font-mono uppercase tracking-wide block truncate">
                              {asset.name}
                            </span>
                            <span className="text-[8.5px] text-indigo-400 font-mono block italic max-w-full truncate">
                              Eng: {asset.englishName}
                            </span>
                            <p className="text-[10px] text-neutral-400 line-clamp-3 leading-normal font-sans mt-1">
                              {asset.desc}
                            </p>
                          </div>

                          {/* Trigger insertion buttons action block */}
                          <div className="border-t border-white/5 pt-2.5 flex flex-col gap-2">
                            {isLibrarySelected ? (
                              <button
                                onClick={() => {
                                  handleUpdateElementContent(selectedElement.id, asset.id);
                                  playTone(880, "sine", 0.15);
                                  logxAPI("Teacher Designer", "thay thế đối tượng", `bằng giả lập "${asset.name}"`, "Thành công", "success");
                                  setObjLibraryOpen(false);
                                }}
                                className="w-full py-1.5 bg-indigo-650 hover:bg-indigo-600 border border-indigo-400/40 text-white rounded-sm text-[9px] font-black uppercase font-mono tracking-wider cursor-pointer text-center"
                              >
                                🔄 GHI ĐÈ ĐỐI TƯỢNG ĐANG CHỌN
                              </button>
                            ) : null}
                            <button
                              onClick={() => {
                                // Add as fresh library element containing preset ID
                                const elemId = `elem-library-${Date.now()}`;
                                const newElement: PageElement = {
                                  id: elemId,
                                  type: "library",
                                  content: asset.id
                                };
                                setSelectedCourse(prev => {
                                  const updated = (prev.pages || []).map((p, idx) => {
                                    if (idx === activePageIndex) {
                                      return { ...p, elements: [...p.elements, newElement] };
                                    }
                                    return p;
                                  });
                                  return { ...prev, pages: updated };
                                });
                                setSelectedElementId(elemId);
                                playTone(587.33, "sine", 0.08);
                                playTone(783.99, "sine", 0.12);
                                logxAPI("Teacher Designer", "chèn đối tượng giáo dục", `"${asset.name}" mới vào slide`, "Thành công", "success");
                                setObjLibraryOpen(false);
                              }}
                              className="w-full py-1.5 bg-neutral-900 border border-white/10 hover:border-indigo-500/40 text-neutral-300 hover:text-white hover:bg-indigo-950/20 rounded-sm text-[9px] font-black uppercase font-mono tracking-wider cursor-pointer text-center transition"
                            >
                              ✨ CHÈN LÀM ĐỐI TƯỢNG MỚI
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {/* Empty search layout */}
                    {OBJECT_LIBRARY_PRESETS.filter(p => {
                      const matchesCategory = objActiveTab === 'all' || p.category === objActiveTab;
                      const matchesSearch = objSearchTerm
                        ? p.name.toLowerCase().includes(objSearchTerm.toLowerCase()) || 
                          p.englishName.toLowerCase().includes(objSearchTerm.toLowerCase()) || 
                          p.desc.toLowerCase().includes(objSearchTerm.toLowerCase()) || 
                          p.tags.some(t => t.toLowerCase().includes(objSearchTerm.toLowerCase()))
                        : true;
                      return matchesCategory && matchesSearch;
                    }).length === 0 && (
                      <div className="col-span-1 sm:col-span-2 md:col-span-3 text-center py-16 bg-neutral-950/40 rounded border border-dashed border-white/5">
                        <Box className="w-8 h-8 text-neutral-600 mx-auto mb-2" />
                        <p className="text-xs text-neutral-400 font-mono">Không tìm thấy đối tượng học tập nào khớp từ khóa "{objSearchTerm}"</p>
                        <p className="text-[10px] text-neutral-500 font-sans mt-1">Hãy thử bấm sang các danh mục khác hoặc xóa từ khóa tìm kiếm.</p>
                        <button 
                          onClick={() => setObjSearchTerm("")}
                          className="mt-3 px-3 py-1.5 bg-indigo-650 hover:bg-indigo-600 text-white rounded text-[10px] font-bold uppercase font-mono tracking-wider cursor-pointer"
                        >
                          Xóa tìm kiếm
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Tips footer bar */}
                <div className="p-3 border-t border-white/5 bg-neutral-950/80 text-[10px] text-neutral-400 font-mono flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-indigo-400 truncate">
                    <span>💡 KINH NGHIỆM STEM GPRO:</span>
                    <span>Bạn có thể di chuyển, sắp xếp bố cục cho đối tượng giả lập kề cạnh các câu hỏi trắc nghiệm kịch tính giúp bài giảng cực kỳ đa dạng!</span>
                  </div>
                </div>

              </div>

            </div>

            {/* Modal absolute footer */}
            <div className="p-3 border-t border-white/5 bg-neutral-950 text-[10px] text-neutral-500 font-mono flex flex-col sm:flex-row justify-between items-center gap-2">
              <span>Hệ sinh thái thiết lập giáo án số Tiểu Học & Mầm Non QLINHITANA_LEARNING GPRO Việt Nam</span>
              <span>Nền tảng HTML5 Sandbox - Sạch rực rỡ và chạy cực êm</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
