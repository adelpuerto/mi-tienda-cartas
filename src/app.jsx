import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, Download, RotateCcw, Sparkles, Upload, 
  Zap, Droplets, Flame, Leaf, Eye, Skull, Star, 
  Move, ZoomIn, Palette, Layers, Layout, 
  Shield, Swords, Ghost, Crown, ChevronDown, CheckCircle2, X, ArrowRight, Info, Maximize, Minimize, Edit3, Image as ImageIcon, Type, Loader2
} from 'lucide-react';

// Componente externo para inputs
const FocusInput = ({ section, activeFocus, setActiveFocus, children }) => (
  <div 
    onFocus={() => setActiveFocus(section)} 
    className={`transition-all duration-300 ${activeFocus === section ? 'ring-2 ring-indigo-500 rounded-lg bg-slate-800/50 p-2 -m-2' : ''}`}
  >
    {children}
  </div>
);

// Componente de Encabezado
const StepHeader = ({ stepNumber, title, isActive, isCompleted, onClick }) => (
  <div 
      onClick={onClick}
      className={`
          px-5 py-4 flex items-center justify-between cursor-pointer transition-all duration-300 select-none
          ${isActive ? 'bg-slate-800/80 border-b border-slate-700/50' : 'bg-[#1e293b] hover:bg-slate-800'}
          ${isActive ? 'border-l-4 border-l-indigo-500' : isCompleted ? 'border-l-4 border-l-green-500' : ''}
      `}
  >
      <div className="flex items-center gap-3">
          <div className={`
              w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all
              ${isCompleted && !isActive ? 'bg-green-500 text-black' : isActive ? 'bg-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'bg-slate-700 text-slate-400'}
          `}>
              {isCompleted && !isActive ? <CheckCircle2 size={16} /> : stepNumber}
          </div>
          <span className={`text-sm font-bold uppercase tracking-wide ${isActive ? 'text-white' : 'text-slate-400'}`}>
              {title}
          </span>
      </div>
      <div className="text-slate-500 transition-transform duration-300">
          {isActive ? <ChevronDown size={20} className="transform rotate-180" /> : <ChevronDown size={20} />}
      </div>
  </div>
);

const App = () => {
  const [viewMode, setViewMode] = useState('edit');
  const cardRef = useRef(null);
  
  const [activeFocus, setActiveFocus] = useState(null); 
  const [isMobile, setIsMobile] = useState(false);
  const [fullScreenPreview, setFullScreenPreview] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isLibraryLoaded, setIsLibraryLoaded] = useState(false);
  
  const [currentStep, setCurrentStep] = useState(1);
  const controlsTopRef = useRef(null);

  // 1. CARGA ROBUSTA DE LIBRERÍA DE DESCARGA
  useEffect(() => {
    if (window.html2canvas) {
      setIsLibraryLoaded(true);
      return;
    }
    const script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
    script.async = true;
    script.onload = () => setIsLibraryLoaded(true);
    script.onerror = () => console.error("Error cargando html2canvas");
    document.body.appendChild(script);
  }, []);

  // Detectar móvil
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const templatesConfig = {
    pokemon: {
      label: "Pokémon",
      icon: <Zap size={24} />,
      color: "text-yellow-400",
      variants: [
        { id: 'base', name: 'Base Set (1999)', desc: 'Réplica clásica idéntica' },
        { id: 'modern', name: 'Illustration Rare', desc: 'Arte completo (Full Art)' },
        { id: 'dark', name: 'Team Rocket', desc: 'Edición oscura' },
      ]
    },
    yugioh: {
      label: "Yu-Gi-Oh!",
      icon: <Eye size={24} />,
      color: "text-orange-400",
      variants: [
        { id: 'effect', name: 'Effect Monster', desc: 'El clásico color naranja' },
        { id: 'fusion', name: 'Fusion Deck', desc: 'Marco violeta místico' },
        { id: 'xyz', name: 'Xyz Black', desc: 'Marco negro invertido' },
      ]
    },
    magic: {
      label: "Magic",
      icon: <Flame size={24} />,
      color: "text-red-400",
      variants: [
        { id: 'modern', name: 'Modern Frame', desc: 'Estilo actual' },
        { id: 'old', name: 'Old School', desc: 'Borde marrón clásico' },
      ]
    },
    topps: {
      label: "Topps",
      icon: <Star size={24} />,
      color: "text-blue-400",
      variants: [
        { id: 'chrome', name: 'Chrome Tech', desc: 'Metálico brillante' },
        { id: 'vintage', name: '1952 Vintage', desc: 'Cartón antiguo' },
      ]
    }
  };

  const colorThemes = {
    red: { bg: "from-red-600 to-orange-600", main: "#ef4444", accent: "#7f1d1d" },
    blue: { bg: "from-blue-600 to-cyan-600", main: "#3b82f6", accent: "#1e3a8a" },
    green: { bg: "from-green-600 to-emerald-600", main: "#22c55e", accent: "#14532d" },
    yellow: { bg: "from-yellow-400 to-amber-500", main: "#eab308", accent: "#713f12" },
    purple: { bg: "from-purple-600 to-pink-600", main: "#a855f7", accent: "#581c87" },
    dark: { bg: "from-slate-800 to-black", main: "#1f2937", accent: "#000000" },
    gold: { bg: "from-yellow-200 via-yellow-400 to-yellow-600", main: "#ca8a04", accent: "#854d0e" },
    white: { bg: "from-slate-100 to-slate-300", main: "#e2e8f0", accent: "#94a3b8" },
  };

  const [cardData, setCardData] = useState({
    template: 'pokemon', 
    variant: 'base', 
    name: "Tu Nombre",
    subTitle: "Entrenador Básico", 
    hp: "120", 
    def: "2000",
    theme: "red", 
    image: null,
    imageSettings: { x: 0, y: 0, scale: 1, fit: 'contain' },
    abilityTitle: "Habilidad Especial",
    abilityText: "Describe aquí una habilidad única.",
    attackName: "Ataque Principal",
    description: "Describe el efecto de tu ataque principal aquí.",
    infoText: "Altura: 1.70m, Peso: 70kg",
    flavorText: "Una breve historia o descripción del personaje.",
    illustrator: "Tu Firma",
    cardNumber: "001/151",
    rarity: "★",
    isHolo: true,
    selectedIcon: "flame"
  });

  const handleTemplateChange = (newTemplate) => {
    setCardData(prev => ({ ...prev, template: newTemplate, variant: templatesConfig[newTemplate].variants[0].id }));
  };

  const handleVariantChange = (newVariant) => {
    setCardData(prev => ({ ...prev, variant: newVariant }));
    setCurrentStep(2); 
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCardData(prev => ({ ...prev, image: reader.result, imageSettings: { x: 0, y: 0, scale: 1, fit: 'contain' } }));
        setActiveFocus('image'); 
      };
      reader.readAsDataURL(file);
    }
  };

  const updateImagePos = (key, value) => {
    setCardData(prev => ({ ...prev, imageSettings: { ...prev.imageSettings, [key]: value } }));
  };

  const handleDownload = async () => {
    setActiveFocus(null); 
    setFullScreenPreview(false);
    setIsDownloading(true);

    if (!window.html2canvas) {
      alert("Espera un momento, cargando recursos...");
      setIsDownloading(false);
      return;
    }

    try {
      await new Promise(r => setTimeout(r, 800));
      
      const canvas = await window.html2canvas(cardRef.current, { 
        scale: 3, 
        backgroundColor: null, 
        useCORS: true, 
        logging: false,
        letterRendering: true, 
        scrollY: -window.scrollY
      });
      
      const link = document.createElement('a');
      link.download = `${cardData.name.replace(/\s+/g, '_')}_Card.png`;
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error(error);
      alert("Error al generar la imagen. Intenta de nuevo.");
    } finally {
      setIsDownloading(false);
    }
  };

  const iconMap = {
    flame: <Flame className="w-full h-full" />,
    droplets: <Droplets className="w-full h-full" />,
    leaf: <Leaf className="w-full h-full" />,
    zap: <Zap className="w-full h-full" />,
    skull: <Skull className="w-full h-full" />,
    eye: <Eye className="w-full h-full" />,
    star: <Star className="w-full h-full" />,
    sword: <Swords className="w-full h-full" />,
    shield: <Shield className="w-full h-full" />,
    ghost: <Ghost className="w-full h-full" />,
    crown: <Crown className="w-full h-full" />,
  };

  const getZoomStyle = () => {
    if (isMobile && fullScreenPreview) {
        return { transform: 'scale(0.85) translateY(0)', opacity: 1, zIndex: 50 };
    }
    if (!activeFocus) {
        return { 
            transform: isMobile ? 'scale(0.55) translateY(0)' : 'scale(1) translateY(0)', 
            opacity: 1 
        };
    }
    const configs = {
      header: { transform: isMobile ? 'scale(0.9) translateY(35%)' : 'scale(1.5) translateY(25%)' },
      image: { transform: isMobile ? 'scale(0.9) translateY(10%)' : 'scale(1.2) translateY(5%)' },
      body: { transform: isMobile ? 'scale(0.9) translateY(-10%)' : 'scale(1.4) translateY(-15%)' },
      footer: { transform: isMobile ? 'scale(0.9) translateY(-30%)' : 'scale(1.5) translateY(-35%)' }
    };
    return { ...configs[activeFocus], opacity: 1 };
  };

  // ... (renderStep1, renderStep2, renderStep3 functions se mantienen igual) ...
  const renderStep1 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(templatesConfig).map(([key, config]) => (
            <button
                key={key}
                onClick={() => handleTemplateChange(key)}
                className={`group relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 ${cardData.template === key ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_0_25px_rgba(99,102,241,0.25)] scale-[1.05] z-10' : 'border-slate-700 bg-slate-800/50 text-slate-500 hover:border-indigo-400 hover:text-white hover:bg-slate-800 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(99,102,241,0.15)]'}`}
            >
                <div className={`mb-2 transition-colors duration-300 ${cardData.template === key ? 'text-indigo-400' : 'text-slate-400 group-hover:text-indigo-400'}`}>{config.icon}</div>
                <span className={`text-[10px] font-extrabold uppercase tracking-wider ${cardData.template === key ? 'text-white' : 'group-hover:text-white'}`}>{config.label}</span>
            </button>
        ))}
        </div>
        <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Selecciona Diseño</label>
            <div className="space-y-2">
                {templatesConfig[cardData.template].variants.map((variant) => (
                    <button key={variant.id} onClick={() => handleVariantChange(variant.id)} className={`w-full flex items-center px-4 py-4 rounded-xl border transition-all duration-200 text-left group relative overflow-hidden ${cardData.variant === variant.id ? 'border-indigo-500 bg-indigo-900/20 shadow-md ring-1 ring-indigo-500/20' : 'border-slate-700 bg-slate-800/30 hover:bg-slate-800 hover:border-slate-500 hover:pl-5'}`}>
                        <div className={`absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 transition-all duration-300 ${cardData.variant === variant.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}></div>
                        <div><div className={`text-sm font-bold ${cardData.variant === variant.id ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>{variant.name}</div><div className="text-[10px] text-slate-500 group-hover:text-slate-400">{variant.desc}</div></div>
                        {cardData.variant === variant.id && <CheckCircle2 size={18} className="ml-auto text-indigo-500" />}
                    </button>
                ))}
            </div>
        </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4" onMouseEnter={() => setActiveFocus('image')}>
      <div className="flex flex-col gap-4">
         <div className="relative w-full h-40 flex-shrink-0 bg-slate-800 rounded-xl overflow-hidden border-2 border-dashed border-slate-600 hover:border-indigo-500 hover:bg-slate-800/80 cursor-pointer group shadow-inner transition-colors">
            <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
            {cardData.image ? <img src={cardData.image} className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" /> : null}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"><Upload size={24} className="mb-2 text-indigo-400" /><span className="text-[10px] font-bold uppercase text-white shadow-sm">{cardData.image ? "Cambiar Foto" : "Subir Foto"}</span></div>
         </div>
         <div className="flex-1 w-full space-y-4 bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
            <div className="flex gap-2">
               <button onClick={() => updateImagePos('fit', 'cover')} className={`flex-1 py-2 text-[10px] font-bold rounded-lg border transition-all ${cardData.imageSettings.fit === 'cover' ? 'bg-indigo-600 border-indigo-500 text-white shadow-md' : 'bg-slate-800 border-slate-600 text-slate-400 hover:bg-slate-700'}`}><Maximize size={12} className="inline mr-1"/> Rellenar</button>
               <button onClick={() => updateImagePos('fit', 'contain')} className={`flex-1 py-2 text-[10px] font-bold rounded-lg border transition-all ${cardData.imageSettings.fit === 'contain' ? 'bg-indigo-600 border-indigo-500 text-white shadow-md' : 'bg-slate-800 border-slate-600 text-slate-400 hover:bg-slate-700'}`}><Minimize size={12} className="inline mr-1"/> Completo</button>
            </div>
            <div><div className="flex justify-between text-[10px] text-slate-500 font-bold mb-1"><span>ZOOM</span><span>{cardData.imageSettings.scale}x</span></div><input type="range" min="0.5" max="5" step="0.1" value={cardData.imageSettings.scale} onChange={(e) => updateImagePos('scale', parseFloat(e.target.value))} className="w-full accent-indigo-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer mb-3"/></div>
            <div className="flex gap-2">
               <div className="flex-1"><div className="text-[10px] text-slate-500 font-bold mb-1">POS X</div><input type="range" min="-100" max="100" value={cardData.imageSettings.x} onChange={(e) => updateImagePos('x', parseFloat(e.target.value))} className="w-full accent-indigo-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"/></div>
               <div className="flex-1"><div className="text-[10px] text-slate-500 font-bold mb-1">POS Y</div><input type="range" min="-100" max="100" value={cardData.imageSettings.y} onChange={(e) => updateImagePos('y', parseFloat(e.target.value))} className="w-full accent-indigo-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"/></div>
            </div>
         </div>
      </div>
      <div>
         <label className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Color Principal</label>
         <div className="flex flex-wrap gap-2">{Object.keys(colorThemes).map(themeKey => (<button key={themeKey} onClick={() => setCardData({...cardData, theme: themeKey})} className={`w-10 h-10 rounded-full border-2 transition-all duration-300 hover:scale-110 bg-gradient-to-br ${colorThemes[themeKey].bg} ${cardData.theme === themeKey ? 'border-white ring-2 ring-indigo-500/50 scale-110 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`} />))}</div>
         <button onClick={() => { setCurrentStep(3); setActiveFocus(null); }} className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 mt-4 active:scale-95 transition-all">Confirmar y Seguir <ArrowRight size={16} /></button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 pb-10">
      <div className="space-y-3">
         <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-700 block pb-1">Encabezado</span>
         <FocusInput section="header" activeFocus={activeFocus} setActiveFocus={setActiveFocus}>
           <label className="block text-[10px] font-bold text-slate-400 mb-1">Nombre</label>
           <input type="text" value={cardData.name} onChange={(e) => setCardData({...cardData, name: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm focus:border-indigo-500 outline-none transition-colors"/>
         </FocusInput>
         <div className="grid grid-cols-2 gap-3">
            <FocusInput section="header" activeFocus={activeFocus} setActiveFocus={setActiveFocus}>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">{cardData.template === 'yugioh' ? 'ATK' : 'HP'}</label>
              <input type="text" value={cardData.hp} onChange={(e) => setCardData({...cardData, hp: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm font-mono"/>
            </FocusInput>
            <FocusInput section="header" activeFocus={activeFocus} setActiveFocus={setActiveFocus}>
               <label className="block text-[10px] font-bold text-slate-400 mb-1">Icono</label>
               <div className="relative">
                  <select value={cardData.selectedIcon} onChange={(e) => setCardData({...cardData, selectedIcon: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm appearance-none outline-none focus:border-indigo-500">
                    {Object.keys(iconMap).map(k => <option key={k} value={k}>{k.toUpperCase()}</option>)}
                  </select>
                  <div className="absolute right-3 top-2 pointer-events-none text-slate-500"><ChevronDown size={14} /></div>
               </div>
            </FocusInput>
         </div>
         <FocusInput section="header" activeFocus={activeFocus} setActiveFocus={setActiveFocus}>
           <label className="block text-[10px] font-bold text-slate-400 mb-1">Subtítulo / Etapa</label>
           <input type="text" value={cardData.subTitle} onChange={(e) => setCardData({...cardData, subTitle: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm focus:border-indigo-500 outline-none"/>
         </FocusInput>
         {cardData.template === 'pokemon' && (
           <FocusInput section="header" activeFocus={activeFocus} setActiveFocus={setActiveFocus}>
             <label className="block text-[10px] font-bold text-slate-400 mb-1">Info Dorada (Peso/Altura)</label>
             <input type="text" value={cardData.infoText} onChange={(e) => setCardData({...cardData, infoText: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm focus:border-indigo-500 outline-none"/>
           </FocusInput>
         )}
      </div>
      <div className="space-y-3">
         <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-700 block pb-1">Habilidades</span>
         <div className="p-3 border border-slate-700/50 rounded-lg bg-slate-800/30">
           <FocusInput section="body" activeFocus={activeFocus} setActiveFocus={setActiveFocus}>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">Habilidad 1: Título</label>
              <input type="text" value={cardData.abilityTitle} onChange={(e) => setCardData({...cardData, abilityTitle: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-1.5 text-white text-sm mb-2 focus:border-indigo-500 outline-none"/>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">Descripción</label>
              <textarea value={cardData.abilityText} onChange={(e) => setCardData({...cardData, abilityText: e.target.value})} rows={2} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-1.5 text-xs text-slate-300 focus:border-indigo-500 outline-none resize-none"/>
           </FocusInput>
         </div>
         <div className="p-3 border border-slate-700/50 rounded-lg bg-slate-800/30">
           <FocusInput section="body" activeFocus={activeFocus} setActiveFocus={setActiveFocus}>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">Habilidad 2: Título</label>
              <input type="text" value={cardData.attackName} onChange={(e) => setCardData({...cardData, attackName: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-1.5 text-white text-sm mb-2 focus:border-indigo-500 outline-none"/>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">Descripción</label>
              <textarea value={cardData.description} onChange={(e) => setCardData({...cardData, description: e.target.value})} rows={2} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-1.5 text-xs text-slate-300 focus:border-indigo-500 outline-none resize-none"/>
           </FocusInput>
         </div>
      </div>
      <div className="space-y-3">
         <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-700 block pb-1">Pie de Carta</span>
         <FocusInput section="footer" activeFocus={activeFocus} setActiveFocus={setActiveFocus}>
            <label className="block text-[10px] font-bold text-slate-400 mb-1">Texto de Sabor (Abajo)</label>
            <textarea value={cardData.flavorText} onChange={(e) => setCardData({...cardData, flavorText: e.target.value})} rows={2} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-xs text-slate-300 focus:border-indigo-500 outline-none resize-none"/>
         </FocusInput>
         <div className="grid grid-cols-2 gap-3">
            <FocusInput section="footer" activeFocus={activeFocus} setActiveFocus={setActiveFocus}>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">{cardData.template === 'yugioh' ? 'DEF' : 'Ilustrador'}</label>
              <input type="text" value={cardData.template === 'yugioh' ? cardData.def : cardData.illustrator} onChange={(e) => setCardData(cardData.template === 'yugioh' ? {...cardData, def: e.target.value} : {...cardData, illustrator: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm"/>
            </FocusInput>
            <div className="grid grid-cols-2 gap-2">
               <FocusInput section="footer" activeFocus={activeFocus} setActiveFocus={setActiveFocus}>
                 <label className="block text-[10px] font-bold text-slate-400 mb-1">Rareza</label>
                 <input type="text" value={cardData.rarity} onChange={(e) => setCardData({...cardData, rarity: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm text-center"/>
               </FocusInput>
               <FocusInput section="footer" activeFocus={activeFocus} setActiveFocus={setActiveFocus}>
                 <label className="block text-[10px] font-bold text-slate-400 mb-1">Número</label>
                 <input type="text" value={cardData.cardNumber} onChange={(e) => setCardData({...cardData, cardNumber: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded px-3 py-2 text-white text-sm text-center"/>
               </FocusInput>
            </div>
         </div>
      </div>
      <div className="pt-2 border-t border-slate-700">
        <div className="flex items-center gap-3 p-3 bg-indigo-900/20 rounded-xl border border-indigo-500/20">
            <input type="checkbox" id="holoToggle" checked={cardData.isHolo} onChange={(e) => setCardData({...cardData, isHolo: e.target.checked})} className="h-4 w-4 accent-indigo-500 cursor-pointer"/>
            <label htmlFor="holoToggle" className="text-xs font-bold text-indigo-300 cursor-pointer select-none flex-1">Efecto Holográfico Premium</label>
            <Sparkles size={14} className="text-indigo-400" />
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen bg-[#0f172a] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white ${isMobile ? 'overflow-hidden fixed inset-0' : 'pb-20'}`}>
      
      {/* Navbar */}
      <nav className="bg-[#1e293b]/90 backdrop-blur-md border-b border-slate-700/50 px-4 py-3 sticky top-0 z-[60] shadow-xl flex justify-between items-center h-[60px]">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-500/20">
            <Layers size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight leading-none">Card Studio</h1>
            <p className="text-[9px] text-indigo-400 font-medium tracking-widest uppercase">Local Edition</p>
          </div>
        </div>
        <div className="flex gap-2">
          {viewMode === 'edit' ? (
            <button 
                onClick={() => { setActiveFocus(null); setViewMode('final'); }} 
                className={`bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-full font-bold text-sm transition-all shadow-lg flex items-center gap-2 ${currentStep < 3 ? 'opacity-50 cursor-not-allowed' : 'animate-pulse hover:animate-none'}`} 
                disabled={currentStep < 3}
            >
              {isDownloading ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
              <span>Finalizar</span>
            </button>
          ) : (
             <button onClick={() => setViewMode('edit')} className="bg-slate-800 border border-slate-600 text-slate-300 hover:text-white px-4 py-2 rounded-full font-bold text-sm transition-all flex items-center gap-2">
              <RotateCcw size={16} /> <span>Editar</span>
            </button>
          )}
        </div>
      </nav>

      {/* MOBILE LAYOUT (STUDIO MODE) */}
      {isMobile && viewMode === 'edit' ? (
        <div className="flex flex-col h-[calc(100vh-60px)]">
            {/* Top: Card Preview */}
            <div className={`flex-1 relative flex items-center justify-center bg-slate-950 overflow-hidden transition-all duration-500 ${fullScreenPreview ? 'z-50 bg-black fixed inset-0 top-[60px]' : ''}`}>
                <button 
                    onClick={() => setFullScreenPreview(!fullScreenPreview)}
                    className="absolute top-4 right-4 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-md p-2 rounded-full text-white border border-white/10"
                >
                    {fullScreenPreview ? <Minimize size={20} /> : <Maximize size={20} />}
                </button>
                <div 
                    className="relative z-10 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-xl"
                    style={getZoomStyle()}
                >
                    <div className="transform transition-transform">
                        {cardData.template === 'pokemon' && <PokemonTemplate data={cardData} iconMap={iconMap} themes={colorThemes} />}
                        {cardData.template === 'yugioh' && <YugiohTemplate data={cardData} iconMap={iconMap} themes={colorThemes} />}
                        {cardData.template === 'topps' && <ToppsTemplate data={cardData} iconMap={iconMap} themes={colorThemes} />}
                        {cardData.template === 'magic' && <MagicTemplate data={cardData} iconMap={iconMap} themes={colorThemes} />}
                    </div>
                </div>
            </div>
            {/* Bottom: Controls Drawer */}
            {!fullScreenPreview && (
                <div className="h-[45vh] bg-[#1e293b] rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.5)] flex flex-col z-20 animate-in slide-in-from-bottom-full duration-500">
                    <div className="flex justify-around items-center border-b border-slate-700/50 px-2 py-3 bg-slate-800/50 rounded-t-3xl">
                        {[1, 2, 3].map(step => (
                            <button
                                key={step}
                                onClick={() => setCurrentStep(step)}
                                className={`flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-all ${currentStep === step ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
                            >
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 ${currentStep === step ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-600 bg-slate-800'}`}>
                                    {step === 1 ? <Layout size={12} /> : step === 2 ? <ImageIcon size={12} /> : <Type size={12} />}
                                </div>
                                <span className="text-[9px] font-bold uppercase tracking-wider">
                                    {step === 1 ? 'Estilo' : step === 2 ? 'Arte' : 'Datos'}
                                </span>
                            </button>
                        ))}
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 custom-scrollbar pb-20 bg-[#1e293b]">
                        {currentStep === 1 && renderStep1()}
                        {currentStep === 2 && renderStep2()}
                        {currentStep === 3 && renderStep3()}
                    </div>
                </div>
            )}
        </div>
      ) : (
        /* DESKTOP LAYOUT (Original) */
        <main className="max-w-[1400px] mx-auto p-0 md:p-6 lg:p-8">
            {viewMode === 'edit' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* LEFT CONTROLS */}
                    <div className="lg:col-span-5 space-y-4 animate-fade-in-up">
                        <div className="bg-[#1e293b] rounded-2xl shadow-xl border border-slate-700/50 overflow-hidden transition-all duration-300">
                            <StepHeader stepNumber={1} title="Estilo & Universo" isActive={currentStep === 1} isCompleted={currentStep > 1} onClick={() => setCurrentStep(1)} />
                            {currentStep === 1 && <div className="p-5">{renderStep1()}</div>}
                        </div>
                        <div className="bg-[#1e293b] rounded-2xl shadow-xl border border-slate-700/50 overflow-hidden transition-all duration-300">
                            <StepHeader stepNumber={2} title="Arte & Imagen" isActive={currentStep === 2} isCompleted={currentStep > 2} onClick={() => setCurrentStep(2)} />
                            {currentStep === 2 && <div className="p-5 bg-slate-900/30">{renderStep2()}</div>}
                        </div>
                        <div className="bg-[#1e293b] rounded-2xl shadow-xl border border-slate-700/50 overflow-hidden transition-all duration-300">
                            <StepHeader stepNumber={3} title="Datos de la Carta" isActive={currentStep === 3} isCompleted={currentStep > 3} onClick={() => setCurrentStep(3)} />
                            {currentStep === 3 && <div className="p-5">{renderStep3()}</div>}
                        </div>
                    </div>
                    {/* RIGHT PREVIEW */}
                    <div className="lg:col-span-7 sticky top-24 flex flex-col items-center justify-start perspective-container min-h-[600px]">
                        <div className={`absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-0 transition-opacity duration-500 pointer-events-none rounded-3xl ${activeFocus ? 'opacity-100' : 'opacity-0'}`}></div>
                        {!activeFocus && <div className="absolute top-0 animate-fade-in text-center z-10"><span className="bg-[#1e293b] text-indigo-300 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-indigo-500/30 shadow-lg">Vista Previa</span></div>}
                        {activeFocus && <button onClick={() => setActiveFocus(null)} className="absolute top-4 right-4 z-50 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-all animate-in fade-in zoom-in shadow-lg" title="Ver carta completa"><X size={20} /></button>}
                        <div className="relative z-10 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-xl mt-10" style={getZoomStyle()}>
                            <div className="transform transition-transform">
                                {cardData.template === 'pokemon' && <PokemonTemplate data={cardData} iconMap={iconMap} themes={colorThemes} />}
                                {cardData.template === 'yugioh' && <YugiohTemplate data={cardData} iconMap={iconMap} themes={colorThemes} />}
                                {cardData.template === 'topps' && <ToppsTemplate data={cardData} iconMap={iconMap} themes={colorThemes} />}
                                {cardData.template === 'magic' && <MagicTemplate data={cardData} iconMap={iconMap} themes={colorThemes} />}
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                /* FINAL VIEW (Desktop & Mobile shared) */
                <div className="flex flex-col items-center justify-center min-h-[70vh] animate-fade-in text-center pt-10 pb-20">
                    <div className="bg-indigo-500/10 p-4 rounded-full mb-6"><CheckCircle2 size={48} className="text-green-400" /></div>
                    <h2 className="text-4xl font-extrabold text-white mb-2 tracking-tight">¡Carta Lista!</h2>
                    <p className="text-slate-400 max-w-md mx-auto mb-12 text-sm">Descárgala para compartir o imprimir.</p>
                    {/* ENVOLTORIO DE CAPTURA LIMPIO */}
                    <div className="relative group mb-16 z-10">
                        <div className="absolute -inset-20 bg-indigo-500/20 rounded-full blur-[100px] opacity-40 group-hover:opacity-60 transition-opacity"></div>
                        {/* 1. Contenedor Visual (Escalado) */}
                        <div className="inline-block transform scale-110 md:scale-125 shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-xl overflow-hidden">
                            {/* 2. Contenedor de Captura (Tamaño Original) */}
                            <div ref={cardRef} className="w-[340px] h-[480px] bg-black relative">
                                {cardData.template === 'pokemon' && <PokemonTemplate data={cardData} iconMap={iconMap} themes={colorThemes} isFinal />}
                                {cardData.template === 'yugioh' && <YugiohTemplate data={cardData} iconMap={iconMap} themes={colorThemes} isFinal />}
                                {cardData.template === 'topps' && <ToppsTemplate data={cardData} iconMap={iconMap} themes={colorThemes} isFinal />}
                                {cardData.template === 'magic' && <MagicTemplate data={cardData} iconMap={iconMap} themes={colorThemes} isFinal />}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 relative z-20">
                        <button 
                            onClick={handleDownload} 
                            disabled={!isLibraryLoaded || isDownloading}
                            className={`bg-white text-slate-900 hover:bg-indigo-50 px-8 py-3.5 rounded-full font-bold shadow-xl flex items-center justify-center gap-3 transform hover:-translate-y-1 transition-all ${!isLibraryLoaded || isDownloading ? 'opacity-75 cursor-not-allowed' : ''}`}
                        >
                            {isDownloading ? <Loader2 className="animate-spin" size={20} /> : <Download size={20} />}
                            {isDownloading ? "Generando..." : "Descargar PNG"}
                        </button>
                        <button onClick={() => setViewMode('edit')} className="px-8 py-3.5 rounded-full font-bold text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 transition-colors">Hacer Otra</button>
                    </div>
                </div>
            )}
        </main>
      )}
      <style jsx global>{`
        .perspective-container { perspective: 2000px; }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #1e293b; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #475569; border-radius: 10px; }
        .text-outline { text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, 0 2px 4px rgba(0,0,0,0.5); }
      `}</style>
    </div>
  );
};

// ... (Auxiliares sin cambios: HoloOverlay, CardWrapper, CardImage) ...
const HoloOverlay = ({ active }) => active ? (
  <div className="absolute inset-0 z-30 pointer-events-none rounded-xl overflow-hidden">
    <div className="absolute inset-0 mix-blend-color-dodge opacity-50 bg-gradient-to-tr from-transparent via-white/20 to-transparent holo-sheen" />
    <div className="absolute inset-0 mix-blend-overlay opacity-30 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 bg-[length:200%_200%] holo-rainbow" />
    <div className="absolute inset-0 mix-blend-color-dodge opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
    <div className="absolute inset-0 border border-white/20 rounded-xl mix-blend-overlay"></div>
  </div>
) : null;

const CardWrapper = ({ children, isHolo }) => {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotate({ x: ((y - centerY) / centerY) * -14, y: ((x - centerX) / centerX) * 14 });
    cardRef.current.style.setProperty('--sheen-x', `${x}px`);
    cardRef.current.style.setProperty('--bg-x', `${(x / rect.width) * 100}%`);
    cardRef.current.style.setProperty('--bg-y', `${(y / rect.height) * 100}%`);
  };
  return (
    <div className="perspective-1000" onMouseMove={handleMouseMove} onMouseLeave={() => setRotate({ x: 0, y: 0 })}>
      <div ref={cardRef} className="relative transition-transform duration-75 ease-out shadow-2xl rounded-xl overflow-hidden bg-black" style={{ width: '340px', height: '480px', transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)` }}>
        {children} <HoloOverlay active={isHolo} />
        <style jsx>{`.holo-sheen { background: radial-gradient(circle at var(--sheen-x, 50%) var(--sheen-y, 50%), rgba(255,255,255,0.7) 0%, transparent 50%); } .holo-rainbow { background-position: var(--bg-x) var(--bg-y); } .perspective-1000 { perspective: 1000px; }`}</style>
      </div>
    </div>
  );
};

// IMAGE COMPONENT UPDATED WITH IMG TAG FOR NO CROP
const CardImage = ({ image, settings, className }) => (
  <div className={`overflow-hidden relative bg-slate-800 ${className}`}>
     {image ? (
       <img 
         src={image} 
         alt="Card Art"
         style={{
           width: '100%',
           height: '100%',
           objectFit: settings.fit || 'contain', // Default to contain (Completo)
           transform: `scale(${settings.scale}) translate(${settings.x}px, ${settings.y}px)`,
           transition: 'transform 0.1s linear'
         }}
         className="pointer-events-none"
       />
     ) : (
       <div className="w-full h-full flex flex-col items-center justify-center text-slate-600">
          <Camera size={40} className="mb-2 opacity-50" />
          <span className="text-[10px] uppercase font-bold tracking-widest">Sin Imagen</span>
       </div>
     )}
  </div>
);

// --- TEMPLATES ---
const PokemonTemplate = ({ data, iconMap, themes }) => {
  const theme = themes[data.theme];
  const isDark = data.variant === 'dark';
  const isModern = data.variant === 'modern';
  const isBase = data.variant === 'base';

  if (isModern) {
    return (
      <CardWrapper isHolo={data.isHolo}>
         <div className="w-full h-full relative bg-slate-900">
            <div className="absolute inset-0 z-0"><CardImage image={data.image} settings={data.imageSettings} className="w-full h-full" /></div>
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-transparent to-black/80 pointer-events-none"></div>
            <div className="relative z-20 h-full flex flex-col p-4 text-white">
                <div className="flex justify-between items-start">
                   <div className="flex flex-col"><span className="text-[10px] font-bold opacity-80 uppercase tracking-widest text-outline leading-none mb-1">{data.subTitle}</span>
                   <div className="flex flex-row items-end">
                      <h2 className="text-2xl font-bold leading-none text-outline filter drop-shadow-lg mr-1">{data.name}</h2>
                      <span className="text-lg italic font-serif text-yellow-400 leading-none mb-0.5">ex</span>
                   </div>
                   </div>
                   <div className="flex items-center gap-1"><span className="text-2xl font-bold text-outline leading-none mt-1">{data.hp}</span><div className="w-6 h-6 ml-1 rounded-full bg-black/50 border border-white/30 flex items-center justify-center backdrop-blur-sm shadow-lg">{iconMap[data.selectedIcon]}</div></div>
                </div>
                <div className="flex-1"></div>
                <div className="mb-4 space-y-4">
                    <div className="group">
                        <div className="flex items-center justify-between mb-1 pl-1">
                           <div className="flex items-center">
                              <div className="flex gap-0.5 mr-2"><div className="w-4 h-4 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-sm text-[10px]">{iconMap[data.selectedIcon]}</div></div>
                              <span className="text-xl font-bold text-outline leading-none">{data.abilityTitle}</span>
                           </div>
                           <span className="text-xl font-bold text-outline leading-none">60+</span>
                        </div>
                        <p className="text-[10px] font-medium leading-tight text-white/90 pl-1 drop-shadow-md max-w-[90%]">{data.abilityText}</p>
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-1 pl-1">
                           <div className="flex items-center">
                              <div className="flex gap-0.5 mr-2">{[1,2,3,4].map(i => <div key={i} className="w-4 h-4 rounded-full bg-red-600/80 border border-white/40 flex items-center justify-center shadow-sm text-[10px]">{iconMap[data.selectedIcon]}</div>)}</div>
                              <span className="text-xl font-bold text-outline leading-none">{data.attackName}</span>
                           </div>
                           <span className="text-xl font-bold text-outline leading-none">330</span>
                        </div>
                        <p className="text-[10px] font-medium leading-tight text-white/90 pl-1 drop-shadow-md">{data.description}</p>
                    </div>
                </div>
                <div className="bg-gradient-to-r from-slate-900/90 via-slate-800/90 to-slate-900/90 rounded-full py-1 px-3 flex justify-between items-center text-[10px] font-bold border border-white/10 shadow-lg backdrop-blur-md">
                    <div className="flex gap-2 items-center"><span className="text-slate-400">Debilidad</span><div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-white text-[8px]">{iconMap.droplets}</div><span className="text-white leading-none">x2</span></div>
                    <div className="flex gap-2 items-center"><span className="text-slate-400">Retirada</span><div className="flex gap-0.5"><div className="w-3 h-3 rounded-full bg-white text-black text-[8px] flex items-center justify-center">✶</div><div className="w-3 h-3 rounded-full bg-white text-black text-[8px] flex items-center justify-center">✶</div></div></div>
                </div>
                <div className="flex justify-between items-end mt-1 px-1">
                   <span className="text-[8px] font-bold opacity-70 italic text-outline leading-none">Ilus. {data.illustrator}</span>
                   <div className="bg-slate-200 text-black text-[8px] font-extrabold px-1 rounded transform skew-x-[-10deg]">G</div>
                   <span className="text-[8px] font-bold text-outline leading-none">{data.cardNumber} {data.rarity}</span>
                </div>
            </div>
         </div>
      </CardWrapper>
    );
  }

  // ... (isBase code block remains similar with leading-none fixes) ...
  if (isBase) {
    return (
      <CardWrapper isHolo={data.isHolo}>
         <div className="w-full h-full bg-[#eab308] p-[12px] flex flex-col relative">
           <div className={`w-full h-full flex flex-col relative bg-gradient-to-br ${theme.bg}`}>
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
              <div className="flex justify-between items-start px-2 pt-2 relative z-10">
                 <div className="flex flex-col"><span className="text-[8px] font-bold text-black/60 italic ml-1 leading-none">{data.subTitle}</span><h2 className="font-bold text-lg text-black leading-none">{data.name}</h2></div>
                 <div className="flex items-center gap-1 mt-1"><span className="font-bold text-lg text-red-600 leading-none">{data.hp} HP</span><div className="w-6 h-6 flex items-center justify-center text-black ml-1">{iconMap[data.selectedIcon]}</div></div>
              </div>
              <div className="mx-3 mt-1 relative z-10 border-[3px] border-[#c0a040] shadow-[2px_2px_0px_rgba(0,0,0,0.3)] bg-gradient-to-br from-slate-700 to-slate-900"><CardImage image={data.image} settings={data.imageSettings} className="h-40" /></div>
              <div className="mx-2 mt-1 bg-gradient-to-r from-[#d4af37] via-[#fcd34d] to-[#d4af37] py-0.5 px-2 border-y border-[#b8860b] shadow-sm flex justify-center"><p className="text-[8px] font-bold italic text-black leading-none">{data.infoText}</p></div>
              <div className="flex-1 px-3 py-2 space-y-3 relative z-10">
                 <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-white/20 border border-black/10 flex items-center justify-center text-[10px] text-black shadow-sm">{iconMap[data.selectedIcon]}</div>
                    <span className="font-bold text-sm text-black leading-none">{data.abilityTitle}</span>
                 </div>
                 <div className="flex items-center justify-between border-t border-black/10 pt-2">
                     <div className="flex items-center">
                        <div className="flex flex-col gap-0.5 mr-2"><div className="flex gap-0.5">{[1,2,3].map(i => <div key={i} className="w-4 h-4 rounded-full bg-white/20 border border-black/10 flex items-center justify-center text-[10px] text-black shadow-sm">{iconMap[data.selectedIcon]}</div>)}</div></div>
                        <span className="font-bold text-lg text-black leading-none">{data.attackName}</span>
                     </div>
                     <span className="font-bold text-xl text-black leading-none">100</span>
                 </div>
                 <p className="text-[9px] text-black leading-tight text-center px-2">{data.description}</p>
              </div>
              <div className="mt-auto mx-2 mb-1">
                 <div className="flex justify-between items-center border-t border-black/20 pt-1 pb-1 px-2">
                     <div className="flex flex-col items-center"><span className="text-[7px] font-bold text-black leading-none">weakness</span><div className="w-3 h-3 rounded-full bg-blue-500 text-white flex items-center justify-center text-[8px]">{iconMap.droplets}</div></div>
                     <div className="flex flex-col items-center"><span className="text-[7px] font-bold text-black leading-none">resistance</span><div className="w-8 h-3 bg-slate-300/50 rounded flex items-center justify-center text-[8px] text-black font-bold">-30</div></div>
                     <div className="flex flex-col items-center"><span className="text-[7px] font-bold text-black leading-none">retreat cost</span><div className="flex gap-0.5"><div className="w-3 h-3 rounded-full bg-white border border-black/20 flex items-center justify-center text-black text-[8px]">✶</div><div className="w-3 h-3 rounded-full bg-white border border-black/20 flex items-center justify-center text-black text-[8px]">✶</div></div></div>
                 </div>
                 <div className="border border-[#b8860b] bg-[#eab308] p-1 text-[8px] italic font-serif leading-tight text-black">{data.flavorText}</div>
                 <div className="flex justify-between items-center text-[7px] font-bold text-black mt-0.5 px-1"><span>Illus. {data.illustrator}</span><span>{data.cardNumber} {data.rarity} ©1999 GameFreak</span></div>
              </div>
           </div>
         </div>
      </CardWrapper>
    );
  }

  const borderColor = isDark ? '#1e293b' : '#eab308';
  const bgGradient = isDark ? 'from-slate-800 to-slate-900' : theme.bg;

  return (
    <CardWrapper isHolo={data.isHolo}>
      <div className={`w-full h-full p-3 flex flex-col relative bg-gradient-to-br ${bgGradient}`}>
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="relative z-10 flex justify-between items-center mb-1.5 px-1">
          <h2 className={`font-bold text-lg drop-shadow-md ${isDark ? 'text-white' : 'text-slate-900'}`}>{data.name}</h2>
          <div className="flex items-center gap-1.5"><span className={`font-bold text-lg drop-shadow-md ${isDark ? 'text-red-500' : 'text-red-600'} leading-none`}>{data.hp} HP</span><div className={`rounded-full p-0.5 w-6 h-6 flex items-center justify-center shadow-sm ${isDark ? 'bg-slate-700 text-white' : 'bg-white text-black'} ml-1`}>{iconMap[data.selectedIcon]}</div></div>
        </div>
        <div className={`relative z-10 shadow-lg bg-slate-900 mx-1 mb-2 overflow-hidden transition-all rounded-sm`} style={{ border: `5px solid ${borderColor}`, boxShadow: isDark ? '0 0 10px rgba(0,0,0,0.8)' : '' }}><CardImage image={data.image} settings={data.imageSettings} className="h-44" /></div>
        <div className={`relative z-10 mx-3 py-0.5 px-2 mb-3 shadow-sm skew-x-[-10deg] flex justify-center items-center ${isDark ? 'bg-slate-700' : 'bg-gradient-to-r from-yellow-500 via-yellow-200 to-yellow-500'}`}><p className={`text-[9px] font-bold italic skew-x-[10deg] opacity-90 ${isDark ? 'text-white' : 'text-black'} leading-none`}>{data.infoText}</p></div>
        <div className="relative z-10 flex-1 px-2">
           <div className="flex gap-3 items-start"><div className={`w-6 h-6 rounded-full flex items-center justify-center border shadow-sm ${isDark ? 'bg-slate-800 border-slate-600 text-white' : 'bg-white border-slate-200 text-black'}`}>{iconMap[data.selectedIcon]}</div><div className="flex-1"><div className={`flex justify-between items-end border-b pb-1 mb-1 ${isDark ? 'border-slate-600' : 'border-slate-800/20'}`}><span className={`font-bold text-lg leading-none ${isDark ? 'text-white' : 'text-slate-900'}`}>{data.attackName}</span><span className={`font-bold text-xl leading-none ${isDark ? 'text-white' : 'text-slate-900'}`}>80</span></div><p className={`text-[10px] leading-tight font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{data.description}</p></div></div>
        </div>
        <div className={`relative z-10 mt-auto rounded-lg p-1.5 mx-1 mb-1 flex justify-between text-[9px] font-bold border ${isDark ? 'bg-black/40 border-slate-700 text-slate-400' : 'bg-white/40 border-white/20 text-slate-600'}`}>
           <div className="flex flex-col items-center"><span className="opacity-50 text-[8px] uppercase mb-0.5 leading-none">Weakness</span><div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-white">{iconMap.droplets}</div></div><div className="flex flex-col items-end justify-end"><span className="opacity-70 leading-none">Illus. {data.illustrator}</span><span className="opacity-50 text-[8px] leading-none">©2026 GameFreak</span></div>
        </div>
      </div>
    </CardWrapper>
  );
};

const YugiohTemplate = ({ data, iconMap, themes }) => {
  const theme = themes[data.theme];
  let cardBg = `linear-gradient(180deg, ${theme.accent} 0%, #291d0e 100%)`;
  let boxColor = "#fcecc6";
  let textColor = "text-black";
  let borderColor = "#b47e44"; 
  if (data.variant === 'xyz') { cardBg = `url('https://www.transparenttextures.com/patterns/stardust.png'), linear-gradient(180deg, #1a1a1a 0%, #000000 100%)`; boxColor = "#2d2d2d"; textColor = "text-white"; borderColor = "#4a4a4a"; } 
  else if (data.variant === 'fusion') { cardBg = `linear-gradient(180deg, #7e22ce 0%, #3b0764 100%)`; borderColor = "#9333ea"; }

  return (
    <CardWrapper isHolo={data.isHolo}>
      <div className="w-full h-full p-2.5 flex flex-col relative overflow-hidden" style={{ background: cardBg }}>
         <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         <div className="p-2 h-full border-[3px] rounded flex flex-col relative z-10 backdrop-blur-[1px]" style={{ borderColor: 'rgba(255,255,255,0.3)' }}>
            <div className="bg-white border-2 border-slate-400 shadow-sm px-2 py-0.5 flex justify-between items-center mb-1.5 rounded-sm relative z-10"><h3 className="font-serif font-bold text-sm text-black leading-none">{data.name}</h3><div className="w-4 h-4 text-black">{iconMap[data.selectedIcon]}</div></div>
            <div className={`flex ${data.variant === 'xyz' ? 'justify-start' : 'justify-end'} mb-1.5 gap-0.5 px-1`}>{[1,2,3,4,5,6,7,8].map(i => <div key={i} className={`w-3.5 h-3.5 rounded-full border shadow-sm ${data.variant === 'xyz' ? 'bg-black border-yellow-500' : 'bg-orange-500 border-red-600'}`} />)}</div>
            <div className="border-[5px] border-slate-300 bg-white shadow-lg mb-1.5 mx-1 relative z-20"><CardImage image={data.image} settings={data.imageSettings} className="h-44" /></div>
            <div className={`border-[3px] flex-1 p-1.5 relative z-10 rounded-sm mx-1 ${textColor}`} style={{ backgroundColor: boxColor, borderColor: borderColor }}>
               <h4 className={`font-bold text-[10px] mb-0.5 border-b pb-0.5 inline-block ${data.variant === 'xyz' ? 'border-white' : 'border-black'} leading-none`}>[{data.subTitle} / Effect]</h4>
               <p className="text-[9px] leading-tight font-serif italic mb-4 mt-1 opacity-90">{data.description}</p>
               <div className={`absolute bottom-1 right-1 font-mono font-bold border-t w-full text-right pt-0.5 flex justify-end gap-2 text-xs ${data.variant === 'xyz' ? 'border-white' : 'border-black'}`}><span>ATK/{data.hp}</span><span>DEF/{data.def}</span></div>
            </div>
         </div>
         <div className="absolute bottom-1 left-2 text-[7px] text-white/50 z-20">©1996 KAZUKI TAKAHASHI</div>
      </div>
    </CardWrapper>
  );
};

const ToppsTemplate = ({ data, iconMap, themes }) => {
  const theme = themes[data.theme];
  const isNeon = data.variant === 'neon';
  const isVintage = data.variant === 'vintage';
  return (
    <CardWrapper isHolo={data.isHolo}>
      <div className={`w-full h-full relative flex flex-col overflow-hidden ${isVintage ? 'bg-[#f0e6d2]' : 'bg-white'}`}>
         {isNeon ? (<div className="absolute inset-0 bg-black border-[4px] border-pink-500 p-2"><div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,.2)_50%,transparent_75%,transparent_100%)] bg-[length:4px_4px]" /></div>) : !isVintage && (<><div className="absolute inset-0 border-[6px] border-white z-20 pointer-events-none" /><div className={`absolute top-0 w-full h-1/2 rounded-b-[4rem] bg-gradient-to-b ${theme.bg}`} /></>)}
         <div className={`relative z-10 ${isNeon ? 'mt-8 mx-4 border-2 border-cyan-400 shadow-[4px_4px_0px_#f0f]' : isVintage ? 'mt-4 mx-4 p-1 bg-white border border-slate-300 shadow-inner' : 'mx-4 mt-6 mb-2 rounded-t-3xl overflow-hidden border-4 border-white shadow-xl'}`}>
             <CardImage image={data.image} settings={data.imageSettings} className={isVintage ? "h-56 sepia-[.3]" : "h-60"} />
             {!isVintage && !isNeon && (<div className="absolute top-0 right-0 p-3 bg-white rounded-bl-3xl shadow-lg text-slate-800"><div className="w-6 h-6">{iconMap[data.selectedIcon]}</div></div>)}
         </div>
         <div className={`flex-1 px-5 pt-2 text-center relative z-10 ${isNeon ? 'text-white font-mono' : ''}`}>
            {isVintage ? (<div className="mt-2 border-t-2 border-b-2 border-slate-800 py-1"><h2 className="text-2xl font-serif font-bold text-slate-800 uppercase tracking-widest leading-none">{data.name}</h2></div>) : (<h2 className={`text-2xl font-black uppercase tracking-tighter transform inline-block px-2 ${isNeon ? 'text-yellow-400 -skew-x-12' : '-skew-x-6'} leading-none`} style={{ color: isNeon ? '#facc15' : theme.main }}>{data.name}</h2>)}
            <div className={`w-full h-1 my-2 rounded-full ${isNeon ? 'bg-gradient-to-r from-pink-500 to-cyan-500' : 'bg-slate-200'}`} />
            <div className={`grid grid-cols-2 gap-2 ${isNeon ? 'text-cyan-400' : 'text-slate-800'}`}>
               <div className={`p-2 rounded-lg ${isVintage ? 'border border-slate-800' : isNeon ? 'bg-slate-900 border border-pink-500' : 'bg-slate-50 border border-slate-100'}`}><span className="block text-[8px] font-bold uppercase opacity-70">Rating</span><span className="block text-lg font-black leading-none">{data.hp}</span></div>
               <div className={`p-2 rounded-lg ${isVintage ? 'border border-slate-800' : isNeon ? 'bg-slate-900 border border-pink-500' : 'bg-slate-50 border border-slate-100'}`}><span className="block text-[8px] font-bold uppercase opacity-70">Team</span><span className="block text-lg font-black truncate leading-none">{data.subTitle || data.template}</span></div>
            </div>
            <p className={`mt-3 text-[10px] font-medium p-2 rounded-lg line-clamp-3 ${isVintage ? 'text-slate-600 italic' : isNeon ? 'text-pink-300' : 'text-slate-500 bg-slate-50'}`}>{data.description}</p>
         </div>
         <div className={`py-1 px-4 flex justify-between items-center text-[8px] tracking-widest uppercase mt-auto ${isVintage ? 'text-slate-500' : 'bg-slate-900 text-white'}`}><span>{isNeon ? 'Future Stars' : isVintage ? 'Authentic' : 'Chrome Series'}</span><span>{isVintage ? '1952' : isNeon ? '1985' : '2026'}</span></div>
      </div>
    </CardWrapper>
  );
};

const MagicTemplate = ({ data, iconMap, themes }) => {
  const theme = themes[data.theme];
  const variant = data.variant;
  const borderColor = variant === 'old' ? '#000' : '#171717';
  const bgColor = variant === 'old' ? '#d4c7b6' : '#cdc6b6';

  return (
    <CardWrapper isHolo={data.isHolo}>
      <div className="w-full h-full p-[10px] flex flex-col relative rounded-xl" style={{ backgroundColor: borderColor }}>
         <div className="w-full h-full flex flex-col relative rounded-md overflow-hidden" style={{ backgroundColor: bgColor }}>
           <div className={`m-[2px] mt-[3px] px-2 py-1 flex justify-between items-center border-[1px] relative z-10 ${variant === 'modern' ? 'rounded-t-lg bg-white border-[#a9a9a9]' : 'rounded-t-sm bg-opacity-40 border-black bg-white'}`}>
             <h3 className="font-bold text-sm text-black leading-none">{data.name}</h3>
             <div className="flex gap-1 items-center"><span className="text-[10px] font-bold">{data.hp.substring(0,2)}</span><div className="w-3 h-3 bg-slate-400 rounded-full shadow-inner"></div></div>
           </div>
           <div className={`mx-[2px] border-[1px] border-black shadow-inner z-10 bg-slate-800`}><CardImage image={data.image} settings={data.imageSettings} className="h-44" /></div>
           <div className={`m-[2px] px-2 py-1 flex items-center border-[1px] relative z-10 ${variant === 'modern' ? 'bg-white border-[#a9a9a9]' : 'rounded-sm bg-opacity-40 border-black bg-white'}`}>
             <span className="font-bold text-xs text-black leading-none">{data.subTitle || 'Legendary Creature'}</span><div className="ml-auto w-4 h-4 text-black opacity-80">{iconMap[data.selectedIcon]}</div>
           </div>
           <div className={`m-[2px] mb-6 flex-1 border-[1px] p-2 relative z-10 bg-[#e8e4db] bg-opacity-90 border-[#a9a9a9]`}>
             <p className="text-[10px] leading-snug font-serif text-black italic">"{data.description}"</p>
             <div className="w-full h-[1px] bg-black/10 my-2"></div>
             <p className="text-[10px] text-black"><span className="font-bold">Tap:</span> Add one mana of any color.</p>
           </div>
           <div className="absolute bottom-2 right-2 bg-white border-2 border-slate-400 rounded-xl px-3 py-1 z-20 shadow-md font-bold text-black text-sm">{data.hp}/{data.def?.substring(0,2) || '2'}</div>
           <div className="absolute bottom-1 left-3 text-[8px] text-black font-bold z-20">Illus. {data.illustrator}</div>
           <div className="absolute inset-0 pointer-events-none z-0 opacity-50 mix-blend-multiply" style={{ boxShadow: `inset 0 0 40px ${theme.main}`, background: `radial-gradient(circle, transparent 40%, ${theme.main} 100%)` }} />
         </div>
      </div>
    </CardWrapper>
  );
};

export default App;