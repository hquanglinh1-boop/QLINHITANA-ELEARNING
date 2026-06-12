import React, { useState, useRef, useEffect } from "react";
import { 
  Play, Pause, Plus, Trash2, Sparkles, Clock, Video, Award, 
  Check, X, ChevronRight, RefreshCw, Eye, BookOpen, 
  ArrowLeft, CheckCircle2, Volume2, HelpCircle, Lightbulb, Save, Edit, PlayCircle, Sliders
} from "lucide-react";
import { InteractiveVideo, QuizQuestion } from "../types";

// Helper to synthesize a subtle beep sound for focus & milestones without loading heavy assets
const playBeep = (freq: number = 600, duration: number = 0.15) => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = freq;
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
  } catch (e) {
    console.warn("Audio Context not supported or blocked by browser gesture.");
  }
};

interface VideoMakerProps {
  onBack: () => void;
  videoList: InteractiveVideo[];
  setVideoList: React.Dispatch<React.SetStateAction<InteractiveVideo[]>>;
}

export default function VideoMaker({ onBack, videoList, setVideoList }: VideoMakerProps) {
  const [selectedVideo, setSelectedVideo] = useState<InteractiveVideo | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  
  // Form States
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newDuration, setNewDuration] = useState(120);

  // Editor states
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [addQuestionAt, setAddQuestionAt] = useState<number>(10);
  const [newQText, setNewQText] = useState("");
  const [newQType, setNewQType] = useState<'multiple_choice' | 'true_false'>('multiple_choice');
  const [newQOptions, setNewQOptions] = useState<string[]>(["Phương án A", "Phương án B", "Phương án C", "Phương án D"]);
  const [newQCorrect, setNewQCorrect] = useState("");
  const [newQHint, setNewQHint] = useState("");

  // AI loading state
  const [aiLoading, setAiLoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiAge, setAiAge] = useState("Học sinh trung học cơ sở");
  const [aiError, setAiError] = useState("");

  // Simulated Video timer ref
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const htmlVideoRef = useRef<HTMLVideoElement | null>(null);

  // Active question overlay when playing
  const [activeQuestion, setActiveQuestion] = useState<QuizQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState<string>("");
  const [questionFeedback, setQuestionFeedback] = useState<{ isCorrect: boolean; show: boolean } | null>(null);
  const [encounteredTimePoints, setEncounteredTimePoints] = useState<Set<string>>(new Set());

  // Handle Video Selection
  const selectVideo = (video: InteractiveVideo) => {
    setSelectedVideo(video);
    setCurrentTime(0);
    setIsPlaying(false);
    setActiveQuestion(null);
    setUserAnswer("");
    setQuestionFeedback(null);
    setEncounteredTimePoints(new Set());
    setAddQuestionAt(Math.floor(video.duration / 3));
  };

  // Timer loop for simulation
  useEffect(() => {
    if (isPlaying && selectedVideo) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const nextVal = prev + 1;
          
          // Check if there is a question at this exact timestamp
          const checkpoint = selectedVideo.questions.find(
            (q) => Math.floor(q.timestamp) === Math.floor(nextVal)
          );

          if (checkpoint && !encounteredTimePoints.has(checkpoint.id)) {
            // Trigger interactive quiz pause!
            setIsPlaying(false);
            setActiveQuestion(checkpoint);
            setUserAnswer("");
            setQuestionFeedback(null);
            playBeep(520, 0.25);
            setEncounteredTimePoints((prevSet) => {
              const newSet = new Set(prevSet);
              newSet.add(checkpoint.id);
              return newSet;
            });
            return checkpoint.timestamp;
          }

          if (nextVal >= selectedVideo.duration) {
            setIsPlaying(false);
            playBeep(880, 0.4);
            return selectedVideo.duration;
          }
          return nextVal;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, selectedVideo, encounteredTimePoints]);

  // Handle manual jump
  const handleTimelineChange = (val: number) => {
    setCurrentTime(val);
    setActiveQuestion(null);
    setQuestionFeedback(null);
  };

  // Create customized/presaved projects
  const createNewVideoProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newProj: InteractiveVideo = {
      id: "vid-" + Date.now(),
      title: newTitle,
      description: newDesc || "Không có giới thiệu chi tiết.",
      videoUrl: newUrl || "https://assets.mixkit.co/videos/preview/mixkit-software-developer-coding-on-computer-43026-large.mp4",
      duration: Number(newDuration),
      questions: []
    };

    setVideoList(prev => [...prev, newProj]);
    setSelectedVideo(newProj);
    setIsCreating(false);
    setNewTitle("");
    setNewDesc("");
    setNewUrl("");
    
    playBeep(650, 0.2);
  };

  // AI Quiz generation caller
  const handleAiQuizGeneration = async () => {
    if (!selectedVideo) return;
    setAiLoading(true);
    setAiError("");
    try {
      const response = await fetch("/api/gemini/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: aiPrompt || selectedVideo.title,
          duration: selectedVideo.duration,
          questionCount: 3,
          ageGroup: aiAge
        })
      });

      const result = await response.json();
      if (result.success && Array.isArray(result.questions)) {
        // Map and append questions
        const newQuestions: QuizQuestion[] = result.questions.map((q: any, i: number) => ({
          id: `ai-q-${Date.now()}-${i}`,
          timestamp: Number(q.timestamp) || 20 * (i + 1),
          type: q.type === "true_false" ? "true_false" : "multiple_choice",
          question: q.question,
          options: q.options || ["Đúng", "Sai"],
          correctAnswer: q.correctAnswer,
          hint: q.hint || "Hãy xem kỹ nội dung video."
        }));

        const updatedVideo = {
          ...selectedVideo,
          questions: [...selectedVideo.questions, ...newQuestions].sort((a,b) => a.timestamp - b.timestamp)
        };

        setSelectedVideo(updatedVideo);
        setVideoList(prev => prev.map(v => v.id === selectedVideo.id ? updatedVideo : v));
        playBeep(720, 0.35);
      } else {
        setAiError(result.error || "Không thể tự động khởi tạo câu hỏi từ AI. Vui lòng kiểm tra lại cấu hình kết nối.");
      }
    } catch (err: any) {
      setAiError("Máy chủ không phản hồi hoặc khóa API Key chưa hợp lệ. Vui lòng thử cấu hình API Key.");
    } finally {
      setAiLoading(false);
    }
  };

  // Add Question Manually
  const handleAddQuestionManually = () => {
    if (!selectedVideo || !newQText.trim()) return;

    const answerToStore = newQType === 'true_false' ? (newQCorrect || "Đúng") : (newQCorrect || newQOptions[0]);

    const newQuestion: QuizQuestion = {
      id: "q-" + Date.now(),
      timestamp: addQuestionAt,
      type: newQType,
      question: newQText,
      options: newQType === 'true_false' ? ["Đúng", "Sai"] : [...newQOptions],
      correctAnswer: answerToStore,
      hint: newQHint || "Hãy thử suy luận kỹ hoặc xem lại gợi ý bài học."
    };

    const updatedVideo = {
      ...selectedVideo,
      questions: [...selectedVideo.questions, newQuestion].sort((a, b) => a.timestamp - b.timestamp)
    };

    setSelectedVideo(updatedVideo);
    setVideoList(prev => prev.map(v => v.id === selectedVideo.id ? updatedVideo : v));

    // Reset inputs
    setNewQText("");
    setNewQHint("");
    playBeep(620, 0.25);
  };

  // Delete question
  const handleDeleteQuestion = (id: string) => {
    if (!selectedVideo) return;
    const filtered = selectedVideo.questions.filter(q => q.id !== id);
    const updated = { ...selectedVideo, questions: filtered };
    setSelectedVideo(updated);
    setVideoList(prev => prev.map(v => v.id === selectedVideo.id ? updated : v));
    playBeep(400, 0.1);
  };

  // Submit Answer
  const handleAnswerSubmit = (ans: string) => {
    if (!activeQuestion) return;
    setUserAnswer(ans);
    const isCorrect = ans === activeQuestion.correctAnswer;
    setQuestionFeedback({ isCorrect, show: true });
    
    if (isCorrect) {
      playBeep(800, 0.2);
    } else {
      playBeep(350, 0.3);
    }
  };

  // Continue video after answering
  const handleContinueVideo = () => {
    setActiveQuestion(null);
    setQuestionFeedback(null);
    setUserAnswer("");
    setIsPlaying(true);
  };

  return (
    <div className="w-full bg-neutral-950 min-h-screen pb-12 text-white bg-grid-white-pattern font-sans" id="interactive-video-module">
      {/* Module Hub Topbar */}
      <div className="bg-neutral-950 border-b border-white/10 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack}
              className="p-2 cursor-pointer hover:bg-neutral-800 rounded-sm text-neutral-400 hover:text-white transition"
              id="back-to-home-btn"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="text-left">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-indigo-400">01 / MODULE</span>
              <h1 className="text-xl font-black uppercase tracking-tight text-white">1. Thiết kế Video Tương tác</h1>
            </div>
          </div>
          
          <button
            onClick={() => {
              setIsCreating(true);
              setSelectedVideo(null);
            }}
            className="flex items-center justify-center gap-2 px-4 py-2 border border-white/20 hover:bg-white hover:text-black hover:border-white text-xs md:text-sm font-bold tracking-wider uppercase transition rounded-sm cursor-pointer"
            id="create-new-project-btn"
          >
            <Plus className="w-4 h-4" />
            <span>Tạo Video Mới</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-6">
        
        {/* State 1: Creation Screen Form */}
        {isCreating && (
          <div className="bg-neutral-900 border border-white/10 rounded-sm shadow-2xl max-w-2xl mx-auto overflow-hidden animate-fade-in" id="project-creation-form-panel">
            <div className="bg-indigo-600 p-6 text-white text-left">
              <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-200 block mb-1">PRO CREATOR MODE</span>
              <h2 className="text-xl font-black uppercase tracking-tight">Dự án Video Bài giảng mới</h2>
              <p className="text-xs opacity-90">Khai sinh một đơn vị bài học E-learning có mốc dừng thông minh để trả lời câu hỏi tương tác</p>
            </div>
            
            <form onSubmit={createNewVideoProject} className="p-6 space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">Tên bài giảng / Tên video *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ví dụ: Luyện ngón tay gõ phím hàng cơ sở"
                  className="w-full bg-neutral-950 px-3 py-2 border border-white/10 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white placeholder-neutral-600"
                  id="input-new-video-title"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">Mô tả tóm tắt nội dung bài học</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Tóm tắt một số dòng nội dung quan trọng trước khi xem..."
                  className="w-full bg-neutral-950 px-3 py-2 border border-white/10 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 h-20 resize-none text-white placeholder-neutral-600"
                  id="input-new-video-desc"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">Thời lượng ước tính (giây)</label>
                  <input
                    type="number"
                    min="10"
                    max="1800"
                    value={newDuration}
                    onChange={(e) => setNewDuration(Number(e.target.value))}
                    className="w-full bg-neutral-950 px-3 py-2 border border-white/10 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white"
                    id="input-new-video-duration"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">Link MP4 Video (giả lập mẫu)</label>
                  <input
                    type="text"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    placeholder="URL video bài học dạng .mp4"
                    className="w-full bg-neutral-950 px-3 py-2 border border-white/10 rounded-sm text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white placeholder-neutral-600"
                    id="input-new-video-url"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2 border border-white/10 rounded-sm text-neutral-400 hover:text-white hover:bg-neutral-800 transition cursor-pointer text-xs uppercase font-bold tracking-widest"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-sm font-bold transition text-xs uppercase tracking-widest"
                  id="submit-create-project-btn"
                >
                  Bắt đầu Thiết kế & Chèn Timeline
                </button>
              </div>
            </form>
          </div>
        )}

        {/* State 2: Main Workspace (Split View: Select & Editor) */}
        {!isCreating && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Sidebar list of projects */}
            <div className="lg:col-span-4 bg-neutral-900 border border-white/10 p-5 rounded-sm space-y-4">
              <div className="text-left">
                <span className="text-[9px] font-bold tracking-[0.25em] text-indigo-400 block mb-1">PROJECT LIBRARY</span>
                <h3 className="font-black text-white text-base uppercase">Danh sách Video GPRO</h3>
                <p className="text-xs text-neutral-400 mt-1">Chọn 1 video để tiến hành chèn bộ câu hỏi tương tác hoặc phát thử nghiệm</p>
              </div>

              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {videoList.map((video) => (
                  <div
                    key={video.id}
                    onClick={() => selectVideo(video)}
                    className={`p-3.5 border transition cursor-pointer text-left rounded-sm ${
                      selectedVideo?.id === video.id
                        ? "border-indigo-500 bg-indigo-500/10 text-white"
                        : "border-white/10 text-neutral-400 hover:border-white/20 hover:bg-neutral-800/40"
                    }`}
                    id={`video-item-card-${video.id}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Video className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                        <h4 className="font-bold text-sm text-white line-clamp-1">{video.title}</h4>
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 bg-neutral-850 text-neutral-300 rounded-sm font-mono border border-white/5">
                        {Math.floor(video.duration / 60)}m {video.duration % 60}s
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 line-clamp-2 mt-1.5">{video.description}</p>
                    
                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/5">
                      <span className="text-[10px] font-bold text-neutral-400 flex items-center gap-1 uppercase tracking-wide">
                        <Award className="w-3.5 h-3.5 text-indigo-400" />
                        {video.questions.length} mốc tương tác
                      </span>
                      <span className="text-xs font-bold text-indigo-400 flex items-center gap-0.5">
                        Thiết kế &rarr;
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Video Editor Workspace Area */}
            <div className="lg:col-span-8 space-y-6">
              
              {selectedVideo ? (
                <>
                  {/* Interactive Video Player Simulator Card */}
                  <div className="bg-neutral-900 border border-white/10 rounded-sm overflow-hidden" id="video-workspace-editor">
                    
                    {/* Header with Title */}
                    <div className="p-4 bg-neutral-950 border-b border-white/10 text-white flex justify-between items-center">
                      <div className="text-left">
                        <span className="text-[9px] text-indigo-400 font-mono tracking-widest font-bold uppercase block mb-0.5">STUDENT & TEACHER PREVIEW</span>
                        <h3 className="font-black text-sm md:text-base text-white truncate">{selectedVideo.title}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="bg-indigo-600/25 text-indigo-300 border border-indigo-500/30 text-xs font-bold px-2 py-0.5 rounded-sm">
                          {selectedVideo.questions.length} mốc dừng ôn tập
                        </span>
                      </div>
                    </div>

                    {/* VIDEO CONTAINER CONTAINER */}
                    <div className="bg-black relative aspect-video flex flex-col items-center justify-center overflow-hidden group">
                      
                      {/* REAL HTML5 VIDEO COMPONENT WITH SIMULATED CONTROL SYSTEM */}
                      <video
                        ref={htmlVideoRef}
                        src={selectedVideo.videoUrl}
                        className="w-full h-full object-cover opacity-90 absolute inset-0"
                        playsInline
                        muted
                        controls={false}
                      />

                      {/* Video dark tinted overlay for aesthetics/learning quizzes */}
                      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

                      {/* Live Timer badge and center overlay when paused */}
                      {!isPlaying && !activeQuestion && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/45 pointer-events-none">
                          <PlayCircle className="w-16 h-16 text-white/90 animate-pulse drop-shadow" />
                        </div>
                      )}

                      {/* ACTIVE INTERACTIVE QUESTION MODAL POPPED UP FROM VIDEO OVERLAY */}
                      {activeQuestion && (
                        <div className="absolute inset-0 bg-slate-950/90 flex items-center justify-center p-4 z-40 animate-fade-in text-white overflow-y-auto">
                          <div className="max-w-md w-full bg-slate-900 border border-slate-700/80 rounded-2xl p-5 shadow-2xl relative text-left">
                            
                            {/* Marker info bar */}
                            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-700">
                              <span className="flex items-center gap-1.5 text-xs font-bold text-yellow-400">
                                <Sparkles className="w-4 h-4" /> MỐC THỬ THÁCH (Giây thứ {activeQuestion.timestamp})
                              </span>
                              <span className="text-xs text-slate-400">QLINHITANA_LEARNING GPRO</span>
                            </div>

                            {/* Question Title */}
                            <h4 className="text-sm md:text-base font-bold mb-4 leading-relaxed text-slate-100">
                              {activeQuestion.question}
                            </h4>

                            {/* Quiz Form options */}
                            <div className="space-y-2.5">
                              {activeQuestion.options?.map((option, idx) => {
                                const isSelected = userAnswer === option;
                                return (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() => !questionFeedback && handleAnswerSubmit(option)}
                                    className={`w-full text-left p-3 rounded-lg text-xs md:text-sm transition flex items-center justify-between ${
                                      isSelected
                                        ? "bg-blue-600 text-white border border-blue-400"
                                        : "bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700"
                                    }`}
                                    disabled={!!questionFeedback}
                                  >
                                    <span>{idx + 1}. {option}</span>
                                    {isSelected && <Check className="w-4 h-4" />}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Hints and answers confirmation */}
                            {questionFeedback && (
                              <div className="mt-4 p-3 rounded-xl border animate-fade-in text-xs space-y-2 bg-slate-950/80 border-slate-700">
                                <div className="flex items-center gap-1.5 font-bold">
                                  {questionFeedback.isCorrect ? (
                                    <span className="text-emerald-400 flex items-center gap-1">
                                      <CheckCircle2 className="w-4 h-4" /> Tuyệt vời! Bạn đã trả lời đúng.
                                    </span>
                                  ) : (
                                    <span className="text-rose-400 flex items-center gap-1">
                                      <X className="w-4 h-4" /> Rất tiếc, chưa chính xác.
                                    </span>
                                  )}
                                </div>
                                
                                {!questionFeedback.isCorrect && activeQuestion.hint && (
                                  <p className="text-slate-400 flex items-start gap-1">
                                    <Lightbulb className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0 mt-0.5" />
                                    <span><strong>Gợi ý:</strong> {activeQuestion.hint}</span>
                                  </p>
                                )}

                                <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                                  <span className="text-[10px] text-slate-400">
                                    Đáp án chính xác: <strong className="text-slate-200">{activeQuestion.correctAnswer}</strong>
                                  </span>
                                  <button
                                    onClick={handleContinueVideo}
                                    className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-slate-900 rounded-md font-bold transition flex items-center gap-1"
                                  >
                                    <span>Tiếp tục bài học</span>
                                    <ChevronRight className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            )}

                          </div>
                        </div>
                      )}

                    </div>

                    {/* Timeline Interactive Progress Track */}
                    <div className="p-4 bg-neutral-950 border-t border-white/10">
                      
                      {/* Timeline Markers container */}
                      <div className="relative w-full h-8 flex items-center mb-1">
                        
                        {/* Interactive Range inputs slider track */}
                        <input
                          type="range"
                          min="0"
                          max={selectedVideo.duration}
                          value={currentTime}
                          onChange={(e) => handleTimelineChange(Number(e.target.value))}
                          className="absolute w-full h-2 cursor-pointer accent-indigo-500 bg-neutral-800 rounded-sm focus:outline-hidden"
                        />

                        {/* Visual Dots representing interactive markers */}
                        {selectedVideo.questions.map((q) => {
                          const percent = (q.timestamp / selectedVideo.duration) * 100;
                          return (
                            <div
                              key={q.id}
                              className="absolute top-1/2 -translate-y-1/2 -ml-2 cursor-pointer z-10 group"
                              style={{ left: `${percent}%` }}
                              onClick={() => handleTimelineChange(q.timestamp)}
                              title={`Câu hỏi: Giây thứ ${q.timestamp}`}
                            >
                              <div className="w-4 h-4 rounded-full bg-amber-400 border border-neutral-950 hover:scale-125 transition flex items-center justify-center shadow-lg">
                                <HelpCircle className="w-2.5 h-2.5 text-neutral-950 font-black" />
                              </div>
                              
                              {/* Hover Tooltip */}
                              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden group-hover:block bg-neutral-900 text-white text-[10px] py-1 px-2 rounded-sm border border-white/10 whitespace-nowrap z-30">
                                Giây {q.timestamp}s - Câu hỏi dừng
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Time Indicators Row */}
                      <div className="flex items-center justify-between text-xs font-semibold text-neutral-400 mb-4 font-mono">
                        <span>{Math.floor(currentTime / 60)}:{String(currentTime % 60).padStart(2,'0')}</span>
                        <span className="font-bold uppercase tracking-wider text-neutral-500">DÒNG THỜI GIAN BÀI HỌC TÌNH HUỐNG</span>
                        <span>{Math.floor(selectedVideo.duration / 60)}:{String(selectedVideo.duration % 60).padStart(2,'0')}</span>
                      </div>

                      {/* Video Player Action Buttons */}
                      <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-3 border-t border-white/10">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => {
                              if (isPlaying) {
                                setIsPlaying(false);
                                if (htmlVideoRef.current) htmlVideoRef.current.pause();
                              } else {
                                setIsPlaying(true);
                                if (htmlVideoRef.current) htmlVideoRef.current.play().catch(() => {});
                              }
                            }}
                            className="p-2.5 rounded-sm bg-indigo-600 text-white hover:bg-indigo-500 shadow-sm cursor-pointer transition"
                            title={isPlaying ? "Tạm dừng" : "Bắt đầu học thử nghiệm"}
                          >
                            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
                          </button>

                          <button
                            onClick={() => {
                              setCurrentTime(0);
                              setEncounteredTimePoints(new Set());
                              setActiveQuestion(null);
                              setQuestionFeedback(null);
                              setIsPlaying(false);
                            }}
                            className="px-3.5 py-2 border border-white/10 rounded-sm text-xs font-semibold text-neutral-300 hover:bg-neutral-800 flex items-center gap-1 cursor-pointer transition"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>Học lại từ đầu</span>
                          </button>
                        </div>

                        <div className="text-xs text-amber-300 bg-amber-500/10 px-3 py-1.5 rounded-sm border border-amber-500/20 text-left">
                          🔥 <strong>Mẹo trải nghiệm:</strong> Chờ video chạy đến các mốc tròn màu vàng để hiện câu đố bài học!
                        </div>
                      </div>
                    </div>
                  </div>


                  {/* Split Action: Add Checkpoint Question Area (AI Prompt & Manual Forms) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    
                    {/* Column A: AI Question Generator Assistance */}
                    <div className="bg-neutral-900 border border-white/10 rounded-sm p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-indigo-500/10 text-indigo-400 rounded-sm">
                            <Sparkles className="w-4 h-4 animate-pulse" />
                          </div>
                          <h3 className="font-extrabold uppercase text-xs md:text-sm tracking-wider text-white">Trợ lý AI Đề thi</h3>
                        </div>
                        <span className="text-[9px] bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 px-2 py-0.5 rounded-sm font-mono font-bold uppercase tracking-wider">GEMINI 3.5</span>
                      </div>

                      <p className="text-xs text-neutral-400 leading-relaxed">
                        Nhập chủ đề gợi ý, AI của QLINHITANA_LEARNING GPRO sẽ tự động rải đều và thiết kế trắc nghiệm bám sát chương trình học.
                      </p>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] uppercase font-bold tracking-widest text-neutral-400 mb-1.5">Chủ đề bài học định hướng</label>
                          <textarea
                            value={aiPrompt}
                            onChange={(e) => setAiPrompt(e.target.value)}
                            placeholder={selectedVideo.title}
                            className="w-full bg-neutral-950 px-3 py-2 border border-white/10 rounded-sm text-xs h-16 resize-none focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white placeholder-neutral-700"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-bold tracking-widest text-neutral-400 mb-1.5">Cấp độ & Nhóm học viên</label>
                          <select
                            value={aiAge}
                            onChange={(e) => setAiAge(e.target.value)}
                            className="w-full bg-neutral-950 px-2 py-1.5 border border-white/10 rounded-sm text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white"
                          >
                            <option value="Học sinh tiểu học (Lớp 1-5)">Học sinh tiểu học (Lớp 1-5)</option>
                            <option value="Học sinh trung học cơ sở (Lớp 6-9)">Học sinh trung học cơ sở (Lớp 6-9)</option>
                            <option value="Học sinh phổ thông trung học">Học sinh phổ thông trung học</option>
                            <option value="Lớp kỹ năng công nghệ người lớn">Lớp kỹ năng công nghệ người lớn</option>
                          </select>
                        </div>

                        {aiError && (
                          <div className="p-2 bg-rose-950/40 text-rose-300 border border-rose-500/20 rounded-sm text-xs leading-relaxed">
                            ⚠️ {aiError}
                          </div>
                        )}

                        <button
                          onClick={handleAiQuizGeneration}
                          disabled={aiLoading}
                          className="w-full flex items-center justify-center gap-2 px-4 py-2 cursor-pointer bg-indigo-600 text-white rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-indigo-500 transition disabled:opacity-50"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>{aiLoading ? "Đang xử lý nội dung..." : "Nhờ AI soạn trắc nghiệm"}</span>
                        </button>
                      </div>
                    </div>

                    {/* Column B: Manual Checkpoint Form */}
                    <div className="bg-neutral-900 border border-white/10 rounded-sm p-5 space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-indigo-500/10 text-indigo-400 rounded-sm">
                          <Sliders className="w-4 h-4" />
                        </div>
                        <h3 className="font-extrabold uppercase text-xs md:text-sm tracking-wider text-white">Chèn câu hỏi thủ công</h3>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] uppercase font-bold tracking-widest text-neutral-400 mb-1">Mốc giây *</label>
                            <input
                              type="number"
                              min="1"
                              max={selectedVideo.duration}
                              value={addQuestionAt}
                              onChange={(e) => setAddQuestionAt(Number(e.target.value))}
                              className="w-full bg-neutral-950 px-2 py-1 border border-white/10 rounded-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-bold tracking-widest text-neutral-400 mb-1">Loại thử thách</label>
                            <select
                              value={newQType}
                              onChange={(e) => setNewQType(e.target.value as any)}
                              className="w-full bg-neutral-950 px-2 py-1 border border-white/10 rounded-sm text-white focus:outline-none"
                            >
                              <option value="multiple_choice">Nhiều lựa chọn (A,B,C,D)</option>
                              <option value="true_false">Đúng / Sai</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-bold tracking-widest text-neutral-400 mb-1">Nội dung câu hỏi</label>
                          <input
                            type="text"
                            value={newQText}
                            onChange={(e) => setNewQText(e.target.value)}
                            placeholder="Nhập câu hỏi kiểm tra bài giảng"
                            className="w-full bg-neutral-950 px-2 py-1.5 border border-white/10 rounded-sm text-white placeholder-neutral-750 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          />
                        </div>

                        {newQType === 'multiple_choice' && (
                          <div>
                            <label className="block text-[10px] uppercase font-bold tracking-widest text-neutral-400 mb-1">4 phương án tuyển sinh (ngăn cách bởi phẩy)</label>
                            <input
                              type="text"
                              value={newQOptions.join(", ")}
                              onChange={(e) => setNewQOptions(e.target.value.split(",").map(x => x.trim()))}
                              placeholder="Phương án A, Phương án B, Phương án C, Phương án D"
                              className="w-full bg-neutral-950 px-2 py-1.5 border border-white/10 rounded-sm text-white placeholder-neutral-750 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            />
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] uppercase font-bold tracking-widest text-neutral-400 mb-1">Đáp án đúng chính xác</label>
                            <input
                              type="text"
                              value={newQCorrect}
                              onChange={(e) => setNewQCorrect(e.target.value)}
                              placeholder={newQType === 'true_false' ? "Đúng" : "Text phương án đúng"}
                              className="w-full bg-neutral-950 px-2 py-1 border border-white/10 rounded-sm text-white focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-bold tracking-widest text-neutral-400 mb-1">Gợi ý định vị kiến thức</label>
                            <input
                              type="text"
                              value={newQHint}
                              onChange={(e) => setNewQHint(e.target.value)}
                              placeholder="Gợi ý khi làm sai..."
                              className="w-full bg-neutral-950 px-2 py-1 border border-white/10 rounded-sm text-white focus:outline-none"
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleAddQuestionManually}
                          className="w-full py-2 mt-2 bg-neutral-800 hover:bg-neutral-700 text-white border border-white/10 font-bold uppercase tracking-widest text-xs rounded-sm cursor-pointer transition"
                        >
                          Lưu mốc câu hỏi mới
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* List of generated timeline nodes */}
                  <div className="bg-neutral-900 border border-white/10 rounded-sm p-5 text-left">
                    <h3 className="font-extrabold uppercase tracking-wider text-white text-xs md:text-sm mb-4 flex items-center gap-1.5">
                      <BookOpen className="w-5 h-5 text-indigo-400" />
                      Danh sách mốc điểm kiểm tra tương tác ({selectedVideo.questions.length})
                    </h3>
                    
                    {selectedVideo.questions.length === 0 ? (
                      <div className="text-center py-6 text-neutral-500 text-xs">
                        Chưa có câu hỏi dừng tương tác nào. Sử dụng trợ lý AI ở góc trái hoặc Tự chèn thủ công để thử nghiệm!
                      </div>
                    ) : (
                      <div className="divide-y divide-white/5 max-h-60 overflow-y-auto pr-2">
                        {selectedVideo.questions.map((q) => (
                          <div key={q.id} className="py-2.5 flex items-center justify-between text-xs gap-3">
                            <div className="flex items-center gap-3">
                              <span className="min-w-[70px] bg-neutral-950 text-indigo-400 border border-white/10 px-2 py-0.5 rounded-sm text-[10px] font-mono text-center font-bold">
                                ⏱️ {q.timestamp} Giây
                              </span>
                              <div>
                                <p className="font-bold text-white line-clamp-1">{q.question}</p>
                                <span className="text-[10px] text-neutral-400">
                                  Loại: {q.type === "true_false" ? "Đúng / Sai" : "Trác nghiệm lý thuyết"} | Đáp án: <strong className="text-indigo-300 font-mono">{q.correctAnswer}</strong>
                                </span>
                              </div>
                            </div>

                            <button
                              onClick={() => handleDeleteQuestion(q.id)}
                              className="p-1.5 cursor-pointer text-rose-400 hover:bg-rose-500/10 rounded-sm transition"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="bg-neutral-900/40 border border-white/10 rounded-sm py-16 px-6 text-center shadow-xs">
                  <Video className="w-16 h-16 text-neutral-600 mx-auto mb-4" />
                  <h3 className="text-base uppercase tracking-wider font-extrabold text-white">Chưa chọn bài học video</h3>
                  <p className="text-xs text-neutral-400 max-w-sm mx-auto mt-2 leading-relaxed">
                    Vui lòng chọn một video có sẵn ở cột menu bên trái, hoặc nhấn nút <strong className="text-indigo-400 uppercase font-mono">"Tạo Video Mới"</strong> trên thanh công cụ để bắt đầu thiết kế.
                  </p>
                </div>
              )}

            </div>

          </div>
        )}


      </div>
    </div>
  );
}
