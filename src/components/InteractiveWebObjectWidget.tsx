import React, { useState, useEffect } from "react";
import { PageElement } from "../types";
import { Globe, FileCode, Code, ExternalLink, Sparkles, HelpCircle, Laptop } from "lucide-react";

// Micro-interaction sound generator
const playTone = (freq: number, type: OscillatorType = "sine", duration: number = 0.1) => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    // browser audio context fallback
  }
};

interface InteractiveWebObjectWidgetProps {
  el: PageElement;
  viewMode: 'edit' | 'preview';
  isElSelected: boolean;
  onUpdateContent: (newVal: string, extraConfig?: any) => void;
}

export default function InteractiveWebObjectWidget({
  el,
  viewMode,
  isElSelected,
  onUpdateContent
}: InteractiveWebObjectWidgetProps) {
  // Retrieve config from extraConfig
  const activeTab = el.extraConfig?.webObjectTab || "web";
  const webValue = el.extraConfig?.webObjectUrl || el.content || "https://www.youtube.com/embed/dQw4w9WgXcQ";
  const localValue = el.extraConfig?.webObjectLocalPath || "/examples/simulation.html";

  // Temporary local inputs for responsive edits
  const [tempWeb, setTempWeb] = useState(webValue);
  const [tempLocal, setTempLocal] = useState(localValue);

  // Sync state with incoming element changes
  useEffect(() => {
    setTempWeb(webValue);
  }, [webValue]);

  useEffect(() => {
    setTempLocal(localValue);
  }, [localValue]);

  // Clean a generic URL or extract URL from iframe blocks
  const getCleanUrl = (input: string): string => {
    let url = input.trim();
    if (!url) return "";

    // If iframe snippet, extract the src URL
    if (url.startsWith("<iframe") || url.includes("<iframe")) {
      const match = url.match(/src=["']([^"']+)["']/i);
      if (match && match[1]) {
        url = match[1];
      }
    }

    // Convert standard YouTube watch links to embed links to prevent sameorigin blocks
    if (url.includes("youtube.com/watch")) {
      try {
        const urlObj = new URL(url);
        const v = urlObj.searchParams.get("v");
        if (v) url = `https://www.youtube.com/embed/${v}`;
      } catch (e) {}
    } else if (url.includes("youtu.be/")) {
      try {
        const parts = url.split("/");
        const id = parts[parts.length - 1]?.split("?")[0];
        if (id) url = `https://www.youtube.com/embed/${id}`;
      } catch (e) {}
    }
    
    // Convert generic Wikipedia URLs to embed friendly print/mobile pages
    if (url.includes("wikipedia.org/wiki/") && !url.includes("?useformat=mobile")) {
      url = url.replace("/wiki/", "/wiki/") + "?useformat=mobile";
    }

    return url;
  };

  const getEmbedHtml = () => {
    if (activeTab === "local") {
      return tempLocal;
    }
    return getCleanUrl(tempWeb);
  };

  const handleTabChange = (tab: 'web' | 'local') => {
    playTone(587.33, "sine", 0.05);
    onUpdateContent(tab === "web" ? tempWeb : tempLocal, {
      ...el.extraConfig,
      webObjectTab: tab,
      webObjectUrl: tempWeb,
      webObjectLocalPath: tempLocal
    });
  };

  const handleWebChange = (value: string) => {
    setTempWeb(value);
    onUpdateContent(value, {
      ...el.extraConfig,
      webObjectTab: "web",
      webObjectUrl: value,
      webObjectLocalPath: tempLocal
    });
  };

  const handleLocalChange = (value: string) => {
    setTempLocal(value);
    onUpdateContent(value, {
      ...el.extraConfig,
      webObjectTab: "local",
      webObjectUrl: tempWeb,
      webObjectLocalPath: value
    });
  };

  const handleApplyPreset = (presetType: 'phet' | 'wikipedia' | 'youtube' | 'map') => {
    playTone(880, "sine", 0.08);
    let url = "";
    if (presetType === 'phet') {
      url = "https://phet.colorado.edu/sims/html/fractions-intro/latest/fractions-intro_all.html";
    } else if (presetType === 'wikipedia') {
      url = "https://vi.wikipedia.org/wiki/H%E1%BB%87_M%E1%BB%93_h%C3%ACnh_PhET_Colorado?useformat=mobile";
    } else if (presetType === 'youtube') {
      url = "https://www.youtube.com/embed/dQw4w9WgXcQ";
    } else if (presetType === 'map') {
      url = "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15678.077229153549!2d106.688094!3d10.771415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1svi!2s!4v1700000000000";
    }
    handleWebChange(url);
  };

  const currentIframeSrc = getEmbedHtml();

  return (
    <div className="w-full bg-neutral-950 border border-blue-500/25 rounded-md overflow-hidden font-sans shadow-xl text-left">
      
      {/* Widget Header bar */}
      <div className="bg-neutral-900 px-4 py-2.5 flex items-center justify-between border-b border-white/5 select-none">
        <div className="flex items-center gap-2">
          <span className="text-sm">🌐</span>
          <div>
            <h4 className="text-xs font-extrabold text-neutral-100 uppercase font-mono tracking-wider">
              CÔNG CỤ NHÚNG WEB OBJECT
            </h4>
            <p className="text-[9px] text-neutral-400 font-mono">
              Trình kết nối mô phỏng & tài nguyên đa phương tiện
            </p>
          </div>
        </div>
        
        <span className="text-[9px] font-mono uppercase font-bold border border-blue-500/30 text-blue-400 bg-blue-950/25 rounded px-1.5 py-0.5 animate-pulse">
          Live Connection
        </span>
      </div>

      {/* Widget Tabs (2 columns) */}
      <div className="flex border-b border-white/5 bg-neutral-950/50">
        <button
          onClick={() => handleTabChange('web')}
          className={`flex-1 py-2 px-3 text-xs font-mono font-bold uppercase transition flex items-center justify-center gap-1.5 border-b-2 cursor-pointer ${
            activeTab === 'web'
              ? 'border-blue-500 text-blue-400 bg-neutral-900/40'
              : 'border-transparent text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900/10'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          Web Address 🌐
        </button>
        <button
          onClick={() => handleTabChange('local')}
          className={`flex-1 py-2 px-3 text-xs font-mono font-bold uppercase transition flex items-center justify-center gap-1.5 border-b-2 cursor-pointer ${
            activeTab === 'local'
              ? 'border-blue-500 text-blue-400 bg-neutral-900/40'
              : 'border-transparent text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900/10'
          }`}
        >
          <Laptop className="w-3.5 h-3.5" />
          Local Path 💻
        </button>
      </div>

      {/* Main Preview Frame Container */}
      <div className="p-3 bg-neutral-950/25">
        <div className="relative aspect-video w-full bg-black rounded border border-white/10 overflow-hidden shadow-inner flex flex-col justify-between">
          {currentIframeSrc ? (
            <iframe
              src={currentIframeSrc}
              className="w-full h-full border-0 bg-neutral-950 select-text"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              allowFullScreen
              title="Embedded Web Object Content Frame"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-neutral-500 font-mono">
              <Code className="w-8 h-8 text-neutral-700 mb-2 animate-bounce" />
              <p className="text-xs">Chưa có liên kết hoặc mã nhúng</p>
              <p className="text-[10px] text-neutral-600 mt-1">Cấu hình URL hoặc chọn mẫu cấu trúc bên dưới</p>
            </div>
          )}
        </div>

        {/* Informative Status info below preview */}
        <div className="mt-2 px-2 py-1.5 bg-neutral-900/45 rounded border border-white/5 flex items-center justify-between text-[9px] font-mono text-neutral-400 gap-2">
          <div className="truncate flex items-center gap-1">
            <span className="text-blue-400">⚡ Target:</span>
            <span className="truncate text-neutral-300 font-semibold">{currentIframeSrc || 'None'}</span>
          </div>
          <a
            href={currentIframeSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[9px] text-blue-400 hover:text-blue-300 shrink-0 flex items-center gap-0.5 hover:underline"
            title="Mở trong tab mới"
          >
            Mở <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Configurations Panel: Only display when in Edit Mode and Element is Selected */}
      {isElSelected && viewMode === 'edit' && (
        <div className="p-3.5 bg-neutral-900/60 border-t border-white/5 space-y-3.5 animate-slide-in">
          
          {activeTab === 'web' ? (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold text-neutral-300 font-mono uppercase tracking-wide flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-blue-400" /> Nhập địa chỉ Web hoặc Iframe Code:
                </label>
                <span className="text-[9px] text-neutral-500 font-mono">Chấp nhận link YouTube / mã nhúng</span>
              </div>
              
              <textarea
                value={tempWeb}
                onChange={(e) => handleWebChange(e.target.value)}
                className="w-full h-16 px-3 py-2 bg-neutral-950 border border-white/10 rounded text-xs font-mono text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 leading-normal"
                placeholder="Ví dụ: https://www.youtube.com/watch?v=dQw4w9WgXcQ hoặc dán mã <iframe src='...'></iframe>"
              />

              {/* Quick Preset Demos */}
              <div className="space-y-1.5">
                <span className="text-[9px] text-neutral-500 font-mono uppercase tracking-wider block">Các mẫu Demo liên kết nhanh:</span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => handleApplyPreset('phet')}
                    className="px-2 py-1 bg-neutral-950 hover:bg-neutral-800 border border-white/5 rounded text-[10px] text-neutral-300 font-mono cursor-pointer flex items-center gap-1 transition"
                  >
                    🧪 PhET Colorado Việt hoá
                  </button>
                  <button
                    onClick={() => handleApplyPreset('wikipedia')}
                    className="px-2 py-1 bg-neutral-950 hover:bg-neutral-800 border border-white/5 rounded text-[10px] text-neutral-300 font-mono cursor-pointer flex items-center gap-1 transition"
                  >
                    📚 Việt Wikipedia
                  </button>
                  <button
                    onClick={() => handleApplyPreset('youtube')}
                    className="px-2 py-1 bg-neutral-950 hover:bg-neutral-800 border border-white/5 rounded text-[10px] text-neutral-300 font-mono cursor-pointer flex items-center gap-1 transition"
                  >
                    🎥 Video YouTube
                  </button>
                  <button
                    onClick={() => handleApplyPreset('map')}
                    className="px-2 py-1 bg-neutral-950 hover:bg-neutral-800 border border-white/5 rounded text-[10px] text-neutral-300 font-mono cursor-pointer flex items-center gap-1 transition"
                  >
                    🗺️ Google Maps Embed
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold text-neutral-300 font-mono uppercase tracking-wide flex items-center gap-1">
                  <Laptop className="w-3.5 h-3.5 text-blue-400" /> Nhập đường dẫn nội bộ (Local Path):
                </label>
                <span className="text-[9px] text-neutral-500 font-mono">Dùng cho file nhúng trên máy</span>
              </div>

              <input
                type="text"
                value={tempLocal}
                onChange={(e) => handleLocalChange(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-950 border border-white/10 rounded text-xs font-mono text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500"
                placeholder="Ví dụ: /examples/simulation.html hoặc /assets/chart.html"
              />

              {/* Informative advice */}
              <div className="p-2 bg-blue-950/15 border border-blue-500/10 rounded flex items-start gap-1.5 text-[9.5px] text-neutral-400 leading-normal font-sans">
                <HelpCircle className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-blue-300">Hướng dẫn nhúng Local:</span> Bạn có thể đặt file HTML tĩnh trực tiếp vào thư mục công cộng hoặc đường dẫn cục bộ (ví dụ: <code className="text-white">index.html</code>) để chạy không cần kết nối mạng.
                </div>
              </div>
            </div>
          )}

          {/* Warning regarding Frame Loading properties */}
          <div className="p-2 bg-amber-950/15 border border-amber-500/10 rounded text-[9.5px] text-amber-300/80 leading-normal font-sans flex items-start gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
            <div>
              <span className="font-semibold text-amber-300">Lưu ý bảo mật Iframe:</span> Hãy đảm bảo trang Web được nhúng không cấu hình chính sách chặn clickjacking hoặc SAMEORIGIN (ví dụ: Google, Facebook không cho phép nhúng trực tiếp). Các đường dẫn PhET, Wikipedia, Google Maps, YouTube Embed được cấu hình chạy cực mượt!
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
