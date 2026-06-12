import React, { useState, useEffect, useRef } from "react";
import { ObjectPreset, OBJECT_LIBRARY_PRESETS } from "../objectLibraryPresets";
import { PageElement } from "../types";
import { Play, Pause, RotateCcw, AlertTriangle, Lightbulb, Zap, HelpCircle } from "lucide-react";

// Play audio tones for micro-interactions
const playPresetTone = (freq: number, type: OscillatorType = "sine", duration: number = 0.15) => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    // browser audio context restriction fallback
  }
};

interface InteractiveObjectWidgetProps {
  el: PageElement;
  viewMode: 'edit' | 'preview';
  isElSelected: boolean;
  onUpdateContent: (newVal: string) => void;
}

export default function InteractiveObjectWidget({
  el,
  viewMode,
  isElSelected,
  onUpdateContent
}: InteractiveObjectWidgetProps) {
  const preset = OBJECT_LIBRARY_PRESETS.find(p => p.id === el.content) || OBJECT_LIBRARY_PRESETS[0];

  // 1. PhET Lever Balance simulation state
  const [leverMass, setLeverMass] = useState<number>(15); // kg
  const [leverDist, setLeverDist] = useState<number>(3); // markers from pivot (1-5)
  const leftMass = 15;
  const leftDist = 3;
  const leftTorque = leftMass * leftDist;
  const rightTorque = leverMass * leverDist;
  const isLeverBalanced = Math.abs(leftTorque - rightTorque) < 0.1;

  // 2. PhET Area Album Algebra simulation state
  const [areaX, setAreaX] = useState<number>(3); // offset A in x + A (1 to 5)
  const [areaY, setAreaY] = useState<number>(4); // offset B in y + B (1 to 5)
  const baseDimX = 6;
  const baseDimY = 5;

  // 3. PhET Light Refraction simulation state
  const [laserAngle, setLaserAngle] = useState<number>(45); // degrees 0-85
  const [medium2, setMedium2] = useState<'water' | 'glass' | 'diamond'>('glass');
  const n1 = 1.0; // Air
  const n2Map = { water: 1.33, glass: 1.5, diamond: 2.42 };
  const n2 = n2Map[medium2];
  // Snell's Law calculated angle2: sin(a2) = (n1*sin(a1))/n2
  const laserAngleRad = (laserAngle * Math.PI) / 180;
  const sinAngle2 = (n1 * Math.sin(laserAngleRad)) / n2;
  const angle2Rad = Math.asin(sinAngle2);
  const angle2Deg = (angle2Rad * 180) / Math.PI;

  // 4. PhET Circuit construction kit state
  const [circuitClosed, setCircuitClosed] = useState<boolean>(true);
  const [batteryVolts, setBatteryVolts] = useState<number>(12); // V
  const [bulbResist, setBulbResist] = useState<number>(10); // Ohms
  const currentI = circuitClosed ? batteryVolts / bulbResist : 0;
  const [electronOffset, setElectronOffset] = useState<number>(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (currentI > 0) {
      const step = () => {
        setElectronOffset(prev => (prev + currentI * 1.5) % 100);
        timerRef.current = requestAnimationFrame(step);
      };
      timerRef.current = requestAnimationFrame(step);
    } else {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
    }
    return () => {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
    };
  }, [currentI]);

  // 5. PhET Fraction Pizza state
  const [pizzaNumer, setPizzaNumer] = useState<number>(3);
  const [pizzaDenom, setPizzaDenom] = useState<number>(4);

  // 6. VLab Gravity & Orbit state
  const [solarMass, setSolarMass] = useState<number>(1.0); // Sun scale 0.5x to 2.0x
  const [orbitRadius, setOrbitRadius] = useState<number>(120); // px
  const [orbitAngle, setOrbitAngle] = useState<number>(0);
  const [orbitPlaying, setOrbitPlaying] = useState<boolean>(true);

  useEffect(() => {
    if (!orbitPlaying) return;
    const speed = 0.5 * Math.sqrt(solarMass) / (orbitRadius / 100);
    const interval = setInterval(() => {
      setOrbitAngle(prev => (prev + speed) % 360);
    }, 16);
    return () => clearInterval(interval);
  }, [orbitPlaying, solarMass, orbitRadius]);

  // 7. VLab pH Scale state
  const LIQUIDS = [
    { name: "Axit Dạ Dày (Chua loét)", ph: 1.0, color: "rgb(239, 68, 68)" },
    { name: "Nước Ép Quả Cam", ph: 3.5, color: "rgb(249, 115, 22)" },
    { name: "Sữa Tươi Thùng Giấy", ph: 6.5, color: "rgb(254, 240, 138)" },
    { name: "Nước Tinh Khiết Đồng Bài", ph: 7.0, color: "rgb(34, 197, 94)" },
    { name: "Nước Biển Cần Giờ", ph: 8.2, color: "rgb(14, 165, 233)" },
    { name: "Nước Xà Phòng Rửa Tay", ph: 10.5, color: "rgb(99, 102, 241)" },
    { name: "Nước Tẩy Rửa Cực Mạnh", ph: 13.0, color: "rgb(168, 85, 247)" },
  ];
  const [selectedLiquidIdx, setSelectedLiquidIdx] = useState<number>(3);
  const [phSensorDipped, setPhSensorDipped] = useState<boolean>(true);
  const currentPhObj = LIQUIDS[selectedLiquidIdx];

  const handleActionTone = () => {
    playPresetTone(600, "sine", 0.05);
  };

  return (
    <div className="w-full bg-neutral-950 border border-indigo-500/20 rounded-md overflow-hidden font-sans shadow-xl text-left">
      
      {/* Simulation Master Header Banner */}
      <div className="bg-neutral-900 px-4 py-2 flex items-center justify-between border-b border-white/5 select-none">
        <div className="flex items-center gap-2">
          <span className="text-sm">{preset.visualIcon}</span>
          <div>
            <h4 className="text-xs font-extrabold text-neutral-100 uppercase font-mono tracking-wider">
              {preset.name}
            </h4>
            <p className="text-[9px] text-neutral-400 font-mono">
              Tác giả: <span className="text-orange-400 font-bold">{preset.creator}</span>
            </p>
          </div>
        </div>
        
        <span className={`text-[9px] font-mono uppercase font-bold border rounded px-1.5 py-0.5 ${preset.badgeColor || 'border-white/10 text-white'}`}>
          {preset.categoryLabel}
        </span>
      </div>

      {/* Main Interactive Simulation Arena */}
      <div className="p-4 bg-neutral-950/40 text-neutral-200">
        
        {/* CASE 1: Lever Balance Simulator */}
        {preset.simType === 'lever_balance' && (
          <div className="space-y-4">
            <div className="bg-neutral-900/60 p-3 rounded border border-white/5 space-y-2">
              <span className="text-[10px] uppercase font-bold text-teal-400 font-mono tracking-wider block">Bảng điều phối đòn bẩy</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block">Khối lượng Bên Phải (Gây lệch): <strong>{leverMass} kg</strong></label>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="5"
                    value={leverMass}
                    onChange={(e) => {
                      setLeverMass(Number(e.target.value));
                      handleActionTone();
                    }}
                    className="w-full accent-teal-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-neutral-500 font-mono">
                    <span>5kg</span>
                    <span>15kg</span>
                    <span>30kg</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block">Khoảng cách đòn bẩy Bên Phải: <strong>vạch thứ {leverDist} (1-5)</strong></label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={leverDist}
                    onChange={(e) => {
                      setLeverDist(Number(e.target.value));
                      handleActionTone();
                    }}
                    className="w-full accent-teal-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-neutral-500 font-mono">
                    <span>Gần tâm (1)</span>
                    <span>Hàng ngoài (5)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Balance Board in Action */}
            <div className="h-44 bg-neutral-900 border border-white/5 rounded relative flex flex-col justify-end p-4 overflow-hidden select-none">
              
              {/* Physics Formula Reading */}
              <div className="absolute top-3 left-3 right-3 flex justify-between font-mono text-[9px] bg-neutral-950/60 p-1.5 rounded border border-white/5">
                <span className="text-neutral-400 text-left">Đôn trái: <span className="text-rose-400 font-bold">{leftMass}kg × {leftDist}m = {leftTorque} N.m</span></span>
                <span className="text-neutral-400 text-right">Đôn phải: <span className="text-teal-400 font-bold">{leverMass}kg × {leverDist}m = {rightTorque} N.m</span></span>
              </div>

              {/* Pivot Balance central indicator LED */}
              <div className="absolute top-12 left-1/2 transform -translate-x-1/2 text-center text-[10px]">
                {isLeverBalanced ? (
                  <span className="bg-emerald-950 text-emerald-300 border border-emerald-500 px-2 py-0.5 rounded font-mono font-bold uppercase animate-pulse">
                     CÂN BẰNG HOÀN HẢO! 🎉
                  </span>
                ) : rightTorque > leftTorque ? (
                  <span className="bg-red-950 text-red-300 border border-red-500 px-2 py-0.5 rounded font-mono font-bold uppercase">
                    ⚠️ Lệch bên Phải (Nặng hơn)
                  </span>
                ) : (
                  <span className="bg-rose-950 text-rose-300 border border-rose-500 px-2 py-0.5 rounded font-mono font-bold uppercase">
                    ⚠️ Lệch bên Trái (Nhẹ bên Phải)
                  </span>
                )}
              </div>

              {/* The Actual Tilting Beam! */}
              <div 
                className="w-full transition-transform duration-300 ease-out"
                style={{
                  transformOrigin: '50% 100%',
                  transform: isLeverBalanced 
                    ? 'rotate(0deg)' 
                    : rightTorque > leftTorque 
                      ? 'rotate(8deg)' 
                      : 'rotate(-8deg)'
                }}
              >
                {/* The Beam line itself */}
                <div className="h-2 bg-neutral-600 border-t border-white/10 relative">
                  {/* Left block */}
                  <div 
                    className="absolute bottom-2 bg-indigo-600 border border-indigo-400 text-white font-mono font-bold text-[10px] w-12 h-10 flex flex-col items-center justify-center rounded shadow-md"
                    style={{ left: `${50 - leftDist * 9}%`, transform: 'translateX(-50%)' }}
                  >
                    <span>{leftMass}</span>
                    <span className="text-[7px] text-indigo-300">KG</span>
                  </div>

                  {/* Right interactive block */}
                  <div 
                    className="absolute bottom-2 bg-teal-500 border border-teal-300 text-neutral-900 font-mono font-black text-[10px] w-12 rounded shadow-md flex flex-col items-center justify-center transition-all duration-300"
                    style={{ 
                      right: `${50 - leverDist * 9}%`, 
                      transform: 'translateX(50%)',
                      height: `${8 + leverMass * 2}px`
                    }}
                  >
                    <span>{leverMass}</span>
                    <span className="text-[7px] text-teal-900">KG</span>
                  </div>

                  {/* Ruler marks along the bar */}
                  {[1,2,3,4,5].map(v => (
                    <div key={`ml-${v}`} className="absolute w-[2px] h-2 bg-white/20 top-2" style={{ left: `${50 - v * 9}%` }} />
                  ))}
                  {[1,2,3,4,5].map(v => (
                    <div key={`mr-${v}`} className="absolute w-[2px] h-2 bg-white/20 top-2" style={{ right: `${50 - v * 9}%` }} />
                  ))}
                </div>
              </div>

              {/* Fulcrum (The central triangular block pivot) */}
              <div className="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[24px] border-b-neutral-400 mx-auto relative z-10" />
              <div className="h-1 w-24 bg-neutral-500 mx-auto rounded-sm" />
            </div>
          </div>
        )}

        {/* CASE 2: Area Model Algebra Simulator */}
        {preset.simType === 'area_algebra' && (
          <div className="space-y-4">
            <div className="bg-neutral-900/60 p-3 rounded border border-white/5 space-y-2">
              <span className="text-[10px] uppercase font-bold text-rose-400 font-mono tracking-wider block">Kích thước đa thức diện tích</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block font-mono">Bề Rộng (X + A): <strong className="text-rose-400">{baseDimX} + {areaX}</strong></label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={areaX}
                    onChange={(e) => {
                      setAreaX(Number(e.target.value));
                      handleActionTone();
                    }}
                    className="w-full accent-rose-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block font-mono">Bề Cao (Y + B): <strong className="text-violet-400">{baseDimY} + {areaY}</strong></label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={areaY}
                    onChange={(e) => {
                      setAreaY(Number(e.target.value));
                      handleActionTone();
                    }}
                    className="w-full accent-violet-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Visual SVG area layout */}
            <div className="h-44 bg-neutral-900 border border-white/5 rounded p-4 flex flex-col md:flex-row items-center gap-6 overflow-hidden select-none justify-center">
              
              {/* Dynamic 4-box area drawing layout */}
              <div className="flex flex-col border border-white/10 rounded overflow-hidden shadow-md">
                
                {/* Row 1 */}
                <div className="flex">
                  {/* Top-Left: xy constant block */}
                  <div 
                    className="bg-neutral-800 border-r border-b border-white/5 flex items-center justify-center font-mono text-[9px] text-neutral-300 font-bold transition-all duration-300"
                    style={{ width: `${baseDimX * 12}px`, height: `${baseDimY * 12}px` }}
                  >
                    X·Y ({baseDimX * baseDimY})
                  </div>
                  {/* Top-Right: y*A right sidebar */}
                  <div 
                    className="bg-rose-900/40 border-b border-white/5 flex items-center justify-center font-mono text-[9px] text-rose-300 font-bold transition-all duration-300"
                    style={{ width: `${areaX * 12}px`, height: `${baseDimY * 12}px` }}
                  >
                    {areaX}Y ({areaX * baseDimY})
                  </div>
                </div>

                {/* Row 2 */}
                <div className="flex">
                  {/* Bottom-Left: x*B bottom sidebar */}
                  <div 
                    className="bg-violet-900/40 border-r border-white/5 flex items-center justify-center font-mono text-[9px] text-violet-300 font-bold transition-all duration-300"
                    style={{ width: `${baseDimX * 12}px`, height: `${areaY * 12}px` }}
                  >
                    {areaY}X ({areaY * baseDimX})
                  </div>
                  {/* Bottom-Right: A*B product unit */}
                  <div 
                    className="bg-amber-900/50 flex flex-col items-center justify-center font-mono text-[9px] text-amber-300 font-black transition-all duration-300"
                    style={{ width: `${areaX * 12}px`, height: `${areaY * 12}px` }}
                  >
                    <span>{areaX}·{areaY}</span>
                    <span className="text-[7.5px] text-amber-400">({areaX * areaY})</span>
                  </div>
                </div>

              </div>

              {/* Recalculating Algebraic expressions labels */}
              <div className="text-left font-mono space-y-1.5 shrink-0 max-w-xs">
                <span className="text-[9px] text-neutral-500 uppercase font-black">Phân tích đại số</span>
                <div className="text-xs font-black text-rose-300">
                  (X + {areaX})(Y + {areaY})
                </div>
                <div className="text-[10px] text-neutral-400 leading-relaxed space-y-0.5">
                  <div className="text-indigo-400 font-bold">= X·Y + {areaX}·Y + {areaY}·X + ({areaX}·{areaY})</div>
                  <div>= {baseDimX * baseDimY} + {areaX * baseDimY} + {areaY * baseDimX} + {areaX * areaY}</div>
                  <div className="text-emerald-400 font-extrabold text-xs">Tổng diện tích = { (baseDimX + areaX) * (baseDimY + areaY) } ô vuông</div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* CASE 3: Light Refraction Ray Bending Simulator */}
        {preset.simType === 'light_refraction' && (
          <div className="space-y-4">
            <div className="bg-neutral-900/60 p-3 rounded border border-white/5 space-y-2">
              <span className="text-[10px] uppercase font-bold text-blue-400 font-mono tracking-wider block">Quang học: Khúc xạ laser</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block">Góc tới tia Laser (θ₁): <strong>{laserAngle}°</strong></label>
                  <input
                    type="range"
                    min="0"
                    max="80"
                    step="5"
                    value={laserAngle}
                    onChange={(e) => {
                      setLaserAngle(Number(e.target.value));
                      handleActionTone();
                    }}
                    className="w-full accent-blue-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-neutral-500 font-mono">
                    <span>Thẳng đứng (0°)</span>
                    <span>Nằm ngang (80°)</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block">Môi trường khúc xạ dưới: <strong>{medium2 === 'water' ? 'Nước (n=1.33)' : medium2 === 'glass' ? 'Thủy tinh (n=1.50)' : 'Kim cương (n=2.42)'}</strong></label>
                  <div className="flex gap-2">
                    {(['water', 'glass', 'diamond'] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => {
                          setMedium2(m);
                          playPresetTone(580, "sine", 0.05);
                        }}
                        className={`flex-1 py-1 px-2 rounded-sm text-[10px] uppercase font-mono font-bold border transition ${
                          medium2 === m 
                            ? 'bg-blue-600 border-blue-400 text-white' 
                            : 'bg-neutral-900 border-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {m === 'water' ? 'Nước' : m === 'glass' ? 'Thủy tinh' : 'Diamond'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Visual simulation box for Snell's bending ray */}
            <div className="h-44 bg-neutral-900 border border-white/5 rounded relative overflow-hidden select-none flex items-center justify-between p-4">
              
              {/* Left Laser graphic container */}
              <svg className="w-1/2 h-full border-r border-dashed border-white/10" viewBox="0 0 150 150">
                {/* Air top zone */}
                <rect x="0" y="0" width="150" height="75" fill="rgba(255,255,255,0.02)" />
                <text x="5" y="15" className="fill-neutral-500 font-mono text-[8px] uppercase">Vùng 1: Không khí (n₁ = 1.0)</text>
                
                {/* Medium Bottom zone */}
                <rect x="0" y="75" width="150" height="75" fill="rgba(14, 165, 233, 0.1)" />
                <text x="5" y="140" className="fill-blue-400 font-mono text-[8px] uppercase font-extrabold">Vùng 2: {medium2 === 'water' ? 'Nước (n₂=1.33)' : medium2 === 'glass' ? 'T.Tinh (n₂=1.5)' : 'K.Cương (n₂=2.4)'}</text>

                {/* Laser emitter */}
                <circle cx="20" cy="20" r="6" fill="#ef4444" />
                <rect x="14" y="20" width="12" height="4" fill="#1e293b" />

                {/* Normal line */}
                <line x1="75" y1="0" x2="75" y2="150" stroke="rgba(255,255,255,0.2)" strokeDasharray="3,3" />

                {/* Laser Point source -> Interface point (75, 75) */}
                {(() => {
                  const x1 = 75 - 75 * Math.sin(laserAngleRad);
                  const y1 = 75 - 75 * Math.cos(laserAngleRad);
                  
                  const x2 = 75 + 75 * Math.sin(angle2Rad);
                  const y2 = 75 + 75 * Math.cos(angle2Rad);
                  
                  return (
                    <>
                      {/* Incoming Laser beam */}
                      <line x1={x1} y1={y1} x2="75" y2="75" stroke="#ef4444" strokeWidth="2.5" className="animate-pulse" />
                      {/* Bent Refracted laser beam */}
                      <line x1="75" y1="75" x2={x2} y2={y2} stroke="#f43f5e" strokeWidth="2.5" />
                      {/* Reflection beam */}
                      <line x1="75" y1="75" x2={75 + 75 * Math.sin(laserAngleRad)} y2={75 - 75 * Math.cos(laserAngleRad)} stroke="rgba(239, 68, 68, 0.25)" strokeWidth="1" />
                    </>
                  );
                })()}

                {/* Central collision spark */}
                <circle cx="75" cy="75" r="3" fill="#ffffff" />
              </svg>

              {/* Right panel with formulas */}
              <div className="w-1/2 p-3 font-mono space-y-1.5 text-left text-[9px] text-neutral-400">
                <span className="text-[10px] text-blue-400 font-black uppercase">Định luật khúc xạ Snell</span>
                <p className="font-sans text-neutral-200 text-[10px] leading-relaxed">
                  Tia sáng bị gãy tại bề mặt ngăn cách. Chiết suất môi trường càng cao, ánh sáng càng bị uốn sát đường pháp tuyến!
                </p>
                <div className="bg-neutral-950 p-2 rounded space-y-0.5 border border-white/5">
                  <div className="text-rose-300">Góc tới θ₁ = {laserAngle.toFixed(1)}°</div>
                  <div className="text-amber-300">Góc khúc xạ θ₂ = {angle2Deg.toFixed(1)}°</div>
                  <div className="text-emerald-400 font-bold">Lệch góc: {(laserAngle - angle2Deg).toFixed(1)}°</div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* CASE 4: Circuit Construction Simulator */}
        {preset.simType === 'circuit_physics' && (
          <div className="space-y-4">
            <div className="bg-neutral-900/60 p-3 rounded border border-white/5 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-bold text-amber-400 font-mono tracking-wider block">Thiết kế ghép nối Mạch điện</span>
                <button
                  onClick={() => {
                    setCircuitClosed(!circuitClosed);
                    playPresetTone(circuitClosed ? 400 : 700, "sawtooth", 0.1);
                  }}
                  className={`py-0.5 px-2.5 rounded-sm font-mono text-[9px] uppercase font-black border cursor-pointer ${
                    circuitClosed 
                      ? 'bg-rose-950/80 border-rose-500 text-rose-300' 
                      : 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                  }`}
                >
                  {circuitClosed ? "🔌 NGẮT CÔNG TẮC" : "⚡ ĐÓNG CÔNG TẮC"}
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block font-mono">Điện áp nguồn Pin (U): <strong className="text-amber-400">{batteryVolts} Volts</strong></label>
                  <input
                    type="range"
                    min="3"
                    max="24"
                    step="3"
                    value={batteryVolts}
                    onChange={(e) => {
                      setBatteryVolts(Number(e.target.value));
                      handleActionTone();
                    }}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block font-mono">Điện trở bóng đèn (R): <strong className="text-amber-400">{bulbResist} Ω (Ohm)</strong></label>
                  <input
                    type="range"
                    min="2"
                    max="20"
                    step="2"
                    value={bulbResist}
                    onChange={(e) => {
                      setBulbResist(Number(e.target.value));
                      handleActionTone();
                    }}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Visual simulation circuit board */}
            <div className="h-44 bg-neutral-900 border border-white/5 rounded relative flex flex-col md:flex-row items-center justify-between p-4 overflow-hidden select-none">
              
              {/* Left dynamic canvas representation */}
              <div className="w-1/2 h-full relative border border-white/5 rounded bg-neutral-950 flex items-center justify-center p-2">
                
                {/* Circuit wire paths */}
                <div className="absolute w-[110px] h-[70px] border-2 border-neutral-700 rounded-sm flex items-center justify-between">
                  
                  {/* Battery (Left) */}
                  <div className="absolute -left-2 bg-gradient-to-b from-blue-600 to-red-600 border border-neutral-400 text-white font-mono text-[8px] font-bold py-1.5 px-0.5 rounded flex flex-col items-center justify-between" style={{ height: '36px' }}>
                    <span>+</span>
                    <span>-</span>
                  </div>

                  {/* Switch (Top) */}
                  <div className="absolute -top-1.5 left-10 bg-neutral-900 border border-white/10 px-1 hover:border-amber-500 rounded text-[8px] font-mono select-none">
                    {circuitClosed ? (
                      <span className="text-emerald-400">⚡ ĐÓNG</span>
                    ) : (
                      <span className="text-rose-400">🔌 HỞ</span>
                    )}
                  </div>

                  {/* Electron Flow visual simulator dot along wire loop */}
                  {circuitClosed && (
                    <div 
                      className="absolute w-2.5 h-2.5 bg-yellow-400 rounded-full blur-2xs flex items-center justify-center text-[7.5px] font-bold text-neutral-900"
                      style={{
                        animation: `spin 3s linear infinite`,
                        left: `${Math.sin(electronOffset * 0.063) * 45 + 50}px`,
                        top: `${Math.cos(electronOffset * 0.063) * 30 + 30}px`,
                      }}
                    >
                      e
                    </div>
                  )}

                  {/* Lightbulb (Right) */}
                  <div 
                    className="absolute -right-5 top-1/2 transform -translate-y-1/2 flex flex-col items-center"
                  >
                    {/* Glowing lamp flare */}
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all duration-300"
                      style={{
                        backgroundColor: circuitClosed 
                          ? `rgba(251, 191, 36, ${Math.min(1, currentI * 0.3)})` 
                          : 'rgba(255,255,255,0.03)',
                        boxShadow: circuitClosed 
                          ? `0 0 ${currentI * 15}px rgba(251, 191, 36, ${Math.min(1, currentI * 0.4)})` 
                          : 'none',
                        border: circuitClosed ? '1px solid #fbbf24' : '1px solid rgba(255,255,255,0.1)'
                      }}
                    >
                      💡
                    </div>
                  </div>

                </div>

                <div className="absolute bottom-1 right-2 text-[8px] text-neutral-500 font-mono">Dòng Electron (Giả lập)</div>
              </div>

              {/* Right formulas */}
              <div className="w-1/2 p-3 font-mono space-y-1.5 text-left text-[9px] text-neutral-400">
                <span className="text-[10px] text-amber-400 font-black uppercase">Định luật Ôm vật lý (I = U / R)</span>
                <p className="font-sans text-neutral-200 text-[10px] leading-relaxed">
                  Tăng nguồn điện hoặc giảm tải bóng đèn giúp tăng cường cường độ dòng điện đi qua!
                </p>
                <div className="bg-neutral-950 p-2 rounded space-y-0.5 border border-white/5">
                  <div>Cường độ: <span className="text-emerald-400 font-bold">{currentI.toFixed(2)} Ampe</span></div>
                  <div>Công suất tỏa sáng: <span className="text-yellow-400 font-bold">{(currentI * batteryVolts).toFixed(1)} Watts</span></div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* CASE 5: Fraction Pizza Slice Simulator */}
        {preset.simType === 'fraction_pizza' && (
          <div className="space-y-4">
            <div className="bg-neutral-900/60 p-3 rounded border border-white/5 space-y-2">
              <span className="text-[10px] uppercase font-bold text-indigo-400 font-mono tracking-wider block">Phân số Toán học trực quan</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block font-mono">Tử số (Số lát ăn): <strong>{pizzaNumer}</strong></label>
                  <input
                    type="range"
                    min="1"
                    max={pizzaDenom}
                    step="1"
                    value={pizzaNumer}
                    onChange={(e) => {
                      setPizzaNumer(Number(e.target.value));
                      handleActionTone();
                    }}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-neutral-500 font-mono">
                    <span>Ít lát (1)</span>
                    <span>Hết bánh</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block font-mono">Mẫu số (Tổng số phần băm bánh): <strong>{pizzaDenom}</strong></label>
                  <input
                    type="range"
                    min="2"
                    max="12"
                    step="1"
                    value={pizzaDenom}
                    onChange={(e) => {
                      const newDenom = Number(e.target.value);
                      setPizzaDenom(newDenom);
                      if (pizzaNumer > newDenom) {
                        setPizzaNumer(newDenom);
                      }
                      handleActionTone();
                    }}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-neutral-500 font-mono">
                    <span>Chia đôi (2)</span>
                    <span>12 lát mỏng</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual simulation representation - SVG Pizza */}
            <div className="h-44 bg-neutral-900 border border-white/5 rounded relative flex items-center justify-around p-4 overflow-hidden select-none">
              
              {/* Left SVG circular fraction render */}
              <svg className="w-32 h-32" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="#1e1b4b" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                
                {/* Draw D slices using SVG paths */}
                {(() => {
                  const paths = [];
                  for (let i = 0; i < pizzaDenom; i++) {
                    const startAngle = (360 / pizzaDenom) * i - 90;
                    const endAngle = (360 / pizzaDenom) * (i + 1) - 90;
                    
                    const rad1 = (startAngle * Math.PI) / 180;
                    const rad2 = (endAngle * Math.PI) / 180;
                    
                    const x1 = 50 + 42 * Math.cos(rad1);
                    const y1 = 50 + 42 * Math.sin(rad1);
                    const x2 = 50 + 42 * Math.cos(rad2);
                    const y2 = 50 + 42 * Math.sin(rad2);
                    
                    const largeArcFlag = 0;
                    
                    // Slice filled or unfilled depending on Numerator threshold limit
                    const filled = i < pizzaNumer;
                    const pathD = `M 50 50 L ${x1} ${y1} A 42 42 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
                    
                    paths.push(
                      <path
                        key={i}
                        d={pathD}
                        fill={filled ? "#f59e0b" : "#475569"}
                        stroke="#111827"
                        strokeWidth="1.5"
                        opacity={filled ? 0.95 : 0.3}
                        className="transition-all duration-300 hover:opacity-100"
                      />
                    );
                  }
                  return paths;
                })()}

                {/* Inner circular pattern */}
                <circle cx="50" cy="50" r="4" fill="#ef4444" />
              </svg>

              {/* Right percentage reading & dynamic fraction */}
              <div className="text-center space-y-2 select-none">
                <span className="text-[9px] text-neutral-500 uppercase font-mono font-bold block">Biểu thức toán học</span>
                
                {/* Traditional fraction writing block (Numerator over Denominator) */}
                <div className="inline-flex flex-col items-center font-mono">
                  <span className="text-2xl font-black text-amber-400">{pizzaNumer}</span>
                  <div className="w-10 h-0.5 bg-neutral-500 my-0.5" />
                  <span className="text-lg font-bold text-neutral-400">{pizzaDenom}</span>
                </div>

                <div className="text-[10px] text-neutral-300 font-mono">
                  <span>Phần trăm ăn: </span>
                  <span className="text-emerald-400 font-extrabold text-xs">{((pizzaNumer / pizzaDenom) * 100).toFixed(0)}%</span>
                  <p className="text-[9px] text-neutral-500 font-sans mt-1">Đã rút gọn tối ưu: {(pizzaNumer / pizzaDenom).toFixed(2)} chiếc bánh</p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* CASE 6: Gravity & Planet Orbit Simulator */}
        {preset.simType === 'gravity_orbit' && (
          <div className="space-y-4">
            <div className="bg-neutral-900/60 p-3 rounded border border-white/5 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-bold text-purple-400 font-mono tracking-wider block">Hệ hành tinh trọng trường</span>
                
                <button
                  onClick={() => {
                    setOrbitPlaying(!orbitPlaying);
                    playPresetTone(orbitPlaying ? 400 : 700, "sine", 0.05);
                  }}
                  className={`py-0.5 px-2 rounded-sm font-mono text-[9px] uppercase font-bold border cursor-pointer ${
                    orbitPlaying 
                      ? 'bg-amber-950/40 border-amber-500 text-amber-300' 
                      : 'bg-emerald-950/40 border-emerald-500 text-emerald-300'
                  }`}
                >
                  {orbitPlaying ? "⏸️ TẠM DỪNG" : "▶️ TIẾP TỤC"}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block font-mono">Khối lượng Mặt Trời (M): <strong className="text-purple-400">{solarMass.toFixed(1)}x</strong></label>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={solarMass}
                    onChange={(e) => {
                      setSolarMass(Number(e.target.value));
                      handleActionTone();
                    }}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block font-mono">Bán kính quỹ đạo hành tinh (r): <strong className="text-purple-400">{orbitRadius} px</strong></label>
                  <input
                    type="range"
                    min="60"
                    max="140"
                    step="10"
                    value={orbitRadius}
                    onChange={(e) => {
                      setOrbitRadius(Number(e.target.value));
                      handleActionTone();
                    }}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Visual Cosmos orbit tracking map */}
            <div className="h-44 bg-neutral-950 border border-white/5 rounded relative overflow-hidden flex items-center justify-center p-4">
              
              {/* Star universe static particles background */}
              <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900 via-slate-950 to-neutral-950" />

              {/* Sun (Center body) */}
              <div 
                className="absolute text-xl z-15 rounded-full flex items-center justify-center transition-all duration-300"
                style={{
                  width: `${24 * solarMass}px`,
                  height: `${24 * solarMass}px`,
                  boxShadow: `0 0 ${15 * solarMass}px #fbbf24`,
                }}
              >
                ☀️
              </div>

              {/* Planet Orbit trace line */}
              <div 
                className="absolute border border-white/10 border-dashed rounded-full pointer-events-none"
                style={{
                  width: `${orbitRadius * 2}px`,
                  height: `${orbitRadius * 2}px`
                }}
              />

              {/* Rotating Earth */}
              <div 
                className="absolute z-20 flex flex-col items-center"
                style={{
                  transform: `rotate(${orbitAngle}deg) translate(${orbitRadius}px) rotate(${-orbitAngle}deg)`,
                }}
              >
                <span className="text-base">🌍</span>
                <span className="text-[7px] text-neutral-400 font-mono bg-neutral-950/80 px-1 rounded absolute top-5 whitespace-nowrap">T.Đất</span>
              </div>

              {/* Orbital statistics reading overlay */}
              <div className="absolute left-3 top-3 font-mono text-[9px] text-neutral-400 bg-neutral-950/80 p-2 border border-white/5 rounded">
                <div>Gia tốc hướng tâm: <strong>{( (solarMass * 300) / (orbitRadius/10) ).toFixed(2)} m/s²</strong></div>
                <div>Tốc độ dài: <strong>{(Math.sqrt(solarMass) * 100 / (orbitRadius/100)).toFixed(0)} km/giây</strong></div>
              </div>

            </div>
          </div>
        )}

        {/* CASE 7: pH Scale Acid and Base Simulator */}
        {preset.simType === 'ph_scale' && (
          <div className="space-y-4">
            <div className="bg-neutral-900/60 p-3 rounded border border-white/5 space-y-2">
              <span className="text-[10px] uppercase font-bold text-emerald-400 font-mono tracking-wider block">Thang đo pH hoá học dung dịch</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block font-mono">Lựa chọn hóa chất dung dịch test:</label>
                  <select
                    value={selectedLiquidIdx}
                    onChange={(e) => {
                      setSelectedLiquidIdx(Number(e.target.value));
                      playPresetTone(650, "sine", 0.08);
                    }}
                    className="w-full bg-neutral-950 border border-white/10 rounded-sm text-xs py-1.5 px-2 text-white font-sans focus:outline-none focus:border-emerald-500"
                  >
                    {LIQUIDS.map((liq, idx) => (
                      <option key={idx} value={idx} className="bg-neutral-900 text-white">
                        {liq.name} (pH {liq.ph.toFixed(1)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-neutral-400 block font-mono">Thao tác cắm ống cảm ứng:</label>
                  <button
                    onClick={() => {
                      setPhSensorDipped(!phSensorDipped);
                      playPresetTone(phSensorDipped ? 350 : 800, "triangle", 0.1);
                    }}
                    className={`w-full py-1.5 rounded-sm font-mono text-[10px] tracking-wider uppercase font-black border transition ${
                      phSensorDipped 
                        ? 'bg-rose-950/80 border-rose-500 text-rose-300' 
                        : 'bg-emerald-600 hover:bg-emerald-500 border-emerald-400 text-white shadow'
                    }`}
                  >
                    {phSensorDipped ? "🧪 RÚT CẢM BIẾN PH" : "🔬 CẮM ĐẦU DÒ VÀO CỐC"}
                  </button>
                </div>
              </div>
            </div>

            {/* Visual cup with liquid colored according to pH scale */}
            <div className="h-44 bg-neutral-900 border border-white/5 rounded relative flex items-center justify-around p-4 overflow-hidden select-none">
              
              {/* Cup container mockup */}
              <div className="w-24 h-28 border-2 border-t-0 border-white/20 rounded-b-xl relative flex items-end overflow-hidden">
                {/* Fluid level filled representing state */}
                <div 
                  className="w-full transition-all duration-300 relative"
                  style={{
                    height: '65%',
                    backgroundColor: currentPhObj.color,
                    opacity: 0.75,
                  }}
                >
                  <div className="absolute top-0 w-full h-1 bg-white/25 animate-pulse" />
                </div>

                {/* Dipping core probe wire element */}
                <div 
                  className="absolute w-2.5 h-20 bg-neutral-600 rounded-sm transition-all duration-500 flex flex-col justify-end items-center border border-neutral-400"
                  style={{
                    left: '50%',
                    transform: 'translateX(-50%)',
                    top: phSensorDipped ? '15px' : '-45px'
                  }}
                >
                  <div className="w-4 h-4 rounded-full bg-neutral-800 border-2 border-white/20" />
                  <div className="w-1.5 h-4 bg-yellow-400 border border-black/30" />
                </div>
              </div>

              {/* Dynamic Electronic pH Meter Box display */}
              <div className="text-center bg-neutral-950 p-3 rounded-lg border border-white/10 shadow-inner w-44 space-y-1">
                <span className="text-[8px] text-neutral-500 font-mono block uppercase">MÁY ĐO ĐIỆN TỬ</span>
                
                <div className="text-2xl font-black font-mono tracking-widest text-emerald-400 animate-pulse">
                  {phSensorDipped ? currentPhObj.ph.toFixed(2) : "---"}
                </div>

                <div className="text-[9px] font-mono text-neutral-300 min-h-[30px] flex items-center justify-center">
                  {phSensorDipped ? (
                    <div>
                      <div className="text-amber-400 font-extrabold uppercase font-sans">
                        {currentPhObj.ph < 6 ? "Axit mạnh 🔥" : currentPhObj.ph > 8 ? "Bazơ / Kiềm mạnh 🧼" : "Môi trường Trung tính 🌱"}
                      </div>
                      <p className="text-[7.5px] text-neutral-500">Màu pH tỷ lệ đối khớp với bảng chỉ thị màu</p>
                    </div>
                  ) : (
                    <span className="text-neutral-500">Khô cảm biến, cắm vào đi bấy!</span>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* DEFAULT FALLBACK: Standard mascot display for character types */}
        {(!preset.simType || preset.category === 'character' || preset.category === 'avatar' || preset.category === 'symbol' || preset.category === 'illustration') && (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-3">
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${preset.badgeColor || 'from-indigo-600 to-indigo-800'} flex items-center justify-center text-5xl shadow-2xl relative group-hover:scale-105 transition duration-300 select-none animate-bounce`}>
              {preset.visualIcon}
            </div>
            
            <div className="max-w-md">
              <h5 className="font-extrabold text-white text-xs uppercase font-mono tracking-wide mb-1">
                {preset.name}
              </h5>
              <p className="text-[11px] text-neutral-400 leading-normal font-sans">
                {preset.desc}
              </p>
              <p className="text-[9px] text-neutral-500 font-mono mt-2">
                Hỗ trợ độ phân giải Retina mượt mà, sẵn sàng trình bày bài học.
              </p>
            </div>
          </div>
        )}

      </div>

      {/* Editor custom config options */}
      {isElSelected && viewMode === 'edit' && (
        <div className="p-3 bg-neutral-900 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] font-mono">
          <span className="text-neutral-400">⚡ Muốn đổi sang đối tượng khác hoặc thí nghiệm ảo Colorado khác ?</span>
          <button
            onClick={() => {
              // Custom logic in parent or direct call
              // We'll hook an action in CourseHub
              (window as any)._openObjectLibraryFromEl && (window as any)._openObjectLibraryFromEl();
            }}
            className="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-xs font-bold uppercase transition select-none cursor-pointer"
          >
            Mở Kho Đối Tượng Khác
          </button>
        </div>
      )}

    </div>
  );
}
