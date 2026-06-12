import React, { useState } from "react";
import { 
  Sparkles, Award, Video, Trophy, BookOpen, Layers, 
  HelpCircle, Compass, GraduationCap, ArrowRight, Star, Heart, Volume2, ShieldCheck
} from "lucide-react";
import { PRESET_VIDEOS, PRESET_COURSES, PRESET_GAMES } from "./data";
import { InteractiveVideo, Course, GameConfig } from "./types";
import VideoMaker from "./components/VideoMaker";
import CourseHub from "./components/CourseHub";
import GameMaker from "./components/GameMaker";

export default function App() {
  const [activeTab, setActiveTab] = useState<'hub' | 'video' | 'courses' | 'games'>('hub');
  
  // Dynamic persistent states across current session run
  const [videoList, setVideoList] = useState<InteractiveVideo[]>(PRESET_VIDEOS);
  const [courses, setCourses] = useState<Course[]>(PRESET_COURSES);
  const [games, setGames] = useState<GameConfig[]>(PRESET_GAMES);

  // Sound key click feedback
  const playClick = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = 900;
      gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } catch(e){}
  };

  const handleTabChange = (tab: 'hub' | 'video' | 'courses' | 'games') => {
    playClick();
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans flex flex-col justify-between" id="qlinhitana-learning-root">
      
      {/* State A: Main Hub Landing Section */}
      {activeTab === 'hub' && (
        <div className="flex-1 flex flex-col justify-between animate-fade-in pb-12 bg-grid-white-pattern">
          
          <div>
            {/* Header Navigation */}
            <header className="flex justify-between items-center px-6 md:px-10 py-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-500 rounded-sm flex items-center justify-center font-bold text-lg text-white">Q</div>
                <span className="text-xs font-black tracking-widest uppercase">
                  QLINHITANA <span className="text-indigo-400">LEARNING</span>
                </span>
              </div>
              <nav className="hidden md:flex gap-8 text-[11px] font-bold tracking-widest uppercase text-neutral-400">
                <button onClick={() => handleTabChange('hub')} className="text-white border-b-2 border-indigo-500 pb-1 cursor-pointer">Dự án</button>
                <button onClick={() => handleTabChange('video')} className="hover:text-white transition-colors cursor-pointer">Video tương tác</button>
                <button onClick={() => handleTabChange('courses')} className="hover:text-white transition-colors cursor-pointer">Khóa học Hub</button>
                <button onClick={() => handleTabChange('games')} className="hover:text-white transition-colors cursor-pointer">Trò chơi ôn tập</button>
              </nav>
              <div className="flex items-center gap-4">
                <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-bold px-2 py-0.5 rounded-full hidden sm:inline-block font-mono">PRO MEMBER</span>
                <div className="w-8 h-8 rounded-full bg-neutral-800 border border-white/10 flex items-center justify-center text-[10px] font-bold">AD</div>
              </div>
            </header>

            {/* Hero Title Section */}
            <main className="px-6 md:px-10 pt-12 pb-8 max-w-7xl mx-auto w-full text-left">
              <div className="mb-10">
                <span className="inline-block text-[10px] font-bold tracking-[0.3em] uppercase text-indigo-400 mb-2">
                  GPRO AI-POWERED PLATFORM
                </span>
                <h1 className="text-[44px] sm:text-[72px] md:text-[96px] lg:text-[110px] font-black leading-[0.85] tracking-tighter uppercase">
                  THIẾT KẾ<br/>
                  <span className="text-transparent text-stroke-white">GIẢNG DẠY</span>
                </h1>
                <p className="mt-6 text-neutral-400 max-w-xl text-xs md:text-sm font-medium leading-relaxed">
                  Hệ thống chuyên nghiệp kết hợp trí tuệ nhân tạo (Server-Side Gemini API) giúp nhà giáo dục thiết kế chuỗi bài giảng tương tác đa thế hệ, video thông minh giải đố trực tuyến và bài giảng e-learning chỉ trong vài phút.
                </p>
              </div>

              {/* Action Panels Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                
                {/* Panel 1: Video Tương Tác */}
                <div 
                  onClick={() => handleTabChange('video')}
                  className="group relative border border-white/10 p-8 flex flex-col justify-between hover:bg-white hover:text-black transition-all duration-300 cursor-pointer min-h-[280px]"
                >
                  <div>
                    <span className="text-[10px] font-bold opacity-60 mb-8 block uppercase tracking-widest font-mono">01 / Module</span>
                    <h3 className="text-3xl lg:text-4xl font-black uppercase leading-none mb-4">Video<br/>Tương Tác</h3>
                    <p className="text-xs opacity-70 group-hover:opacity-100 leading-relaxed font-sans font-medium">
                      Đơn vị nhỏ nhất: Nhúng trực tiếp câu hỏi trắc nghiệm vào dòng thời gian. Học sinh bắt buộc phải trả lời để tiếp tục xem bài giảng.
                    </p>
                  </div>
                  <div className="flex justify-between items-end mt-6">
                    <span className="text-xs font-bold uppercase tracking-tighter">Bắt đầu ngay &rarr;</span>
                    <div className="w-12 h-12 flex items-center justify-center border border-current rounded-full text-xl">🎬</div>
                  </div>
                </div>

                {/* Panel 2: Khóa học (Hub) */}
                <div 
                  onClick={() => handleTabChange('courses')}
                  className="group relative border border-white/10 p-8 flex flex-col justify-between hover:bg-indigo-600 hover:text-white hover:border-indigo-500 transition-all duration-300 cursor-pointer bg-neutral-900/50 min-h-[280px]"
                >
                  <div>
                    <span className="text-[10px] font-bold opacity-60 mb-8 block uppercase tracking-widest font-mono">02 / Ecosystem</span>
                    <h3 className="text-3xl lg:text-4xl font-black uppercase leading-none mb-4">Hệ thống<br/>Khóa học</h3>
                    <p className="text-xs opacity-70 group-hover:opacity-100 leading-relaxed font-sans font-medium">
                      Gom nhóm video học tập thành một lộ trình tuần tự. Tự động kiểm tra điều kiện tiên quyết, khóa bài học và cấp chứng nhận GPRO hoàn tất khóa.
                    </p>
                  </div>
                  <div className="flex justify-between items-end mt-6">
                    <span className="text-xs font-bold uppercase tracking-tighter">Thiết lập lộ trình &rarr;</span>
                    <div className="w-12 h-12 flex items-center justify-center border border-current rounded-full text-xl">📦</div>
                  </div>
                </div>

                {/* Panel 3: Trò chơi tương tác */}
                <div 
                  onClick={() => handleTabChange('games')}
                  className="group relative border border-white/10 p-8 flex flex-col justify-between hover:bg-rose-500 hover:text-white hover:border-rose-400 transition-all duration-300 cursor-pointer min-h-[280px]"
                >
                  <div>
                    <span className="text-[10px] font-bold opacity-60 mb-8 block uppercase tracking-widest font-mono">03 / Engagement</span>
                    <h3 className="text-3xl lg:text-4xl font-black uppercase leading-none mb-4">Trò chơi<br/>Giáo dục</h3>
                    <p className="text-xs opacity-70 group-hover:opacity-100 leading-relaxed font-sans font-medium">
                      Gameshow đại lộ kịch tính, vòng quay ôn tập diệu kỳ tích hợp trí tuệ nhân tạo GPRO AI tự động soạn câu đố siêu đỉnh bám sát nội dung cuộc thi.
                    </p>
                  </div>
                  <div className="flex justify-between items-end mt-6">
                    <span className="text-xs font-bold uppercase tracking-tighter">Tạo Gameshow &rarr;</span>
                    <div className="w-12 h-12 flex items-center justify-center border border-current rounded-full text-xl">🎮</div>
                  </div>
                </div>

              </div>
            </main>
          </div>

          {/* Footer Status Bar */}
          <footer className="px-6 md:px-10 py-5 border-t border-white/5 bg-neutral-900/30 flex flex-col md:flex-row justify-between items-center gap-4 text-xs mt-12 w-full max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-6 items-center text-[10px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                AI Core: Sẵn sàng (Active)
              </div>
              <div>Bảo mật: Xác thực Server-Side</div>
              <div>Phiên bản: GPRO v4.7</div>
            </div>
            <div className="text-[10px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
              &copy; 2026 QLINHITANA_LEARNING TECHNOLOGY
            </div>
          </footer>

        </div>
      )}

      {/* State B: Active Video Maker Space */}
      {activeTab === 'video' && (
        <VideoMaker 
          onBack={() => handleTabChange('hub')} 
          videoList={videoList}
          setVideoList={setVideoList}
        />
      )}

      {/* State C: Active Course Hub Space */}
      {activeTab === 'courses' && (
        <CourseHub 
          onBack={() => handleTabChange('hub')} 
          courses={courses}
          setCourses={setCourses}
          videos={videoList}
        />
      )}

      {/* State D: Active Game Maker Space */}
      {activeTab === 'games' && (
        <GameMaker 
          onBack={() => handleTabChange('hub')} 
          games={games}
          setGames={setGames}
        />
      )}

    </div>
  );
}
