import React, { useState, useEffect } from "react";
import { 
  Gamepad2, CheckCircle, XCircle, Play, RotateCw, Sparkles, 
  HelpCircle, Volume2, ShieldCheck, ArrowRight, ArrowLeft, Mic, Image, Layout, HelpCircle as QIcon
} from "lucide-react";
import { PageElement } from "../types";
import { GAME_PRESETS, GamePreset } from "../gamePresets";

interface InteractiveGameWidgetProps {
  el: PageElement;
  viewMode: 'edit' | 'preview';
  isElSelected: boolean;
  onUpdateContent?: (newVal: string) => void;
}

// Synthesis helper for game events inside slides
const playLocalSound = (type: 'win' | 'correct' | 'wrong' | 'tick' | 'spin') => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    if (type === 'tick') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.setValueAtTime(880, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.05);
    } else if (type === 'spin') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(200, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(700, audioCtx.currentTime + 0.6);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.6);
    } else if (type === 'correct') {
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.1);
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.1 + 0.2);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + idx * 0.1);
        osc.stop(audioCtx.currentTime + idx * 0.1 + 0.2);
      });
    } else if (type === 'wrong') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(180, audioCtx.currentTime);
      osc.frequency.linearRampToValueAtTime(90, audioCtx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    } else if (type === 'win') {
      const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.08);
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.08 + 0.3);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + idx * 0.08);
        osc.stop(audioCtx.currentTime + idx * 0.08 + 0.3);
      });
    }
  } catch (e) {}
};

export default function InteractiveGameWidget({ el, viewMode, isElSelected, onUpdateContent }: InteractiveGameWidgetProps) {
  // Find preset matching el.content (e.g. g-millionaire, g-hangman, etc.)
  const preset = GAME_PRESETS.find(p => p.id === el.content) || GAME_PRESETS.find(p => p.id === "g-millionaire")!;

  // Local game score & state
  const [score, setScore] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // States for specific games:
  // 1. Millionaire
  const [millionaireSelected, setMillionaireSelected] = useState<string | null>(null);
  const [millionaireUsed50, setMillionaireUsed50] = useState(false);
  const [millionaireHiddenOptions, setMillionaireHiddenOptions] = useState<string[]>([]);
  const [millionaireIsCorrect, setMillionaireIsCorrect] = useState<boolean | null>(null);

  // 2. Hangman
  const [hangmanGuessed, setHangmanGuessed] = useState<string[]>([]);
  const hangmanWord = "GEMINI";
  const hangmanLetters = ["G", "E", "M", "I", "N", "A", "T", "O", "R", "K"];

  // 3. Escape Room
  const [escapeCode, setEscapeCode] = useState("");
  const escapeSuccessCode = "2000";

  // 4. Swipe Card (True/False)
  const [swiperVal, setSwiperVal] = useState<boolean | null>(null); // true = Đúng, false = Sai

  // 5. Sorting basket
  const [sortedBasket, setSortedBasket] = useState<string | null>(null);

  // 6. Spell Charm
  const [isSpelling, setIsSpelling] = useState(false);

  // 7. Memory pairs matching
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<number[]>([]);
  const mockCards = ["🍎", "⭐", "🍎", "⭐"]; // indexes: 0, 1, 2, 3

  // 8. Exhibitions
  const [exhibitIndex, setExhibitIndex] = useState(0);
  const exhibitList = [
    { url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=350", name: "Sản phẩm STEM: Cánh tay Thủy lực" },
    { url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=350", name: "Bản vẽ: Vũ trụ bao la của em" },
    { url: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=350", name: "Mô hình: Robot dọn rác tự động" }
  ];

  // 11. Math Arena
  const [mathSumAnswered, setMathSumAnswered] = useState<number | null>(null);

  // 12. Frog Life Cycle (Ordering sorting)
  const [frogOrder, setFrogOrder] = useState<string[]>(["Nòng nọc (2)", "Trứng ếch (1)", "Ếch con (3)"]);

  // Reset local interactive states when game content changes
  useEffect(() => {
    setScore(0);
    setIsDone(false);
    setFeedback(null);
    setMillionaireSelected(null);
    setMillionaireUsed50(false);
    setMillionaireHiddenOptions([]);
    setMillionaireIsCorrect(null);
    setHangmanGuessed([]);
    setEscapeCode("");
    setSwiperVal(null);
    setSortedBasket(null);
    setIsSpelling(false);
    setSelectedCards([]);
    setMatchedCards([]);
    setExhibitIndex(0);
    setMathSumAnswered(null);
    setFrogOrder(["Nòng nọc (2)", "Trứng ếch (1)", "Ếch con (3)"]);
  }, [el.content]);

  // Millionaire actions
  const handleMillionaireSelect = (option: string) => {
    if (millionaireSelected) return;
    setMillionaireSelected(option);
    const correct = option === "D. Cả A & C đều đúng";
    setMillionaireIsCorrect(correct);
    if (correct) {
      playLocalSound('correct');
      setScore(100);
      setFeedback("Chính xác! Đã tích trận thắng 15M VNĐ lịch sử!");
    } else {
      playLocalSound('wrong');
      setFeedback("Tiếc quá! Bạn đã dừng cuộc chơi với mốc điểm hiện tại.");
    }
  };

  const handleMillionaire5050 = () => {
    if (millionaireUsed50 || millionaireSelected) return;
    playLocalSound('tick');
    setMillionaireUsed50(true);
    // Hide B. 1010 and C. 1288
    setMillionaireHiddenOptions(["B. 1010", "D. Cả A & C đều đúng"]); // keep only A and the correct answer
  };

  // Hangman actions
  const handleHangmanGuess = (char: string) => {
    if (hangmanGuessed.includes(char) || isDone) return;
    setHangmanGuessed(prev => [...prev, char]);
    if (hangmanWord.includes(char)) {
      playLocalSound('correct');
      // check win
      const allLettersGuessed = hangmanWord.split("").every(letter => [...hangmanGuessed, char].includes(letter));
      if (allLettersGuessed) {
        setIsDone(true);
        playLocalSound('win');
        setScore(100);
        setFeedback("🎉 KHAI PHÓNG TỪ KHÓA THÀNH CÔNG: GEMINI!");
      }
    } else {
      playLocalSound('wrong');
    }
  };

  // Escape room passcode
  const handleEscapeKey = (digit: string) => {
    if (isDone) return;
    playLocalSound('tick');
    if (escapeCode.length < 4) {
      const nextCode = escapeCode + digit;
      setEscapeCode(nextCode);
      if (nextCode === escapeSuccessCode) {
        setIsDone(true);
        playLocalSound('win');
        setScore(100);
        setFeedback("KÍCH HOẠT THÀNH CÔNG! PHÒNG ĐÃ THOÁT. 🚪✨");
      } else if (nextCode.length === 4) {
        playLocalSound('wrong');
        setTimeout(() => setEscapeCode(""), 800);
      }
    }
  };

  // True/False Swipe
  const handleSwipe = (isTrue: boolean) => {
    playLocalSound('tick');
    setSwiperVal(isTrue);
    if (isTrue === true) {
      // Correct!
      setScore(100);
      playLocalSound('correct');
      setFeedback("TUYỆT VỜI! Ánh sáng truyền đi với tốc độ 300,000 km/s.");
    } else {
      playLocalSound('wrong');
      setFeedback("Sai mất rồi! Vận tốc ánh sáng nhanh gấp triệu lần âm thanh.");
    }
  };

  // Basket sorting
  const handleSortBasket = (basket: 'A' | 'B') => {
    setSortedBasket(basket);
    if (basket === 'A') {
      playLocalSound('correct');
      setScore(100);
      setFeedback("ĐÚNG! Dương xỉ sinh sản bằng bào tử ở mặt dưới lá.");
    } else {
      playLocalSound('wrong');
      setFeedback("Chưa chính xác! Thử suy nghĩ lại thuộc tính sinh học.");
    }
  };

  // Magic Spell Pronouncing simulation
  const handleTriggerSpell = () => {
    setIsSpelling(true);
    playLocalSound('spin');
    setTimeout(() => {
      setIsSpelling(false);
      setIsDone(true);
      playLocalSound('win');
      setScore(100);
      setFeedback("Giọng đọc lý tưởng 98%! Rồng lửa đã nguôi giận! 🐉");
    }, 2000);
  };

  // Card pairs flipping matching
  const handleCardClick = (idx: number) => {
    if (selectedCards.length >= 2 || matchedCards.includes(idx) || selectedCards.includes(idx)) return;
    playLocalSound('tick');
    const newSelected = [...selectedCards, idx];
    setSelectedCards(newSelected);
    if (newSelected.length === 2) {
      const [first, second] = newSelected;
      if (mockCards[first] === mockCards[second]) {
        // Matched!
        setTimeout(() => {
          playLocalSound('correct');
          setMatchedCards(prev => [...prev, first, second]);
          setSelectedCards([]);
          if (matchedCards.length + 2 === mockCards.length) {
            setIsDone(true);
            playLocalSound('win');
            setScore(100);
            setFeedback("Gặp gỡ tri kỷ thành công! Ôn tập xuất sắc.");
          }
        }, 500);
      } else {
        // Match failed
        setTimeout(() => {
          playLocalSound('wrong');
          setSelectedCards([]);
        }, 800);
      }
    }
  };

  // Sorting list reordering simulation
  const handleShiftFrog = (currentIdx: number, dir: 'up' | 'down') => {
    playLocalSound('tick');
    const newList = [...frogOrder];
    const targetIdx = dir === 'up' ? currentIdx - 1 : currentIdx + 1;
    if (targetIdx >= 0 && targetIdx < newList.length) {
      const temp = newList[currentIdx];
      newList[currentIdx] = newList[targetIdx];
      newList[targetIdx] = temp;
      setFrogOrder(newList);

      // check if matched ordering
      if (newList[0].includes("Trứng") && newList[1].includes("Nòng nọc") && newList[2].includes("Ếch con")) {
        setIsDone(true);
        playLocalSound('win');
        setScore(100);
        setFeedback("Tuyệt mĩ! Đã khôi phục đúng quy trình sinh trưởng của Ếch! 🐸");
      }
    }
  };

  return (
    <div className="border border-indigo-500/30 bg-neutral-950/95 rounded-sm p-4 text-center my-3 max-w-lg mx-auto space-y-4 shadow-xl shadow-indigo-950/20">
      
      {/* Top HUD */}
      <div className="flex justify-between items-center bg-indigo-950/30 p-2 rounded border border-indigo-500/10 mb-2">
        <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
          <Gamepad2 className="w-3.5 h-3.5 text-rose-400 animate-bounce" /> 
          Interactive Module: {preset.title}
        </span>
        <span className="text-[9px] font-mono bg-indigo-500/15 text-indigo-300 font-bold px-1.5 py-0.2 rounded uppercase">
          {preset.categoryLabel}
        </span>
      </div>

      {viewMode === 'edit' ? (
        /* EDIT MODE VIEW */
        <div className="p-4 bg-neutral-900/60 rounded-sm border border-white/5 space-y-3">
          <div className="flex justify-center items-center gap-2">
            <span className="text-3xl">{preset.icon}</span>
            <div className="text-left">
              <h5 className="text-xs font-extrabold uppercase text-neutral-100 font-mono tracking-wide">{preset.title}</h5>
              <span className="text-[8px] bg-indigo-900/50 text-indigo-400 font-mono font-bold px-1 py-0.2 uppercase border border-indigo-500/10">ID: {preset.id}</span>
            </div>
          </div>
          <p className="text-[10px] text-neutral-300 font-sans leading-relaxed text-left border-t border-white/5 pt-2">
            <strong>Mô tả:</strong> {preset.description}
          </p>
          <div className="text-left bg-neutral-950/50 p-2 text-[9px] text-neutral-400 space-y-1 font-mono rounded">
            <div>💡 <strong>Trường hợp dùng:</strong> {preset.useCase}</div>
            <div>⚡ <strong>Cơ chế:</strong> {preset.details}</div>
          </div>

          {isElSelected && onUpdateContent && (
            <div className="pt-2 text-left space-y-1.5 border-t border-white/5">
              <label className="text-[9px] font-bold text-neutral-400 uppercase font-mono block">Đổi loại Trò chơi tương tác (Hot Swap)</label>
              <select
                value={el.content}
                onChange={(e) => {
                  onUpdateContent(e.target.value);
                  playLocalSound('tick');
                }}
                className="w-full bg-neutral-950 border border-white/10 text-white rounded-sm p-1.5 text-xs font-mono"
              >
                {GAME_PRESETS.map(p => (
                  <option key={p.id} value={p.id}>{p.icon} {p.title} ({p.categoryLabel})</option>
                ))}
              </select>
            </div>
          )}
        </div>
      ) : (
        /* ACTIVE PREVIEW GAME MODE */
        <div className="p-4 bg-neutral-900 border border-white/5 rounded-sm space-y-4">
          
          {/* 1. Millionaire (g-millionaire) */}
          {preset.id === 'g-millionaire' && (
            <div className="space-y-4 text-left font-sans">
              <div className="flex justify-between items-center text-[10px] bg-neutral-950 px-2 py-1.5 rounded border border-white/5 font-mono text-neutral-400">
                <span>Câu 1/15 (Giải thưởng: 15,000,000 VNĐ)</span>
                <span className="font-bold text-yellow-500">Mốc An Toàn</span>
              </div>
              <div className="p-3 bg-indigo-950/20 border border-indigo-500/20 rounded-sm text-xs font-bold text-neutral-100">
                Lịch sử nước nhà: Trận Bạch Đằng lừng lẫy của Ngô Quyền tiêu diệt quân Nam Hán diễn ra vào năm nào?
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  { key: "A", val: "A. Năm 938" },
                  { key: "B", val: "B. Năm 1010" },
                  { key: "C", val: "C. Năm 1288" },
                  { key: "D", val: "D. Cả A & C đều đúng" }
                ].map(op => {
                  const isHidden = millionaireHiddenOptions.includes(op.val);
                  const isSelected = millionaireSelected === op.val;
                  const isCorrectAnswer = op.val === "D. Cả A & C đều đúng";
                  return (
                    <button
                      key={op.key}
                      onClick={() => !isHidden && handleMillionaireSelect(op.val)}
                      disabled={isHidden || !!millionaireSelected}
                      className={`p-2.5 rounded-sm border cursor-pointer text-left transition ${
                        isHidden ? "opacity-10" : ""
                      } ${
                        isSelected
                          ? isCorrectAnswer 
                            ? "bg-emerald-950 border-emerald-500 text-emerald-300" 
                            : "bg-rose-950 border-rose-500 text-rose-300"
                          : millionaireSelected && isCorrectAnswer
                            ? "bg-emerald-950 border-emerald-500 text-emerald-300 animate-pulse"
                            : "bg-neutral-950 hover:bg-neutral-850 text-neutral-300 border-white/5"
                      }`}
                    >
                      {op.val}
                    </button>
                  );
                })}
              </div>

              {!millionaireSelected && (
                <div className="flex gap-2 justify-end pt-2">
                  <button
                    onClick={handleMillionaire5050}
                    disabled={millionaireUsed50}
                    className={`px-2.5 py-1 text-[9px] font-bold font-mono uppercase bg-neutral-950 border rounded transition cursor-pointer ${
                      millionaireUsed50 ? "opacity-30 border-white/5" : "border-indigo-500/30 text-indigo-400 hover:text-white hover:border-indigo-500"
                    }`}
                  >
                    ⚡ Quyền Trợ giúp: 50:50
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 2. Hangman (g-hangman) */}
          {preset.id === 'g-hangman' && (
            <div className="space-y-4 font-mono text-xs">
              <p className="text-[10px] text-neutral-400 text-left font-sans">
                <strong>Gợi ý:</strong> Mô hình trí tuệ nhân tạo thế hệ mới của Google được tích hợp trực tiếp trong API của nền tảng (6 chữ cái).
              </p>
              
              {/* Word Display */}
              <div className="flex justify-center gap-2 py-4">
                {hangmanWord.split("").map((c, i) => {
                  const revealed = hangmanGuessed.includes(c);
                  return (
                    <span 
                      key={i} 
                      className={`w-9 h-9 border-b-2 flex items-center justify-center font-black text-lg transition ${
                        revealed ? "border-rose-500 text-rose-400" : "border-neutral-700 text-neutral-600"
                      }`}
                    >
                      {revealed ? c : "_"}
                    </span>
                  );
                })}
              </div>

              {/* Keyboard letters */}
              <div className="flex flex-wrap gap-1.5 justify-center">
                {hangmanLetters.map(char => {
                  const used = hangmanGuessed.includes(char);
                  return (
                    <button
                      key={char}
                      onClick={() => handleHangmanGuess(char)}
                      disabled={used || isDone}
                      className={`w-8 h-8 rounded text-center text-xs font-black transition cursor-pointer border ${
                        used 
                          ? hangmanWord.includes(char)
                            ? "bg-emerald-950/50 border-emerald-500 text-emerald-400"
                            : "bg-neutral-900 border-dashed border-white/5 text-neutral-600"
                          : "bg-neutral-950 hover:bg-neutral-850 hover:border-white/20 text-white border-white/10"
                      }`}
                    >
                      {char}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. Escape Room (g-escape) */}
          {preset.id === 'g-escape' && (
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-neutral-950 border border-white/5 rounded text-left">
                <span className="text-neutral-500 text-[10px] block uppercase">Tình huống giả định</span>
                <p className="text-neutral-300 font-sans leading-relaxed">
                  Bạn đang bị kẹt tại Phòng thí nghiệm Lịch sử. Cánh cửa thông minh yêu cầu mật mã là: <strong>Năm thành lập đô thị rực rỡ Thăng Long lý triều?</strong> (Chú ý: Mẹo gợi ý là hai nghìn tròn tức 2000).
                </p>
              </div>

              {/* Passcode display */}
              <div className="flex justify-center items-center gap-1.5 py-2">
                {[0, 1, 2, 3].map(pos => (
                  <span 
                    key={pos}
                    className={`w-8 h-8 border rounded-sm flex items-center justify-center font-mono font-black text-base ${
                      escapeCode[pos] 
                        ? "bg-rose-950/20 border-rose-500 text-rose-400" 
                        : "bg-black/30 border-white/10 text-neutral-700"
                    }`}
                  >
                    {escapeCode[pos] ? "*" : "0"}
                  </span>
                ))}
              </div>

              {/* Keypad */}
              <div className="grid grid-cols-4 gap-1.5 max-w-xs mx-auto">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map(num => (
                  <button
                    key={num}
                    onClick={() => handleEscapeKey(num)}
                    disabled={isDone}
                    className="p-2 bg-neutral-950 hover:bg-neutral-850 text-white font-bold border border-white/10 hover:border-white/20 rounded cursor-pointer transition select-none"
                  >
                    {num}
                  </button>
                ))}
                <button
                  onClick={() => { playLocalSound('tick'); setEscapeCode(""); }}
                  disabled={isDone}
                  className="p-2 bg-rose-950 text-rose-300 hover:bg-rose-900 border border-rose-500/20 col-span-2 rounded cursor-pointer select-none font-bold"
                >
                  Xóa sạch
                </button>
              </div>
            </div>
          )}

          {/* 4. Swiper T/F (g-swiper) */}
          {preset.id === 'g-swiper' && (
            <div className="space-y-4 font-sans text-xs">
              <div className="bg-neutral-950 p-4 border border-indigo-500/10 rounded-sm relative shadow-inner flex flex-col justify-between min-h-[140px] items-center text-center">
                <span className="text-[9px] font-mono text-rose-400 font-bold uppercase tracking-widest">[ THẺ CHỌN ĐÚNG SAI ]</span>
                <p className="font-extrabold text-neutral-200 text-sm py-2 leading-relaxed max-w-sm">
                  "Vận tốc truyền dẫn của ánh sáng trong chân không nhanh gấp hàng triệu lần so với tốc độ truyền âm thanh?"
                </p>
                <div className="text-[10px] text-neutral-500 font-mono">Dùng tay vuốt hoặc bấm nút chọn nhanh</div>
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => handleSwipe(false)}
                  disabled={swiperVal !== null}
                  className={`px-4 py-2 bg-rose-950/20 text-rose-400 border border-rose-500/20 rounded flex items-center gap-1 font-bold cursor-pointer hover:bg-rose-900/30 transition ${
                    swiperVal === false ? "bg-rose-600 text-white border-rose-500" : ""
                  }`}
                >
                  <XCircle className="w-4 h-4" /> SAI (Quẹt trái)
                </button>
                <button
                  onClick={() => handleSwipe(true)}
                  disabled={swiperVal !== null}
                  className={`px-4 py-2 bg-emerald-950/20 text-emerald-400 border border-emerald-500/20 rounded flex items-center gap-1 font-bold cursor-pointer hover:bg-emerald-900/30 transition ${
                    swiperVal === true ? "bg-emerald-600 text-white border-emerald-500 font-black" : ""
                  }`}
                >
                  <CheckCircle className="w-4 h-4" /> ĐÚNG (Quẹt phải)
                </button>
              </div>
            </div>
          )}

          {/* 5. Sorting basket (g-sorting) */}
          {preset.id === 'g-sorting' && (
            <div className="space-y-4 font-sans text-xs text-left">
              <div className="p-2.5 bg-neutral-950 border border-white/5 rounded flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block">Vật phẩm học liệu:</span>
                  <strong className="text-white text-sm">🌿 Dương Xỉ Sông Đà</strong>
                </div>
                <span className="text-[10px] font-mono bg-indigo-950 text-indigo-300 px-2 py-0.5 border border-indigo-500/20 rounded">Cơ chế kéo thả</span>
              </div>

              <p className="text-[10px] text-neutral-400">
                Lựa chọn phân loại chiếc Thẻ Thực vật trên vào chiếc giỏ sinh thái chính xác dưới đây:
              </p>

              <div className="grid grid-cols-2 gap-3 text-center text-xs">
                <button
                  onClick={() => handleSortBasket('A')}
                  disabled={sortedBasket !== null}
                  className={`p-4 border rounded flex flex-col items-center justify-center gap-1 transition cursor-pointer select-none ${
                    sortedBasket === 'A'
                      ? "bg-emerald-950/40 border-emerald-500 text-emerald-400 font-extrabold"
                      : "bg-neutral-950 hover:bg-neutral-900 text-white border-white/10"
                  }`}
                >
                  <span className="text-2xl">🧺</span>
                  <span className="font-bold">GIỎ A. Thực vật Không Hạt</span>
                  <span className="text-[8px] text-neutral-500 uppercase font-mono">(Rêu, Dương xỉ)</span>
                </button>

                <button
                  onClick={() => handleSortBasket('B')}
                  disabled={sortedBasket !== null}
                  className={`p-4 border rounded flex flex-col items-center justify-center gap-1 transition cursor-pointer select-none ${
                    sortedBasket === 'B'
                      ? "bg-rose-950 border-rose-500 text-rose-400"
                      : "bg-neutral-950 hover:bg-neutral-900 text-white border-white/10"
                  }`}
                >
                  <span className="text-2xl">🧺</span>
                  <span className="font-bold">GIỎ B. Thực vật Có Hạt</span>
                  <span className="text-[8px] text-neutral-500 uppercase font-mono">(Thông, Cam, Táo)</span>
                </button>
              </div>
            </div>
          )}

          {/* 6. Spell Charm (g-spell_charm) */}
          {preset.id === 'g-spell_charm' && (
            <div className="space-y-4 font-sans text-xs">
              <div className="p-3 bg-neutral-950 border border-white/5 rounded text-center">
                <span className="text-indigo-400 text-[10px] font-mono block uppercase">Phát âm thuật ngữ kì diệu</span>
                <span className="text-white text-base font-black font-mono my-1 block">"EPXPECTO PATRONUM!"</span>
                <p className="text-neutral-400 text-[10px]">Đọc to nguyên văn câu tiếng Anh trên vào micro để cứu rỗi ngôi trường phép thuật.</p>
              </div>

              <div className="flex justify-center py-2">
                <button
                  onClick={handleTriggerSpell}
                  disabled={isSpelling || isDone}
                  className={`p-5 rounded-full flex items-center justify-center cursor-pointer transition shadow-md ${
                    isSpelling 
                      ? "bg-red-500 text-white animate-ping" 
                      : isDone 
                        ? "bg-emerald-600 text-white shadow-emerald-500/20" 
                        : "bg-neutral-950 text-indigo-400 border border-indigo-500/30 hover:border-indigo-400"
                  }`}
                >
                  <Mic className="w-6 h-6" />
                </button>
              </div>

              <div className="text-[10px] text-neutral-400 font-mono">
                {isSpelling ? "📡 ĐANG THU ÂM VÀ CHẤM GIỌNG AI..." : "Nhấn vào micro để giả lập đọc phát âm"}
              </div>
            </div>
          )}

          {/* 7. Memory pair (g-memory_pair) */}
          {preset.id === 'g-memory_pair' && (
            <div className="space-y-4 font-sans text-xs">
              <p className="text-[10px] text-neutral-400 text-left">
                Lật tìm các mảnh ghép tương ứng với nhau để giải vây bức màn tri thức:
              </p>
              
              <div className="grid grid-cols-4 gap-2 text-center max-w-xs mx-auto">
                {mockCards.map((card, i) => {
                  const isFlipped = selectedCards.includes(i) || matchedCards.includes(i);
                  return (
                    <button
                      key={i}
                      onClick={() => handleCardClick(i)}
                      disabled={isDone}
                      className={`h-16 rounded border text-xl flex items-center justify-center transition cursor-pointer ${
                        isFlipped 
                          ? "bg-neutral-900 border-indigo-500/50 text-white shadow-md shadow-indigo-500/5" 
                          : "bg-indigo-950 border-indigo-500/25 text-indigo-300 font-black"
                      }`}
                    >
                      {isFlipped ? card : "❓"}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 8. Exhibitions (g-exhibition) */}
          {preset.id === 'g-exhibition' && (
            <div className="space-y-4 font-sans text-xs text-left">
              <p className="text-[10px] text-neutral-400">Băng chuyền triển lãm báo cáo và học cụ STEM của tập thể học sinh:</p>
              <div className="bg-neutral-950 border border-white/5 rounded overflow-hidden">
                <img 
                  src={exhibitList[exhibitIndex].url} 
                  alt="art"
                  placeholder="art_exhibit"
                  referrerPolicy="no-referrer"
                  className="w-full h-40 object-cover"
                />
                <div className="p-2 text-center bg-black/60 border-t border-white/5 font-bold text-white text-xs">
                  {exhibitList[exhibitIndex].name}
                </div>
              </div>

              <div className="flex justify-between items-center">
                <button
                  onClick={() => {
                    playLocalSound('tick');
                    setExhibitIndex(prev => (prev - 1 + exhibitList.length) % exhibitList.length);
                  }}
                  className="px-2.5 py-1 bg-neutral-900 hover:bg-neutral-800 text-white text-[10px] font-mono border border-white/10 rounded cursor-pointer"
                >
                  &larr; Khung trước
                </button>
                <span className="text-[9px] font-mono text-neutral-500">Tác phẩm {exhibitIndex + 1}/{exhibitList.length}</span>
                <button
                  onClick={() => {
                    playLocalSound('tick');
                    setExhibitIndex(prev => (prev + 1) % exhibitList.length);
                  }}
                  className="px-2.5 py-1 bg-neutral-900 hover:bg-neutral-800 text-white text-[10px] font-mono border border-white/10 rounded cursor-pointer"
                >
                  Khung sau &rarr;
                </button>
              </div>
            </div>
          )}

          {/* 11. Math Arena (g-math_arena) */}
          {preset.id === 'g-math_arena' && (
            <div className="space-y-4 font-mono text-xs">
              <div className="p-3 bg-neutral-950 border border-white/5 rounded text-center">
                <span className="text-yellow-500 font-bold text-[10px] uppercase block tracking-wider">⚡ ĐẤU TRƯỜNG NHẨM NHANH (60 giây)</span>
                <span className="text-white text-lg font-black block my-1">37 + 15 = ?</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[52, 42, 53, 51].map(ans => {
                  const isAnswered = mathSumAnswered !== null;
                  const isCorrectAns = ans === 52;
                  return (
                    <button
                      key={ans}
                      onClick={() => {
                        setMathSumAnswered(ans);
                        if (ans === 52) {
                          playLocalSound('correct');
                          setScore(100);
                          setFeedback("ĐÚNG RỒI! 37 + 15 = 52.");
                        } else {
                          playLocalSound('wrong');
                          setFeedback("Sai rồi. Hãy cộng nhẩm lại từ hàng đơn vị!");
                        }
                      }}
                      disabled={isAnswered}
                      className={`p-2 rounded text-xs font-bold transition cursor-pointer border ${
                        isAnswered
                          ? isCorrectAns
                            ? "bg-emerald-950 border-emerald-500 text-emerald-400"
                            : mathSumAnswered === ans
                              ? "bg-rose-950 border-rose-500 text-rose-400"
                              : "bg-neutral-950 border-white/5 text-neutral-500"
                          : "bg-neutral-950 hover:bg-neutral-850 text-white border-white/10"
                      }`}
                    >
                      Đáp số: {ans}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 12. Frog life cycle or sequential ordering (g-frog_life_cycle) */}
          {preset.id === 'g-frog_life_cycle' && (
            <div className="space-y-4 font-sans text-xs text-left">
              <span className="text-[9px] font-mono text-neutral-500 uppercase block">Trực quan hóa trình tự các bước & Vòng đời:</span>
              <p className="text-[10px] text-neutral-400 leading-relaxed">
                Nhấp nút chuyển lên/xuống để sắp xếp các giai đoạn phát triển của Ếch đúng thứ tự từ sớm nhất đến khi trưởng thành:
              </p>

              <div className="space-y-2">
                {frogOrder.map((step, idx) => (
                  <div key={step} className="flex justify-between items-center p-2 bg-neutral-950 border border-white/5 rounded">
                    <span className="font-bold text-neutral-200">{step}</span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleShiftFrog(idx, 'up')}
                        disabled={idx === 0 || isDone}
                        className="p-1 px-2 bg-neutral-900 border border-white/10 text-white hover:bg-neutral-800 rounded disabled:opacity-20 text-[9px] font-mono cursor-pointer"
                      >
                        ▲ Lên
                      </button>
                      <button
                        onClick={() => handleShiftFrog(idx, 'down')}
                        disabled={idx === frogOrder.length - 1 || isDone}
                        className="p-1 px-2 bg-neutral-900 border border-white/10 text-white hover:bg-neutral-800 rounded disabled:opacity-20 text-[9px] font-mono cursor-pointer"
                      >
                        ▼ Xuống
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Any other fallback or themed games (fixed assets) */}
          {!['g-millionaire', 'g-hangman', 'g-escape', 'g-swiper', 'g-sorting', 'g-spell_charm', 'g-memory_pair', 'g-exhibition', 'g-math_arena', 'g-frog_life_cycle'].includes(preset.id) && (
            <div className="space-y-4 text-center py-4">
              <div className="text-4xl animate-bounce">{preset.icon}</div>
              <p className="text-xs text-neutral-300 font-sans">{preset.description}</p>
              
              <div className="p-3 bg-neutral-950 border border-white/5 rounded text-xs font-bold leading-relaxed max-w-sm mx-auto">
                🎯 Thử thách kịch tính tự sinh: Em hãy chuẩn bị giấy nháp và bút chì để đón nhận nhiệm vụ đặc biệt từ {preset.title}.
              </div>

              <button
                onClick={() => {
                  playLocalSound('win');
                  setScore(100);
                  setIsDone(true);
                  setFeedback(`Tuyệt mĩ! Đã vượt qua thành công thử thách của ${preset.title}!`);
                }}
                disabled={isDone}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-550 border border-indigo-400 text-white text-xs font-bold uppercase rounded transition cursor-pointer"
              >
                Nhấp xác thực vượt qua ải
              </button>
            </div>
          )}

          {/* Instant feedback footer inside simulator */}
          {feedback && (
            <div className={`p-2.5 rounded text-[11px] font-sans text-left flex items-start gap-1.5 border transition duration-150 animate-fade-in ${
              score > 0
                ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-300 shadow-md shadow-emerald-500/5"
                : "bg-rose-950/30 border-rose-500/20 text-rose-300"
            }`}>
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
              <div>
                <strong>AI Feedback: </strong>
                {feedback}
                {score > 0 && <span className="block mt-1 font-mono font-bold text-yellow-400 text-[10px]">TÍCH LŨY THÀNH TÍCH ĐIỂM: +{score} GP POINTS!</span>}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
