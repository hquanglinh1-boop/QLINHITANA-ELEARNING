import React, { useState, useRef, useEffect } from "react";
import { 
  Play, RotateCw, Trophy, Plus, Sparkles, CheckCircle2, XCircle, 
  HelpCircle, Compass, ArrowLeft, Trash2, Volume2, Clock, ChevronRight, Award
} from "lucide-react";
import { GameConfig, GameQuestion } from "../types";

// Synthesis helper for game events
const playSound = (type: 'spin' | 'correct' | 'wrong' | 'tick') => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    if (type === 'tick') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.05);
    } else if (type === 'spin') {
      // Sweeping frequency effect
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(150, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.5);
    } else if (type === 'correct') {
      // Arpeggio C major
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.08);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + idx * 0.08);
        osc.stop(audioCtx.currentTime + idx * 0.08 + 0.25);
      });
    } else if (type === 'wrong') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, audioCtx.currentTime);
      osc.frequency.linearRampToValueAtTime(110, audioCtx.currentTime + 0.35);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.35);
    }
  } catch (e) {}
};

interface GameMakerProps {
  onBack: () => void;
  games: GameConfig[];
  setGames: React.Dispatch<React.SetStateAction<GameConfig[]>>;
}

export default function GameMaker({ onBack, games, setGames }: GameMakerProps) {
  const [selectedGame, setSelectedGame] = useState<GameConfig | null>(games[0] || null);
  const [isCreating, setIsCreating] = useState(false);
  const [customError, setCustomError] = useState<string | null>(null);
  
  // Custom Game Forms inputs
  const [newGameTitle, setNewGameTitle] = useState("");
  const [newGameDesc, setNewGameDesc] = useState("");
  const [newGameType, setNewGameType] = useState<'spin_wheel' | 'gameshow'>('spin_wheel');

  // Manual Question Forms inputs
  const [newQText, setNewQText] = useState("");
  const [newQOptions, setNewQOptions] = useState<string[]>(["P.Án A", "P.Án B", "P.Án C", "P.Án D"]);
  const [newQCorrect, setNewQCorrect] = useState("");
  const [newQPoints, setNewQPoints] = useState(20);
  const [newQCategory, setNewQCategory] = useState("Văn học");

  // AI Generation States
  const [aiLoading, setAiLoading] = useState(false);
  const [aiTheme, setAiTheme] = useState("");
  const [aiDifficulty, setAiDifficulty] = useState("Phổ thông");
  const [aiError, setAiError] = useState("");

  // Gameplay Session Variables
  const [gameplayActive, setGameplayActive] = useState(false);
  const [score, setScore] = useState(0);
  const [currentQuestionsList, setCurrentQuestionsList] = useState<GameQuestion[]>([]);
  
  // Game mode 1: Spin Wheel variables
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedSlice, setSelectedSlice] = useState<number | null>(null);
  const [activeWheelQuestion, setActiveWheelQuestion] = useState<GameQuestion | null>(null);
  const [wheelFeedback, setWheelFeedback] = useState<{ correct: boolean, text: string } | null>(null);

  // Game mode 2: Gameshow progressive indices
  const [quizIndex, setQuizIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(15);
  const [gameshowFeedback, setGameshowFeedback] = useState<{ selected: string, isCorrect: boolean } | null>(null);

  // Standard React countdown ref for gameshow
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startNewGameSession = (gameType: 'spin_wheel' | 'gameshow') => {
    if (!selectedGame || selectedGame.questions.length === 0) {
      setCustomError("⚠️ Đấu trường chưa có câu đố tương tác nào. Vui lòng thêm câu hỏi trước khi thi đấu!");
      return;
    }
    
    setGameplayActive(true);
    setScore(0);
    setCurrentQuestionsList(selectedGame.questions);
    setActiveWheelQuestion(null);
    setWheelFeedback(null);
    setSelectedSlice(null);
    setQuizIndex(0);
    setGameshowFeedback(null);
    
    if (gameType === 'gameshow') {
      setTimeRemaining(15);
      resetGameshowTimer();
    }
    playSound('correct');
  };


  // Clock counter loop
  const resetGameshowTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeRemaining(15);

    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleAnswerSelect(""); // automatic timeout failure
          return 0;
        }
        playSound('tick');
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Handle choice selection in standard Gameshow
  const handleAnswerSelect = (option: string) => {
    if (timerRef.current) clearInterval(timerRef.current);
    const question = currentQuestionsList[quizIndex];
    if (!question) return;

    const isCorrect = option === question.correctAnswer;
    setGameshowFeedback({ selected: option, isCorrect });

    if (isCorrect) {
      setScore(prev => prev + question.points);
      playSound('correct');
    } else {
      playSound('wrong');
    }
  };

  const handleNextGameshowQuestion = () => {
    if (quizIndex + 1 < currentQuestionsList.length) {
      setQuizIndex(prev => prev + 1);
      setGameshowFeedback(null);
      resetGameshowTimer();
    } else {
      // Completed gameshow entirely
      setGameplayActive(false);
      setCustomError(`🎉 Xin chúc mừng! Bạn đã xuất sắc chinh phục Đấu trường với tổng số điểm: ${score} điểm!`);
    }
  };


  // ----------------- SPIN WHEEL LOGIC -----------------
  const handleSpinWheel = () => {
    if (isSpinning || currentQuestionsList.length === 0) return;
    
    setIsSpinning(true);
    setActiveWheelQuestion(null);
    setWheelFeedback(null);
    
    // Play ascending pitch beep sequence
    playSound('spin');

    // Spin multiple full loops + random offset degree
    const loops = 4 + Math.floor(Math.random() * 3);
    const count = currentQuestionsList.length;
    const itemAngle = 360 / count;
    
    // Pick random index
    const pickedIndex = Math.floor(Math.random() * count);
    
    // Angle representing chosen element
    const finalAngle = (loops * 360) + (360 - (pickedIndex * itemAngle) - (itemAngle / 2));
    
    setRotation(finalAngle);

    setTimeout(() => {
      setIsSpinning(false);
      setSelectedSlice(pickedIndex);
      setActiveWheelQuestion(currentQuestionsList[pickedIndex]);
      playSound('correct');
    }, 2800); // Animation duration match
  };

  const handleWheelAnswer = (ans: string) => {
    if (!activeWheelQuestion) return;
    const correct = ans === activeWheelQuestion.correctAnswer;
    
    if (correct) {
      setScore(prev => prev + activeWheelQuestion.points);
      setWheelFeedback({ correct: true, text: `Chính xác! Điểm cộng: +${activeWheelQuestion.points}đ.` });
      playSound('correct');
    } else {
      setWheelFeedback({ correct: false, text: `Thách thức chưa đạt! Đáp án của bạn là sai.` });
      playSound('wrong');
    }
  };

  // ----------------- AI GENERATOR SYSTEM -----------------
  const callAiGameGeneration = async () => {
    setAiLoading(true);
    setAiError("");
    try {
      const response = await fetch("/api/gemini/generate-game", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          theme: aiTheme || (selectedGame?.title || "Nhẩm Toán thông minh"),
          count: 5,
          difficulty: aiDifficulty
        })
      });

      const result = await response.json();
      if (result.success && Array.isArray(result.trivia)) {
        const parsed: GameQuestion[] = result.trivia.map((t: any, idx: number) => ({
          id: `ai-gq-${Date.now()}-${idx}`,
          question: t.question,
          options: t.options,
          correctAnswer: t.correctAnswer,
          points: Number(t.points) || 20,
          category: t.category || "General"
        }));

        if (selectedGame) {
          const updated = {
            ...selectedGame,
            questions: [...selectedGame.questions, ...parsed]
          };
          setSelectedGame(updated);
          setGames(prev => prev.map(g => g.id === selectedGame.id ? updated : g));
          playSound('correct');
        }
      } else {
        setAiError(result.error || "Không thể khởi tạo từ AI.");
      }
    } catch (e: any) {
      setAiError("Máy chủ không phản hồi hoặc key chưa hợp lệ.");
    } finally {
      setAiLoading(false);
    }
  };

  // ----------------- MANUAL CREATOR ACTIONS -----------------
  const createNewGameProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGameTitle.trim()) return;

    const newGame: GameConfig = {
      id: "game-" + Date.now(),
      title: newGameTitle,
      description: newGameDesc || "Hoạt động khởi động vui nhộn.",
      type: newGameType,
      questions: []
    };

    setGames(prev => [...prev, newGame]);
    setSelectedGame(newGame);
    setIsCreating(false);
    setNewGameTitle("");
    setNewGameDesc("");
    playSound('correct');
  };

  const addManualQuestion = () => {
    if (!selectedGame || !newQText.trim()) return;

    const answer = newQCorrect || newQOptions[0];
    const item: GameQuestion = {
      id: "gq-" + Date.now(),
      question: newQText,
      options: [...newQOptions],
      correctAnswer: answer,
      points: Number(newQPoints),
      category: newQCategory
    };

    const updated = {
      ...selectedGame,
      questions: [...selectedGame.questions, item]
    };

    setSelectedGame(updated);
    setGames(prev => prev.map(g => g.id === selectedGame.id ? updated : g));
    
    // Clear form
    setNewQText("");
    playSound('correct');
  };

  const deleteQuestionAt = (id: string) => {
    if (!selectedGame) return;
    const filtered = selectedGame.questions.filter(q => q.id !== id);
    const updated = { ...selectedGame, questions: filtered };
    setSelectedGame(updated);
    setGames(prev => prev.map(g => g.id === selectedGame.id ? updated : g));
    playSound('wrong');
  };

  return (
    <div className="w-full bg-neutral-950 text-white min-h-screen pb-12 font-sans relative" id="interactive-games-module">
      {/* Absolute high-contrast custom alarm modal dialogue */}
      {customError && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fade-in" id="gamemaker-error-overlay">
          <div className="bg-neutral-900 border-2 border-white p-6 max-w-md w-full rounded-sm text-left relative shadow-2xl">
            <h4 className="text-sm font-black font-mono uppercase tracking-widest text-amber-400 mb-2">HỆ THỐNG GPRO THÔNG BÁO</h4>
            <p className="text-xs text-neutral-200 leading-relaxed font-mono">{customError}</p>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setCustomError(null)}
                className="px-4 py-2 bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 cursor-pointer rounded-sm"
              >
                Đồng ý & Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Navigation row Header */}
      <div className="bg-neutral-950 border-b border-white/10 px-6 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack}
              className="p-2 cursor-pointer hover:bg-neutral-900 border border-white/5 hover:border-white/20 rounded-sm text-neutral-400 hover:text-white transition"
              id="back-to-home-btn"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="text-left">
              <span className="text-[10px] font-bold font-mono px-2.5 py-1 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-sm uppercase tracking-wider">Học phần Gamification</span>
              <h1 className="text-lg font-black uppercase tracking-tight text-white mt-1">THIẾT KẾ TRÒ CHƠI ÔN TẬP TƯƠNG TÁC</h1>
            </div>
          </div>

          {!gameplayActive && (
            <button
              onClick={() => {
                setIsCreating(true);
                setSelectedGame(null);
              }}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-rose-600 hover:bg-rose-550 border border-white/10 text-white rounded-sm font-bold uppercase tracking-wider cursor-pointer text-xs select-none transition"
              id="create-game-btn"
            >
              <Plus className="w-4 h-4" />
              <span>Tạo Trò Chơi Mới</span>
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-6">
        
        {/* State A: Creator Form */}
        {isCreating && (
          <div className="bg-neutral-900 border border-white/10 rounded-sm max-w-xl mx-auto overflow-hidden animate-fade-in" id="project-game-creation">
            <div className="bg-neutral-950 border-b border-white/10 p-6 text-left">
              <h2 className="text-base font-extrabold uppercase tracking-wider text-white">Khởi tạo Hoạt động Trò chơi mới</h2>
              <p className="text-xs text-neutral-400 mt-1">Tạo gameshow giáo dục hoặc vòng quay diệu kỳ cho lớp học</p>
            </div>
            
            <form onSubmit={createNewGameProject} className="p-6 space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase tracking-wider">Tên trò chơi ôn tập *</label>
                <input
                  type="text"
                  required

                  value={newGameTitle}
                  onChange={(e) => setNewGameTitle(e.target.value)}
                  placeholder="Ví dụ: Đấu trường toán học 6"
                  className="w-full px-3 py-2 bg-neutral-950 border border-white/10 text-white rounded-sm focus:outline-none focus:border-rose-500 font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase tracking-wider">Sơ lược nội dung / Thể lệ</label>
                <textarea
                  value={newGameDesc}
                  onChange={(e) => setNewGameDesc(e.target.value)}
                  placeholder="Mô tả ngắn gọn để các em học sinh nắm rõ trước khi chơi."
                  className="w-full px-3 py-2 bg-neutral-950 border border-white/10 text-white rounded-sm focus:outline-none focus:border-rose-500 h-16 resize-none font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase tracking-wider">Kiểu mô hình thể loại trò chơi</label>
                <div className="grid grid-cols-2 gap-3">
                  <div 
                    onClick={() => setNewGameType('spin_wheel')}
                    className={`p-3 rounded-sm border-2 text-center cursor-pointer transition select-none ${
                      newGameType === 'spin_wheel' ? "border-rose-500 bg-rose-500/10 text-rose-400" : "border-white/15 bg-neutral-950 text-neutral-400 hover:text-white hover:bg-neutral-905"
                    }`}
                  >
                    <Compass className="w-5 h-5 text-rose-500 mx-auto" />
                    <span className="text-xs font-bold block mt-1">Vòng quay diệu kỳ</span>
                  </div>

                  <div 
                    onClick={() => setNewGameType('gameshow')}
                    className={`p-3 rounded-sm border-2 text-center cursor-pointer transition select-none ${
                      newGameType === 'gameshow' ? "border-rose-500 bg-rose-500/10 text-rose-400" : "border-white/15 bg-neutral-950 text-neutral-400 hover:text-white hover:bg-neutral-905"
                    }`}
                  >
                    <Trophy className="w-5 h-5 text-rose-500 mx-auto" />
                    <span className="text-xs font-bold block mt-1">Đại lộ Gameshow</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2.5 border border-white/10 rounded-sm text-neutral-400 hover:text-white hover:bg-neutral-850 cursor-pointer uppercase tracking-wider font-mono font-bold"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-rose-600 hover:bg-rose-550 text-white rounded-sm font-bold uppercase tracking-wider cursor-pointer"
                >
                  Xác nhận Tạo Dự án
                </button>
              </div>
            </form>
          </div>
        )}

        {/* State B: Active Gameplay Session (Render Screen) */}
        {!isCreating && gameplayActive && selectedGame && (
          <div className="bg-neutral-900 border border-white/10 rounded-sm p-6 shadow-xl text-white max-w-4xl mx-auto animate-fade-in text-left" id="gameplay-session-stage">
            
            {/* Session Top header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="text-left">
                <span className="text-[10px] text-rose-400 font-bold uppercase tracking-widest font-mono">{selectedGame.type === "spin_wheel" ? "VÒNG QUAY DIỆU KỲ" : "ĐẠI LỘ GAMESHOW"} ĐẤU TRƯỜNG</span>
                <h2 className="text-base md:text-lg font-black uppercase text-white mt-1">{selectedGame.title}</h2>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-rose-500/10 border border-rose-500/30 px-3 py-1.5 rounded-sm flex items-center gap-2">
                  <Trophy className="w-4.5 h-4.5 text-yellow-400" />
                  <span className="text-xs font-bold font-mono tracking-wider">ĐIỂM: {score}đ</span>
                </div>

                <button
                  onClick={() => setGameplayActive(false)}
                  className="px-3 py-1.5 bg-neutral-950 hover:bg-neutral-800 border border-white/5 text-[10px] font-bold font-mono tracking-wider rounded-sm cursor-pointer uppercase"
                >
                  Thoát Game
                </button>
              </div>
            </div>


            {/* 1. MODEL VARIANT: SPIN WHEEL */}
            {selectedGame.type === "spin_wheel" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                {/* Physical CSS-rotated spinning wheel */}
                <div className="md:col-span-6 flex flex-col items-center justify-center">
                  <div className="relative w-64 h-64 md:w-80 md:h-80">
                    
                    {/* Upper Pointer Needle */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-4 w-6 h-8 bg-amber-400 cut-triangle z-30 drop-shadow-md flex items-center justify-center rounded-b">
                      🔻
                    </div>

                    {/* Circular Wheel structure with dynamic CSS rotation */}
                    <div 
                      className="w-full h-full rounded-full border-8 border-neutral-800 shadow-2xl relative overflow-hidden transition-transform duration-[2800ms] cubic-bezier(0.1, 0.8, 0.2, 1)"
                      style={{ 
                        transform: `rotate(${rotation}deg)`,
                        background: "conic-gradient(from 0deg, #ef4444 0% 16.6%, #f97316 16.6% 33.3%, #eab308 33.3% 50%, #22c55e 50% 66.6%, #3b82f6 66.6% 83.3%, #a855f7 83.3% 100%)" 
                      }}
                      id="visual-spin-wheel"
                    >
                      {/* Interactive Pin center */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-neutral-900 border-4 border-white flex items-center justify-center z-20">
                        <Compass className="w-6 h-6 text-yellow-400 rotate-45" />
                      </div>

                      {/* Slice labels */}
                      {currentQuestionsList.map((q, i) => {
                        const angle = (360 / currentQuestionsList.length) * i;
                        return (
                          <div 
                            key={q.id}
                            className="absolute top-0 left-0 w-full h-full flex items-center justify-center origin-center select-none"
                            style={{ transform: `rotate(${angle + (180 / currentQuestionsList.length)}deg)` }}
                          >
                            <span 
                              className="text-[10px] md:text-xs font-black text-white tracking-widest pl-20 uppercase whitespace-nowrap opacity-90 drop-shadow font-mono" 
                              style={{ transform: "rotate(-90deg)" }}
                            >
                              {q.category || `${q.points}đ`}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    onClick={handleSpinWheel}
                    disabled={isSpinning}
                    className="mt-6 px-8 py-3 bg-rose-600 hover:bg-rose-550 text-white rounded-sm font-extrabold tracking-widest text-xs uppercase border border-white/10 transition-all cursor-pointer disabled:opacity-50 select-none"
                  >
                    <RotateCw className={`w-3.5 h-3.5 inline mr-2 ${isSpinning ? 'animate-spin' : ''}`} />
                    <span>{isSpinning ? "ĐANG QUAY..." : "QUAY NGAY CHỦ ĐỀ!"}</span>
                  </button>
                </div>

                {/* Drawn active selected Question block */}
                <div className="md:col-span-6 bg-neutral-950 p-6 rounded-sm border border-white/10 self-stretch flex flex-col justify-center text-left">
                  
                  {activeWheelQuestion ? (
                    <div className="space-y-4 animate-fade-in">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 font-mono uppercase tracking-wider">
                        <Award className="w-4 h-4 text-amber-400" /> THI ĐẤU: CHỦ ĐỀ "{activeWheelQuestion.category || "Họ bài học"}" (+{activeWheelQuestion.points}đ)
                      </div>
                      
                      <h4 className="font-extrabold text-sm md:text-base leading-relaxed text-white">
                        {activeWheelQuestion.question}
                      </h4>

                      <div className="grid grid-cols-1 gap-2.5">
                        {activeWheelQuestion.options.map((option, idx) => {
                          return (
                            <button
                              key={idx}
                              onClick={() => !wheelFeedback && handleWheelAnswer(option)}
                              className="w-full text-left p-3.5 bg-neutral-900 border border-white/5 hover:border-indigo-500/50 hover:bg-neutral-850 rounded-sm text-xs sm:text-sm text-neutral-350 transition cursor-pointer select-none font-sans"
                              disabled={!!wheelFeedback}
                            >
                              <span className="font-bold mr-1.5 font-mono">0{idx+1}.</span> {option}
                            </button>
                          );
                        })}
                      </div>

                      {wheelFeedback && (
                        <div className="p-4 border border-white/10 rounded-sm text-xs space-y-2 bg-neutral-900 leading-relaxed text-left">
                          <p className={`font-extrabold uppercase font-mono tracking-wider ${wheelFeedback.correct ? "text-emerald-400" : "text-rose-400"}`}>
                            {wheelFeedback.text}
                          </p>
                          <p className="text-neutral-400">
                            Đáp án chính xác là: <strong className="text-white font-bold">{activeWheelQuestion.correctAnswer}</strong>
                          </p>
                          <button
                            onClick={handleSpinWheel}
                            className="mt-2 w-full py-2 bg-neutral-950 border border-white/10 uppercase tracking-widest font-mono text-[10px] font-black hover:bg-neutral-800 text-white rounded-sm cursor-pointer select-none"
                          >
                            Quay tiếp lượt mới
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center text-neutral-500 py-12 flex flex-col items-center space-y-3">
                      <Compass className="w-12 h-12 stroke-1 text-neutral-700 animate-pulse" />
                      <p className="text-xs font-mono uppercase tracking-wider text-neutral-500 text-center">Chưa bốc câu đố. Hãy nổ súng quay để bắt đầu!</p>
                    </div>
                  )}

                </div>


              </div>
            )}

            {/* 2. MODEL VARIANT: GAMESHOW CHALLENGE */}
            {selectedGame.type === "gameshow" && (
              <div className="space-y-6 text-left">
                
                {/* Visual progressive timeline map of steps */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-950 p-4 rounded-sm border border-white/5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-neutral-400 font-bold uppercase tracking-wider">LỘ TRÌNH CHINH PHỤC</span>
                    <div className="flex gap-1.5 flex-wrap">
                      {currentQuestionsList.map((q, idx) => {
                        const isActive = idx === quizIndex;
                        const isDone = idx < quizIndex;
                        return (
                          <div 
                            key={idx}
                            className={`w-7 h-7 rounded-sm flex items-center justify-center font-mono text-xs font-black select-none ${
                              isActive ? "bg-rose-600 text-white" : isDone ? "bg-emerald-600 text-white" : "bg-neutral-900 border border-white/5 text-neutral-500"
                            }`}
                          >
                            {idx + 1}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-rose-400 bg-rose-500/10 px-3 py-1.5 rounded-sm border border-rose-500/25 text-xs font-bold font-mono tracking-wider self-start sm:self-center">
                    <Clock className="w-3.5 h-3.5" />
                    <span>CÒN LẠI: {timeRemaining}S</span>
                  </div>
                </div>

                {/* Large question banner */}
                <div className="bg-neutral-950 border border-white/10 rounded-sm p-6 relative overflow-hidden">
                  <span className="text-[9px] bg-rose-950/30 text-rose-300 font-mono font-bold px-2 py-1 rounded-sm border border-rose-500/20 uppercase tracking-widest">
                    CÂU ĐỐ SỐ {quizIndex + 1} | +{currentQuestionsList[quizIndex]?.points}Đ
                  </span>
                  
                  <h3 className="text-base md:text-lg font-extrabold text-white leading-relaxed mt-4">
                    {currentQuestionsList[quizIndex]?.question}
                  </h3>
                </div>

                {/* 4 Choices Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
                  {currentQuestionsList[quizIndex]?.options.map((option, idx) => {
                    const isSelected = gameshowFeedback?.selected === option;
                    const isCorrectAnswer = option === currentQuestionsList[quizIndex].correctAnswer;
                    
                    let btnStyle = "bg-neutral-950 hover:bg-neutral-900 border-white/10 text-neutral-300";
                    if (gameshowFeedback) {
                      if (isCorrectAnswer) {
                        btnStyle = "bg-emerald-950/85 border-emerald-500 text-emerald-400 font-extrabold";
                      } else if (isSelected && !isCorrectAnswer) {
                        btnStyle = "bg-rose-950/85 border-rose-500 text-rose-400";
                      } else {
                        btnStyle = "bg-neutral-950 opacity-30 border-white/5 text-neutral-500";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => !gameshowFeedback && handleAnswerSelect(option)}
                        className={`w-full text-left p-4 border rounded-sm transition flex items-center justify-between text-xs sm:text-sm select-none cursor-pointer ${btnStyle}`}
                        disabled={!!gameshowFeedback}
                      >
                        <span><strong className="font-mono mr-1.5">0{idx+1}.</strong> {option}</span>
                        {gameshowFeedback && isCorrectAnswer && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                        {gameshowFeedback && isSelected && !isCorrectAnswer && <XCircle className="w-5 h-5 text-rose-400" />}
                      </button>
                    );
                  })}
                </div>

                {/* Next button overlay feedback */}
                {gameshowFeedback && (
                  <div className="mt-4 p-4 rounded-sm bg-neutral-950 border border-white/10 animate-slide-up flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      {gameshowFeedback.isCorrect ? (
                        <p className="text-emerald-400 font-extrabold text-xs uppercase tracking-wider font-mono">💡 ĐÁU TRƯỜNG CHÍNH XÁC HOÀN HẢO!</p>
                      ) : (
                        <p className="text-rose-400 font-extrabold text-xs uppercase tracking-wider font-mono">💡 THỬ THÁCH CHƯA ĐẠT KẾT QUẢ!</p>
                      )}
                      <p className="text-xs text-neutral-400 mt-1">Đáp án đúng: <strong className="text-white font-bold">{currentQuestionsList[quizIndex].correctAnswer}</strong></p>
                    </div>


                    <button
                      onClick={handleNextGameshowQuestion}
                      className="px-5 py-2.5 bg-rose-600 hover:bg-rose-550 border border-white/10 text-white font-extrabold rounded-sm uppercase tracking-wider text-xs cursor-pointer flex items-center gap-1 select-none font-mono"
                    >
                      <span>{quizIndex + 1 === currentQuestionsList.length ? "Hoàn tất cuộc thi" : "Cá nhân hóa câu tiếp theo"}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

              </div>
            )}

          </div>
        )}

        {/* State C: Off-game standard dashboard */}
        {!isCreating && !gameplayActive && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Sidebar list of custom games */}
            <div className="lg:col-span-4 bg-neutral-900 border border-white/10 rounded-sm p-4 space-y-4">
              <div className="text-left">
                <h3 className="font-extrabold text-white text-xs md:text-sm uppercase font-mono tracking-widest">Hoạt động lớp học</h3>
                <p className="text-[11px] text-neutral-400 mt-1">Bắt đầu hoặc bổ sung nội dung câu hỏi ôn tập bám sát bài giảng.</p>
              </div>

              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {games.map((g) => (
                  <div
                    key={g.id}
                    onClick={() => {
                      setSelectedGame(g);
                      setGameplayActive(false);
                    }}
                    className={`p-3.5 rounded-sm border border-dashed transition cursor-pointer text-left ${
                      selectedGame?.id === g.id
                        ? "border-rose-500 bg-rose-500/5"
                        : "border-white/10 bg-neutral-950 hover:bg-neutral-850/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Compass className="w-4 h-4 text-rose-500 flex-shrink-0" />
                        <h4 className="font-extrabold text-xs text-white uppercase tracking-tight line-clamp-1 font-mono">{g.title}</h4>
                      </div>
                      <span className="text-[9px] bg-rose-500/10 border border-rose-500/30 text-rose-400 font-extrabold px-1.5 py-0.5 rounded-sm uppercase font-mono">
                        {g.type === "spin_wheel" ? "Vòng quay" : "Gameshow"}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-400 mt-2 line-clamp-2 leading-relaxed">{g.description}</p>
                    
                    <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/5 text-[10px] font-bold font-mono">
                      <span className="text-neutral-400 flex items-center gap-1">
                        <HelpCircle className="w-3.5 h-3.5 text-rose-500" />
                        {g.questions.length} câu bốc
                      </span>

                      <span className="text-rose-400 flex items-center gap-0.5 uppercase tracking-wider text-[9px]">
                        Cài đặt <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Game Question Workspace / Creator panel */}
            <div className="lg:col-span-8 space-y-6">
              
              {selectedGame ? (
                <>
                  {/* Selected game intro section */}
                  <div className="bg-neutral-900 border border-white/10 rounded-sm p-6 text-left grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    
                    <div className="md:col-span-8 space-y-2">
                      <span className="text-[10px] bg-rose-550/10 border border-rose-500/25 text-rose-400 font-mono font-bold px-2.5 py-1 rounded-sm uppercase tracking-wider">
                        {selectedGame.type === "spin_wheel" ? "HỌC LIỆU: VÒNG QUAY DIỆU KÌ" : "XÁC THỰC: ĐẠI LỘ GAMESHOW"}
                      </span>
                      <h2 className="text-base md:text-lg font-black uppercase text-white tracking-tight font-mono">{selectedGame.title}</h2>
                      <p className="text-xs text-neutral-400 leading-relaxed">{selectedGame.description}</p>
                    </div>

                    <div className="md:col-span-4 justify-self-start md:justify-self-end">
                      <button
                        onClick={() => startNewGameSession(selectedGame.type)}
                        className="px-6 py-3 bg-rose-600 hover:bg-rose-550 border border-white/10 text-white rounded-sm font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition select-none tracking-widest"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>VÀO THI ĐẤU NGAY</span>
                      </button>
                    </div>

                  </div>

                  {/* Split Creator workspace: AI Question set + Manual Form addition */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    
                    {/* Block AI Assistant for Games */}
                    <div className="bg-neutral-900 border border-white/10 rounded-sm p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <Sparkles className="w-4.5 h-4.5 text-indigo-400 animate-pulse" />
                          <h3 className="font-extrabold text-white text-xs uppercase font-mono tracking-wider">AI Thiết Kế Kho Câu Hỏi</h3>
                        </div>
                        <span className="text-[9px] bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-black px-1.5 py-0.5 rounded-sm uppercase font-mono tracking-wider">GPRO AI</span>
                      </div>

                      <p className="text-xs text-neutral-400 leading-relaxed">
                        Chỉ cần nhập chủ đề cuộc thi (ví dụ: "Toán lớp 5 nhẩm nhanh", "Sách Giáo Khoa Lịch Sử", "An toàn giao thông"), AI sẽ bổ sung 5 câu đố sinh động có xếp hạng điểm thưởng chuẩn chỉ.
                      </p>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Chủ đề mong muốn</label>
                          <input
                            type="text"
                            value={aiTheme}
                            onChange={(e) => setAiTheme(e.target.value)}
                            placeholder="Ví dụ: Khoa học vũ trụ lý thú"
                            className="w-full px-3 py-2 bg-neutral-950 border border-white/10 text-white rounded-sm text-xs focus:outline-none focus:border-rose-500 font-sans"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Cấp độ khó của trivia</label>
                          <select
                            value={aiDifficulty}
                            onChange={(e) => setAiDifficulty(e.target.value)}
                            className="w-full px-3 py-2 bg-neutral-950 border border-white/10 text-white rounded-sm text-xs focus:outline-none focus:border-rose-500 font-sans"
                          >
                            <option value="Dễ thương, nhi đồng" className="bg-neutral-950 text-white">Dễ thương, nhi đồng (Mầm non - Tiểu học)</option>
                            <option value="Phổ thông trung học" className="bg-neutral-950 text-white">Phổ thông khoa học (Trung học)</option>
                            <option value="Thử thách siêu trí tuệ" className="bg-neutral-950 text-white">Thách thức trí óc (Nâng cao)</option>
                          </select>
                        </div>

                        {aiError && (
                          <div className="p-2.5 bg-rose-950/20 text-rose-400 border border-rose-500/20 rounded-sm text-xs leading-relaxed font-mono">
                            ⚠️ {aiError}
                          </div>
                        )}

                        <button
                          onClick={callAiGameGeneration}
                          disabled={aiLoading}
                          className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-indigo-600 hover:bg-indigo-550 border border-white/10 text-white rounded-sm text-xs font-bold uppercase tracking-wider transition disabled:opacity-50 select-none cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{aiLoading ? "Đang soạn nội dung trò chơi..." : "Nhờ AI soạn 5 câu đố"}</span>
                        </button>
                      </div>
                    </div>

                    {/* Block Manual Addition Column */}
                    <div className="bg-neutral-900 border border-white/10 rounded-sm p-5 space-y-4">
                      <div className="flex items-center gap-1.5 text-left">
                        <Plus className="w-4 h-4 text-rose-500" />
                        <h3 className="font-extrabold text-white text-xs uppercase font-mono tracking-wider">Thêm câu hỏi trò chơi thủ công</h3>
                      </div>

                      <div className="space-y-3.5 text-xs text-left">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Nội dung câu đố vui *</label>
                          <input
                            type="text"
                            value={newQText}
                            onChange={(e) => setNewQText(e.target.value)}
                            placeholder="Ví dụ: Con gì có chân nhưng không biết đi?"
                            className="w-full px-3 py-2 bg-neutral-950 border border-white/10 text-white rounded-sm text-xs focus:outline-none focus:border-rose-500 font-sans"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Các lựa chọn trắc nghiệm (Phân chia bằng dấu phẩy)</label>
                          <input
                            type="text"
                            value={newQOptions.join(", ")}
                            onChange={(e) => setNewQOptions(e.target.value.split(",").map(x => x.trim()))}
                            placeholder="Đáp án A, Đáp án B, Đáp án C, Đáp án D"
                            className="w-full px-3 py-2 bg-neutral-950 border border-white/10 text-white rounded-sm text-xs focus:outline-none focus:border-rose-500 font-sans"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Đáp án đúng chính xác</label>
                            <input
                              type="text"
                              value={newQCorrect}
                              onChange={(e) => setNewQCorrect(e.target.value)}
                              placeholder="Trùng khớp hoàn toàn"
                              className="w-full px-3 py-2 bg-neutral-950 border border-white/10 text-white rounded-sm text-xs focus:outline-none focus:border-rose-500 font-sans"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1">Số điểm / Thể loại</label>
                            <input
                              type="number"
                              value={newQPoints}
                              onChange={(e) => setNewQPoints(Number(e.target.value))}
                              className="w-full px-3 py-2 bg-neutral-950 border border-white/10 text-white rounded-sm text-xs focus:outline-none focus:border-rose-500 font-sans"
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={addManualQuestion}
                          className="w-full py-2.5 bg-neutral-950 hover:bg-neutral-850 text-white border border-white/10 rounded-sm font-black font-mono uppercase text-xs tracking-wider cursor-pointer mt-2"
                        >
                          Lưu câu đố mới
                        </button>
                      </div>
                    </div>

                  </div>


                  {/* List of Game Questions currently mapped */}
                  <div className="bg-neutral-900 border border-white/10 rounded-sm p-5 text-left">
                    <h3 className="font-extrabold text-white text-xs uppercase font-mono tracking-widest mb-4 flex items-center gap-1.5">
                      <Compass className="w-4 h-4 text-rose-500" />
                      Kho câu hỏi đang liên kết ({selectedGame.questions.length} câu)
                    </h3>

                    {selectedGame.questions.length === 0 ? (
                      <div className="text-center py-8 text-neutral-500 text-xs font-mono">
                        Hệ thống trống rỗng. Hãy bổ sung nội dung câu đố bám sát bài học ở trên!
                      </div>
                    ) : (
                      <div className="divide-y divide-white/5 max-h-56 overflow-y-auto pr-1">
                        {selectedGame.questions.map((q) => (
                          <div key={q.id} className="py-2.5 flex items-center justify-between gap-4 text-xs font-sans">
                            <div className="text-left space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="bg-neutral-950 text-rose-400 border border-rose-500/10 px-2 py-0.5 rounded-sm text-[9px] font-bold font-mono uppercase">
                                  {q.points}đ
                                </span>
                                <span className="font-bold text-neutral-200">{q.question}</span>
                              </div>
                              <p className="text-[10px] text-neutral-400 font-mono">ĐÁP ÁN: <span className="text-neutral-200">{q.correctAnswer}</span> | PHÂN KHÚC: {q.category || "General"}</p>
                            </div>

                            <button
                              onClick={() => deleteQuestionAt(q.id)}
                              className="p-1.5 cursor-pointer text-rose-500 hover:bg-rose-500/10 rounded transition"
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
                <div className="bg-neutral-900 border border-white/10 rounded-sm py-16 px-6 text-center select-none">
                  <Compass className="w-12 h-12 text-neutral-700 mx-auto mb-4 animate-pulse" />
                  <h3 className="text-sm font-extrabold uppercase font-mono tracking-wider text-white">Chưa chọn Hoạt động học tập</h3>
                  <p className="text-xs text-neutral-400 mt-2 max-w-sm mx-auto leading-relaxed">
                    Vui lòng chọn một trò chơi từ danh mục bên trái hoặc bấm nút <strong className="text-white hover:underline">"Tạo Trò Chơi Mới"</strong> để bắt đầu thiết kế đấu trường!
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
