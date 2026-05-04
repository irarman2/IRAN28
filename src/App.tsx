/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Gamepad2, 
  Dices, 
  User, 
  Home, 
  History, 
  ShieldCheck, 
  Wallet,
  Menu,
  Bell,
  Search,
  ChevronRight,
  TrendingUp,
  Swords,
  PlayCircle,
  ExternalLink,
  ChevronLeft,
  CheckCircle2,
  Download,
  Smartphone
} from 'lucide-react';

// --- Types ---
type UserRole = 'Standard' | 'VIP' | 'High Roller';

interface MarketOption {
  label: string;
  odds: number;
}

interface Market {
  id: string;
  name: string;
  options: MarketOption[];
}

interface Match {
  id: string;
  series: string;
  team1: string;
  team2: string;
  time: string;
  status: 'Live' | 'Upcoming';
  odds1: number;
  odds2: number;
  draw?: number;
  markets?: Market[];
}

interface Game {
  id: string;
  name: string;
  category: string;
  image: string;
  provider: string;
}

interface BetRecord {
  id: string;
  userId: string;
  matchId: string;
  matchName: string;
  selection: string;
  odds: number;
  stake: number;
  potentialWin: number;
  status: 'pending' | 'won' | 'lost';
  createdAt: any;
}

interface TransactionRecord {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal';
  amount: number;
  method: string;
  accountNumber: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: any;
}

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 h-16 bg-[#1a1b1f] border-b border-white/5 z-50 flex items-center justify-between px-4">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center font-bold text-black text-xs italic shadow-[0_0_15px_rgba(234,179,8,0.3)] text-center leading-none px-1">
        IR-28
      </div>
      <span className="font-bold text-white text-lg tracking-tight">IRAN <span className="text-yellow-500 italic">28</span></span>
    </div>
    <div className="flex items-center gap-4">
      <button className="bg-white/5 p-2 rounded-full text-white/70 hover:text-white transition-colors">
        <Search size={20} />
      </button>
      <button className="bg-white/5 p-2 rounded-full text-white/70 hover:text-white transition-colors relative">
        <Bell size={20} />
        <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-500 rounded-full"></span>
      </button>
      <div className="flex items-center gap-2 bg-[#2a2b30] py-1.5 px-3 rounded-full border border-white/10">
        <Wallet size={16} className="text-yellow-500" />
        <span className="text-white font-semibold text-sm">৳ 0.00</span>
      </div>
    </div>
  </nav>
);

const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'sports', label: 'Sports', icon: Trophy },
    { id: 'casino', label: 'Casino', icon: Dices },
    { id: 'promos', label: 'Promos', icon: TrendingUp },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#1a1b1f] border-t border-white/5 z-50 flex items-center justify-around px-2">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 transition-all ${isActive ? 'text-yellow-500' : 'text-white/40'}`}
          >
            <Icon size={isActive ? 24 : 22} />
            <span className="text-[10px] font-medium uppercase tracking-wider">{tab.label}</span>
            {isActive && <motion.div layoutId="nav-glow" className="absolute w-8 h-1 bg-yellow-500/50 blur-sm -bottom-2" />}
          </button>
        );
      })}
    </nav>
  );
};

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const slides = [
    {
      title: "IPL LIVE 2026",
      subtitle: "Win Up To 500% Bonus",
      color: "from-blue-600 to-indigo-900",
      image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=2067&auto=format&fit=crop"
    },
    {
      title: "E-Sports Arena",
      subtitle: "Daily Jackpot Pool",
      color: "from-purple-600 to-fuchsia-900",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Royal Casino",
      subtitle: "Exclusive VIP Tables",
      color: "from-amber-600 to-red-900",
      image: "https://images.unsplash.com/photo-1596838132731-dd97c1860c72?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrent((s) => (s + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full aspect-[21/9] overflow-hidden rounded-2xl border border-white/10 group">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
          className={`absolute inset-0 bg-cover bg-center`}
          style={{ backgroundImage: `url(${slides[current].image})` }}
        >
          <div className={`absolute inset-0 bg-gradient-to-r ${slides[current].color} mix-blend-multiply opacity-60`}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#12141a] via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <h2 className="text-2xl font-bold text-white mb-1 drop-shadow-lg">{slides[current].title}</h2>
            <p className="text-white/80 text-sm font-medium">{slides[current].subtitle}</p>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-4 right-6 flex gap-1.5">
        {slides.map((_, i) => (
          <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === current ? 'bg-yellow-500 w-4' : 'bg-white/30'}`} />
        ))}
      </div>
    </div>
  );
};

const CategoryItem = ({ icon: Icon, label, color, isActive = false }: any) => (
  <button className="flex flex-col items-center gap-2 group">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 border ${isActive ? 'bg-yellow-500 border-yellow-500 text-black' : 'bg-[#1a1b1f] border-white/10 text-white/60 group-hover:bg-[#25262b] group-hover:border-white/20'}`}>
      <Icon size={24} />
    </div>
    <span className={`text-[11px] font-bold uppercase tracking-tight ${isActive ? 'text-yellow-500' : 'text-white/50'}`}>{label}</span>
  </button>
);

interface Selection {
  matchId: string;
  matchName: string;
  marketName: string;
  selection: string;
  odds: number;
}

const MatchCard: React.FC<{ match: Match; onSelectOdds: (sel: Selection) => void; onShowMarkets: (m: Match) => void }> = ({ match, onSelectOdds, onShowMarkets }) => (
  <div className="bg-[#1a1b1f] rounded-xl border border-white/10 p-4 mb-3 hover:border-white/20 transition-all shadow-lg shadow-black/20">
    <div className="flex justify-between items-center mb-3">
      <div className="flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${match.status === 'Live' ? 'bg-red-500 animate-pulse' : 'bg-white/20'}`}></span>
        <span className={`text-[10px] font-bold uppercase tracking-wider ${match.status === 'Live' ? 'text-red-500' : 'text-white/40'}`}>{match.status === 'Live' ? 'Live Now' : match.time}</span>
      </div>
      <span className="text-[10px] font-medium text-white/40 uppercase font-sans">{match.series}</span>
    </div>
    <div className="grid grid-cols-2 gap-4 mb-4">
      <div className="flex flex-col gap-1">
        <span className="text-white font-bold text-sm truncate">{match.team1}</span>
        <button 
          onClick={() => onSelectOdds({ matchId: match.id, matchName: `${match.team1} vs ${match.team2}`, marketName: 'Match Winner', selection: match.team1, odds: match.odds1 })}
          className="bg-[#2a2b30] py-2 px-3 rounded-lg flex justify-between items-center group cursor-pointer hover:bg-[#32343a] transition-colors border border-white/5 active:scale-95"
        >
          <span className="text-[10px] text-white/50 font-bold uppercase">Back</span>
          <motion.span 
            key={match.odds1}
            initial={{ scale: 1.2, color: '#eab308' }}
            animate={{ scale: 1, color: '#eab308' }}
            className="font-black text-sm"
          >
            {match.odds1.toFixed(2)}
          </motion.span>
        </button>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-white font-bold text-sm truncate text-right">{match.team2}</span>
        <button 
          onClick={() => onSelectOdds({ matchId: match.id, matchName: `${match.team1} vs ${match.team2}`, marketName: 'Match Winner', selection: match.team2, odds: match.odds2 })}
          className="bg-[#2a2b30] py-2 px-3 rounded-lg flex justify-between items-center group cursor-pointer hover:bg-[#32343a] transition-colors border border-white/5 active:scale-95"
        >
          <motion.span 
            key={match.odds2}
            initial={{ scale: 1.2, color: '#eab308' }}
            animate={{ scale: 1, color: '#eab308' }}
            className="font-black text-sm"
          >
            {match.odds2.toFixed(2)}
          </motion.span>
          <span className="text-[10px] text-white/50 font-bold uppercase">Back</span>
        </button>
      </div>
    </div>
    <div className="flex gap-2">
      {match.draw && (
        <button 
          onClick={() => onSelectOdds({ matchId: match.id, matchName: `${match.team1} vs ${match.team2}`, marketName: 'Match Winner', selection: 'Draw', odds: match.draw! })}
          className="flex-1 bg-white/5 py-1.5 px-3 rounded-lg flex justify-between items-center hover:bg-white/10 transition-colors border border-transparent active:scale-95"
        >
          <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Draw</span>
          <span className="text-[#a0a0a0] font-bold text-sm">{match.draw.toFixed(2)}</span>
        </button>
      )}
      <button 
        onClick={() => onShowMarkets(match)}
        className="flex-1 bg-yellow-500/10 border border-yellow-500/20 py-1.5 px-3 rounded-lg flex justify-center items-center gap-2 hover:bg-yellow-500/20 transition-all active:scale-95"
      >
        <span className="text-[9px] text-yellow-500 font-black uppercase tracking-widest">{match.markets?.length || 0}+ Markets</span>
        <ChevronRight size={12} className="text-yellow-500" />
      </button>
    </div>
  </div>
);

const GameCard: React.FC<{ game: Game }> = ({ game }) => (
  <div className="relative group overflow-hidden rounded-xl bg-[#1a1b1f] border border-white/10 aspect-square">
    <img src={game.image} alt={game.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
      <PlayCircle className="text-yellow-500 w-12 h-12" />
    </div>
    <div className="absolute bottom-2 left-2 right-2 flex justify-between items-end">
      <div className="flex flex-col">
        <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-tighter leading-none mb-0.5">{game.provider}</span>
        <span className="text-xs text-white font-bold truncate pr-4">{game.name}</span>
      </div>
    </div>
  </div>
);

interface Promotion {
  id: string;
  title: string;
  description: string;
  bonus: string;
  wagering: string;
  validity: string;
  image: string;
  code?: string;
  category: 'Welcome' | 'Sports' | 'Casino' | 'Daily';
}

const PromosView = () => {
  const promos: Promotion[] = [
    {
      id: 'welcome_bonus',
      title: 'Grand Welcome Pack',
      description: 'Get a massive boost on your first three deposits.',
      bonus: '300% UP TO ৳50,000',
      wagering: '35x Bonus Amount',
      validity: '30 Days after activation',
      category: 'Welcome',
      image: 'https://images.unsplash.com/photo-1518893063132-36e46dbe2428?q=80&w=2070&auto=format&fit=crop',
      code: 'WELCOME300'
    },
    {
      id: 'ipl_special',
      title: 'IPL 2026 Prediction Jackpot',
      description: 'Predict the winner and score to win a share of the pool.',
      bonus: '৳1,000,000 POOL',
      wagering: '1x Winnings',
      validity: 'Duration of IPL 2026',
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=2067&auto=format&fit=crop'
    },
    {
      id: 'casino_rebate',
      title: 'Live Casino Weekly Rebate',
      description: 'Unlimited cashback on all your live dealer games losses.',
      bonus: '1.2% UNLIMITED',
      wagering: 'No Wagering',
      validity: 'Every Monday 00:00',
      category: 'Casino',
      image: 'https://images.unsplash.com/photo-1596838132731-dd97c1860c72?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 'crash_frenzy',
      title: 'Crash Game Daily Rain',
      description: 'Random bonuses dropping in the chat every hour.',
      bonus: '৳500 FREE BETS',
      wagering: '10x Winnings',
      validity: 'Daily 24/7',
      category: 'Daily',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 pb-24"
    >
      <div className="relative h-40 rounded-3xl overflow-hidden mb-8 border border-white/10">
        <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12141a] to-transparent" />
        <div className="absolute bottom-6 left-6">
          <h2 className="text-3xl font-black italic tracking-tighter text-white">OFFERS & <span className="text-yellow-500">REWARDS</span></h2>
          <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em]">Exclusive Bonuses for IRAN-28 Members</p>
        </div>
      </div>

      <div className="space-y-4">
        {promos.map((promo) => (
          <div key={promo.id} className="bg-[#1a1b1f] border border-white/10 rounded-2xl overflow-hidden group">
            <div className="relative h-32">
              <img src={promo.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b1f] via-transparent to-transparent" />
              <div className="absolute top-3 left-3 px-2 py-1 bg-yellow-500 text-black text-[8px] font-black uppercase rounded tracking-widest">{promo.category}</div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-yellow-500 transition-colors">{promo.title}</h3>
              <p className="text-xs text-white/50 mb-6 leading-relaxed">{promo.description}</p>
              
              <div className="bg-white/5 rounded-xl p-4 border border-white/5 mb-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em]">Bonus Value</span>
                  <span className="text-sm font-black text-yellow-500">{promo.bonus}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-bold text-white/20 uppercase tracking-widest mb-1">Wagering</span>
                    <span className="text-[10px] font-bold text-white/70">{promo.wagering}</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-[8px] font-bold text-white/20 uppercase tracking-widest mb-1">Validity</span>
                    <span className="text-[10px] font-bold text-white/70">{promo.validity}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                {promo.code && (
                  <div className="flex-1 bg-dashed border border-dashed border-white/20 rounded-xl flex items-center justify-center p-3">
                    <span className="font-mono text-xs font-bold tracking-widest text-white/40">{promo.code}</span>
                  </div>
                )}
                <button className="flex-[2] bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase text-[10px] py-3 rounded-xl tracking-widest transition-all active:scale-95 shadow-lg shadow-yellow-500/10">Claim Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const MarketsOverlay = ({ match, onClose, onSelectOdds }: { match: Match, onClose: () => void, onSelectOdds: (sel: Selection) => void }) => (
  <motion.div 
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-end justify-center"
    onClick={onClose}
  >
    <motion.div 
      initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
      className="bg-[#1a1b1f] w-full max-w-lg rounded-t-3xl p-6 border-t border-white/10 overflow-y-auto max-h-[85vh] no-scrollbar"
      onClick={e => e.stopPropagation()}
    >
      <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-6"></div>
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="text-[10px] font-black text-yellow-500 uppercase tracking-widest">{match.series}</span>
          <h2 className="text-xl font-bold">{match.team1} vs {match.team2}</h2>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full"><ChevronLeft size={24} className="rotate-180" /></button>
      </div>

      <div className="space-y-6">
        {/* Main Winner Market */}
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase text-white/30 tracking-[0.2em] flex items-center gap-2">
            <div className="w-1 h-3 bg-yellow-500 rounded-full"></div> Match Winner
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => { onSelectOdds({ matchId: match.id, matchName: `${match.team1} vs ${match.team2}`, marketName: 'Match Winner', selection: match.team1, odds: match.odds1 }); onClose(); }}
              className="bg-white/5 p-4 rounded-2xl border border-white/5 flex justify-between items-center hover:bg-white/10 hover:border-yellow-500/30 transition-all active:scale-95"
            >
              <span className="text-xs font-bold text-white/70">{match.team1}</span>
              <span className="text-sm font-black text-yellow-500">{match.odds1.toFixed(2)}</span>
            </button>
            <button 
              onClick={() => { onSelectOdds({ matchId: match.id, matchName: `${match.team1} vs ${match.team2}`, marketName: 'Match Winner', selection: match.team2, odds: match.odds2 }); onClose(); }}
              className="bg-white/5 p-4 rounded-2xl border border-white/5 flex justify-between items-center hover:bg-white/10 hover:border-yellow-500/30 transition-all active:scale-95"
            >
              <span className="text-xs font-bold text-white/70">{match.team2}</span>
              <span className="text-sm font-black text-yellow-500">{match.odds2.toFixed(2)}</span>
            </button>
          </div>
        </div>

        {/* Dynamic Markets */}
        {match.markets?.map(market => (
          <div key={market.id} className="space-y-3">
            <h3 className="text-xs font-black uppercase text-white/30 tracking-[0.2em] flex items-center gap-2">
              <div className="w-1 h-3 bg-purple-500 rounded-full"></div> {market.name}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {market.options.map((opt, i) => (
                <button 
                  key={i}
                  onClick={() => { onSelectOdds({ matchId: match.id, matchName: `${match.team1} vs ${match.team2}`, marketName: market.name, selection: opt.label, odds: opt.odds }); onClose(); }}
                  className="bg-white/5 p-4 rounded-2xl border border-white/5 flex justify-between items-center hover:bg-white/10 hover:border-purple-500/30 transition-all active:scale-95"
                >
                  <span className="text-xs font-bold text-white/70">{opt.label}</span>
                  <span className="text-sm font-black text-purple-400">{opt.odds.toFixed(2)}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeView, setActiveView] = useState<'app' | 'admin'>('app');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [balance, setBalance] = useState(100.00); 
  const [showWallet, setShowWallet] = useState<'deposit' | 'withdraw' | null>(null);
  const [activeSelection, setActiveSelection] = useState<Selection | null>(null);
  const [stake, setStake] = useState<string>('');
  const [betSuccess, setBetSuccess] = useState(false);
  const [betError, setBetError] = useState(false);
  const [betFilter, setBetFilter] = useState<'all' | 'pending' | 'won' | 'lost'>('all');
  const [betSort, setBetSort] = useState<'newest' | 'oldest'>('newest');
  const [adminSubTab, setAdminSubTab] = useState<'admins' | 'sportsbook'>('admins');
  const [newMarketMatchId, setNewMarketMatchId] = useState('');
  const [newMarketName, setNewMarketName] = useState('');
  const [newMarketOpt1, setNewMarketOpt1] = useState('');
  const [newMarketOdds1, setNewMarketOdds1] = useState('');
  const [newMarketOpt2, setNewMarketOpt2] = useState('');
  const [newMarketOdds2, setNewMarketOdds2] = useState('');
  
  // User Profile State
  const [username, setUsername] = useState('User_Arman');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [role, setRole] = useState<UserRole>('Standard');

  const roleConfigs: Record<UserRole, { color: string, bg: string, border: string, benefits: string[] }> = {
    'Standard': { 
      color: 'text-white/60', 
      bg: 'bg-white/10', 
      border: 'border-white/10',
      benefits: ['Standard Withdrawal (24h)', 'Basic Support', 'Standard Odds']
    },
    'VIP': { 
      color: 'text-blue-400', 
      bg: 'bg-blue-400/10', 
      border: 'border-blue-400/20',
      benefits: ['Fast Withdrawal (4h)', 'Priority Support', '1% Weekly Cashback']
    },
    'High Roller': { 
      color: 'text-yellow-500', 
      bg: 'bg-yellow-500/10', 
      border: 'border-yellow-500/20',
      benefits: ['Instant Withdrawal', 'Dedicated Account Manager', '5% Weekly Cashback', 'Exclusive High-Limit Tables']
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setProfileImage(base64);
        localStorage.setItem('iran28_avatar', base64);
      };
      reader.readAsDataURL(file);
    }
  };

  // Admin State
  const [adminAccounts, setAdminAccounts] = useState<{email: string; role: string}[]>([
    { email: 'Irarman200@gmail.com', role: 'Super Admin' }
  ]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminRole, setNewAdminRole] = useState('Admin');

  // Records State
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [bets, setBets] = useState<BetRecord[]>([]);

  // Simulation State
  const [liveMatches, setLiveMatches] = useState<Match[]>([
    { 
      id: '1', 
      series: 'IPL 2026', 
      team1: 'Mumbai Indians', 
      team2: 'Chennai Super Kings', 
      status: 'Live', 
      time: '18:30', 
      odds1: 1.85, 
      odds2: 2.10, 
      draw: 4.5,
      markets: [
        {
          id: 'm1',
          name: 'Total Runs (Over/Under)',
          options: [
            { label: 'Over 165.5', odds: 1.90 },
            { label: 'Under 165.5', odds: 1.90 }
          ]
        },
        {
          id: 'm2',
          name: 'Total Wickets',
          options: [
            { label: 'Over 12.5', odds: 2.10 },
            { label: 'Under 12.5', odds: 1.65 }
          ]
        }
      ]
    },
    { 
      id: '2', 
      series: 'Asia Cup', 
      team1: 'Bangladesh', 
      team2: 'Pakistan', 
      status: 'Upcoming', 
      time: 'Tomorrow 14:00', 
      odds1: 3.40, 
      odds2: 1.25, 
      draw: 5.2,
      markets: [
        {
          id: 'm1',
          name: 'Handicap (+15.5)',
          options: [
            { label: 'Bangladesh', odds: 1.88 },
            { label: 'Pakistan', odds: 1.88 }
          ]
        }
      ]
    },
    { 
      id: '3', 
      series: 'BBL', 
      team1: 'Perth Scorchers', 
      team2: 'Sydney Sixers', 
      status: 'Live', 
      time: '10:00', 
      odds1: 1.95, 
      odds2: 1.95,
      markets: []
    },
  ]);

  // Real-time Odds Simulation
  useEffect(() => {
    // Session persistence
    const savedSession = localStorage.getItem('iran28_session');
    if (savedSession === 'true') {
      setIsLoggedIn(true);
    }
    const savedImage = localStorage.getItem('iran28_avatar');
    if (savedImage) {
      setProfileImage(savedImage);
    }

    const interval = setInterval(() => {
      setLiveMatches(prev => prev.map(m => {
        if (m.status !== 'Live') return m;
        const change = (Math.random() - 0.5) * 0.05;
        return {
          ...m,
          odds1: Math.max(1.10, m.odds1 + change),
          odds2: Math.max(1.10, m.odds2 - change)
        };
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Forms
  const handleCreateAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAdminEmail) {
      setAdminAccounts([...adminAccounts, { email: newAdminEmail, role: newAdminRole }]);
      setNewAdminEmail('');
      alert(`Admin account created for ${newAdminEmail}`);
    }
  };

  // Deposit Form State
  const [depositAmount, setDepositAmount] = useState('');
  const [depositMethod, setDepositMethod] = useState('bkash');
  const [accountNumber, setAccountNumber] = useState('');

  const [showMarketsForMatch, setShowMarketsForMatch] = useState<Match | null>(null);

  const handlePlaceBet = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(stake);
    if (activeSelection && amount > 0 && amount <= balance) {
      setBalance(prev => prev - amount);
      const possibleWin = amount * activeSelection.odds;
      
      const newBet: BetRecord = {
        id: Math.random().toString(36).substr(2, 9),
        userId: 'User_Arman',
        matchId: activeSelection.matchId,
        matchName: activeSelection.matchName,
        selection: `${activeSelection.marketName}: ${activeSelection.selection}`,
        odds: activeSelection.odds,
        stake: amount,
        potentialWin: possibleWin,
        status: 'pending',
        createdAt: new Date().toLocaleString()
      };

      setBets([newBet, ...bets]);
      setBetSuccess(true);

      setTimeout(() => {
        setBetSuccess(false);
        setActiveSelection(null);
        setStake('');
      }, 3000);
    } else {
      setBetError(true);
      setTimeout(() => setBetError(false), 500);
    }
  };

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(depositAmount);
    if (amount > 0) {
      setBalance(prev => prev + amount);
      
      const newTx: TransactionRecord = {
        id: Math.random().toString(36).substr(2, 9),
        userId: 'User_Arman',
        type: 'deposit',
        amount: amount,
        method: depositMethod,
        accountNumber: accountNumber,
        status: 'completed',
        createdAt: new Date().toLocaleString()
      };

      setTransactions([newTx, ...transactions]);
      setDepositAmount('');
      setAccountNumber('');
      setShowWallet(null);
      alert(`Success! ৳${amount} deposited via ${depositMethod}.`);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    if (rememberMe) {
      localStorage.setItem('iran28_session', 'true');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('iran28_session');
    setActiveTab('home');
  };

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(depositAmount);
    if (amount > 0 && amount <= balance) {
      setBalance(prev => prev - amount);

      const newTx: TransactionRecord = {
        id: Math.random().toString(36).substr(2, 9),
        userId: 'User_Arman',
        type: 'withdrawal',
        amount: amount,
        method: depositMethod,
        accountNumber: accountNumber,
        status: 'pending',
        createdAt: new Date().toLocaleString()
      };

      setTransactions([newTx, ...transactions]);
      setDepositAmount('');
      setAccountNumber('');
      setShowWallet(null);
      alert(`Success! ৳${amount} withdrawal request sent via ${depositMethod}.`);
    } else {
      alert("Insufficient balance or invalid amount.");
    }
  };

  const games: Game[] = [
    { id: 'aviator', name: 'Aviator', category: 'Crash', provider: 'Spribe', image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=2070&auto=format&fit=crop' },
    { id: '1', name: 'Super Ace', category: 'Slots', provider: 'JILI', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop' },
    { id: '2', name: 'Lightning Roulette', category: 'Casino', provider: 'Evolution', image: 'https://images.unsplash.com/photo-1596838132731-dd97c1860c72?q=80&w=2070&auto=format&fit=crop' },
    { id: '3', name: 'Golden Empire', category: 'Slots', provider: 'JILI', image: 'https://images.unsplash.com/photo-1518893063132-36e46dbe2428?q=80&w=2070&auto=format&fit=crop' },
    { id: '4', name: 'Dragon Tiger', category: 'Table', provider: 'Sexy Casino', image: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=2071&auto=format&fit=crop' },
    { id: '5', name: 'Boxing King', category: 'Slots', provider: 'JILI', image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2072&auto=format&fit=crop' },
    { id: '6', name: 'Crazy Seven', category: 'Slots', provider: 'JILI', image: 'https://images.unsplash.com/photo-1596838132731-dd97c1860c72?q=80&w=2070&auto=format&fit=crop' },
    { id: '7', name: 'Fortune Tiger', category: 'Slots', provider: 'PG Soft', image: 'https://images.unsplash.com/photo-1593010222513-582531a8080f?q=80&w=2070&auto=format&fit=crop' },
    { id: '8', name: 'Ganesha Gold', category: 'Slots', provider: 'PG Soft', image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop' },
    { id: '9', name: 'Buffalo Win', category: 'Slots', provider: 'PG Soft', image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?q=80&w=2069&auto=format&fit=crop' },
  ];

  const filteredGames = activeCategory === 'all' 
    ? games 
    : games.filter(g => g.category.toLowerCase() === activeCategory.toLowerCase() || g.provider.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="min-h-screen bg-[#12141a] text-white selection:bg-yellow-500/30 pb-20">
      <nav className="fixed top-0 left-0 right-0 h-16 bg-[#1a1b1f] border-b border-white/5 z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center font-bold text-black text-xs italic shadow-[0_0_15px_rgba(234,179,8,0.3)] text-center leading-none px-1">
            IR-28
          </div>
          <span className="font-bold text-white text-lg tracking-tight">IRAN <span className="text-yellow-500 italic">28</span></span>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-white/5 p-2 rounded-full text-white/70 hover:text-white transition-colors">
            <Search size={20} />
          </button>
          {isLoggedIn ? (
            <button 
              onClick={() => setShowWallet('deposit')}
              className="flex items-center gap-2 bg-[#2a2b30] py-1.5 px-3 rounded-full border border-white/10 hover:border-yellow-500/30 transition-all active:scale-95"
            >
              <Wallet size={16} className="text-yellow-500" />
              <span className="text-white font-semibold text-sm">৳ {balance.toFixed(2)}</span>
            </button>
          ) : (
            <button 
              onClick={() => setActiveTab('profile')}
              className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-yellow-500/20"
            >
              Login
            </button>
          )}
        </div>
      </nav>

      <AnimatePresence>
        {showWallet && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center"
          >
            <motion.div 
              initial={{ y: "100%" }} 
              animate={{ y: 0 }} 
              exit={{ y: "100%" }}
              className="bg-[#1a1b1f] w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-6 border-t sm:border border-white/10"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-4">
                  <button onClick={() => setShowWallet('deposit')} className={`pb-1 text-sm font-bold uppercase tracking-widest border-b-2 transition-all ${showWallet === 'deposit' ? 'text-yellow-500 border-yellow-500' : 'text-white/40 border-transparent'}`}>Deposit</button>
                  <button onClick={() => setShowWallet('withdraw')} className={`pb-1 text-sm font-bold uppercase tracking-widest border-b-2 transition-all ${showWallet === 'withdraw' ? 'text-yellow-500 border-yellow-500' : 'text-white/40 border-transparent'}`}>Withdraw</button>
                </div>
                <button onClick={() => setShowWallet(null)} className="text-white/40 hover:text-white"><ChevronLeft size={24} className="rotate-180" /></button>
              </div>

              <form onSubmit={showWallet === 'deposit' ? handleDeposit : handleWithdraw} className="space-y-6">
                <div>
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 block">Choose Method</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['bkash', 'nagad', 'rocket'].map(m => (
                      <button key={m} type="button" onClick={() => setDepositMethod(m)} className={`py-3 rounded-xl border flex flex-col items-center gap-1 transition-all ${depositMethod === m ? 'bg-yellow-500/10 border-yellow-500 text-yellow-500' : 'bg-white/5 border-white/5 text-white/40'}`}>
                        <span className="text-[10px] font-black uppercase italic">{m}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 block">Amount (৳)</label>
                  <input type="number" required value={depositAmount} onChange={(e) => setDepositAmount(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-white font-bold outline-none focus:border-yellow-500" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 block">Account Number</label>
                  <input type="tel" required placeholder="01XXXXXXXXX" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-white font-bold outline-none focus:border-yellow-500" />
                </div>
                <button type="submit" className="w-full bg-yellow-500 text-black py-4 rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg shadow-yellow-500/20">Confirm {showWallet}</button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-20 px-4 max-w-lg mx-auto">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-white/60 text-xs font-bold uppercase tracking-widest mb-1 italic">{isLoggedIn ? 'Welcome back,' : 'Guest Mode'}</h1>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-white tracking-tight">{isLoggedIn ? username : 'Sign in to Bet'}</span>
              {isLoggedIn && <ShieldCheck className="text-blue-400" size={16} />}
            </div>
          </div>
          <div className="flex -space-x-3">
            <div className="w-8 h-8 rounded-full border-2 border-[#12141a] bg-[#1a1b1f] flex items-center justify-center overflow-hidden">
               {isLoggedIn && profileImage ? <img src={profileImage} alt="User" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-white/5 flex items-center justify-center"><User size={14} className="text-white/20" /></div>}
            </div>
            <div className="w-8 h-8 rounded-full border-2 border-[#12141a] bg-[#1a1b1f] flex items-center justify-center overflow-hidden"><img src={`https://i.pravatar.cc/100?u=2`} alt="User" /></div>
          </div>
        </div>

        {activeTab === 'home' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <HeroSlider />

            {/* APK Download Banner */}
            <motion.div 
              whileHover={{ scale: 0.98 }}
              className="bg-gradient-to-r from-yellow-500 to-amber-600 rounded-2xl p-4 flex items-center justify-between shadow-lg shadow-yellow-500/10 cursor-pointer overflow-hidden relative"
            >
              <div className="relative z-10">
                <h3 className="text-black font-black text-sm uppercase italic tracking-tighter">Official Mobile App</h3>
                <p className="text-black/60 text-[10px] font-bold uppercase">Fast, Secure & Data Saving APK</p>
                <div className="mt-2 flex gap-2">
                  <span className="bg-black text-white text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest flex items-center gap-1">
                    <Download size={8} /> Download APK
                  </span>
                </div>
              </div>
              <Smartphone size={64} className="text-black/10 absolute -right-4 -bottom-2 rotate-12" />
            </motion.div>
            
            {/* Enhanced Category/Provider Filters */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <span className="text-[9px] font-black uppercase text-white/30 tracking-widest mr-2">Categories:</span>
                {['all', 'slots', 'casino', 'crash', 'table'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase border transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-yellow-500 border-yellow-500 text-black' : 'bg-white/5 border-white/10 text-white/50 hover:border-white/20'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <span className="text-[9px] font-black uppercase text-white/30 tracking-widest mr-2">Providers:</span>
                {['jili', 'pg soft', 'evolution', 'spribe'].map(prov => (
                  <button
                    key={prov}
                    onClick={() => setActiveCategory(prov)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase border transition-all whitespace-nowrap ${activeCategory === prov ? 'bg-purple-600 border-purple-600 text-white' : 'bg-white/5 border-white/10 text-white/50 hover:border-white/20'}`}
                  >
                    {prov}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2"><div className="w-1 h-5 bg-yellow-500 rounded-full"></div><h3 className="text-sm font-bold uppercase tracking-widest">Live Sports</h3></div>
              </div>
              <div className="space-y-1">
                {liveMatches.filter(m => m.status === 'Live').map(m => (
                  <MatchCard 
                    key={m.id} 
                    match={m} 
                    onSelectOdds={setActiveSelection} 
                    onShowMarkets={setShowMarketsForMatch} 
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4">
               <div className="flex items-center gap-2"><div className="w-1 h-5 bg-purple-500 rounded-full"></div><h3 className="text-sm font-bold uppercase tracking-widest">Popular Games</h3></div>
               <div className="grid grid-cols-2 gap-3 pb-8">
                 {filteredGames.length > 0 ? (
                   filteredGames.map(game => <GameCard key={game.id} game={game} />)
                 ) : (
                   <div className="col-span-2 py-12 text-center bg-white/5 rounded-2xl border border-dashed border-white/10">
                     <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest">No games found in this category</p>
                   </div>
                 )}
               </div>
            </div>
          </motion.div>
        )}

        {/* Profile/History View with Login Redirect */}
        {activeTab === 'profile' && (
          isLoggedIn ? (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="flex justify-end pr-2"><button onClick={handleLogout} className="text-[10px] font-black uppercase text-white/30 hover:text-red-500 transition-colors flex items-center gap-1"><History size={12} className="rotate-45" /> Logout</button></div>
              <div className="bg-[#1a1b1f] rounded-2xl border border-white/10 p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative group">
                    <div className="w-16 h-16 rounded-full bg-yellow-500 flex items-center justify-center text-black font-black text-2xl border-4 border-[#12141a] overflow-hidden">
                      {profileImage ? (
                        <img src={profileImage} alt="User" className="w-full h-full object-cover" />
                      ) : (
                        username.substring(0,2).toUpperCase()
                      )}
                    </div>
                    <label className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-full">
                      <span className="text-[8px] font-black uppercase text-white tracking-widest">Change</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                    </label>
                  </div>
                  <div className="flex-1">
                     <div className="flex items-center gap-2">
                        <h2 className="text-xl font-bold">{username}</h2>
                        <button onClick={() => setIsEditingProfile(true)} className="text-white/20 hover:text-white"><History size={12} className="rotate-90" /></button>
                     </div>
                     <div className="flex items-center gap-3">
                        <p className="text-xs text-white/40 uppercase font-black">{role} Member</p>
                        {isLoggedIn && adminAccounts.some(a => a.email === 'Irarman200@gmail.com') && (
                          <button 
                            onClick={() => setActiveView('admin')}
                            className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest hover:bg-purple-500 hover:text-white transition-all shadow-lg shadow-purple-500/5"
                          >
                            Admin Panel
                          </button>
                        )}
                     </div>
                  </div>
                </div>

                {/* App Download Link in Profile */}
                <div className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between mb-6 group cursor-pointer hover:border-yellow-500/30 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                      <Smartphone size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-white uppercase tracking-widest mb-0.5">Mobile Application</p>
                      <p className="text-[9px] text-white/30 font-bold uppercase">Download v1.2.4 APK (12MB)</p>
                    </div>
                  </div>
                  <Download size={18} className="text-white/20 group-hover:text-yellow-500 transition-colors" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-center">
                    <span className="text-[10px] text-white/40 font-bold uppercase block mb-1">Balance</span>
                    <span className="text-xl font-bold text-yellow-500">৳{balance.toFixed(2)}</span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-center">
                    <span className="text-[10px] text-white/40 font-bold uppercase block mb-1">Total Bets</span>
                    <span className="text-xl font-bold">{bets.length}</span>
                  </div>
                </div>
              </div>

              {/* Tier Benefits */}
              <div className="bg-[#1a1b1f] rounded-2xl border border-white/10 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck size={16} className={roleConfigs[role].color} />
                  <h3 className="text-sm font-bold uppercase tracking-widest">Tier Benefits</h3>
                </div>
                <div className="space-y-3">
                  {roleConfigs[role].benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full ${roleConfigs[role].bg} border ${roleConfigs[role].border}`}></div>
                      <span className="text-xs text-white/60 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pb-12">
                 <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                       <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                          <div className="w-1 h-4 bg-yellow-500 rounded-full"></div> 
                          Betting Records
                       </h3>
                       <button 
                          onClick={() => setBetSort(prev => prev === 'newest' ? 'oldest' : 'newest')}
                          className="flex items-center gap-1.5 text-[9px] font-black uppercase text-white/30 hover:text-yellow-500 transition-colors tracking-widest"
                       >
                          <TrendingUp size={12} className={betSort === 'oldest' ? 'rotate-180' : ''} />
                          {betSort}
                       </button>
                    </div>

                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                       {['all', 'pending', 'won', 'lost'].map((status) => (
                          <button
                             key={status}
                             onClick={() => setBetFilter(status as any)}
                             className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-all whitespace-nowrap ${
                                betFilter === status 
                                ? 'bg-yellow-500 border-yellow-500 text-black' 
                                : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
                             }`}
                          >
                             {status}
                          </button>
                       ))}
                    </div>
                 </div>

                 {bets.filter(b => betFilter === 'all' || b.status === betFilter).length === 0 ? (
                    <div className="bg-[#1a1b1f] border border-dashed border-white/10 rounded-2xl py-12 text-center">
                       <History size={32} className="text-white/5 mx-auto mb-3" />
                       <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest">No {betFilter !== 'all' ? betFilter : ''} records found</p>
                    </div>
                 ) : (
                    bets
                      .filter(b => betFilter === 'all' || b.status === betFilter)
                      .sort((a, b) => {
                        const dateA = new Date(a.createdAt).getTime();
                        const dateB = new Date(b.createdAt).getTime();
                        return betSort === 'newest' ? dateB - dateA : dateA - dateB;
                      })
                      .map(b => (
                       <div key={b.id} className="bg-[#1a1b1f] border border-white/10 rounded-2xl overflow-hidden mb-3">
                          <div className="p-4 border-b border-white/5 flex justify-between items-start">
                             <div className="flex-1">
                                <p className="text-xs font-bold text-white mb-1">{b.matchName}</p>
                                <div className="flex items-center gap-2">
                                   <span className="text-[10px] text-yellow-500 font-bold uppercase">{b.selection}</span>
                                   <span className="text-[10px] text-white/40 font-bold">@ {b.odds.toFixed(2)}</span>
                                </div>
                             </div>
                             <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border ${
                                b.status === 'pending' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                                b.status === 'won' ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                                'bg-red-500/10 border-red-500/20 text-red-400'
                             }`}>
                                {b.status}
                             </div>
                          </div>
                          <div className="grid grid-cols-2 bg-white/5 p-3 gap-2">
                             <div className="flex flex-col">
                                <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest">Stake</span>
                                <span className="text-sm font-black text-white">৳{b.stake.toFixed(2)}</span>
                             </div>
                             <div className="flex flex-col text-right">
                                <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest">Potential Return</span>
                                <span className={`text-sm font-black ${b.status === 'won' ? 'text-green-500' : 'text-yellow-500'}`}>
                                   ৳{b.potentialWin.toFixed(2)}
                                </span>
                             </div>
                          </div>
                          <div className="px-4 py-2 flex justify-between items-center text-[8px] text-white/20 font-bold tracking-widest uppercase">
                             <span>ID: {b.id}</span>
                             <span>{b.createdAt}</span>
                          </div>
                       </div>
                    ))
                 )}
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-sm mx-auto pt-10">
              <div className="bg-[#1a1b1f] border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <h2 className="text-3xl font-black text-white mb-2 italic">SIGN IN</h2>
                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-8">Access records & wallet</p>
                <form onSubmit={handleLogin} className="space-y-6">
                  <div><label className="text-[10px] font-bold text-white/40 uppercase mb-2 block tracking-widest">Username</label><input type="text" readOnly defaultValue="User_Arman" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white font-bold" /></div>
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => setRememberMe(!rememberMe)} className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${rememberMe ? 'bg-yellow-500 border-yellow-500' : 'border-white/10 bg-transparent'}`}>{rememberMe && <History size={14} className="text-black" />}</button>
                    <span className="text-xs font-bold text-white/60 uppercase tracking-widest">Remember Me</span>
                  </div>
                  <button type="submit" className="w-full bg-yellow-500 text-black py-4 rounded-2xl font-black uppercase tracking-widest transition-all hover:bg-yellow-400">Enter Platform</button>
                </form>
              </div>
            </motion.div>
          )
        )}


        {/* Promos View */}
        {activeTab === 'promos' && <PromosView />}

        {/* Other Tabs */}
        {(activeTab === 'sports' || activeTab === 'casino') && (
           <div className="h-[50vh] flex flex-col items-center justify-center opacity-30"><ShieldCheck size={48} className="mb-4" /><p className="text-xs font-black uppercase tracking-widest">Section Restricted</p></div>
        )}
      </main>

      <AnimatePresence>
        {showMarketsForMatch && (
          <MarketsOverlay 
            match={showMarketsForMatch} 
            onClose={() => setShowMarketsForMatch(null)} 
            onSelectOdds={setActiveSelection} 
          />
        )}
      </AnimatePresence>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      <AnimatePresence>
        {activeSelection && (
          <motion.div 
            initial={{ y: '100%', opacity: 0 }} 
            animate={{ 
              y: 0, 
              opacity: 1,
              x: betError ? [0, -10, 10, -10, 10, 0] : 0
            }} 
            exit={{ y: '100%', opacity: 0, transition: { duration: 0.3 } }} 
            className="fixed bottom-16 left-0 right-0 z-50 px-4 pb-4"
          >
            <div className={`bg-[#1a1b1f] border rounded-2xl p-4 shadow-2xl flex flex-col transition-colors duration-300 ${betError ? 'border-red-500/50' : 'border-yellow-500/30'}`}>
              {betSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center justify-center gap-6 relative overflow-hidden"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.2, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full"
                  />

                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                      delay: 0.1 
                    }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-green-400 blur-xl opacity-20 rounded-full animate-pulse" />
                    <CheckCircle2 size={64} className="text-green-500 relative z-10" />
                  </motion.div>

                  <div className="text-center relative z-10">
                    <motion.span 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-green-500 font-black text-2xl uppercase italic tracking-tighter block mb-2"
                    >
                      Bet Accepted!
                    </motion.span>
                    <motion.span 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] block"
                    >
                      Good luck on your selection
                    </motion.span>
                  </div>

                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3, ease: "linear" }}
                    className="absolute bottom-0 left-0 h-1 bg-green-500/30"
                  />
                </motion.div>
              ) : (
                <>
                  <div className="flex justify-between items-start mb-4">
                    <div><span className="text-[10px] text-yellow-500 font-bold uppercase">Selection</span><h3 className="text-white font-bold text-sm">{activeSelection.matchName}</h3></div>
                    <button onClick={() => setActiveSelection(null)}><ChevronLeft size={20} className="rotate-180" /></button>
                  </div>
                  <div className="flex gap-2 mb-4">
                    <div className="relative flex-1">
                      <input 
                        type="number" 
                        value={stake} 
                        onChange={(e) => setStake(e.target.value)} 
                        placeholder="Stake" 
                        className="bg-white/5 border border-white/10 p-3 pr-16 rounded-xl outline-none text-white font-bold text-sm w-full focus:border-yellow-500 transition-all" 
                      />
                      <button 
                        onClick={() => setStake(balance.toString())}
                        className="absolute right-2 top-1.5 bottom-1.5 px-3 bg-white/10 hover:bg-white/20 text-[10px] font-black text-yellow-500 uppercase rounded-lg transition-all active:scale-95"
                      >
                        Max
                      </button>
                    </div>
                    <button onClick={handlePlaceBet} className="bg-yellow-500 text-black px-6 rounded-xl font-bold uppercase text-xs active:scale-95 shadow-lg shadow-yellow-500/20">Bet</button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AdminPanel 
        activeView={activeView} 
        setActiveView={setActiveView} 
        accounts={adminAccounts}
        newAdminEmail={newAdminEmail}
        setNewAdminEmail={setNewAdminEmail}
        newAdminRole={newAdminRole}
        setNewAdminRole={setNewAdminRole}
        handleCreateAdmin={handleCreateAdmin}
        // Sportsbook Props
        liveMatches={liveMatches}
        setLiveMatches={setLiveMatches}
        bets={bets}
        setBets={setBets}
        setBalance={setBalance}
        adminSubTab={adminSubTab}
        setAdminSubTab={setAdminSubTab}
        newMarketMatchId={newMarketMatchId}
        setNewMarketMatchId={setNewMarketMatchId}
        newMarketName={newMarketName}
        setNewMarketName={setNewMarketName}
        newMarketOpt1={newMarketOpt1}
        setNewMarketOpt1={setNewMarketOpt1}
        newMarketOdds1={newMarketOdds1}
        setNewMarketOdds1={setNewMarketOdds1}
        newMarketOpt2={newMarketOpt2}
        setNewMarketOpt2={setNewMarketOpt2}
        newMarketOdds2={newMarketOdds2}
        setNewMarketOdds2={setNewMarketOdds2}
      />

      {/* Floating App Button */}
      <motion.button
        initial={{ scale: 0, x: 100 }}
        animate={{ scale: 1, x: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed right-4 bottom-22 z-[40] bg-yellow-500 text-black p-3 rounded-2xl shadow-xl shadow-yellow-500/20 flex flex-col items-center gap-1 border-2 border-black/10"
      >
        <Download size={18} />
        <span className="text-[8px] font-black uppercase tracking-tighter">Get App</span>
      </motion.button>
    </div>
  );
}

const AdminPanel = ({ 
  activeView, 
  setActiveView, 
  accounts, 
  newAdminEmail, 
  setNewAdminEmail, 
  newAdminRole, 
  setNewAdminRole, 
  handleCreateAdmin,
  liveMatches,
  setLiveMatches,
  bets,
  setBets,
  setBalance,
  adminSubTab,
  setAdminSubTab,
  newMarketMatchId,
  setNewMarketMatchId,
  newMarketName,
  setNewMarketName,
  newMarketOpt1,
  setNewMarketOpt1,
  newMarketOdds1,
  setNewMarketOdds1,
  newMarketOpt2,
  setNewMarketOpt2,
  newMarketOdds2,
  setNewMarketOdds2
}: any) => {
  const handleCreateMarket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMarketMatchId || !newMarketName) return;

    setLiveMatches(prev => prev.map(m => {
      if (m.id === newMarketMatchId) {
        const newMarket: Market = {
          id: Math.random().toString(36).substr(2, 9),
          name: newMarketName,
          options: [
            { label: newMarketOpt1 || 'Option 1', odds: parseFloat(newMarketOdds1) || 1.90 },
            { label: newMarketOpt2 || 'Option 2', odds: parseFloat(newMarketOdds2) || 1.90 },
          ]
        };
        return { ...m, markets: [...(m.markets || []), newMarket] };
      }
      return m;
    }));

    setNewMarketName('');
    setNewMarketOpt1('');
    setNewMarketOdds1('');
    setNewMarketOpt2('');
    setNewMarketOdds2('');
    setNewMarketMatchId('');
    alert('Market added successfully!');
  };

  const handleSettleBet = (betId: string, result: 'won' | 'lost') => {
    setBets((prevBets: BetRecord[]) => prevBets.map(bet => {
      if (bet.id === betId) {
        if (result === 'won' && bet.status === 'pending') {
          setBalance((prev: number) => prev + bet.potentialWin);
        }
        return { ...bet, status: result };
      }
      return bet;
    }));
  };

  const updateOdds = (matchId: string, team: 'odds1' | 'odds2', value: number) => {
    setLiveMatches((prev: Match[]) => prev.map(m => 
      m.id === matchId ? { ...m, [team]: value } : m
    ));
  };

  return (
    <AnimatePresence>
      {activeView === 'admin' && (
        <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed inset-0 z-[100] bg-[#12141a] p-6 max-w-lg mx-auto overflow-y-auto pb-24">
          <button onClick={() => setActiveView('app')} className="flex items-center gap-2 text-white/40 mb-8"><ChevronLeft size={20} /> Back</button>
          
          <div className="mb-6">
            <h2 className="text-2xl font-black mb-1 italic uppercase text-white">ADMIN CONTROL</h2>
            <p className="text-[10px] font-black uppercase text-purple-500 tracking-widest">Management & Oversight</p>
          </div>

          <div className="flex gap-2 mb-8 bg-white/5 p-1 rounded-xl">
            <button 
              onClick={() => setAdminSubTab('admins')}
              className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${adminSubTab === 'admins' ? 'bg-purple-600 text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
            >
              Admins
            </button>
            <button 
              onClick={() => setAdminSubTab('sportsbook')}
              className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${adminSubTab === 'sportsbook' ? 'bg-yellow-500 text-black shadow-lg' : 'text-white/40 hover:text-white'}`}
            >
              Sportsbook
            </button>
          </div>

          {adminSubTab === 'admins' ? (
            <>
              <div className="bg-[#1a1b1f] border border-white/10 rounded-2xl p-6 mb-8">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2"><div className="w-1 h-3 bg-purple-500 rounded-full"></div> Add New Admin</h3>
                <form onSubmit={handleCreateAdmin} className="space-y-4">
                  <div>
                    <input 
                      type="email" 
                      placeholder="Admin Email" 
                      value={newAdminEmail}
                      onChange={(e) => setNewAdminEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-bold outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <select 
                      value={newAdminRole}
                      onChange={(e) => setNewAdminRole(e.target.value)}
                      className="w-full bg-[#2a2b30] border border-white/10 rounded-xl py-3 px-4 text-xs font-bold outline-none font-sans"
                    >
                      <option>Admin</option>
                      <option>Super Admin</option>
                      <option>Financial Manager</option>
                      <option>Support Staff</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all">Register Administrator</button>
                </form>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><div className="w-1 h-3 bg-green-500 rounded-full"></div> active Accounts</h3>
                {accounts.map((acc: any, i: number) => (
                  <div key={i} className="bg-[#1a1b1f] border border-white/10 rounded-xl p-4 flex justify-between items-center group">
                    <div>
                      <p className="text-sm font-bold">{acc.email}</p>
                      <p className="text-[10px] text-purple-500 font-bold uppercase tracking-widest">{acc.role}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] font-bold text-green-500/50 uppercase hidden group-hover:block">Active Now</span>
                      <div className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-8">
              {/* Create New Market Form */}
              <div className="bg-[#1a1b1f] border border-white/10 rounded-2xl p-6">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2"><div className="w-1 h-3 bg-blue-600 rounded-full"></div> Create Play Option</h3>
                <form onSubmit={handleCreateMarket} className="space-y-4">
                  <div>
                    <label className="text-[8px] font-black text-white/20 uppercase mb-1 block">Target Match</label>
                    <select 
                      value={newMarketMatchId}
                      onChange={(e) => setNewMarketMatchId(e.target.value)}
                      className="w-full bg-[#2a2b30] border border-white/10 rounded-xl py-3 px-4 text-xs font-bold outline-none font-sans"
                    >
                      <option value="">Select Match</option>
                      {liveMatches.map((m: Match) => (
                        <option key={m.id} value={m.id}>{m.team1} vs {m.team2} ({m.series})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <input 
                      type="text" 
                      placeholder="Market Name (e.g. Total Runs)" 
                      value={newMarketName}
                      onChange={(e) => setNewMarketName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <input 
                        type="text" 
                        placeholder="Option 1" 
                        value={newMarketOpt1}
                        onChange={(e) => setNewMarketOpt1(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-500"
                      />
                      <input 
                        type="number" 
                        step="0.01"
                        placeholder="Odds 1" 
                        value={newMarketOdds1}
                        onChange={(e) => setNewMarketOdds1(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                       <input 
                        type="text" 
                        placeholder="Option 2" 
                        value={newMarketOpt2}
                        onChange={(e) => setNewMarketOpt2(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-500"
                      />
                      <input 
                        type="number" 
                        step="0.01"
                        placeholder="Odds 2" 
                        value={newMarketOdds2}
                        onChange={(e) => setNewMarketOdds2(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-bold outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all">Publish Play Option</button>
                </form>
              </div>

              {/* Match Management */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2"><div className="w-1 h-3 bg-yellow-500 rounded-full"></div> Odds Management</h3>
                <div className="space-y-4">
                  {liveMatches.map((m: Match) => (
                    <div key={m.id} className="bg-[#1a1b1f] border border-white/10 rounded-2xl p-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">{m.series}</span>
                        <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${m.status === 'Live' ? 'bg-red-500/20 text-red-500' : 'bg-white/10 text-white/40'}`}>
                          {m.status}
                        </div>
                      </div>
                      <p className="text-xs font-bold text-white mb-4">{m.team1} vs {m.team2}</p>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[8px] font-black text-white/20 uppercase">Odds - {m.team1}</label>
                          <input 
                            type="number" 
                            step="0.01" 
                            defaultValue={m.odds1} 
                            onChange={(e) => updateOdds(m.id, 'odds1', parseFloat(e.target.value))}
                            className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs font-black text-yellow-500 outline-none" 
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] font-black text-white/20 uppercase text-right block">Odds - {m.team2}</label>
                          <input 
                            type="number" 
                            step="0.01" 
                            defaultValue={m.odds2} 
                            onChange={(e) => updateOdds(m.id, 'odds2', parseFloat(e.target.value))}
                            className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs font-black text-yellow-500 outline-none text-right" 
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bet Settlement */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2"><div className="w-1 h-3 bg-blue-500 rounded-full"></div> Pending Settlements</h3>
                <div className="space-y-3">
                  {bets.filter(b => b.status === 'pending').length === 0 ? (
                    <div className="bg-[#1a1b1f] border border-dashed border-white/10 rounded-2xl py-8 text-center">
                      <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest">No pending bets to settle</p>
                    </div>
                  ) : (
                    bets.filter(b => b.status === 'pending').map(b => (
                      <div key={b.id} className="bg-[#1a1b1f] border border-white/10 rounded-xl p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="text-xs font-bold">{b.matchName}</p>
                            <p className="text-[10px] font-bold text-yellow-500 uppercase">{b.selection} @ {b.odds.toFixed(2)}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-black">৳{b.stake.toFixed(2)}</p>
                            <p className="text-[9px] text-white/30 font-bold uppercase">To Win: ৳{b.potentialWin.toFixed(2)}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleSettleBet(b.id, 'won')}
                            className="flex-1 bg-green-500/10 border border-green-500/20 text-green-500 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-green-500 hover:text-white transition-all"
                          >
                            Mark Won
                          </button>
                          <button 
                            onClick={() => handleSettleBet(b.id, 'lost')}
                            className="flex-1 bg-red-500/10 border border-red-500/20 text-red-500 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
                          >
                            Mark Lost
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
