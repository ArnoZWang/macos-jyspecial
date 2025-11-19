import React, { useState, useEffect, useRef } from 'react';
import { 
  Apple, Wifi, Battery, Search, Command, 
  Globe, Folder, Terminal, Calendar as CalendarIcon, 
  MessageSquare, Settings, Trash2, X, Minus, 
  Maximize2, ChevronLeft, ChevronRight, Sun, Moon,
  User, Lock, Bell, Check, Calculator as CalcIcon,
  Image as ImageIcon, Music, LayoutGrid, Power,
  Cpu, HardDrive, RefreshCw, LogOut, Zap, Type, FileText,
  Disc, FileImage
} from 'lucide-react';

// --- Configuration & Assets ---
const WALLPAPERS = {
  'Monterey': 'bg-gradient-to-br from-purple-600 via-pink-500 to-red-500',
  'Big Sur': 'bg-gradient-to-br from-blue-400 via-teal-300 to-green-300',
  'Ventura': 'bg-gradient-to-br from-orange-400 via-red-500 to-yellow-400',
  'Midnight': 'bg-slate-900',
  'Birthday': 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500',
};

const USER_NAME = "JY";
const PASSCODE = "1121"; 
const FRIEND_NAME = "Arno Wang";

// --- Helper Components ---

const WindowControls = ({ onClose, onMinimize, onMaximize }) => (
  <div className="flex gap-2 px-4 py-3 group z-50">
    <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center text-red-900 shadow-inner">
      <X size={8} className="opacity-0 group-hover:opacity-100 transition-opacity" />
    </button>
    <button onClick={onMinimize} className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center text-yellow-900 shadow-inner">
      <Minus size={8} className="opacity-0 group-hover:opacity-100 transition-opacity" />
    </button>
    <button onClick={onMaximize} className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center text-green-900 shadow-inner">
      <Maximize2 size={6} className="opacity-0 group-hover:opacity-100 transition-opacity" />
    </button>
  </div>
);

const Confetti = () => {
    const particles = Array.from({ length: 50 });
    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
            {particles.map((_, i) => (
                <div 
                    key={i}
                    className="absolute animate-fall"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `-5%`,
                        backgroundColor: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'][Math.floor(Math.random() * 5)],
                        width: `${Math.random() * 10 + 5}px`,
                        height: `${Math.random() * 10 + 5}px`,
                        animationDuration: `${Math.random() * 3 + 2}s`,
                        animationDelay: `${Math.random() * 2}s`,
                        transform: `rotate(${Math.random() * 360}deg)`
                    }}
                />
            ))}
            <style>{`
                @keyframes fall {
                    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                    100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
                }
                .animate-fall { animation-name: fall; animation-timing-function: linear; animation-fill-mode: forwards; }
            `}</style>
        </div>
    );
};

// --- Apps ---

const FinderApp = () => (
  <div className="flex h-full text-sm text-slate-700 font-medium">
    <div className="w-48 bg-slate-100/80 backdrop-blur-md border-r border-slate-200 p-2 flex flex-col gap-1">
      <div className="text-[10px] font-bold text-slate-400 px-2 py-1 uppercase tracking-wider">Favorites</div>
      <div className="flex items-center gap-2 px-2 py-1 bg-blue-500 text-white rounded cursor-pointer shadow-sm">
        <LayoutGrid size={15} /> Applications
      </div>
      <div className="flex items-center gap-2 px-2 py-1 hover:bg-slate-200/50 rounded cursor-pointer text-slate-600">
        <Folder size={15} className="text-blue-400" /> Desktop
      </div>
      <div className="flex items-center gap-2 px-2 py-1 hover:bg-slate-200/50 rounded cursor-pointer text-slate-600">
        <Folder size={15} className="text-blue-400" /> Documents
      </div>
      <div className="flex items-center gap-2 px-2 py-1 hover:bg-slate-200/50 rounded cursor-pointer text-slate-600">
        <Folder size={15} className="text-blue-400" /> Downloads
      </div>
      <div className="mt-4 text-[10px] font-bold text-slate-400 px-2 py-1 uppercase tracking-wider">Locations</div>
      <div className="flex items-center gap-2 px-2 py-1 hover:bg-slate-200/50 rounded cursor-pointer text-slate-600">
        <HardDrive size={15} className="text-slate-400" /> Macintosh HD
      </div>
    </div>
    <div className="flex-1 bg-white p-4 overflow-y-auto">
      <div className="grid grid-cols-4 gap-6">
        {['AirDrop', 'App Store', 'Calendar', 'Contacts', 'FaceTime', 'Mail', 'Maps', 'Messages', 'Music', 'Notes', 'Photos', 'Safari', 'Terminal', 'Settings'].map((app) => (
          <div key={app} className="flex flex-col items-center gap-2 group cursor-default">
            <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 group-hover:scale-105 transition-transform flex items-center justify-center overflow-hidden">
               <img 
                 src={`https://api.dicebear.com/7.x/icons/svg?seed=${app}&backgroundColor=transparent`} 
                 alt={app} 
                 className="w-10 h-10"
               />
            </div>
            <span className="text-xs text-center text-slate-600 group-hover:text-slate-900">{app}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const CalendarApp = () => {
  const days = Array.from({ length: 30 }, (_, i) => i + 1); // November has 30 days
  const offset = 3; // Nov 1st 2025 starts on a Saturday

  return (
    <div className="h-full flex bg-white text-slate-800">
       <div className="w-48 bg-slate-50 border-r border-slate-200 p-4 hidden md:block">
          <div className="w-full aspect-square bg-red-500 rounded-xl shadow-lg flex flex-col items-center justify-center text-white mb-6">
             <span className="text-lg font-medium uppercase">Nov</span>
             <span className="text-5xl font-bold">21</span>
          </div>
          <div className="space-y-2 text-sm">
             <div className="flex items-center gap-2 text-slate-600">
               <div className="w-2 h-2 rounded-full bg-blue-500"></div> Work
             </div>
             <div className="flex items-center gap-2 text-slate-600">
               <div className="w-2 h-2 rounded-full bg-green-500"></div> Personal
             </div>
             <div className="flex items-center gap-2 text-slate-600">
               <div className="w-2 h-2 rounded-full bg-purple-500"></div> JY's Birthday
             </div>
          </div>
       </div>
       <div className="flex-1 flex flex-col">
          <div className="h-12 border-b border-slate-200 flex items-center justify-between px-4">
             <span className="font-bold text-lg text-slate-800">November 2025</span>
             <div className="flex gap-2">
               <button className="p-1 hover:bg-slate-100 rounded"><ChevronLeft size={16}/></button>
               <button className="p-1 hover:bg-slate-100 rounded"><ChevronRight size={16}/></button>
               <button className="text-sm px-3 py-1 bg-slate-100 rounded-md hover:bg-slate-200 transition-colors">Today</button>
             </div>
          </div>
          <div className="flex-1 grid grid-cols-7 grid-rows-6">
             {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
               <div key={d} className="text-xs font-medium text-slate-400 border-b border-slate-100 p-2 text-center">{d}</div>
             ))}
             {Array(offset).fill(null).map((_, i) => <div key={`empty-${i}`} className="border-b border-r border-slate-100 bg-slate-50/30"></div>)}
             {days.map(d => (
               <div key={d} className={`border-b border-r border-slate-100 p-1 relative group min-h-[60px] ${d === 21 ? 'bg-red-50/50' : ''}`}>
                 <span className={`text-sm font-medium w-6 h-6 flex items-center justify-center rounded-full ${d === 21 ? 'bg-red-500 text-white shadow-md shadow-red-200' : 'text-slate-700'}`}>
                   {d}
                 </span>
                 {d === 21 && (
                   <div className="mt-1 text-[10px] bg-purple-100 text-purple-700 px-1 py-0.5 rounded border border-purple-200 font-medium truncate">
                     🎂 JY's B-Day
                   </div>
                 )}
               </div>
             ))}
          </div>
       </div>
    </div>
  );
};

const TextEditApp = () => (
    <div className="flex flex-col h-full bg-white">
        <div className="bg-slate-100 border-b border-slate-200 p-1 flex gap-1 px-2">
            {['File', 'Edit', 'Format', 'View'].map(i => (
                <span key={i} className="text-xs px-2 py-1 hover:bg-slate-200 rounded cursor-default text-slate-600">{i}</span>
            ))}
        </div>
        <div className="flex-1 p-8 font-mono text-sm text-slate-800 whitespace-pre-wrap overflow-auto leading-relaxed selection:bg-blue-100">
            {`TOP SECRET - BIRTHDAY OPERATIONS
--------------------------------
DATE: November 21, 2025
SUBJECT: JY's Special Day

PHASE 1: PREPARATION
[x] Order the custom cake (Chocolate/Hazelnut)
[x] Gather the crew
[ ] Wrap the mystery gift

PHASE 2: EXECUTION
1. Meet at the usual spot at 7:00 PM.
2. Surprise element: CONFETTI CANNONS.
3. Dinner & Drinks.

Happy Birthday, JY! 
Let's make this year the best one yet.

Signed,
Your best friend: ${FRIEND_NAME}`}
        </div>
        <div className="h-6 border-t border-slate-100 bg-slate-50 flex items-center px-3 text-[10px] text-slate-400 justify-between">
            <span>UTF-8</span>
            <span>Ln 14, Col 22</span>
        </div>
    </div>
);

const TerminalApp = ({ triggerConfetti }) => {
    const [lines, setLines] = useState([
        "Last login: Nov 21 11:21:00 on console",
        "Welcome to macOS JYspecial (Type 'help' for commands)"
    ]);
    const [input, setInput] = useState('');
    const bottomRef = useRef(null);

    useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [lines]);

    const handleCommand = (e) => {
        if (e.key === 'Enter') {
            const cmd = input.trim().toLowerCase();
            let response = "";
            
            switch(cmd) {
                case 'help': response = "Available commands: help, date, whoami, clear, celebrate, birthday"; break;
                case 'date': response = "Fri Nov 21 11:21:00 2025"; break;
                case 'whoami': response = `jy_admin (Managed by ${FRIEND_NAME})`; break;
                case 'clear': setLines([]); setInput(''); return;
                case 'celebrate': 
                case 'birthday':
                    response = `🎉 Initiating Birthday Protocol for JY... Authorized by ${FRIEND_NAME}`;
                    triggerConfetti();
                    break;
                case '': response = ""; break;
                default: response = `zsh: command not found: ${cmd}`;
            }
            
            setLines([...lines, `jy_admin@macbook-pro ~ % ${input}`, response].filter(Boolean));
            setInput('');
        }
    };

    return (
        <div className="bg-[#1e1e1e] h-full w-full text-green-400 font-mono text-xs p-2 overflow-hidden flex flex-col rounded-b-xl">
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {lines.map((l, i) => <div key={i}>{l}</div>)}
                <div ref={bottomRef} />
            </div>
            <div className="flex items-center gap-2 px-2 pb-2">
                <span className="text-blue-400">jy_admin@macbook-pro ~ %</span>
                <input 
                    className="bg-transparent border-none outline-none flex-1 text-green-400 focus:ring-0"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleCommand}
                    autoFocus
                />
            </div>
        </div>
    );
};

const AboutWindow = () => (
    <div className="bg-[#ececec] h-full flex flex-col items-center pt-8 text-slate-700 select-text">
        <div className="w-24 h-24 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full shadow-inner border border-slate-300 flex items-center justify-center mb-4">
            <Apple size={56} className="text-slate-500" />
        </div>
        <h1 className="text-2xl font-bold mb-1">macOS JYspecial</h1>
        <p className="text-xs font-medium text-slate-500 mb-6">Version 11.21 (Birthday Edition)</p>
        
        <div className="w-full max-w-[80%] space-y-2 text-xs bg-white border border-slate-300 rounded-lg p-4 shadow-sm">
            <div className="flex justify-between border-b border-slate-100 pb-1">
                <span className="font-semibold text-slate-500">MacBook Pro</span>
                <span>14-inch, 2025</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1">
                <span className="font-semibold text-slate-500">Chip</span>
                <span>Apple M1 Pro (JY Special)</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1">
                <span className="font-semibold text-slate-500">System Admin</span>
                <span>{FRIEND_NAME}</span>
            </div>
            <div className="flex justify-between">
                <span className="font-semibold text-slate-500">Serial Number</span>
                <span>JY-BDAY-1121</span>
            </div>
        </div>
        <div className="mt-6 text-[10px] text-slate-400">
            ™ and © 1983-2025 Apple Inc. All Rights Reserved.
        </div>
    </div>
);

const SafariApp = () => (
  <div className="flex flex-col h-full bg-white">
    <div className="bg-[#f5f5f5] border-b border-slate-300 p-2 flex items-center gap-3 justify-between shadow-sm z-10">
      <div className="flex gap-2 text-slate-500">
        <ChevronLeft className="cursor-pointer hover:text-slate-800" size={16} />
        <ChevronRight className="cursor-pointer hover:text-slate-800" size={16} />
      </div>
      <div className="flex-1 bg-slate-200/70 rounded-lg px-3 py-1.5 text-xs text-center flex items-center justify-center gap-1 text-slate-600 transition-all hover:bg-slate-200 focus-within:bg-white focus-within:ring-2 ring-blue-400 shadow-inner mx-4">
        <Lock size={10} /> <span className="selection:bg-blue-200">apple.com/events/jy-birthday</span>
      </div>
      <div className="flex gap-3 text-slate-500">
        <RefreshCw size={14} className="hover:text-blue-500 cursor-pointer"/>
      </div>
    </div>
    <div className="flex-1 overflow-auto bg-white flex flex-col items-center p-8 text-slate-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50 via-white to-white opacity-50"></div>
      <div className="z-10 max-w-2xl text-center">
          <span className="text-blue-600 font-semibold tracking-wider text-xs uppercase mb-4 block">Special Event</span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-blue-800 to-slate-900 bg-clip-text text-transparent">
            Happy Birthday, JY.
          </h1>
          <p className="text-xl text-slate-500 font-light mb-10">
             Celebrating greatness. Innovation. Friendship. <br/>
             Available starting November 21st.
          </p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 active:scale-95">
             Send Wishes
          </button>
          
          <div className="mt-12 pt-12 border-t border-slate-100">
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-2">Event Organized By</p>
              <p className="text-lg text-slate-700">Your best friend: <span className="font-bold text-blue-600">{FRIEND_NAME}</span></p>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 text-left">
             <div className="space-y-2">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-2"><Zap size={18}/></div>
                <h3 className="font-bold text-sm">Power</h3>
                <p className="text-xs text-slate-500">Supercharged for another amazing year of success.</p>
             </div>
             <div className="space-y-2">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-2"><Cpu size={18}/></div>
                <h3 className="font-bold text-sm">Intelligence</h3>
                <p className="text-xs text-slate-500">Running on the Neural Engine of wisdom.</p>
             </div>
             <div className="space-y-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2"><Battery size={18}/></div>
                <h3 className="font-bold text-sm">All Day Battery</h3>
                <p className="text-xs text-slate-500">Energy that lasts through every celebration.</p>
             </div>
          </div>
      </div>
    </div>
  </div>
);

const MenuBar = ({ date, onAppleClick, isAppleMenuOpen, onAction }) => {
  return (
    <div className="h-8 bg-black/40 backdrop-blur-xl flex justify-between items-center px-4 text-xs font-medium text-white select-none z-[100] relative shadow-sm border-b border-white/5">
      <div className="flex items-center gap-4 h-full relative">
        <div 
            className={`px-3 h-full flex items-center rounded cursor-default transition-colors ${isAppleMenuOpen ? 'bg-white/20' : 'hover:bg-white/10'}`}
            onClick={onAppleClick}
        >
            <Apple size={16} fill="white" className="drop-shadow-md" />
        </div>
        
        {isAppleMenuOpen && (
            <div className="absolute top-8 left-2 w-56 bg-slate-100/95 backdrop-blur-xl rounded-lg shadow-2xl border border-slate-200/50 py-1 text-black flex flex-col z-[101]">
                <button className="text-left px-4 py-1 hover:bg-blue-500 hover:text-white" onClick={() => onAction('about')}>About This Mac</button>
                <div className="h-[1px] bg-slate-300 my-1 mx-3"></div>
                <button className="text-left px-4 py-1 hover:bg-blue-500 hover:text-white opacity-50 cursor-not-allowed">System Settings...</button>
                <button className="text-left px-4 py-1 hover:bg-blue-500 hover:text-white opacity-50 cursor-not-allowed">App Store...</button>
                <div className="h-[1px] bg-slate-300 my-1 mx-3"></div>
                <button className="text-left px-4 py-1 hover:bg-blue-500 hover:text-white" onClick={() => onAction('sleep')}>Sleep</button>
                <button className="text-left px-4 py-1 hover:bg-blue-500 hover:text-white" onClick={() => onAction('restart')}>Restart...</button>
                <button className="text-left px-4 py-1 hover:bg-blue-500 hover:text-white" onClick={() => onAction('restart')}>Shut Down...</button>
                <div className="h-[1px] bg-slate-300 my-1 mx-3"></div>
                <button className="text-left px-4 py-1 hover:bg-blue-500 hover:text-white" onClick={() => onAction('restart')}>Lock Screen</button>
                <button className="text-left px-4 py-1 hover:bg-blue-500 hover:text-white" onClick={() => onAction('restart')}>Log Out JY...</button>
            </div>
        )}

        {['Finder', 'File', 'Edit', 'View', 'Go', 'Window', 'Help'].map(item => (
          <div key={item} className="hover:bg-white/10 px-2 h-full flex items-center rounded cursor-default hidden sm:flex text-shadow-sm">
            {item === 'Finder' ? <strong className="font-bold">{item}</strong> : item}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 h-full">
         <div className="flex items-center gap-2 px-2 py-0.5 bg-white/10 rounded border border-white/10 shadow-inner">
            <Battery size={16} className="text-green-400" fill="currentColor" />
            <span className="text-[10px] font-mono">21%</span>
         </div>
         <div className="hover:bg-white/10 px-2 h-full flex items-center rounded cursor-default"><Wifi size={15} /></div>
         <div className="hover:bg-white/10 px-2 h-full flex items-center rounded cursor-default"><Search size={14} /></div>
         <div className="hover:bg-white/10 px-2 h-full flex items-center rounded cursor-default font-medium">
            <span className="mr-2">{date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
            <span>{date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
         </div>
      </div>
    </div>
  );
};

// --- Main Component ---

export default function MacOSJYspecial() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSleep, setIsSleep] = useState(false);
  const [bg, setBg] = useState(WALLPAPERS['Monterey']);
  const [time, setTime] = useState(new Date());
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  
  const [windows, setWindows] = useState({
    'about': { id: 'about', title: 'About This Mac', isOpen: false, isMin: false, x: 300, y: 200, w: 300, h: 350, z: 10, Component: AboutWindow },
    'finder': { id: 'finder', title: 'Finder', isOpen: false, isMin: false, x: 50, y: 50, w: 700, h: 450, z: 1, Component: FinderApp },
    'safari': { id: 'safari', title: 'Safari', isOpen: false, isMin: false, x: 80, y: 80, w: 800, h: 500, z: 2, Component: SafariApp },
    'terminal': { id: 'terminal', title: 'Terminal', isOpen: false, isMin: false, x: 150, y: 150, w: 500, h: 320, z: 3, Component: TerminalApp },
    'textedit': { id: 'textedit', title: 'Birthday_Plan.txt', isOpen: false, isMin: false, x: 200, y: 100, w: 450, h: 500, z: 4, Component: TextEditApp },
    'calendar': { id: 'calendar', title: 'Calendar', isOpen: false, isMin: false, x: 150, y: 60, w: 700, h: 500, z: 5, Component: CalendarApp },
  });

  const [topZ, setTopZ] = useState(20);
  const [notification, setNotification] = useState(null);
  const dragRef = useRef({ id: null, startX: 0, startY: 0, initX: 0, initY: 0 });

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
        setTimeout(() => {
            setNotification({
                title: "Message",
                message: `Happy Birthday JY! Hope you like the surprise. - ${FRIEND_NAME}`,
                icon: MessageSquare,
                time: "Now"
            });
            openWindow('textedit');
        }, 1500);
    }
  }, [isLoggedIn]);

  // Window Management
  const focusWindow = (id) => {
    setWindows(prev => ({ ...prev, [id]: { ...prev[id], z: topZ + 1, isMin: false } }));
    setTopZ(z => z + 1);
  };

  const openWindow = (id) => {
    setWindows(prev => ({ ...prev, [id]: { ...prev[id], isOpen: true, isMin: false, z: topZ + 1 } }));
    setTopZ(z => z + 1);
    setAppleMenuOpen(false);
  };

  const closeWindow = (id) => {
    setWindows(prev => ({ ...prev, [id]: { ...prev[id], isOpen: false } }));
  };

  const minimizeWindow = (id) => {
    setWindows(prev => ({ ...prev, [id]: { ...prev[id], isMin: true } }));
  };

  const handleSystemAction = (action) => {
      setAppleMenuOpen(false);
      if (action === 'restart') { setIsLoggedIn(false); setWindows(prev => Object.keys(prev).reduce((acc, key) => ({...acc, [key]: {...prev[key], isOpen: false}}), {})); }
      if (action === 'sleep') { setIsSleep(true); }
      if (action === 'about') { openWindow('about'); }
  };

  // Dragging
  const handleMouseDown = (e, id) => {
    if(e.target.closest('.no-drag')) return; 
    dragRef.current = { id, startX: e.clientX, startY: e.clientY, initX: windows[id].x, initY: windows[id].y };
    focusWindow(id);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e) => {
    if (!dragRef.current.id) return;
    const { id, startX, startY, initX, initY } = dragRef.current;
    setWindows(prev => ({ ...prev, [id]: { ...prev[id], x: initX + (e.clientX - startX), y: initY + (e.clientY - startY) } }));
  };

  const handleMouseUp = () => {
    dragRef.current.id = null;
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
  };

  const triggerConfettiAction = () => {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
  };

  const handleContextMenu = (e) => {
      e.preventDefault();
      if (e.target === e.currentTarget) {
          setContextMenu({ x: e.clientX, y: e.clientY });
      }
  };

  return (
    <div 
        className={`w-full h-screen overflow-hidden font-sans select-none relative ${bg} bg-cover transition-all duration-1000`}
        onClick={() => { setAppleMenuOpen(false); setContextMenu(null); }}
        onContextMenu={handleContextMenu}
    >
      {showConfetti && <Confetti />}
      
      {isSleep && (
          <div className="absolute inset-0 bg-black z-[10000] cursor-pointer flex items-center justify-center" onClick={() => setIsSleep(false)}>
              <div className="text-white/30 text-sm animate-pulse">Click to wake</div>
          </div>
      )}

      {!isLoggedIn && (
          <div className="fixed inset-0 z-[5000] backdrop-blur-2xl bg-black/40 flex flex-col items-center justify-center text-white">
              <div className="w-24 h-24 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center mb-4 shadow-2xl">
                   <User size={48} className="text-slate-400" />
              </div>
              <h2 className="text-2xl font-semibold mb-1">{USER_NAME}</h2>
              <div className="text-xs text-yellow-300/80 font-medium mb-4 bg-black/30 px-3 py-1 rounded-full border border-white/10">
                 Hint: 4-digit number
              </div>
              <div className="relative group w-48">
                 <input 
                     type="password" 
                     className="w-full bg-white/20 border border-white/30 rounded-full px-4 py-1.5 text-sm text-center focus:outline-none focus:bg-white/30 placeholder:text-white/50 transition-all"
                     placeholder="Enter Password"
                     autoFocus
                     onKeyDown={(e) => {
                         if (e.key === 'Enter') {
                             if (e.target.value === PASSCODE) setIsLoggedIn(true);
                             else {
                                 e.target.classList.add('animate-shake');
                                 setTimeout(() => e.target.classList.remove('animate-shake'), 500);
                             }
                         }
                     }}
                 />
                 <button className="absolute right-2 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors">
                    <ChevronRight size={16}/>
                 </button>
              </div>
              
              <div className="absolute bottom-8 text-white/30 text-[10px] font-medium tracking-widest uppercase">
                  Managed by {FRIEND_NAME}
              </div>

              <div className="mt-16 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity cursor-pointer" onClick={() => setIsSleep(true)}>
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"><Power size={14}/></div>
                  <span className="text-xs">Sleep</span>
              </div>
          </div>
      )}

      <MenuBar 
        date={time} 
        onAppleClick={(e) => { e.stopPropagation(); setAppleMenuOpen(!appleMenuOpen); }} 
        isAppleMenuOpen={appleMenuOpen}
        onAction={handleSystemAction}
      />

      {notification && (
        <div className="absolute top-10 right-4 w-80 bg-slate-100/90 backdrop-blur rounded-2xl shadow-2xl border border-white/40 p-3 flex gap-3 animate-slideIn z-[2000]">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm text-blue-500"><notification.icon size={20}/></div>
            <div className="flex-1">
                <h4 className="text-sm font-bold">{notification.title}</h4>
                <p className="text-xs text-slate-600">{notification.message}</p>
            </div>
            <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-slate-600 self-start"><X size={12}/></button>
        </div>
      )}

      {contextMenu && (
          <div 
            className="absolute bg-slate-100/90 backdrop-blur border border-slate-300 rounded-lg shadow-xl py-1 w-48 z-[3000] flex flex-col text-sm text-slate-800"
            style={{ top: contextMenu.y, left: contextMenu.x }}
          >
              <div className="px-4 py-1 hover:bg-blue-500 hover:text-white cursor-default">New Folder</div>
              <div className="px-4 py-1 hover:bg-blue-500 hover:text-white cursor-default" onClick={() => setBg(WALLPAPERS[Object.keys(WALLPAPERS)[Math.floor(Math.random() * Object.keys(WALLPAPERS).length)]])}>Change Wallpaper</div>
              <div className="h-[1px] bg-slate-300 my-1 mx-2"></div>
              <div className="px-4 py-1 hover:bg-blue-500 hover:text-white cursor-default font-bold text-purple-600" onClick={triggerConfettiAction}>🎉 Happy Birthday JY!</div>
          </div>
      )}

      {/* Desktop Icons */}
      <div className="absolute top-12 right-4 flex flex-col gap-6 items-end z-0">
          <DesktopItem 
             icon={HardDrive} 
             label="Macintosh HD" 
             color="text-slate-200"
             bg="bg-blue-400/20"
             onClick={() => openWindow('finder')}
          />
          <DesktopItem 
             icon={FileText} 
             label="Birthday_Plan.txt" 
             onClick={() => openWindow('textedit')}
             customContent={
                 <div className="w-14 h-16 bg-white paper-shadow relative flex items-center justify-center overflow-hidden rounded-sm rotate-1 group-hover:rotate-0 transition-transform">
                     <div className="absolute top-2 left-2 w-full h-[1px] bg-slate-200"></div>
                     <div className="absolute top-4 left-2 w-full h-[1px] bg-slate-200"></div>
                     <div className="text-[6px] p-2 text-slate-600 leading-tight font-mono">
                         PLAN<br/>FROM:<br/>{FRIEND_NAME}
                     </div>
                     <FileText size={20} className="absolute bottom-2 right-2 text-slate-300" />
                 </div>
             }
          />
          <DesktopItem 
             icon={Folder} 
             label="Memories" 
             color="text-blue-300"
             bg="bg-blue-400/20"
          />
          <DesktopItem 
             icon={Disc} 
             label="party_mix.mp3" 
             color="text-pink-400"
             bg="bg-white"
          />
      </div>

      {/* Windows */}
      <div className="absolute inset-0 pointer-events-none">
         {Object.values(windows).map(win => {
             if (!win.isOpen || win.isMin) return null;
             const Comp = win.Component;
             return (
                 <div 
                    key={win.id}
                    className={`absolute rounded-xl overflow-hidden shadow-2xl pointer-events-auto border border-black/10 flex flex-col transition-shadow ${win.id === 'terminal' ? 'shadow-black/50' : 'shadow-black/20'}`}
                    style={{ width: win.w, height: win.h, transform: `translate(${win.x}px, ${win.y}px)`, zIndex: win.z }}
                    onMouseDown={(e) => handleMouseDown(e, win.id)}
                 >
                     {/* Title Bar */}
                     <div className={`h-8 flex items-center px-3 border-b ${win.id === 'terminal' ? 'bg-[#2d2d2d] border-[#3a3a3a]' : 'bg-slate-100/90 border-slate-200'}`}>
                         <div className="no-drag flex gap-2">
                            <div onClick={() => closeWindow(win.id)} className="w-3 h-3 rounded-full bg-red-500 cursor-pointer hover:bg-red-600 flex items-center justify-center text-[8px] text-black/50 opacity-70 hover:opacity-100">x</div>
                            <div onClick={() => minimizeWindow(win.id)} className="w-3 h-3 rounded-full bg-yellow-500 cursor-pointer hover:bg-yellow-600 flex items-center justify-center text-[8px] text-black/50 opacity-70 hover:opacity-100">-</div>
                            <div className="w-3 h-3 rounded-full bg-green-500 cursor-pointer hover:bg-green-600 opacity-70 hover:opacity-100"></div>
                         </div>
                         <div className={`flex-1 text-center text-xs font-medium ${win.id === 'terminal' ? 'text-slate-400' : 'text-slate-600'}`}>
                             {win.id === 'terminal' ? 'jy_admin — -zsh' : win.title}
                         </div>
                     </div>
                     <div className="flex-1 bg-white relative overflow-hidden no-drag cursor-default" onMouseDown={e => e.stopPropagation()}>
                         <Comp triggerConfetti={triggerConfettiAction} />
                     </div>
                 </div>
             );
         })}
      </div>

      {/* Dock */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-center z-[100]">
          <div className="bg-white/20 backdrop-blur-xl border border-white/20 rounded-2xl px-3 py-2 flex gap-3 shadow-2xl items-end">
             <DockIcon icon={Folder} label="Finder" isOpen={windows['finder'].isOpen} onClick={() => openWindow('finder')} />
             <DockIcon icon={Globe} label="Safari" isOpen={windows['safari'].isOpen} onClick={() => openWindow('safari')} />
             <DockIcon icon={Terminal} label="Terminal" isOpen={windows['terminal'].isOpen} onClick={() => openWindow('terminal')} bg="bg-slate-800" text="text-white"/>
             <DockIcon icon={CalendarIcon} label="Calendar" isOpen={windows['calendar'].isOpen} onClick={() => openWindow('calendar')} bg="bg-white" text="text-red-500" date="21" />
             <div className="w-[1px] bg-white/30 h-10 mx-1"></div>
             
             {/* Party Mode Icon - Now uses flex column structure for proper alignment */}
             <div className="group relative flex flex-col items-center gap-1" onClick={triggerConfettiAction}>
                <span className="absolute -top-12 bg-slate-800/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity border border-white/10 shadow-lg backdrop-blur-sm whitespace-nowrap">Party Mode</span>
                <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center text-2xl hover:scale-125 transition-transform cursor-pointer shadow-lg border border-white/40 relative group overflow-hidden">
                    🎂
                </div>
                <div className="w-1 h-1 rounded-full bg-transparent"></div>
             </div>

             <DockIcon icon={Trash2} label="Trash" bg="bg-white/10" text="text-white" />
          </div>
      </div>

      <style>{`
        .text-shadow { text-shadow: 0 1px 2px rgba(0,0,0,0.5); }
        .paper-shadow { box-shadow: 2px 2px 5px rgba(0,0,0,0.2); }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        .animate-shake { animation: shake 0.3s ease-in-out; }
        @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        .animate-slideIn { animation: slideIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
}

const DesktopItem = ({ icon: Icon, label, onClick, customContent, color="text-slate-200", bg="bg-blue-400/20" }) => (
    <div className="group flex flex-col items-center gap-1 w-20 cursor-pointer" onClick={onClick}>
        {customContent ? customContent : (
             <div className={`w-14 h-14 rounded border border-white/20 flex items-center justify-center group-hover:bg-white/20 backdrop-blur-sm ${bg}`}>
                 <Icon size={32} className={color} />
             </div>
        )}
        <span className="text-xs font-medium text-white text-shadow px-2 rounded group-hover:bg-blue-600/80 text-center leading-tight break-words w-24">
            {label}
        </span>
    </div>
);

const DockIcon = ({ icon: Icon, label, isOpen, onClick, bg="bg-blue-500", text="text-white", date }) => (
    <div className="group relative flex flex-col items-center gap-1" onClick={onClick}>
        <span className="absolute -top-12 bg-slate-800/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity border border-white/10 shadow-lg backdrop-blur-sm">{label}</span>
        <div className={`w-12 h-12 rounded-xl ${bg} ${text} flex items-center justify-center shadow-lg border border-white/10 transition-all duration-200 group-hover:-translate-y-2 group-hover:scale-110 cursor-pointer relative overflow-hidden`}>
            {date ? (
                <div className="flex flex-col items-center leading-none">
                    <span className="text-[8px] font-bold text-red-500 uppercase mt-1">Nov</span>
                    <span className="text-xl font-light text-black">{date}</span>
                </div>
            ) : (
                <Icon size={24} strokeWidth={1.5} />
            )}
        </div>
        <div className={`w-1 h-1 rounded-full bg-slate-800/50 ${isOpen ? 'opacity-100' : 'opacity-0'}`}></div>
    </div>
);