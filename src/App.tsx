import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Database, 
  Key, 
  Download, 
  RefreshCw, 
  Sliders, 
  Eye, 
  Plus, 
  Trash, 
  ArrowUp, 
  ArrowDown, 
  Layers, 
  Search, 
  Image as ImageIcon, 
  Code, 
  ShieldCheck, 
  Lightbulb, 
  Volume2, 
  Mic, 
  MicOff, 
  Copy, 
  Check, 
  Layout,
  ExternalLink,
  Terminal,
  Server,
  Cpu,
  Smartphone,
  Monitor,
  FileCode,
  SlidersHorizontal,
  ChevronRight,
  PlusCircle,
  HelpCircle,
  Activity,
  UserPlus
} from 'lucide-react';

interface WebsiteSection {
  id: string;
  type: string;
  title: string;
  subtitle: string;
  content?: string;
  ctaText?: string;
  ctaLink?: string;
  image?: string;
  features?: { name: string; description: string; icon?: string }[];
  style: {
    bgClass: string;
    align: string;
  };
}

interface ImageAsset {
  id: string;
  url: string;
  source: string;
  author: string;
}

const THEMES = {
  emerald: {
    id: 'emerald',
    name: 'Aurora Emerald',
    emoji: '🟢',
    bg: 'bg-zinc-950 text-stone-100',
    canvasBg: 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-stone-950 to-emerald-950/15',
    card: 'bg-zinc-900/40 border border-white/5 backdrop-blur-md',
    cardHover: 'hover:border-emerald-500/20 hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.08)]',
    accent: 'text-emerald-400',
    accentMuted: 'text-emerald-500/60',
    accentBg: 'bg-emerald-505',
    gradient: 'from-emerald-600 to-teal-500',
    btnPrimary: 'bg-emerald-600 hover:bg-emerald-500 text-zinc-950 font-extrabold shadow-lg shadow-emerald-650/10 hover:shadow-emerald-550/20 border border-emerald-450/20',
    btnSecondary: 'bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-emerald-400_not_exist', // Wait write proper classes:
    btnSecondaryClean: 'bg-zinc-900 hover:bg-zinc-805 border border-white/5 text-emerald-400 hover:text-emerald-300 font-bold',
    borderColor: 'border-white/5',
    borderColorFocus: 'focus:border-emerald-500/55 focus:ring-1 focus:ring-emerald-500/20',
    badge: 'bg-emerald-400/10 text-emerald-400 border border-emerald-500/20',
    glow: 'shadow-[0_0_50px_-12px_rgba(16,185,129,0.15)]',
    textMain: 'text-zinc-100',
    textMuted: 'text-zinc-400',
    tabActive: 'bg-emerald-600 border-t border-emerald-400/20 text-zinc-950 shadow-md shadow-emerald-500/5 font-extrabold',
    tabInactive: 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40 font-bold',
    terminalBg: 'bg-zinc-950 border border-white/5',
    tag: 'bg-emerald-950 text-emerald-300 border border-emerald-950/60',
    iconColor: 'text-emerald-400'
  },
  amethyst: {
    id: 'amethyst',
    name: 'Amethyst Orchid',
    emoji: '🟣',
    bg: 'bg-stone-950 text-slate-100',
    canvasBg: 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-stone-950 to-violet-950/15',
    card: 'bg-stone-900/40 border border-white/5 backdrop-blur-md',
    cardHover: 'hover:border-violet-500/20 hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.08)]',
    accent: 'text-violet-400',
    accentMuted: 'text-violet-500/60',
    accentBg: 'bg-violet-505',
    gradient: 'from-violet-500 to-fuchsia-400',
    btnPrimary: 'bg-violet-600 hover:bg-violet-500 text-white font-extrabold shadow-lg shadow-violet-650/10 hover:shadow-violet-550/20 border border-violet-450/20',
    btnSecondaryClean: 'bg-stone-900 hover:bg-stone-850 border border-white/5 text-violet-400 hover:text-violet-300 font-bold',
    borderColor: 'border-white/5',
    borderColorFocus: 'focus:border-violet-500/55 focus:ring-1 focus:ring-violet-500/20',
    badge: 'bg-violet-400/10 text-violet-400 border border-violet-500/20',
    glow: 'shadow-[0_0_50px_-12px_rgba(139,92,246,0.15)]',
    textMain: 'text-stone-100',
    textMuted: 'text-stone-400',
    tabActive: 'bg-violet-600 border-t border-violet-400/20 text-white shadow-md shadow-violet-505/5 font-extrabold',
    tabInactive: 'text-stone-400 hover:text-stone-200 hover:bg-stone-900/40 font-bold',
    terminalBg: 'bg-stone-950 border border-white/5',
    tag: 'bg-violet-950 text-violet-300 border border-violet-950/60',
    iconColor: 'text-violet-400'
  },
  orange: {
    id: 'orange',
    name: 'Cyber Orange',
    emoji: '🟠',
    bg: 'bg-stone-950 text-zinc-100',
    canvasBg: 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-stone-900 via-neutral-955 to-amber-955/15',
    card: 'bg-stone-900/40 border border-white/5 backdrop-blur-md',
    cardHover: 'hover:border-amber-500/20 hover:shadow-[0_0_30px_-5px_rgba(245,158,11,0.08)]',
    accent: 'text-amber-400',
    accentMuted: 'text-amber-500/60',
    accentBg: 'bg-amber-505',
    gradient: 'from-amber-500 to-orange-400',
    btnPrimary: 'bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold shadow-lg shadow-amber-550/10 hover:shadow-amber-500/20 border border-amber-405/20',
    btnSecondaryClean: 'bg-stone-900 hover:bg-stone-850 border border-white/5 text-amber-400 hover:text-amber-300 font-bold',
    borderColor: 'border-white/5',
    borderColorFocus: 'focus:border-amber-500/55 focus:ring-1 focus:ring-amber-500/20',
    badge: 'bg-amber-400/10 text-amber-400 border border-amber-500/20',
    glow: 'shadow-[0_0_50px_-12px_rgba(245,158,11,0.15)]',
    textMain: 'text-zinc-100',
    textMuted: 'text-zinc-400',
    tabActive: 'bg-amber-500 border-t border-amber-400/20 text-stone-950 shadow-md shadow-amber-500/5 font-extrabold',
    tabInactive: 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40 font-bold',
    terminalBg: 'bg-stone-950 border border-white/5',
    tag: 'bg-amber-950 text-amber-300 border border-amber-950/60',
    iconColor: 'text-amber-400'
  },
  glacier: {
    id: 'glacier',
    name: 'Glacier Cyan',
    emoji: '🔵',
    bg: 'bg-zinc-950 text-slate-100',
    canvasBg: 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-neutral-955 to-cyan-950/15',
    card: 'bg-zinc-900/40 border border-white/5 backdrop-blur-md',
    cardHover: 'hover:border-cyan-500/30 hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.08)]',
    accent: 'text-cyan-400',
    accentMuted: 'text-cyan-500/60',
    accentBg: 'bg-cyan-505',
    gradient: 'from-cyan-500 to-blue-400',
    btnPrimary: 'bg-cyan-600 hover:bg-cyan-500 text-zinc-950 font-extrabold shadow-lg shadow-cyan-650/10 hover:shadow-cyan-550/20 border border-cyan-450/20',
    btnSecondaryClean: 'bg-zinc-900 hover:bg-zinc-850 border border-white/5 text-cyan-400 hover:text-cyan-300 font-bold',
    borderColor: 'border-white/5',
    borderColorFocus: 'focus:border-cyan-500/55 focus:ring-1 focus:ring-cyan-500/20',
    badge: 'bg-cyan-400/10 text-cyan-400 border border-cyan-500/20',
    glow: 'shadow-[0_0_50px_-12px_rgba(6,182,212,0.15)]',
    textMain: 'text-zinc-100',
    textMuted: 'text-zinc-400',
    tabActive: 'bg-cyan-600 border-t border-cyan-400/20 text-zinc-950 shadow-md shadow-cyan-500/5 font-extrabold',
    tabInactive: 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40 font-bold',
    terminalBg: 'bg-zinc-950 border border-white/5',
    tag: 'bg-cyan-950 text-cyan-300 border border-cyan-955/60',
    iconColor: 'text-cyan-400'
  },
  luxury: {
    id: 'luxury',
    name: 'Midnight Gold',
    emoji: '⚜️',
    bg: 'bg-zinc-950 text-stone-100',
    canvasBg: 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-950 via-zinc-950 to-amber-950/25',
    card: 'bg-zinc-900/30 border border-amber-500/15 backdrop-blur-md',
    cardHover: 'hover:border-amber-450/40 hover:shadow-[0_0_30px_-5px_rgba(245,158,11,0.1)]',
    accent: 'text-amber-400',
    accentMuted: 'text-amber-550/50',
    accentBg: 'bg-amber-500',
    gradient: 'from-amber-400 to-yellow-600',
    btnPrimary: 'bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-zinc-950 font-black shadow-lg shadow-amber-550/30 border border-white/10',
    btnSecondary: 'bg-zinc-950 hover:bg-zinc-900 border border-amber-500/20 text-amber-400 hover:text-amber-300 font-bold',
    btnSecondaryClean: 'bg-zinc-900/80 hover:bg-zinc-800 border border-amber-550/20 text-amber-400 hover:text-amber-300 font-bold',
    borderColor: 'border-amber-500/15',
    borderColorFocus: 'focus:border-amber-400 focus:ring-1 focus:ring-amber-500/20',
    badge: 'bg-amber-400/10 text-amber-400 border border-amber-500/25',
    glow: 'shadow-[0_0_50px_-12px_rgba(245,158,11,0.22)]',
    textMain: 'text-zinc-100',
    textMuted: 'text-zinc-400',
    tabActive: 'bg-gradient-to-r from-amber-400 to-yellow-500 border-t border-amber-350/20 text-zinc-950 shadow-md shadow-amber-500/10 font-black',
    tabInactive: 'text-zinc-400 hover:text-amber-300 hover:bg-zinc-900/40 font-bold',
    terminalBg: 'bg-zinc-955 border border-amber-500/20',
    tag: 'bg-amber-950/30 text-amber-300 border border-amber-900/50',
    iconColor: 'text-amber-400'
  }
} as const;

const MidnightGoldDivider = ({ position }: { position: 'top' | 'bottom' }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, height: 0, scaleY: 0.8 }}
      animate={{ opacity: 1, height: 'auto', scaleY: 1 }}
      exit={{ opacity: 0, height: 0, scaleY: 0.8 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
      className={`relative w-full flex flex-col items-center justify-center select-none overflow-hidden ${position === 'top' ? 'mb-4 mt-2' : 'mt-4 mb-2'}`}
    >
      <div className="w-full flex items-center justify-center relative py-2">
        {/* Glow halo behind centerpiece */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-10 bg-amber-500/10 rounded-full blur-lg pointer-events-none" />
        
        {/* Fine-crafted gold accent border lines */}
        <div className="flex-1 h-[2px] bg-gradient-to-r from-transparent via-amber-500/35 to-amber-500/80" />
        
        {/* Ornamental royal divider centerpiece badge */}
        <div className="flex items-center space-x-2.5 mx-4 px-4 py-1.5 rounded-full border border-amber-400/35 bg-zinc-950/90 shadow-[0_0_25px_rgba(245,158,11,0.22)] relative z-10 transition-all">
          <span className="text-xs text-amber-400 animate-pulse select-none">⚜️</span>
          <span className="text-[9.5px] font-mono tracking-[0.25em] font-black text-amber-300 uppercase select-none">
            {position === 'top' ? 'Midnight Gold • Top Divider' : 'Midnight Gold • Bottom Divider'}
          </span>
          <span className="text-xs text-amber-400 animate-pulse select-none">⚜️</span>
        </div>
        
        <div className="flex-1 h-[2px] bg-gradient-to-l from-transparent via-amber-500/35 to-amber-500/80" />
      </div>
    </motion.div>
  );
};

export default function App() {
  const [activeTheme, setActiveTheme] = useState<'emerald' | 'amethyst' | 'orange' | 'glacier' | 'luxury'>('luxury');
  const t = THEMES[activeTheme];

  // Navigation tabs: Primary Workspace vs Authenticated DB Sandbox
  const [activeTab, setActiveTab] = useState<'ai-builder' | 'auth-db'>('ai-builder');
  
  // Left Sidebar sub-tabs for Website Builder Workspace
  const [sidebarTab, setSidebarTab] = useState<'ai' | 'presets' | 'assets' | 'config'>('ai');

  // Previewer device visualization state
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile' | 'code'>('desktop');

  // Interactive guide visibility state
  const [showOnboarding, setShowOnboarding] = useState<boolean>(true);

  // Page elements state
  const [sections, setSections] = useState<WebsiteSection[]>([
    {
      id: 'section-hero',
      type: 'hero',
      title: 'Decentralized Server Headquarters',
      subtitle: 'Complete data ownership models with self-signed token protocols.',
      content: 'Configure secure relational PostgreSQL and local SQLite sandboxes instantly on our cloud ingress routers. Zero backend tax, 100% data sovereign operations.',
      ctaText: 'Test local SQLite Sandbox',
      ctaLink: '#db-sandbox',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      style: {
        bgClass: 'bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white border border-indigo-500/10',
        align: 'left'
      }
    },
    {
      id: 'section-feature',
      type: 'features',
      title: 'Our Sovereign Infrastructure Stack',
      subtitle: 'Premium modular pipelines serving instant JSON builds and self-signed JWT hashes.',
      features: [
        { name: 'Encrypted JSON Web Keys', description: 'Self-generate public client credentials. Standard structural payloads are customizable.', icon: 'Key' },
        { name: 'Local In-Memory Cache Layers', description: 'Run test SQL query blocks instantly inside secure local storage loops.', icon: 'Database' },
        { name: 'Elementor Compatible Export', description: 'A robust page parsing engine transforming sections directly into WordPress templates.', icon: 'Download' }
      ],
      style: {
        bgClass: 'bg-slate-900 border-t border-b border-indigo-950/40 text-slate-150',
        align: 'center'
      }
    }
  ]);

  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string | null>('section-hero');
  const [apiLogs, setApiLogs] = useState<{ timestamp: string; type: string; message: string }[]>([]);
  
  // Voice simulation and speech states
  const [isListeningSim, setIsListeningSim] = useState(false);
  const [listeningStatus, setListeningStatus] = useState('');
  const [speechSupportMsg, setSpeechSupportMsg] = useState('');
  
  // Unsplash Assets & Icon states
  const [imageCategory, setImageCategory] = useState('tech');
  const [imageAssets, setImageAssets] = useState<ImageAsset[]>([]);
  const [isFetchingImages, setIsFetchingImages] = useState(false);
  const [iconSearchTerm, setIconSearchTerm] = useState('');

  // Authentication configuration variables
  const [jwtHeader, setJwtHeader] = useState({ alg: 'HS256', typ: 'JWT' });
  const [jwtPayload, setJwtPayload] = useState({
    username: 'john_dev',
    email: 'john@datacraft.dev',
    role: 'administrator',
    credits: 100,
    claim_secret: 'K9-XF45-PL0'
  });
  const [jwtSecretKey, setJwtSecretKey] = useState('MyCustomSecureDevSecret_2026');
  const [simulatedToken, setSimulatedToken] = useState('');
  const [tokenParts, setTokenParts] = useState<{ header: string; payload: string; signature: string } | null>(null);
  const [claimsGuideSection, setClaimsGuideSection] = useState<'header' | 'payload' | 'signature'>('payload');

  // Database Sandbox state values
  const [selectedDB, setSelectedDB] = useState<'postgres' | 'sqlite' | 'supabase' | 'redis' | 'firebase'>('postgres');
  const [sqlQuery, setSqlQuery] = useState('SELECT * FROM users;');
  const [dbOutput, setDbOutput] = useState<any>(null);
  const [dbSuccess, setDbSuccess] = useState<boolean | null>(null);
  const [connectionTested, setConnectionTested] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');

  // General Visual state management
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    fetchCuratedImages('tech');
    fetchSystemLogs();
    
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      
      recognition.onstart = () => {
        setIsListeningSim(true);
        setListeningStatus('Listening for voice layout prompt...');
      };
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setPrompt(transcript);
        showToast(`Voice captured: "${transcript}"`);
        setIsListeningSim(false);
        setListeningStatus('');
      };
      
      recognition.onerror = () => {
        setIsListeningSim(false);
        setListeningStatus('Speech service bounds isolated.');
      };
      
      recognition.onend = () => {
        setIsListeningSim(false);
      };
      
      recognitionRef.current = recognition;
    } else {
      setSpeechSupportMsg('Web Speech API is sandbox-limited. Click preset tags or type instructions.');
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const fetchSystemLogs = async () => {
    try {
      const response = await fetch('/api/db/logs');
      if (response.ok) {
        const data = await response.json();
        setApiLogs(data.logs || []);
      }
    } catch (e) {
      console.error('Logs fetch missed: ', e);
    }
  };

  const handleGenerateSection = async (forcedPrompt?: string) => {
    const activePrompt = forcedPrompt || prompt;
    if (!activePrompt.trim()) return;

    setIsGenerating(true);
    showToast('AI Section Generator compiling...');
    
    try {
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt: activePrompt })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.sections && data.sections.length > 0) {
          const freshSections = [...sections];
          data.sections.forEach((sec: any) => {
            sec.id = `section-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
            freshSections.push(sec);
          });
          setSections(freshSections);
          if (data.isOffline) {
            const reason = data.error ? ` (${data.error})` : ' (No API key found)';
            showToast(`Rendered offline template fallback${reason}.`);
          } else {
            showToast('Compiled Gemini layout structures successfully!');
          }
          setPrompt('');
          // Switch tab directly to configuration so user can edit immediate fields
          setActiveSectionId(freshSections[freshSections.length - 1].id);
          setSidebarTab('config');
        }
      } else {
        try {
          const errData = await response.json();
          showToast(`Server diagnostic error: ${errData.error || 'Request rejected'}`);
        } catch {
          showToast('Server returned diagnostic error.');
        }
      }
    } catch (err) {
      showToast('Network timeout standardizing dataset.');
    } finally {
      setIsGenerating(false);
      fetchSystemLogs();
    }
  };

  const fetchCuratedImages = async (category: string) => {
    setIsFetchingImages(true);
    try {
      const res = await fetch(`/api/assets/images?q=${category}`);
      if (res.ok) {
        const data = await res.json();
        setImageAssets(data.images || []);
      }
    } catch (e) {
      showToast('Offline fallback images assigned.');
    } finally {
      setIsFetchingImages(false);
    }
  };

  const testSpeechRecognitionLive = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (err) {
        recognitionRef.current.stop();
        setIsListeningSim(false);
      }
    } else {
      setIsListeningSim(true);
      setListeningStatus('Emulating speech synthesis pipeline...');
      
      const phrases = [
        'Add a dark hero page with sleek design elements and dynamic CTA tags',
        'Add features section showcasing PostgreSQL and JSON keys with modern lightbulbs',
        'Add FAQ matching common questions, credits structures, and Supabase free hooks',
        'Add testimonial review highlighting fast setup times and local credits control'
      ];
      
      setTimeout(() => {
        const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
        setPrompt(randomPhrase);
        showToast(`Voice parsed (Simulated): "${randomPhrase}"`);
        setIsListeningSim(false);
        setListeningStatus('');
      }, 1500);
    }
  };

  const handleApplyImageToSelectedSection = (url: string) => {
    if (!activeSectionId) {
      showToast('Please select a section on the canvas layout first!');
      return;
    }
    setSections(prev => prev.map(sec => {
      if (sec.id === activeSectionId) {
        return { ...sec, image: url };
      }
      return sec;
    }));
    showToast('Asset integrated successfully into active node!');
  };

  const handleUpdateSectionField = (field: string, val: any) => {
    setSections(prev => prev.map(sec => {
      if (sec.id === activeSectionId) {
        return { ...sec, [field]: val };
      }
      return sec;
    }));
  };

  const handleMoveSection = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= sections.length) return;
    
    const nextList = [...sections];
    const temp = nextList[index];
    nextList[index] = nextList[targetIdx];
    nextList[targetIdx] = temp;
    setSections(nextList);
    showToast(`Shifted node position ${direction}.`);
  };

  const handleDeleteSection = (id: string) => {
    const remaining = sections.filter(sec => sec.id !== id);
    setSections(remaining);
    if (activeSectionId === id) {
      setActiveSectionId(remaining.length > 0 ? remaining[0].id : null);
    }
    showToast('Node removed from workspace layout tree.');
  };

  // Instantly add built-in modular sections without needing text description
  const handleAddNewPreset = (type: 'hero' | 'features' | 'testimonials' | 'faq' | 'contact' | 'footer') => {
    const newId = `section-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    let presetNode: WebsiteSection = {
      id: newId,
      type,
      title: '',
      subtitle: '',
      style: { bgClass: 'bg-slate-900 border border-slate-800 text-slate-100', align: 'center' }
    };

    switch (type) {
      case 'hero':
        presetNode.title = 'Accelerate Open-Source Infrastructure';
        presetNode.subtitle = 'Sovereign developer pipelines serving high-throughput database queries.';
        presetNode.content = 'Deploy container nodes instantly on fully isolated Cloud Run engines. Integrate with your custom HS256 secret key headers with zero licensing fees.';
        presetNode.ctaText = 'Launch DB Nodes';
        presetNode.ctaLink = '#db-sandbox';
        presetNode.image = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80';
        presetNode.style = {
          bgClass: 'bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white border border-indigo-500/10',
          align: 'left'
        };
        break;
      case 'features':
        presetNode.title = 'Secured Key Exchange Architecture';
        presetNode.subtitle = 'Built-in cache controllers, public access pools, and relational queries list.';
        presetNode.features = [
          { name: 'Self-Signing JWT Headers', description: 'Configure private roles, emails and claim payloads inside our protocol sandbox.', icon: 'Key' },
          { name: 'Self-Contained DB Isolation', description: 'Run SQLite structures side-by-side with external relational databases.', icon: 'Database' },
          { name: 'WordPress Import Package', description: 'Download standardized Elementor JSON payloads ready to ingest.', icon: 'Download' }
        ];
        presetNode.style = {
          bgClass: 'bg-slate-900 text-slate-150 border-t border-b border-indigo-950/20',
          align: 'center'
        };
        break;
      case 'testimonials':
        presetNode.title = 'Endorsed by Security Specialists';
        presetNode.subtitle = 'See why platform architects build high-performance, self-hosted web systems.';
        presetNode.features = [
          { name: 'Arthur Pendelton, SecOps Direct', description: 'Crafting layout blueprints and auditing live JWT payload hashes in one screen saved us weeks of mockup design time.' },
          { name: 'Maya Lin, Indy Backend Hacker', description: 'The Postgres local sandbox query runner is fantastic. Immediate response and simulation!' }
        ];
        presetNode.style = {
          bgClass: 'bg-slate-950 border border-slate-800 text-slate-100',
          align: 'center'
        };
        break;
      case 'faq':
        presetNode.title = 'Sovereignty Integration FAQ';
        presetNode.subtitle = 'Common questions concerning self-managed databases and JSON templates Answered.';
        presetNode.features = [
          { name: 'Who manages the API credentials and secrets?', description: 'Your browser local state and Cloud environment processes securely carry keys. No private variables leak.' },
          { name: 'How do I download this to WordPress?', description: 'Click Export Elementor JSON. It renders standard nested column structures that the elementor page builder imports instantly.' }
        ];
        presetNode.style = {
          bgClass: 'bg-indigo-950/25 border border-indigo-500/10 text-indigo-150',
          align: 'left'
        };
        break;
      case 'contact':
        presetNode.title = 'Configure Container Deployments';
        presetNode.subtitle = 'Write to receive secure customized docker configurations.';
        presetNode.content = 'Provide your database connection url string in the Database Master console to verify latency and schema inserts.';
        presetNode.ctaText = 'Submit Form';
        presetNode.ctaLink = '#contact';
        presetNode.style = {
          bgClass: 'bg-slate-905 border border-slate-800 text-slate-100',
          align: 'center'
        };
        break;
      case 'footer':
        presetNode.title = 'DataCraft Studio Platforms';
        presetNode.subtitle = 'Enterprise Layout Managers & Cryptographic Validation Sandbox System.';
        presetNode.style = {
          bgClass: 'bg-slate-950/90 border-t border-slate-900 text-slate-400',
          align: 'center'
        };
        break;
    }

    const nextSections = [...sections, presetNode];
    setSections(nextSections);
    setActiveSectionId(newId);
    setSidebarTab('config');
    showToast(`Quickpreset Added: ${type.toUpperCase()} block placed inside the layout.`);
  };

  const triggerJWTSimulation = async () => {
    try {
      const res = await fetch('/api/auth/jwt-simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          header: jwtHeader,
          payload: jwtPayload,
          secret: jwtSecretKey
        })
      });

      if (res.ok) {
        const data = await res.json();
        setSimulatedToken(data.token);
        setTokenParts(data.parts);
        showToast('JWT Security credentials successfully compiled!');
      } else {
        try {
          const errData = await res.json();
          showToast(`JWT Compilation Error: ${errData.error || 'Check input fields'}`);
        } catch {
          showToast('Server returned diagnostic error compiling JWT.');
        }
      }
    } catch (err) {
      showToast('Error compiling secure JWT.');
    } finally {
      fetchSystemLogs();
    }
  };

  const handleAddClaimPayload = (key: string, value: any) => {
    setJwtPayload(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const executeDatabaseQuery = async (forcedQuery?: string) => {
    const targetQuery = forcedQuery || sqlQuery;
    try {
      const res = await fetch('/api/db/sandbox', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          engine: selectedDB === 'redis' ? 'redis' : 'postgres',
          query: targetQuery
        })
      });

      if (res.ok) {
        const data = await res.json();
        setDbSuccess(data.success !== false);
        setDbOutput(data.rows || data.result || data.inserted || data);
        if (data.success !== false) {
          showToast('SQL Transaction executed successfully inside simulated Sandbox.');
        } else {
          showToast(`SQL Error: ${data.error || 'check syntax options.'}`);
        }
      } else {
        try {
          const errData = await res.json();
          showToast(`Sandbox Db Error: ${errData.error || 'Execution rejected'}`);
        } catch {
          showToast('Server returned diagnostic error executing sandbox query.');
        }
      }
    } catch (err) {
      showToast('Datastore connection timeout.');
    } finally {
      fetchSystemLogs();
    }
  };

  const handleAddUserSQL = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) {
      showToast('Fill in both columns before Executing insert query.');
      return;
    }
    const templateInsert = `INSERT INTO users (username, email, role) VALUES ('${newUserName}', '${newUserEmail}', 'developer');`;
    setSqlQuery(templateInsert);
    await executeDatabaseQuery(templateInsert);
    setNewUserName('');
    setNewUserEmail('');
    showToast('Simulated Postgres transaction inserted to users list.');
  };

  const triggerElementorDownload = () => {
    const elementorTemplate = {
      title: "DataCraft Generated Website Blueprint",
      export_version: "1.0",
      type: "page",
      content: sections.map((sec, index) => ({
        id: `section-layout-${index}`,
        elType: "section",
        settings: {
          layout: "boxed",
          background_background: "classic",
          background_color: sec.style?.bgClass?.includes('indigo') ? "#03001e" : "#0f172a",
        },
        elements: [
          {
            id: `col-layout-${index}`,
            elType: "column",
            settings: { _column_size: 100 },
            elements: [
              {
                id: `heading-sec-${index}`,
                elType: "widget",
                widgetType: "heading",
                settings: { title: sec.title, align: sec.style?.align || "center" }
              },
              {
                id: `subtitle-sec-${index}`,
                elType: "widget",
                widgetType: "text-editor",
                settings: { editor: `${sec.subtitle}<p>${sec.content || ''}</p>` }
              }
            ]
          }
        ]
      }))
    };

    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(elementorTemplate, null, 2))}`;
    const anchor = document.createElement('a');
    anchor.setAttribute("href", jsonString);
    anchor.setAttribute("download", "datacraft-elementor-layout.json");
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    showToast('Elementor template JSON exported successfully.');
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`${label} copied!`);
  };

  return (
    <div className={`min-h-screen ${t.bg} ${t.canvasBg} flex flex-col font-sans selection:bg-emerald-500/20 selection:text-white transition-colors duration-500`} id="container_root">
      
      {/* Dynamic Floating Toast Alerts */}
      {toastMessage && (
        <div className={`fixed top-24 right-6 ${t.card} border-l-4 ${activeTheme === 'emerald' ? 'border-emerald-500' : activeTheme === 'amethyst' ? 'border-violet-500' : activeTheme === 'orange' ? 'border-amber-500' : activeTheme === 'luxury' ? 'border-amber-400' : 'border-cyan-500'} text-zinc-100 py-3.5 px-5 rounded-2xl shadow-2xl flex items-center space-x-3 z-50 animate-bounce transition-all duration-300 backdrop-blur-md`} id="app_alert_toast">
          <div className={`h-2.5 w-2.5 rounded-full ${activeTheme === 'emerald' ? 'bg-emerald-400' : activeTheme === 'amethyst' ? 'bg-violet-400' : activeTheme === 'orange' ? 'bg-amber-400' : activeTheme === 'luxury' ? 'bg-amber-400' : 'bg-cyan-400'} animate-ping`} />
          <span className="text-xs font-semibold tracking-wide font-sans">{toastMessage}</span>
        </div>
      )}

      {/* Primary Studio Header Dashboard */}
      <header className={`border-b ${t.borderColor} backdrop-blur-xl bg-zinc-950/60 sticky top-0 z-40 px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xl transition-all duration-300`} id="main_dashboard_header">
        
        {/* Brand identity & Theme Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center space-x-3">
            <div className={`p-2.5 rounded-xl shadow-lg ring-2 ring-white/5 transition-all duration-300 bg-gradient-to-tr ${t.gradient} ${t.glow}`}>
              <Layout className="h-5 w-5 text-zinc-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-black tracking-tight text-white font-sans uppercase">DataCraft</h1>
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${t.badge} uppercase tracking-wider`}>v3.0</span>
              </div>
              <p className="text-[10px] text-zinc-400 font-mono tracking-wide">Sovereign Deck & UI Builder</p>
            </div>
          </div>

          {/* Quick interactive palette scheme selector */}
          <div className="bg-zinc-900/60 p-1 rounded-2xl border border-white/5 flex items-center space-x-1 self-start sm:self-center">
            {Object.values(THEMES).map((thm) => (
              <button
                key={thm.id}
                onClick={() => {
                  setActiveTheme(thm.id);
                  showToast(`Switched color scheme to ${thm.name}`);
                }}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded-xl text-xs font-semibold transition cursor-pointer select-none ${activeTheme === thm.id ? `${thm.badge} bg-white/5` : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
                title={`Switch palette color to ${thm.name}`}
              >
                <span>{thm.emoji}</span>
                <span className="hidden xl:inline">{thm.name.split(' ')[1]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Global Nav Toggles */}
        <div className="flex bg-zinc-900/40 p-1.5 rounded-2xl border border-white/5 self-start lg:self-center" id="tab_navigation">
          <button 
            id="builder_tab"
            className={`flex items-center space-x-2 px-4.5 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition cursor-pointer ${activeTab === 'ai-builder' ? t.tabActive : t.tabInactive}`}
            onClick={() => setActiveTab('ai-builder')}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Workspace & Deck</span>
          </button>
          
          <button 
            id="datastore_tab"
            className={`flex items-center space-x-2 px-4.5 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition cursor-pointer ${activeTab === 'auth-db' ? t.tabActive : t.tabInactive}`}
            onClick={() => {
              setActiveTab('auth-db');
              triggerJWTSimulation();
            }}
          >
            <Database className="h-3.5 w-3.5" />
            <span>Datastore Sandboxes</span>
          </button>
        </div>

        {/* Master Actions */}
        <div className="flex items-center space-x-3 self-start lg:self-auto">
          <a
            href="#live_preview_container"
            className={`text-xs ${t.accent} hover:underline font-semibold font-mono tracking-tight transition hidden xl:inline`}
          >
            Inspect Deck ↓
          </a>
          <button 
            id="download_json_global"
            onClick={triggerElementorDownload}
            className={`flex items-center space-x-2 ${t.btnPrimary} px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition cursor-pointer shadow-lg`}
          >
            <Download className="h-4 w-4" />
            <span>Export Template JSON</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Frame */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-6" id="designer_main_deck">
        
        {/* VIEW 1: DEREGULATED AI BUILDER */}
        {activeTab === 'ai-builder' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="builder_deck">
            
            {/* LEFT EDITING AND CONTROL COLUMN (4 cols) */}
            <div className="lg:col-span-5 flex flex-col space-y-6" id="left_editor_station">
               {/* Sidebar Tabs Dashboard: Switch between Build Modes */}
              <div className={`p-1.5 flex justify-between gap-1 shadow-xl rounded-2xl transition-all duration-300 ${t.card}`} id="control_subtabs">
                {[
                  { id: 'ai', title: '⚡ Core AI', desc: 'Gemini' },
                  { id: 'presets', title: '🧩 Presets', desc: 'Instants' },
                  { id: 'assets', title: '🎨 Graphics', desc: 'Assets' },
                  { id: 'config', title: '⚙️ Node Specs', desc: 'Configure' }
                ].map(bTab => (
                  <button
                    key={bTab.id}
                    id={`sidebar_subtab_${bTab.id}`}
                    onClick={() => setSidebarTab(bTab.id as any)}
                    className={`flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-xl transition cursor-pointer text-center ${sidebarTab === bTab.id ? `bg-white/5 border border-white/10 text-white ${t.glow}` : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'}`}
                  >
                    <span className="text-[11px] font-bold tracking-tight">{bTab.title}</span>
                    <span className={`text-[8px] font-mono scale-90 mt-0.5 ${sidebarTab === bTab.id ? t.accent : 'opacity-60'}`}>{bTab.desc}</span>
                  </button>
                ))}
              </div>

              {/* INTERACTIVE GUIDE & ONBOARDING SYSTEM */}
              {showOnboarding ? (
                <div className={`p-4 rounded-2xl border ${t.borderColor} ${t.card} relative overflow-hidden transition-all duration-300 shadow-xl`} id="interactive_walkthrough">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-full pointer-events-none" />
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="h-4.5 w-4.5 text-amber-450 animate-pulse" />
                      <h3 className="text-xs font-black uppercase tracking-widest text-zinc-100 font-mono">Template Builder Guide</h3>
                    </div>
                    <button 
                      onClick={() => setShowOnboarding(false)}
                      className="text-[10px] uppercase font-mono px-2 py-1 rounded bg-zinc-950 hover:bg-zinc-850 hover:text-amber-400 border border-zinc-800 transition cursor-pointer text-zinc-400"
                    >
                      Hide Guide
                    </button>
                  </div>
                  
                  <div className="mt-4 space-y-3">
                    <p className="text-[11.5px] text-zinc-300 leading-relaxed">
                      Follow these <strong className="text-amber-400 font-bold font-mono text-[11px] bg-amber-400/10 px-1 py-0.5 rounded border border-amber-500/25">3 steps</strong> to build, refine, and export your production-ready WordPress landing page template:
                    </p>

                    <div className="space-y-2.5">
                      {/* Step 1 */}
                      <div className="flex items-start space-x-3 bg-zinc-950/40 p-2.5 rounded-xl border border-zinc-900">
                        <div className="flex-shrink-0 h-5 w-5 rounded-full bg-amber-400/20 border border-amber-500/30 flex items-center justify-center font-mono text-[10px] font-extrabold text-amber-300 mt-0.5 animate-bounce">
                          1
                        </div>
                        <div className="text-left text-xs">
                          <span className="font-extrabold text-zinc-200 block">Choose a Build Mode</span>
                          <span className="text-zinc-400 text-[11px] block mt-1 leading-normal">
                            Use <strong className="text-zinc-200 hover:text-amber-400 cursor-pointer" onClick={() => setSidebarTab('ai')}>⚡ Core AI</strong> to write custom prompts, or choose <strong className="text-zinc-200 hover:text-amber-400 cursor-pointer" onClick={() => setSidebarTab('presets')}>🧩 Presets</strong> to inject layouts with 1-click.
                          </span>
                        </div>
                      </div>

                      {/* Step 2 */}
                      <div className="flex items-start space-x-3 bg-zinc-950/40 p-2.5 rounded-xl border border-zinc-900">
                        <div className="flex-shrink-0 h-5 w-5 rounded-full bg-amber-400/20 border border-amber-500/30 flex items-center justify-center font-mono text-[10px] font-extrabold text-amber-300 mt-0.5">
                          2
                        </div>
                        <div className="text-left text-xs">
                          <span className="font-extrabold text-zinc-200 block">Tweak & Configure Live</span>
                          <span className="text-zinc-400 text-[11px] block mt-1 leading-normal">
                            Click <strong className="text-zinc-200">any block</strong> inside the live simulator on the right view! This highlights the block and opens the <strong className="text-zinc-200 hover:text-amber-400 cursor-pointer" onClick={() => setSidebarTab('config')}>⚙️ Node Specs</strong> tab where you can customize layouts.
                          </span>
                        </div>
                      </div>

                      {/* Step 3 */}
                      <div className="flex items-start space-x-3 bg-zinc-950/40 p-2.5 rounded-xl border border-zinc-900">
                        <div className="flex-shrink-0 h-5 w-5 rounded-full bg-amber-400/20 border border-amber-500/30 flex items-center justify-center font-mono text-[10px] font-extrabold text-amber-300 mt-0.5">
                          3
                        </div>
                        <div className="text-left text-xs">
                          <span className="font-extrabold text-zinc-200 block">Export WordPress/Elementor JSON</span>
                          <span className="text-zinc-400 text-[11px] block mt-1 leading-normal">
                            Press the golden <strong className="text-amber-400 font-bold">Export Template JSON</strong> button on top headers. This downloads an Elementor JSON file that you can directly import into your WordPress admin panel!
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 text-center text-[10.5px] text-zinc-500 italic bg-zinc-955 p-2 rounded-lg border border-amber-500/10 font-mono">
                      ✨ Tip: Switch theme colors in the header to map colors live!
                    </div>
                  </div>
                </div>
              ) : (
                <div className={`p-3 rounded-xl border ${t.borderColor} bg-zinc-900/10 flex items-center justify-between text-xs text-zinc-455`}>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                    <span className="text-zinc-300 font-medium">Confused about how template generation works?</span>
                  </div>
                  <button 
                    onClick={() => setShowOnboarding(true)}
                    className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-950 hover:bg-zinc-800 text-amber-400 border border-zinc-800 transition cursor-pointer"
                  >
                    Show Guide
                  </button>
                </div>
              )}

              {/* TAB CONTAINER: TYPE A. AI GENERATION CONSOLE */}
              {sidebarTab === 'ai' && (
                <div className={`${t.card} p-5 rounded-2xl shadow-xl flex flex-col space-y-4 ${t.glow} transition-all duration-300`} id="ai_voice_console">
                  <div className={`flex items-center justify-between border-b ${t.borderColor} pb-3`}>
                    <div className="flex items-center space-x-2">
                      <Terminal className={`h-4 w-4 ${t.iconColor}`} />
                      <h3 className="text-xs font-black text-zinc-300 uppercase tracking-widest font-mono">Gemini Engine Core</h3>
                    </div>
                    <span className={`font-mono text-[9px] px-2 py-0.5 rounded border font-bold ${t.badge} bg-white/5 animate-pulse`}>
                      LLM STREAM ACTIVE
                    </span>
                  </div>

                  <p className="text-zinc-400 text-xs leading-relaxed">
                    Instruct Gemini to construct structured website schemas. Input freeform descriptions or activate the real-time speech simulator logic interface.
                  </p>

                  <div className="relative">
                    <textarea
                      id="prompt_input"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder='Try: "Add a sleek dark hero layouts with emerald glow details", or "A majestic testimonials page for database specialists"'
                      rows={4}
                      className={`w-full bg-zinc-950/80 border ${t.borderColor} ${t.borderColorFocus} rounded-xl px-4 py-3 text-xs focus:outline-none text-zinc-100 placeholder-zinc-700 resize-none font-sans`}
                    />
                    
                    {/* Vocal Micro Control & Animated Equalizer Waveform */}
                    <div className="absolute right-3.5 bottom-3.5 flex items-center space-x-2">
                      {isListeningSim && (
                        <div className="flex items-end space-x-0.5 h-3.5 w-8 mb-1">
                          <span className="bg-emerald-400 w-0.5 h-3/5 rounded animate-bounce" style={{ animationDelay: '0.1s' }} />
                          <span className="bg-emerald-400 w-0.5 h-5/5 rounded animate-bounce" style={{ animationDelay: '0.3s' }} />
                          <span className="bg-emerald-400 w-0.5 h-2/5 rounded animate-bounce" style={{ animationDelay: '0.5s' }} />
                          <span className="bg-emerald-300 w-0.5 h-4/5 rounded animate-bounce" style={{ animationDelay: '0.2s' }} />
                        </div>
                      )}
                      {isListeningSim ? (
                        <button
                          id="voice_off_action"
                          onClick={() => setIsListeningSim(false)}
                          className="p-2 bg-red-650 hover:bg-red-500 text-white rounded-xl transition cursor-pointer"
                          title="Mute transcription stream"
                        >
                          <MicOff className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <button
                          id="voice_on_action"
                          onClick={testSpeechRecognitionLive}
                          className="p-2 bg-zinc-900 border border-white/5 text-zinc-300 hover:text-white rounded-xl hover:bg-zinc-800 transition cursor-pointer"
                          title="Record layout blueprint"
                        >
                          <Mic className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Recognition feedback logs */}
                  {listeningStatus && (
                    <div className="text-[10px] text-zinc-300 flex items-center space-x-2 font-mono py-2 py-2 px-3 rounded-lg bg-white/5 border border-white/5">
                      <span className="inline-block h-2 w-2 rounded-full bg-emerald-505 animate-pulse" />
                      <span>{listeningStatus}</span>
                    </div>
                  )}

                  {speechSupportMsg && (
                    <p className="text-[10px] text-zinc-500 italic font-mono bg-zinc-950 px-2.5 py-1.5 rounded border border-white/5">
                      💡 {speechSupportMsg}
                    </p>
                  )}

                  <button
                    id="trigger_gemini_call"
                    onClick={() => handleGenerateSection()}
                    disabled={isGenerating || !prompt.trim()}
                    className={`w-full ${t.btnPrimary} font-bold py-3.5 px-4 rounded-xl text-xs tracking-wider uppercase transition cursor-pointer disabled:cursor-not-allowed text-center disabled:opacity-30`}
                  >
                    {isGenerating ? 'Gemini parsing layout...' : 'Compile with Gemini AI'}
                  </button>

                  {/* Preset quick prompt templates for beginners */}
                  <div className="pt-3 border-t border-slate-800/80">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-2 font-mono">Sample prompts:</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => handleGenerateSection("Add a minimal sleek hero layout with dark blue styling and placeholder macbook frame")}
                        className="text-[10px] text-left bg-slate-950 hover:bg-slate-800/80 text-slate-350 p-2 rounded-lg border border-slate-850/60 transition cursor-pointer truncate"
                      >
                        🚀 Sleek Hero Section
                      </button>
                      <button 
                        onClick={() => handleGenerateSection("Add modern testimonials review with alex brian and customer feedback and ratings grid")}
                        className="text-[10px] text-left bg-slate-950 hover:bg-slate-800/80 text-slate-350 p-2 rounded-lg border border-slate-850/60 transition cursor-pointer truncate"
                      >
                        💬 Testimonial Review
                      </button>
                      <button 
                        onClick={() => handleGenerateSection("Add contact inquiry module block with styled name email forms and database explanation")}
                        className="text-[10px] text-left bg-slate-950 hover:bg-slate-800/80 text-slate-350 p-2 rounded-lg border border-slate-850/60 transition cursor-pointer truncate"
                      >
                        📞 Contact Forms block
                      </button>
                      <button 
                        onClick={() => handleGenerateSection("Add features pricing module explaining Neon postgres levels and self hosting values")}
                        className="text-[10px] text-left bg-slate-950 hover:bg-slate-800/80 text-slate-350 p-2 rounded-lg border border-slate-850/60 transition cursor-pointer truncate"
                      >
                        📦 Features and Plans
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB CONTAINER: TYPE B. QUICK PRESET LIBRARY (1-CLICK DRAFTS) */}
              {sidebarTab === 'presets' && (
                <div className={`${t.card} p-5 rounded-2xl shadow-xl flex flex-col space-y-4 ${t.glow}`} id="presets_panel">
                  <div className={`flex items-center space-x-2 border-b ${t.borderColor} pb-3`}>
                    <SlidersHorizontal className={`h-4 w-4 ${t.iconColor}`} />
                    <h3 className="text-xs font-black text-zinc-300 uppercase tracking-widest font-mono">1-Click Layout Seeders</h3>
                  </div>

                  <p className="text-zinc-400 text-xs">
                    Instantly append custom pre-styled landing blocks with optimized responsive grids into your workspace layout stack below.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { type: 'hero', icon: '🚀', title: 'Hero Header', label: 'Immersive welcome hero banner' },
                      { type: 'features', icon: '⚡', title: 'Feature Checklist', label: '3-Column service benefit panel' },
                      { type: 'testimonials', icon: '💬', title: 'Review Board', label: 'Client quote cards' },
                      { type: 'faq', icon: '🗺️', title: 'Accordions FAQ', desc: 'Queries and help questions' },
                      { type: 'contact', icon: '📞', title: 'Inquiry Blocks', label: 'Styled contact forms' },
                      { type: 'footer', icon: '🐾', title: 'Simple Footer', label: 'Telemetry, links and copyrights' },
                    ].map((preset, pIdx) => (
                      <button
                        key={pIdx}
                        onClick={() => handleAddNewPreset(preset.type as any)}
                        className={`p-3 bg-zinc-950/60 hover:bg-zinc-900 border ${t.borderColor} hover:border-emerald-500/10 text-left rounded-xl transition cursor-pointer flex flex-col justify-between h-24 hover:scale-[1.01]`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-lg">{preset.icon}</span>
                          <span className={`text-[8px] bg-zinc-900 border ${t.borderColor} px-1 py-0.2 rounded font-mono text-zinc-500`}>READY</span>
                        </div>
                        <div>
                          <span className="text-xs font-bold block text-zinc-100">{preset.title}</span>
                          <span className="text-[9px] text-zinc-400 leading-none truncate block mt-0.5">Click to append block</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB CONTAINER: TYPE C. FREE ASSETS EXPLORER */}
              {sidebarTab === 'assets' && (
                <div className={`${t.card} p-5 rounded-2xl shadow-xl flex flex-col space-y-4 ${t.glow}`} id="assets_panel">
                  <div className={`flex items-center space-x-2 border-b ${t.borderColor} pb-3`}>
                    <ImageIcon className={`h-4 w-4 ${t.iconColor}`} />
                    <h3 className="text-xs font-black text-zinc-300 uppercase tracking-widest font-mono">Asset Integration Pipeline</h3>
                  </div>

                  <p className="text-zinc-400 text-xs text-justify">
                    Select categories or search system assets. Click on any Unsplash element below to apply it as the main image of your **highlighted section**.
                  </p>

                  {/* Curated categories wrapper */}
                  <div className={`p-2.5 rounded-xl border ${t.borderColor} bg-zinc-950/60 transition duration-300`}>
                    <div className="flex flex-wrap items-center gap-1.5 mb-3 bg-zinc-900/40 p-1 rounded-lg">
                      {['tech', 'business', 'design', 'people', 'nature'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setImageCategory(cat);
                            fetchCuratedImages(cat);
                          }}
                          className={`text-[9.5px] font-bold uppercase py-1.5 px-3 rounded-md transition cursor-pointer capitalize ${imageCategory === cat ? `${t.badge} bg-white/5` : 'text-zinc-400 hover:bg-zinc-805 hover:text-white'}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {isFetchingImages ? (
                      <div className="flex items-center justify-center py-10 space-x-2 text-xs text-zinc-500">
                        <RefreshCw className={`h-4 w-4 animate-spin ${t.accent}`} />
                        <span>Querying Unsplash stream...</span>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto pr-1">
                        {imageAssets.map((img) => (
                          <div 
                            key={img.id}
                            onClick={() => handleApplyImageToSelectedSection(img.url)}
                            className={`group relative cursor-pointer aspect-video rounded-lg overflow-hidden border ${t.borderColor} hover:border-zinc-100 transition`}
                            title="Assign directly to highlighted layout card"
                          >
                            <img src={img.url} alt="asset block" className="h-full w-full object-cover group-hover:scale-105 transition duration-300 pointer-events-none" />
                            <div className="absolute inset-0 bg-zinc-950/75 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                              <Plus className="h-4 w-4 text-white hover:scale-110 duration-200" />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Lucide Reference Guide */}
                  <div className={`p-3.5 rounded-xl border ${t.borderColor} bg-zinc-950/40`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider font-mono">Lucide Vector Engine</span>
                      <span className="text-[9px] text-zinc-500 font-mono">Click to copy element code</span>
                    </div>

                    <div className="relative mb-2.5">
                      <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-500" />
                      <input
                        type="text"
                        placeholder="Search system icons: key, database, check..."
                        value={iconSearchTerm}
                        onChange={(e) => setIconSearchTerm(e.target.value)}
                        className={`w-full bg-zinc-950 border ${t.borderColor} ${t.borderColorFocus} rounded-lg pl-8.5 pr-3 py-1.5 text-xs text-zinc-200 focus:outline-none placeholder-zinc-700 font-sans`}
                      />
                    </div>

                    <div className="grid grid-cols-4 gap-2 max-h-24 overflow-y-auto pr-1">
                      {[
                        { name: 'ShieldCheck', icon: '🛡️' },
                        { name: 'Database', icon: '🗄️' },
                        { name: 'Key', icon: '🔑' },
                        { name: 'Server', icon: '🖥️' },
                        { name: 'Cpu', icon: '⚙️' },
                        { name: 'Layers', icon: '🥞' },
                        { name: 'Activity', icon: '📈' },
                        { name: 'UserPlus', icon: '👤' }
                      ].filter(ic => ic.name.toLowerCase().includes(iconSearchTerm.toLowerCase())).map((ico, idx) => (
                        <div 
                          key={idx}
                          onClick={() => {
                            copyToClipboard(`<${ico.name} className="h-5 w-5 ${t.accent}" />`, ico.name);
                          }}
                          className={`p-1.5 bg-zinc-900 hover:bg-zinc-800 border ${t.borderColor} hover:border-zinc-350 rounded-lg text-[10px] text-zinc-400 hover:text-white flex flex-col items-center justify-center cursor-pointer transition select-none`}
                        >
                          <span className="text-zinc-300 text-xs mb-1">{ico.icon}</span>
                          <span className="truncate w-full text-center text-[9px] font-mono">{ico.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB CONTAINER: TYPE D. ACTIVE PROPERTY CONFIGURATOR */}
              {sidebarTab === 'config' && (
                <div className={`${t.card} p-5 rounded-2xl shadow-xl flex flex-col space-y-4 ${t.glow}`} id="config_panel">
                  <div className={`flex items-center space-x-2 border-b ${t.borderColor} pb-3 justify-between`}>
                    <div className="flex items-center space-x-2">
                      <Sliders className={`h-4 w-4 ${t.iconColor}`} />
                      <h3 className="text-xs font-black text-zinc-350 uppercase tracking-widest font-mono">Layout Inspector</h3>
                    </div>
                    {activeSectionId && (
                      <span className={`text-[9px] font-mono py-0.5 px-2 rounded-full font-bold uppercase ${t.badge} bg-white/5`}>
                        ACTIVE NODE
                      </span>
                    )}
                  </div>

                  {!activeSectionId ? (
                    <div className={`p-8 text-center bg-zinc-950/40 rounded-xl border ${t.borderColor} my-4`}>
                      <HelpCircle className="h-8 w-8 text-zinc-600 mx-auto mb-2 animate-pulse" />
                      <p className="text-xs font-semibold text-slate-450">No Layout Section Highlighted</p>
                      <p className="text-[11px] text-slate-600 mt-1">
                        Click on any blueprint card or preview section on the right canvas to inspect and edit its title, content and bullets.
                      </p>
                    </div>
                  ) : (
                    <div>
                      {sections.filter(s => s.id === activeSectionId).map((sec) => (
                        <div key={sec.id} className="space-y-4">
                          
                          {/* Core content props */}
                          <div className="space-y-3">
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <label className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider block font-mono">Title Heading</label>
                                <span className={`text-[9px] uppercase font-mono font-bold px-1.5 py-0.2 rounded border ${t.badge}`}>{sec.type}</span>
                              </div>
                              <input
                                type="text"
                                value={sec.title}
                                onChange={(e) => handleUpdateSectionField('title', e.target.value)}
                                className={`w-full bg-zinc-950/80 border ${t.borderColor} ${t.borderColorFocus} rounded-xl px-3 py-2 text-xs text-zinc-150 focus:outline-none font-sans`}
                              />
                            </div>

                            <div>
                              <label className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider block mb-1 font-mono">Subtitle copy</label>
                              <input
                                type="text"
                                value={sec.subtitle}
                                onChange={(e) => handleUpdateSectionField('subtitle', e.target.value)}
                                className={`w-full bg-zinc-950/80 border ${t.borderColor} ${t.borderColorFocus} rounded-xl px-3 py-2 text-xs text-zinc-150 focus:outline-none font-sans`}
                              />
                            </div>

                            {(sec.type === 'hero' || sec.type === 'contact') && (
                              <div>
                                <label className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider block mb-1 font-mono">Detail Content Body</label>
                                <textarea
                                  value={sec.content || ''}
                                  onChange={(e) => handleUpdateSectionField('content', e.target.value)}
                                  rows={3}
                                  className={`w-full bg-zinc-950/80 border ${t.borderColor} ${t.borderColorFocus} rounded-xl px-3 py-2 text-xs text-zinc-150 focus:outline-none resize-none font-sans`}
                                />
                              </div>
                            )}

                            {/* CTA Link customizers */}
                            {(sec.type === 'hero' || sec.type === 'contact') && (
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="text-[9px] text-zinc-400 font-extrabold uppercase tracking-wider mb-1 block">CTA Label</label>
                                  <input
                                    type="text"
                                    value={sec.ctaText || ''}
                                    placeholder="Click me"
                                    onChange={(e) => handleUpdateSectionField('ctaText', e.target.value)}
                                    className={`w-full bg-zinc-950/80 border ${t.borderColor} ${t.borderColorFocus} rounded-xl px-2.5 py-1.5 text-xs text-zinc-150 focus:outline-none`}
                                  />
                                </div>
                                <div>
                                  <label className="text-[9px] text-zinc-400 font-extrabold uppercase tracking-wider mb-1 block">CTA Redirect URL</label>
                                  <input
                                    type="text"
                                    value={sec.ctaLink || ''}
                                    placeholder="#link_id"
                                    onChange={(e) => handleUpdateSectionField('ctaLink', e.target.value)}
                                    className={`w-full bg-zinc-950/80 border ${t.borderColor} ${t.borderColorFocus} rounded-xl px-2.5 py-1.5 text-xs text-zinc-150 focus:outline-none`}
                                  />
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Nested List/Features Bullet Customizer */}
                          {sec.features && (
                            <div className={`p-3 rounded-xl border ${t.borderColor} bg-zinc-950/50 space-y-3.5`}>
                              <div className="flex items-center justify-between">
                                <span className={`text-[10px] font-extrabold uppercase tracking-wider block font-mono ${t.accent}`}>List Items & Bullets ({sec.features.length})</span>
                                <button
                                  onClick={() => {
                                    const currentFeatures = sec.features || [];
                                    const updatedFeatures = [...currentFeatures, { name: 'Sovereign Benefit Header', description: 'Configure custom values inside this description input.', icon: 'Check' }];
                                    handleUpdateSectionField('features', updatedFeatures);
                                    showToast('Appended new feature description list item.');
                                  }}
                                  className={`text-[9px] py-1 px-2.5 rounded transition font-black cursor-pointer ${t.badge} bg-white/5 hover:bg-white/10`}
                                >
                                  + Create Bullet
                                </button>
                              </div>

                              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                                {sec.features.map((item, keyIndex) => (
                                  <div key={keyIndex} className={`p-3 bg-zinc-900 border ${t.borderColor} rounded-xl relative space-y-2 hover:border-zinc-700/50`}>
                                    <button
                                      onClick={() => {
                                        const nextFeatures = sec.features?.filter((_, fIdx) => fIdx !== keyIndex);
                                        handleUpdateSectionField('features', nextFeatures);
                                        showToast('Removed bullet.');
                                      }}
                                      className="absolute top-2 right-2 text-zinc-500 hover:text-red-400 p-1"
                                      title="Delete item"
                                    >
                                      <Trash className="h-3 w-3" />
                                    </button>

                                    <div className="grid grid-cols-2 gap-2">
                                      <div>
                                        <label className="text-[8px] text-zinc-500 font-bold uppercase block">Header name</label>
                                        <input
                                          type="text"
                                          value={item.name}
                                          onChange={(e) => {
                                            const nextFeats = [...(sec.features || [])];
                                            nextFeats[keyIndex] = { ...nextFeats[keyIndex], name: e.target.value };
                                            handleUpdateSectionField('features', nextFeats);
                                          }}
                                          className={`w-full bg-zinc-950 border ${t.borderColor} rounded px-2 py-1 text-[11px] text-zinc-200 focus:outline-none`}
                                        />
                                      </div>

                                      <div>
                                        <label className="text-[8px] text-zinc-500 font-bold uppercase block">Icon syntax</label>
                                        <input
                                          type="text"
                                          value={item.icon || 'Check'}
                                          onChange={(e) => {
                                            const nextFeats = [...(sec.features || [])];
                                            nextFeats[keyIndex] = { ...nextFeats[keyIndex], icon: e.target.value };
                                            handleUpdateSectionField('features', nextFeats);
                                          }}
                                          placeholder="Key, Database etc"
                                          className={`w-full bg-zinc-950 border ${t.borderColor} rounded px-2 py-1 text-[11px] text-zinc-200 focus:outline-none font-mono`}
                                        />
                                      </div>
                                    </div>

                                    <div>
                                      <label className="text-[8px] text-zinc-500 font-bold uppercase block">Item summary paragraph</label>
                                      <textarea
                                        value={item.description}
                                        onChange={(e) => {
                                          const nextFeats = [...(sec.features || [])];
                                          nextFeats[keyIndex] = { ...nextFeats[keyIndex], description: e.target.value };
                                          handleUpdateSectionField('features', nextFeats);
                                        }}
                                        rows={2}
                                        className={`w-full bg-zinc-950 border ${t.borderColor} rounded px-2 py-1 text-[11px] text-zinc-200 focus:outline-none resize-none font-sans`}
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Styling Align and bg color blocks */}
                          <div className={`p-3 rounded-xl border ${t.borderColor} bg-zinc-950/50 space-y-3`}>
                            <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider block font-mono">Style & Positioning Layout</span>
                            
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="text-[9px] text-zinc-500 font-bold uppercase block mb-1">Canvas Theme Frame</label>
                                <select
                                  value={sec.style.bgClass}
                                  onChange={(e) => handleUpdateSectionField('style', { ...sec.style, bgClass: e.target.value })}
                                  className={`w-full bg-zinc-900 border ${t.borderColor} rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none cursor-pointer`}
                                >
                                  <option value="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white border border-indigo-500/15">Cosmic Indigo Glow</option>
                                  <option value="bg-slate-900 border-t border-b border-indigo-950/30 text-slate-100">Technical Space Sleek</option>
                                  <option value="bg-slate-950 text-slate-150 border border-slate-800">High-Contrast Noir</option>
                                  <option value="bg-indigo-950/25 text-indigo-200 border border-indigo-500/10">Cyberpunk Violet Box</option>
                                </select>
                              </div>

                              <div>
                                <label className="text-[9px] text-zinc-500 font-bold uppercase block mb-1">Text Alignment</label>
                                <select
                                  value={sec.style.align}
                                  onChange={(e) => handleUpdateSectionField('style', { ...sec.style, align: e.target.value })}
                                  className={`w-full bg-zinc-900 border ${t.borderColor} rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none cursor-pointer`}
                                >
                                  <option value="left font-sans">Left Aligned Side</option>
                                  <option value="center text-center">Center Balanced Split</option>
                                  <option value="right text-right">Right Aligned Side</option>
                                </select>
                              </div>
                            </div>

                            {sec.image && (
                              <div>
                                <label className="text-[9px] text-zinc-500 font-bold uppercase block mb-1">Background Graphic Image URL</label>
                                <input
                                  type="text"
                                  value={sec.image}
                                  onChange={(e) => handleUpdateSectionField('image', e.target.value)}
                                  className={`w-full bg-zinc-900 border ${t.borderColor} rounded-lg px-2.5 py-1 text-xs text-indigo-300 font-mono`}
                                />
                              </div>
                            )}
                          </div>

                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* RIGHT WORKSPACE PREVIEW & TREE NAVIGATOR (7 cols) */}
            <div className="lg:col-span-7 flex flex-col space-y-6" id="right_preview_station">
              
              {/* Layout Order Navigator */}
              <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl shadow-xl" id="canvas_navigator">
                <div className="flex items-center justify-between border-b border-slate-850 pb-3.5 mb-3.5">
                  <div className="flex items-center space-x-2">
                    <Layers className="h-4 w-4 text-indigo-400 animate-pulse" />
                    <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">Page Outline Nodes</h3>
                  </div>
                  <span className="text-[10px] font-mono text-slate-550">{sections.length} node blocks in order</span>
                </div>

                {sections.length === 0 ? (
                  <div className="py-8 text-center bg-slate-950/20 border border-dashed border-slate-900 rounded-xl">
                    <span className="text-xs text-slate-505">No elements in outline list. Compile with Gemini AI or inject presets from the sidebar.</span>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {sections.map((sec, idx) => (
                      <div
                        key={sec.id}
                        onClick={() => {
                          setActiveSectionId(sec.id);
                          setSidebarTab('config');
                        }}
                        className={`p-3 rounded-xl border transition flex flex-col sm:flex-row items-center justify-between gap-3 cursor-pointer ${activeSectionId === sec.id ? `bg-zinc-950/90 border-zinc-400/80 shadow-md` : `bg-zinc-950/40 ${t.borderColor} hover:border-zinc-700/60`}`}
                      >
                        <div className="flex items-center space-x-3 truncate">
                          <span className={`font-mono text-[10px] text-zinc-400 bg-zinc-900/50 h-6 w-6 rounded flex items-center justify-center border ${t.borderColor}`}>
                            {idx + 1}
                          </span>
                          <div className="truncate text-left">
                            <div className="flex items-center space-x-2">
                              <span className={`text-[8.5px] font-mono font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded border ${t.badge}`}>
                                {sec.type}
                              </span>
                              <h4 className="text-xs font-bold text-zinc-200 truncate">{sec.title || 'Untitled layout section'}</h4>
                            </div>
                          </div>
                        </div>

                        {/* Node controls */}
                        <div className="flex items-center space-x-1" onClick={(el) => el.stopPropagation()}>
                          <button
                            onClick={() => handleMoveSection(idx, 'up')}
                            disabled={idx === 0}
                            className={`p-1 px-2.5 text-[10px] bg-zinc-900 border ${t.borderColor} hover:bg-zinc-800 text-zinc-400 hover:text-white rounded disabled:opacity-20 transition cursor-pointer`}
                            title="Shift node up"
                          >
                            ▲
                          </button>
                          <button
                            onClick={() => handleMoveSection(idx, 'down')}
                            disabled={idx === sections.length - 1}
                            className={`p-1 px-2.5 text-[10px] bg-zinc-900 border ${t.borderColor} hover:bg-zinc-800 text-zinc-400 hover:text-white rounded disabled:opacity-20 transition cursor-pointer`}
                            title="Shift node down"
                          >
                            ▼
                          </button>
                          <button
                            onClick={() => handleDeleteSection(sec.id)}
                            className="p-1 text-red-400 hover:text-red-300 hover:bg-red-950/20 rounded border border-transparent hover:border-red-950/70 transition px-2.5 text-[10px] cursor-pointer"
                            title="Delete this block"
                          >
                            Trash
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* LIVE PAGE PREVIEW CANVAS WITH TRIPLE-VIEW SIMULATOR */}
              <div className={`border ${t.borderColor} rounded-2xl overflow-hidden shadow-2xl flex flex-col bg-zinc-900`} id="live_preview_container">
                
                {/* Simulator Header */}
                <div className={`p-4 border-b ${t.borderColor} flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-950/20`}>
                  <div className="flex items-center space-x-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-400 opacity-75"></span>
                      <span className={`relative inline-flex rounded-full h-2 w-2 ${t.accent.includes('emerald') ? 'bg-emerald-500' : t.accent.includes('orange') ? 'bg-amber-500' : t.accent.includes('fuchsia') ? 'bg-fuchsia-500' : 'bg-sky-500'}`}></span>
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 font-mono">WORKSPACE LIVE SIMULATOR</span>
                  </div>

                  {/* Device Toggles */}
                  <div className={`flex bg-zinc-950 p-1 rounded-xl border ${t.borderColor} self-start sm:self-auto`}>
                    <button
                      onClick={() => setPreviewMode('desktop')}
                      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${previewMode === 'desktop' ? `${t.btnPrimary} text-white` : 'text-zinc-500 hover:text-zinc-200'}`}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Desktop</span>
                    </button>
                    
                    <button
                      onClick={() => setPreviewMode('mobile')}
                      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${previewMode === 'mobile' ? `${t.btnPrimary} text-white` : 'text-zinc-500 hover:text-zinc-200'}`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Mobile Frame</span>
                    </button>

                    <button
                      onClick={() => setPreviewMode('code')}
                      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${previewMode === 'code' ? `${t.btnPrimary} text-white` : 'text-zinc-500 hover:text-zinc-200'}`}
                    >
                      <FileCode className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Blueprint JSON</span>
                    </button>
                  </div>
                </div>

                {/* Simulated rendering target */}
                <div className="bg-zinc-950/80 p-4 md:p-6 min-h-[500px] flex items-center justify-center relative overflow-hidden" id="simulator_port">
                  
                  {/* BACKGROUND DECORATIONS */}
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.03)_0,transparent_100%)] pointer-events-none" />

                  {/* PREVIEW MODE: DESKTOP LIVE VIEW */}
                  {previewMode === 'desktop' && (
                    <div className="w-full space-y-6 max-h-[640px] overflow-y-auto pr-1 select-none" id="desktop_render_target">
                      <AnimatePresence mode="popLayout">
                        {sections.map((sec) => {
                          const isActive = sec.id === activeSectionId;
                          return (
                            <motion.div
                              key={sec.id}
                              layout="position"
                              initial={{ opacity: 0, scale: 0.95, y: 20 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95, y: -20 }}
                              transition={{ duration: 0.4 }}
                              className="w-full flex flex-col"
                            >
                              <AnimatePresence mode="popLayout">
                                {isActive && (
                                  <MidnightGoldDivider position="top" />
                                )}
                              </AnimatePresence>

                              <motion.div 
                                whileHover={{ scale: 1.005 }}
                                onClick={() => {
                                  setActiveSectionId(sec.id);
                                  setSidebarTab('config');
                                }}
                                className={`relative rounded-2xl p-6.5 md:p-8 transition-all border outline-none cursor-pointer ${sec.style.bgClass} ${activeSectionId === sec.id ? `ring-2 ${activeTheme === 'luxury' ? 'ring-amber-400' : 'ring-indigo-500'} border-transparent shadow-xl` : 'hover:border-zinc-800'}`}
                              >
                                <span className={`absolute top-3.5 left-3.5 text-[8.5px] font-mono tracking-widest uppercase bg-zinc-950/80 border ${activeTheme === 'luxury' ? 'border-amber-400/20 text-amber-400' : 'border-zinc-800 text-zinc-400'} py-0.5 px-2 rounded-md`}>
                                  {sec.type} component
                                </span>

                                <div className={`mt-5 ${sec.style.align.includes('center') ? 'text-center' : sec.style.align.includes('right') ? 'text-right' : 'text-left'}`}>
                                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                                    
                                    <div className={`md:col-span-12 ${sec.image && !sec.style.align.includes('center') ? 'md:col-span-7' : ''} text-slate-100`}>
                                      <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-white leading-tight font-sans">{sec.title || 'Draft Heading'}</h2>
                                      <p className={`text-[12px] mt-1.5 font-mono tracking-wide ${activeTheme === 'luxury' ? 'text-amber-400' : 'text-indigo-400'}`}>{sec.subtitle || 'Draft description placeholder'}</p>
                                      
                                      {sec.content && (
                                        <p className="text-slate-350 text-xs mt-3.5 leading-relaxed font-sans">{sec.content}</p>
                                      )}

                                      {/* Features lists grids */}
                                      {sec.features && (
                                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                                          {sec.features.map((ft, fIdx) => (
                                            <div key={fIdx} className={`p-3 bg-zinc-950/60 border ${activeTheme === 'luxury' ? 'border-amber-500/10' : 'border-zinc-850/60'} rounded-xl`}>
                                              <div className={`flex items-center space-x-2 font-bold text-xs mb-1 font-sans ${activeTheme === 'luxury' ? 'text-amber-300' : 'text-indigo-350'}`}>
                                                <span className={`text-[10px] p-0.5 rounded border ${activeTheme === 'luxury' ? 'bg-amber-950/40 text-amber-400 border-amber-900/40' : 'bg-indigo-950 text-indigo-400 border-indigo-900/60'}`}>⚙️</span>
                                                <span>{ft.name}</span>
                                              </div>
                                              <p className="text-zinc-400 text-[11px] leading-relaxed font-sans">{ft.description}</p>
                                            </div>
                                          ))}
                                        </div>
                                      )}

                                      {/* Call action button */}
                                      {sec.ctaText && (
                                        <div className="mt-5.5">
                                          <a 
                                            href={sec.ctaLink}
                                            onClick={(e) => e.preventDefault()}
                                            className={`inline-flex items-center space-x-2 font-semibold text-xs py-2 px-4 rounded-lg tracking-wider uppercase shadow-md transition ${activeTheme === 'luxury' ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 hover:brightness-110' : 'bg-indigo-600 hover:bg-indigo-500 text-white'}`}
                                          >
                                            <span>{sec.ctaText}</span>
                                            <ExternalLink className="h-3 w-3" />
                                          </a>
                                        </div>
                                      )}
                                    </div>

                                    {/* Unsplash illustration column */}
                                    {sec.image && !sec.style.align.includes('center') && (
                                      <div className="md:col-span-5">
                                        <div className={`w-full aspect-video md:aspect-square rounded-xl overflow-hidden border ${activeTheme === 'luxury' ? 'border-amber-500/20' : 'border-zinc-800'} shadow-2xl relative`}>
                                          <img src={sec.image} alt="section placeholder design" className="h-full w-full object-cover" />
                                        </div>
                                      </div>
                                    )}

                                  </div>
                                </div>
                              </motion.div>

                              <AnimatePresence mode="popLayout">
                                {isActive && (
                                  <MidnightGoldDivider position="bottom" />
                                )}
                              </AnimatePresence>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>
                  )}

                  {/* PREVIEW MODE: MOBILE DEVICE PREVIEW FRAME */}
                  {previewMode === 'mobile' && (
                    <div className="w-full max-w-[340px] border-[8px] border-slate-800 rounded-[32px] bg-slate-950 overflow-hidden shadow-2xl relative ring-4 ring-indigo-500/10 flex flex-col h-[520px]" id="mobile_chassis">
                      
                      {/* Interactive dynamic top Notch segment */}
                      <div className="bg-slate-950 text-slate-400 text-[9px] font-mono px-4 py-1.5 flex items-center justify-between border-b border-slate-900 select-none">
                        <span className="font-bold text-slate-300">9:41 AM</span>
                        <div className="h-3 w-16 bg-slate-900 rounded-full border border-slate-800 flex items-center justify-center text-[7px] text-zinc-600 select-none">
                          DATA PHONE
                        </div>
                        <div className="flex items-center space-x-1">
                          <span>📶</span>
                          <span>🔋 84%</span>
                        </div>
                      </div>

                      {/* Content block nested scroll */}
                      <div className="flex-1 overflow-y-auto p-3.5 space-y-4 max-h-[460px]" id="mobile_render_target">
                        <AnimatePresence mode="popLayout">
                          {sections.map((sec) => {
                            const isActive = sec.id === activeSectionId;
                            return (
                              <motion.div
                                key={sec.id}
                                layout="position"
                                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                                transition={{ duration: 0.35 }}
                                className="w-full flex flex-col"
                              >
                                <AnimatePresence mode="popLayout">
                                  {isActive && (
                                    <MidnightGoldDivider position="top" />
                                  )}
                                </AnimatePresence>

                                <motion.div
                                  onClick={() => {
                                    setActiveSectionId(sec.id);
                                    setSidebarTab('config');
                                  }}
                                  className={`p-4 rounded-xl border relative transition-all cursor-pointer ${sec.style.bgClass} ${activeSectionId === sec.id ? `ring-2 ${activeTheme === 'luxury' ? 'ring-amber-400' : 'ring-indigo-500'} border-transparent shadow-lg` : 'hover:border-slate-850'}`}
                                >
                                  <span className={`text-[7.5px] font-mono block underline mb-2 uppercase ${activeTheme === 'luxury' ? 'text-amber-400/80' : 'text-indigo-400'}`}>
                                    {sec.type} view
                                  </span>
                                  
                                  <h3 className="text-sm font-extrabold tracking-tight text-white mb-1 font-sans">{sec.title || 'Untitled Title'}</h3>
                                  <p className={`text-[10px] font-mono ${activeTheme === 'luxury' ? 'text-amber-400' : 'text-indigo-400'}`}>{sec.subtitle}</p>
                                  
                                  {sec.content && (
                                    <p className="text-slate-350 text-[10px] mt-2.5 leading-normal">{sec.content}</p>
                                  )}

                                  {sec.features && (
                                    <div className="mt-3.5 space-y-2 text-left">
                                      {sec.features.map((fItem, fIdx) => (
                                        <div key={fIdx} className={`p-2 bg-zinc-950/80 border ${activeTheme === 'luxury' ? 'border-amber-500/10' : 'border-zinc-900'} rounded-lg`}>
                                          <span className={`text-[10px] font-bold block ${activeTheme === 'luxury' ? 'text-amber-300' : 'text-zinc-200'}`}>● {fItem.name}</span>
                                          <p className="text-slate-400 text-[9px] leading-tight mt-0.5">{fItem.description}</p>
                                        </div>
                                      ))}
                                    </div>
                                  )}

                                  {sec.ctaText && (
                                    <div className="mt-3">
                                      <span className={`inline-block font-semibold text-[9px] py-1.5 px-3 rounded uppercase pointer-events-none ${activeTheme === 'luxury' ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 shadow-md' : 'bg-indigo-650 text-white'}`}>
                                        {sec.ctaText}
                                      </span>
                                    </div>
                                  )}
                                </motion.div>

                                <AnimatePresence mode="popLayout">
                                  {isActive && (
                                    <MidnightGoldDivider position="bottom" />
                                  )}
                                </AnimatePresence>
                              </motion.div>
                            );
                          })}
                        </AnimatePresence>
                      </div>
                    </div>
                  )}

                  {/* PREVIEW MODE: JSON SCHEMA CODE VISUALIZER */}
                  {previewMode === 'code' && (
                    <div className="w-full bg-slate-990 rounded-xl p-4 border border-slate-850 max-h-[480px] overflow-y-auto leading-relaxed relative flex flex-col justify-between" id="blueprint_json_pre">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[10px] text-slate-450 uppercase tracking-widest block font-mono">Website Schema Blueprint</span>
                        <button
                          onClick={() => copyToClipboard(JSON.stringify(sections, null, 2), 'JSON Schema')}
                          className="text-[9px] bg-slate-800 border border-slate-700 hover:bg-slate-700 py-1 px-2.5 rounded text-slate-300 transition"
                        >
                          Copy Layout code
                        </button>
                      </div>
                      <pre className="text-[10px] text-teal-400 font-mono select-text bg-slate-950 p-4 rounded-lg overflow-x-auto">
                        {JSON.stringify(sections, null, 2)}
                      </pre>
                    </div>
                  )}

                </div>

                <div className="p-2.5 bg-slate-905 border-t border-slate-850 text-center text-[10px] text-slate-500 font-mono">
                  ✏️ Click on any visual node to instant-edit parameters inside properties configurator.
                </div>
              </div>

            </div>

          </div>
        )}

        {/* VIEW 2: AUTH PROTOCOLS & DATABASE CONSOLE */}
        {activeTab === 'auth-db' && (
          <div className="space-y-6" id="view_datastore_control">
            
            {/* Top metrics bento dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="datastore_metrics_bento">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center space-x-4">
                <div className="p-3 bg-indigo-950 rounded-xl text-indigo-405 ring-2 ring-indigo-500/10">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block font-mono">Telemetry Credential</span>
                  <p className="text-sm font-bold text-slate-100 mt-1">JWT Decoders Secure</p>
                  <p className="text-xs font-mono text-emerald-400 mt-0.5">HS256 Standard verified</p>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center space-x-4">
                <div className="p-3 bg-amber-950 rounded-xl text-amber-400 ring-2 ring-amber-500/10">
                  <Database className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block font-mono">Mock Engines Sandbox</span>
                  <p className="text-sm font-bold text-slate-100 mt-1">Relational Memory Pool</p>
                  <p className="text-xs font-mono text-amber-550 mt-0.5">Supports SQL CRUD simulation</p>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center space-x-4">
                <div className="p-3 bg-emerald-950/60 rounded-xl text-emerald-400 ring-2 ring-emerald-500/10">
                  <Activity className="h-6 w-6 animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold block font-mono">Transaction Dispatch</span>
                  <p className="text-sm font-bold text-slate-100 mt-1">Vocal Recognition State</p>
                  <p className="text-xs font-mono text-emerald-505 mt-0.5">Online API hooks functional</p>
                </div>
              </div>
            </div>

            {/* FREE SECURE PRODUCTION DATABASES & VECTOR GRAPHICS RESOURCE DESK */}
            <div className={`p-6 rounded-2xl border ${t.borderColor} ${t.card} shadow-xl relative overflow-hidden`} id="production_architect_desk">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div className="flex items-center space-x-2.5">
                  <Database className={`h-5 w-5 ${t.iconColor} animate-pulse`} />
                  <div>
                    <h3 className="text-sm font-bold text-zinc-200 uppercase tracking-widest font-mono">Free Cloud Databases & Production Assets Desk</h3>
                    <p className="text-zinc-400 text-xs mt-0.5">Sovereign, lightweight, and free storage APIs for web app deployment.</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono py-1 px-3 rounded-full font-extrabold uppercase tracking-wide bg-emerald-950/40 text-emerald-400 border border-emerald-900/30">
                  100% Free Tiers Approved
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Postgres & NoSQL Databases */}
                <div className="space-y-2">
                  <span className="text-[10px] text-zinc-400 uppercase tracking-wide font-black font-mono block">🛡️ Free Database Engines</span>
                  <div className="space-y-1.5 font-sans">
                    <a href="https://supabase.com" target="_blank" rel="noreferrer" className="flex items-center justify-between p-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 transition text-xs text-zinc-300">
                      <div>
                        <span className="font-bold text-zinc-150 block text-left">Supabase Postgres</span>
                        <span className="text-[9.5px] text-zinc-500 block text-left">Free 500MB DB with real-time sockets</span>
                      </div>
                      <span className="text-[9px] bg-emerald-950/20 text-emerald-400 font-mono px-2 py-0.5 rounded border border-emerald-900/10 hover:bg-emerald-950/40">Launch</span>
                    </a>
                    <a href="https://neon.tech" target="_blank" rel="noreferrer" className="flex items-center justify-between p-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 transition text-xs text-zinc-300">
                      <div>
                        <span className="font-bold text-zinc-150 block text-left">Neon Serverless PostgreSQL</span>
                        <span className="text-[9.5px] text-zinc-500 block text-left">Free scalable database branchings</span>
                      </div>
                      <span className="text-[9px] bg-emerald-950/20 text-emerald-400 font-mono px-2 py-0.5 rounded border border-emerald-900/10 hover:bg-emerald-950/40">Launch</span>
                    </a>
                    <a href="https://upstash.com" target="_blank" rel="noreferrer" className="flex items-center justify-between p-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 transition text-xs text-zinc-300">
                      <div>
                        <span className="font-bold text-zinc-150 block text-left">Upstash Serverless Redis</span>
                        <span className="text-[9.5px] text-zinc-500 block text-left">Free 10k requests/day memory cache</span>
                      </div>
                      <span className="text-[9px] bg-emerald-950/20 text-emerald-400 font-mono px-2 py-0.5 rounded border border-emerald-900/10 hover:bg-emerald-950/40">Launch</span>
                    </a>
                  </div>
                </div>

                {/* Free Vector Icons & Graphics */}
                <div className="space-y-2">
                  <span className="text-[10px] text-zinc-400 uppercase tracking-wide font-black font-mono block">🎨 Free Images, Vectors & Icons</span>
                  <div className="space-y-1.5 font-sans">
                    <a href="https://unsplash.com/developers" target="_blank" rel="noreferrer" className="flex items-center justify-between p-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 transition text-xs text-zinc-300">
                      <div>
                        <span className="font-bold text-zinc-150 block text-left">Unsplash Curated API</span>
                        <span className="text-[9.5px] text-zinc-500 block text-left">Free endpoint for high-res images</span>
                      </div>
                      <span className="text-[9px] bg-purple-950/20 text-purple-400 font-mono px-2 py-0.5 rounded border border-purple-900/10 hover:bg-purple-950/40">Browse</span>
                    </a>
                    <a href="https://lucide.dev" target="_blank" rel="noreferrer" className="flex items-center justify-between p-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 transition text-xs text-zinc-300">
                      <div>
                        <span className="font-bold text-zinc-150 block text-left">Lucide React SVG Icons</span>
                        <span className="text-[9.5px] text-zinc-500 block text-left">Free vector icon elements database</span>
                      </div>
                      <span className="text-[9px] bg-purple-950/20 text-purple-400 font-mono px-2 py-0.5 rounded border border-purple-900/10 hover:bg-purple-950/40">Browse</span>
                    </a>
                    <a href="https://undraw.co" target="_blank" rel="noreferrer" className="flex items-center justify-between p-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 transition text-xs text-zinc-300">
                      <div>
                        <span className="font-bold text-zinc-150 block text-left">unDraw SVG Illustrations</span>
                        <span className="text-[9.5px] text-zinc-500 block text-left">Free interactive vector illustrations</span>
                      </div>
                      <span className="text-[9px] bg-purple-950/20 text-purple-400 font-mono px-2 py-0.5 rounded border border-purple-900/10 hover:bg-purple-950/40">Browse</span>
                    </a>
                  </div>
                </div>

                {/* Secure Authentication Protocols */}
                <div className="space-y-2">
                  <span className="text-[10px] text-zinc-400 uppercase tracking-wide font-black font-mono block">🔑 Dynamic OAuth & Session protocols</span>
                  <div className="space-y-1.5 font-sans">
                    <a href="https://clerk.com" target="_blank" rel="noreferrer" className="flex items-center justify-between p-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 transition text-xs text-zinc-300">
                      <div>
                        <span className="font-bold text-zinc-150 block text-left">Clerk Secure Auth API</span>
                        <span className="text-[9.5px] text-zinc-500 block text-left">Free user session protocols and APIs</span>
                      </div>
                      <span className="text-[9px] bg-sky-950/20 text-sky-400 font-mono px-2 py-0.5 rounded border border-sky-900/10 hover:bg-sky-950/40">Explore</span>
                    </a>
                    <a href="https://firebase.google.com" target="_blank" rel="noreferrer" className="flex items-center justify-between p-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 transition text-xs text-zinc-300">
                      <div>
                        <span className="font-bold text-zinc-150 block text-left">Firebase Authentications</span>
                        <span className="text-[9.5px] text-zinc-500 block text-left">Free Google & email popup flows</span>
                      </div>
                      <span className="text-[9px] bg-sky-950/20 text-sky-400 font-mono px-2 py-0.5 rounded border border-sky-900/10 hover:bg-sky-950/40">Explore</span>
                    </a>
                    <a href="https://auth0.com" target="_blank" rel="noreferrer" className="flex items-center justify-between p-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 transition text-xs text-zinc-300">
                      <div>
                        <span className="font-bold text-zinc-150 block text-left">Auth0 Universal Logins</span>
                        <span className="text-[9.5px] text-zinc-500 block text-left">Standard JWT validation protocols</span>
                      </div>
                      <span className="text-[9px] bg-sky-950/20 text-sky-400 font-mono px-2 py-0.5 rounded border border-sky-900/10 hover:bg-sky-950/40">Explore</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="auth_db_workspaces">
              
              {/* LEFT COLUMN: AUTH PROTOCOL TOKEN SIMULATOR */}
              <div className="lg:col-span-6 space-y-6" id="auth_protocol_deck">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center space-x-2">
                      <Key className="h-5 w-5 text-indigo-400" />
                      <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono">JWT Key Sandbox Protocol</h3>
                    </div>
                    <span className="text-[9px] bg-indigo-950 text-indigo-400 font-mono py-0.5 px-2 rounded-full border border-indigo-900/50">
                      SECURED CODES
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Test sign cryptographic client JSON web tokens. Choose compression methods, claims parameters and compile instant simulated credentials.
                  </p>

                  <div className="grid grid-cols-2 gap-3 pb-2">
                    <div>
                      <label className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Hash Algorithm Header</label>
                      <select
                        value={jwtHeader.alg}
                        onChange={(e) => setJwtHeader({ ...jwtHeader, alg: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-505 font-mono cursor-pointer"
                      >
                        <option value="HS256">HS256 (HMAC-SHA256)</option>
                        <option value="RS256">RS256 (RSA Signature)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Passphrase Secret String</label>
                      <input
                        type="text"
                        value={jwtSecretKey}
                        onChange={(e) => setJwtSecretKey(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-505 rounded-lg px-2.5 py-2 text-xs text-slate-300 focus:outline-none font-mono"
                      />
                    </div>
                  </div>

                  {/* Claims inputs block */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex flex-col space-y-3">
                    <span className="text-[11px] text-indigo-400 font-bold uppercase font-mono tracking-wider">Claims Payload Variables:</span>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[9px] text-slate-500 font-bold uppercase block mb-1">username claim</label>
                        <input
                          type="text"
                          value={jwtPayload.username}
                          onChange={(e) => handleAddClaimPayload('username', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-[9px] text-slate-500 font-bold uppercase block mb-1">user email (email)</label>
                        <input
                          type="text"
                          value={jwtPayload.email}
                          onChange={(e) => handleAddClaimPayload('email', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-205 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-[9px] text-slate-500 font-bold uppercase block mb-1">access role</label>
                        <select
                          value={jwtPayload.role}
                          onChange={(e) => handleAddClaimPayload('role', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none cursor-pointer"
                        >
                          <option value="administrator">administrator</option>
                          <option value="developer">developer</option>
                          <option value="visitor_pass">visitor_pass</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[9px] text-slate-500 font-bold uppercase block mb-1">simulated credits</label>
                        <input
                          type="number"
                          value={jwtPayload.credits}
                          onChange={(e) => handleAddClaimPayload('credits', parseInt(e.target.value) || 0)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    id="compile_jwt_btn"
                    onClick={triggerJWTSimulation}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 rounded-xl text-xs tracking-wider uppercase shadow transition cursor-pointer"
                  >
                    Compile Simulated Security Key Checks
                  </button>
                </div>

                {/* Base64 token highlights decoding block */}
                {simulatedToken && (
                  <div className="bg-slate-905 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col space-y-4">
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-widest block font-mono">Interactive Claims Base64 Decoder</span>
                    <p className="text-slate-500 text-xs">Hover or click segments representation below to view exact key interpretations inside claim boxes.</p>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 break-all font-mono text-xs border-l-4 border-indigo-400 select-text leading-relaxed">
                      <span 
                        onClick={() => setClaimsGuideSection('header')}
                        className={`hover:bg-red-500/20 px-0.5 rounded cursor-pointer transition ${tokenParts?.header ? 'text-red-400 font-bold' : ''}`}
                      >
                        {tokenParts?.header || 'header'}
                      </span>
                      <span className="text-slate-600">.</span>
                      <span 
                        onClick={() => setClaimsGuideSection('payload')}
                        className={`hover:bg-blue-500/20 px-0.5 rounded cursor-pointer transition ${tokenParts?.payload ? 'text-sky-400 font-bold' : ''}`}
                      >
                        {tokenParts?.payload || 'payload'}
                      </span>
                      <span className="text-slate-600">.</span>
                      <span 
                        onClick={() => setClaimsGuideSection('signature')}
                        className={`hover:bg-emerald-500/20 px-0.5 rounded cursor-pointer transition ${tokenParts?.signature ? 'text-emerald-400 font-bold' : ''}`}
                      >
                        {tokenParts?.signature || 'signature'}
                      </span>
                    </div>

                    <div className="bg-slate-950 p-4 border border-slate-850 rounded-xl">
                      <div className="flex bg-slate-900 p-0.5 rounded-lg mb-3">
                        {['header', 'payload', 'signature'].map(claimTab => (
                          <button
                            key={claimTab}
                            onClick={() => setClaimsGuideSection(claimTab as any)}
                            className={`flex-1 text-[10px] uppercase font-mono tracking-widest py-1.5 rounded transition cursor-pointer capitalize ${claimsGuideSection === claimTab ? 'bg-indigo-650 text-white shadow-inner' : 'text-slate-550'}`}
                          >
                            {claimTab}
                          </button>
                        ))}
                      </div>

                      {claimsGuideSection === 'header' && (
                        <div className="space-y-1 font-mono text-xs text-red-300">
                          <p className="font-sans text-slate-400 text-xs mb-2">The **Header** specifies signing algorithm structures used for checking signatures.</p>
                          <pre className="bg-slate-950 p-2 text-red-400 border border-slate-900 select-text overflow-x-auto">
                            {JSON.stringify(jwtHeader, null, 2)}
                          </pre>
                        </div>
                      )}

                      {claimsGuideSection === 'payload' && (
                        <div className="space-y-1 font-mono text-xs text-sky-300">
                          <p className="font-sans text-slate-400 text-xs mb-2">The **Payload** lists variables asserted regarding user auth state roles context.</p>
                          <pre className="bg-slate-950 p-2 text-sky-400 border border-slate-900 select-text overflow-x-auto">
                            {JSON.stringify(jwtPayload, null, 2)}
                          </pre>
                        </div>
                      )}

                      {claimsGuideSection === 'signature' && (
                        <div className="space-y-1 font-mono text-xs text-emerald-300">
                          <p className="font-sans text-slate-400 text-xs mb-2">The **Signature** guarantees payload integrity. Created using:</p>
                          <pre className="bg-slate-950 p-2.5 text-emerald-400 border border-slate-900 select-text overflow-x-auto whitespace-pre">
                            {`HMACSHA256(
  base64Url(header) + "." +
  base64Url(payload),
  "${jwtSecretKey.slice(0, 10)}..."
)`}
                          </pre>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT COLUMN: DATABASE ENGINE EXPLORER SANDBOX */}
              <div className="lg:col-span-6 space-y-6" id="db_engine_deck">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center space-x-2">
                      <Database className="h-5 w-5 text-amber-405" />
                      <h3 className="text-sm font-bold text-slate-205 uppercase tracking-wider font-mono">Datastore Explorer Sandbox</h3>
                    </div>
                    <span className="text-[9px] bg-amber-950/40 text-amber-400 border border-amber-900/40 font-mono py-0.5 px-2 rounded-full font-bold">
                      ACTIVE ENGINE
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-normal">
                    Choose free databases below. We simulate client connection strings, and test reachability, Insert latency, and custom relational queries.
                  </p>

                  <div className="grid grid-cols-5 gap-1 bg-slate-950 p-1 rounded-xl" id="sandbox_db_nav">
                    {[
                      { id: 'postgres', label: 'Postgres' },
                      { id: 'sqlite', label: 'SQLite' },
                      { id: 'supabase', label: 'Supabase' },
                      { id: 'redis', label: 'Redis' },
                      { id: 'firebase', label: 'Firestore' }
                    ].map(itemDB => (
                      <button
                        key={itemDB.id}
                        onClick={() => {
                          setSelectedDB(itemDB.id as any);
                          setConnectionTested(false);
                          if (itemDB.id === 'redis') {
                            setSqlQuery('KEYS *');
                          } else {
                            setSqlQuery('SELECT * FROM users;');
                          }
                        }}
                        className={`text-[9.5px] font-extrabold uppercase py-2 rounded-lg tracking-wider transition text-center cursor-pointer ${selectedDB === itemDB.id ? 'bg-indigo-650 text-white font-bold' : 'text-slate-400 hover:text-slate-200 bg-slate-900/30'}`}
                      >
                        {itemDB.label}
                      </button>
                    ))}
                  </div>

                  {/* Connection Credentials block */}
                  <div className="bg-slate-950 p-3.5 border border-slate-850 rounded-xl flex flex-col space-y-2">
                    <div className="flex items-center justify-between mb-1.5 font-mono text-xs">
                      <div className="flex items-center space-x-1.5">
                        <span className="h-2 w-2 rounded-full bg-indigo-505" />
                        <span className="font-bold text-slate-300">Sovereign Connection URI</span>
                      </div>
                      <span className="text-[9px] text-slate-500 font-bold uppercase">PORT 5432 RE-ROUTED</span>
                    </div>

                    <input
                      type="text"
                      readOnly
                      value={
                        selectedDB === 'postgres' ? 'postgresql://admin:postgres_dev_2026@localhost:5432/datacraft_db' : 
                        selectedDB === 'sqlite' ? 'sqlite3://var/local/datacraft_sandbox.db' :
                        selectedDB === 'supabase' ? 'https://fynq_cloned_sovereign_api.supabase.co' :
                        selectedDB === 'redis' ? 'redis://default:redis_cache_host@127.0.0.1:6379' :
                        'firestore://google-project-id.firebase-applet-config.json'
                      }
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-indigo-300 font-mono select-all focus:outline-none"
                    />

                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={() => {
                          setConnectionTested(true);
                          showToast(`${selectedDB.toUpperCase()} reached with low latency response.`);
                        }}
                        className="bg-slate-900 hover:bg-slate-800 text-slate-300 py-1.5 px-3.5 rounded text-[11px] border border-slate-800 font-bold tracking-wide transition cursor-pointer"
                      >
                        Run Connection Handshake
                      </button>

                      {connectionTested && (
                        <span className="text-[11px] text-emerald-400 font-semibold font-mono flex items-center space-x-1.5">
                          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                          <span>● Handshake Succeeded</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* SQL Sandbox scratchpad */}
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 flex flex-col space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-amber-400 font-bold uppercase tracking-wider">Interactive Scratchpad</span>
                      <span className="text-slate-500 hover:text-slate-200 cursor-pointer transition" onClick={() => {
                        if (selectedDB === 'redis') {
                          setSqlQuery('SET counter:credits 999\nGET counter:credits');
                        } else {
                          setSqlQuery('SELECT * FROM users;\nSELECT * FROM projects;\nINSERT INTO projects (name, db_provider) VALUES (\'New App\', \'PostgreSQL\');');
                        }
                      }}>
                        💡 Load Templates
                      </span>
                    </div>

                    <textarea
                      value={sqlQuery}
                      onChange={(e) => setSqlQuery(e.target.value)}
                      rows={4}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-lg p-2.5 text-xs text-emerald-400 font-mono focus:outline-none resize-none"
                    />

                    <button
                      onClick={() => executeDatabaseQuery()}
                      className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold py-2 rounded text-xs uppercase tracking-wider transition shadow cursor-pointer font-mono"
                    >
                      Execute Command Stream
                    </button>

                    {/* Results console */}
                    {dbSuccess !== null && (
                      <div className="pt-2">
                        <span className="text-[9.5px] text-slate-500 block mb-1 font-bold font-mono uppercase">Output logs:</span>
                        {dbSuccess ? (
                          <pre className="text-[11px] text-sky-350 font-mono bg-slate-925 p-3 rounded-lg border border-slate-900 overflow-auto select-text max-h-36 pr-1 whitespace-pre-wrap leading-tight">
                            {JSON.stringify(dbOutput, null, 2)}
                          </pre>
                        ) : (
                          <p className="text-xs text-red-400 font-mono">⚠️ Query Syntax Exception: Support SQL actions list on custom records.</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Add User via relational insertion */}
                  {selectedDB !== 'redis' && (
                    <form onSubmit={handleAddUserSQL} className="pt-4 border-t border-slate-800">
                      <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block mb-3 font-mono">Execute Postgres Insert Transaction:</span>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <input
                          type="text"
                          placeholder="Username credentials"
                          value={newUserName}
                          onChange={(e) => setNewUserName(e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                        <input
                          type="email"
                          placeholder="Email payload"
                          value={newUserEmail}
                          onChange={(e) => setNewUserEmail(e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-205 focus:outline-none focus:border-indigo-500"
                        />
                        <button
                          type="submit"
                          className="bg-indigo-600 hover:bg-indigo-505 text-white text-xs py-1.5 rounded font-bold tracking-wider uppercase transition cursor-pointer"
                        >
                          Execute SQL Insert
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                {/* TELEMETRY TRANSACTION LOGS FROM SERVER */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col space-y-3">
                  <div className="flex items-center space-x-2 border-b border-slate-850 pb-2.5">
                    <Terminal className="h-4 w-4 text-emerald-400 animate-pulse" />
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">Real-time Transaction Logger Telemetry</h3>
                  </div>
                  
                  <p className="text-[11px] text-slate-500 leading-normal">
                    Captured network server packets, authentication token requests, and SQL inserts timestamp logs are piped instantly below.
                  </p>

                  <div className="bg-slate-950 rounded-xl p-3 border border-slate-850 max-h-40 overflow-y-auto pr-1">
                    {apiLogs.length === 0 ? (
                      <p className="text-[11px] text-slate-600 italic">No connections streams captured in log.</p>
                    ) : (
                      <div className="space-y-1.5 font-mono text-[9px]">
                        {apiLogs.map((log, index) => (
                          <div key={index} className="flex justify-between items-start gap-4 text-slate-400 py-1 border-b border-slate-900/40 last:border-b-0">
                            <span className="text-zinc-500 flex-shrink-0">[{log.timestamp.slice(11, 19)}]</span>
                            <span className={`px-1.5 rounded flex-shrink-0 text-[8px] uppercase font-extrabold ${log.type === 'SQL' ? 'bg-amber-950 text-amber-400 border border-amber-900/30' : log.type === 'AUTH' || log.type === 'JWT' ? 'bg-indigo-950 text-indigo-400 border border-indigo-900/20' : 'bg-slate-900 text-slate-400'}`}>
                              {log.type}
                            </span>
                            <span className="flex-1 text-slate-300 break-all text-left select-text">{log.message}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Modernised baremetal Footer workspace info */}
      <footer className="mt-auto border-t border-indigo-950/40 bg-slate-950/60 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
        <div>
          <span>© 2026 DataCraft Technologies. Licensed under dynamic open sovereign developer license.</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
            <span>Server: Active (Port 3000)</span>
          </span>
          <span>● SQLite Memory: Simulated</span>
          <span>● Postgres Socket: Verified</span>
        </div>
      </footer>
    </div>
  );
}
