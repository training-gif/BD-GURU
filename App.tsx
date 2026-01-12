
import React, { useState, useEffect } from 'react';
import { UserRole, TrainingVideo, User } from './types';
import { ROLE_CONFIG, MOCK_VIDEOS } from './constants';
import VideoGrid from './components/VideoGrid';
import GuruAssistant from './components/GuruAssistant';
import ImageEditor from './components/ImageEditor';
import { 
  LogIn, 
  ChevronRight, 
  LogOut, 
  Search, 
  Bell, 
  PlayCircle,
  X,
  LayoutDashboard,
  ArrowRight,
  Sparkles,
  ExternalLink
} from 'lucide-react';

const Confetti: React.FC = () => {
  const [pieces, setPieces] = useState<{ id: number; left: string; delay: string; duration: string }[]>([]);
  
  useEffect(() => {
    const newPieces = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 4}s`,
      duration: `${3 + Math.random() * 2}s`
    }));
    setPieces(newPieces);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti animate-confetti-fall rounded-full"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            backgroundColor: Math.random() > 0.5 ? 'white' : '#FFD700'
          }}
        />
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<TrainingVideo | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'training' | 'studio'>('training');

  const handleRoleClick = (role: UserRole) => {
    // Open specialized service pages in a new tab for specialized roles
    if (role === UserRole.FRANCHISE_DIRECTOR) {
      window.open("https://guru.buildingdoctor.online/services/directors", "_blank");
    } else if (role === UserRole.ADMIN) {
      window.open("https://guru.buildingdoctor.online/services/admins", "_blank");
    } else if (role === UserRole.SITE_ENGINEER) {
      window.open("https://guru.buildingdoctor.online/services/siteengineers", "_blank");
    } else if (role === UserRole.MARKETING_EXECUTIVE) {
      window.open("https://guru.buildingdoctor.online/services/marketing", "_blank");
    }
    // Proceed to log in internally to preserve the LMS Menu and Status Bar
    handleLogin(role);
  };

  const handleLogin = (role: UserRole) => {
    setCurrentUser({
      name: `Guru ${role.split(' ')[0]}`,
      role: role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${role}&backgroundColor=E47707`
    });
    setIsLoginModalOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedVideo(null);
    setActiveTab('training');
  };

  const filteredVideos = currentUser 
    ? MOCK_VIDEOS.filter(v => v.role === currentUser.role && (v.title.toLowerCase().includes(searchQuery.toLowerCase()) || v.category.toLowerCase().includes(searchQuery.toLowerCase())))
    : [];

  // Home Page (Main Branding Portal)
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-brand-gradient text-white flex flex-col selection:bg-white selection:text-brand relative">
        <Confetti />
        
        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 bg-brand/10 backdrop-blur-3xl border-b border-white/20">
          <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
            <div className="flex items-center gap-5">
              <span className="text-3xl font-black tracking-tight uppercase drop-shadow-2xl italic">BD GURU</span>
            </div>
            <button 
              onClick={() => setIsLoginModalOpen(true)}
              className="flex items-center gap-4 bg-white text-brand px-10 py-4 rounded-full font-black text-sm uppercase tracking-widest transition-all shadow-[0_20px_40px_rgba(0,0,0,0.2)] hover:scale-105 active:scale-95 z-50"
            >
              <LogIn className="w-5 h-5" /> Portal Access
            </button>
          </div>
        </nav>

        <main className="pt-48 pb-32 px-6 flex-1 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-32 animate-in fade-in slide-in-from-bottom-12 duration-1000">
              <h1 className="text-8xl md:text-9xl font-black tracking-tighter mb-10 leading-[0.8] drop-shadow-[0_15px_30px_rgba(0,0,0,0.3)]">
                BD Guru <br />
                <span className="text-brand bg-white px-10 py-4 rounded-[50px] mt-8 inline-block rotate-1 shadow-2xl">LMS Portal</span>
              </h1>
              <p className="text-2xl md:text-4xl font-black max-w-4xl mx-auto leading-tight mb-16 drop-shadow-xl uppercase tracking-tighter flex items-center justify-center gap-4 text-white italic">
                ✨ CHEERS TO YOUR SUCCESS ✨
              </p>
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="bg-white text-brand px-16 py-8 rounded-[50px] font-black text-2xl uppercase tracking-widest shadow-[0_30px_60px_rgba(0,0,0,0.3)] hover:bg-white/90 border-4 border-white transition-all flex items-center gap-6 mx-auto group active:scale-90"
              >
                Start Training <ArrowRight className="w-8 h-8 group-hover:translate-x-3 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {Object.entries(ROLE_CONFIG).map(([role, config], idx) => (
                <div 
                  key={role}
                  className="group relative bg-brand p-12 rounded-[60px] border-4 border-white/20 backdrop-blur-md hover:border-white hover:scale-105 transition-all duration-700 animate-in fade-in slide-in-from-bottom-20 cursor-pointer shadow-[0_40px_80px_rgba(0,0,0,0.4)]"
                  style={{ animationDelay: `${idx * 150}ms` }}
                  onClick={() => handleRoleClick(role as UserRole)}
                >
                  <div className="w-20 h-20 bg-white text-brand rounded-[25px] flex items-center justify-center mb-10 shadow-2xl group-hover:-rotate-6 transition-all duration-700">
                    {config.icon}
                  </div>
                  <h3 className="text-3xl font-black mb-6 uppercase tracking-tighter drop-shadow-lg leading-none">{role}</h3>
                  <p className="text-white/70 mb-10 text-sm font-bold leading-relaxed">
                    {config.description}
                  </p>
                  <div className="flex items-center gap-3 font-black text-xs uppercase tracking-[0.2em] group-hover:gap-6 transition-all">
                    Enter Domain <ChevronRight className="w-6 h-6" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Login Modal */}
        {isLoginModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-brand/90 backdrop-blur-2xl" onClick={() => setIsLoginModalOpen(false)}></div>
            <div className="relative bg-brand w-full max-w-xl rounded-[70px] shadow-[0_50px_100px_rgba(0,0,0,0.6)] overflow-hidden animate-in zoom-in-95 duration-500 border-8 border-white">
              <div className="bg-white p-12 text-center text-brand">
                <h2 className="text-6xl font-black uppercase tracking-tighter mb-4 leading-none italic">Access Unit</h2>
                <p className="text-brand font-black opacity-60 uppercase text-xs tracking-[0.3em]">Select Your Training Domain</p>
              </div>
              <div className="p-10 space-y-4">
                {Object.keys(ROLE_CONFIG).map((role) => (
                  <button
                    key={role}
                    onClick={() => handleRoleClick(role as UserRole)}
                    className="w-full flex items-center justify-between p-8 hover:bg-white text-white hover:text-brand rounded-[40px] border-4 border-white transition-all text-left group"
                  >
                    <div className="flex items-center gap-8">
                      <div className="w-16 h-16 bg-white text-brand rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-brand group-hover:text-white transition-all">
                        {ROLE_CONFIG[role as UserRole].icon}
                      </div>
                      <span className="text-2xl font-black uppercase tracking-tighter">{role}</span>
                    </div>
                    <ChevronRight className="w-8 h-8 opacity-40 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setIsLoginModalOpen(false)} 
                className="absolute top-10 right-10 text-white bg-white/20 p-3 rounded-full hover:bg-white/40 transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Dashboard View (Menu and Status Bar are PRESERVED)
  return (
    <div className="min-h-screen bg-brand flex flex-col md:flex-row text-white selection:bg-white selection:text-brand">
      {/* Sidebar (THE MENU - PRESERVED) */}
      <aside className="hidden md:flex w-96 bg-brand flex-col sticky top-0 h-screen border-r-4 border-white/20 shadow-2xl z-50">
        <div className="p-12 flex items-center gap-6 border-b-4 border-white/20 bg-white/5">
          <span className="font-black tracking-tight text-3xl uppercase drop-shadow-lg italic">BD GURU</span>
        </div>
        
        <nav className="flex-1 px-8 py-12 space-y-6">
          <button 
            onClick={() => setActiveTab('training')}
            className={`w-full flex items-center gap-6 p-6 rounded-[35px] font-black uppercase text-sm tracking-widest shadow-[0_20px_40px_rgba(0,0,0,0.2)] transition-all ${
              activeTab === 'training' ? 'bg-white text-brand scale-105' : 'text-white/50 hover:text-white hover:bg-white/10'
            }`}
          >
            <LayoutDashboard className="w-6 h-6" /> Hub
          </button>
          <button 
            onClick={() => setActiveTab('studio')}
            className={`w-full flex items-center gap-6 p-6 rounded-[35px] font-black uppercase text-sm tracking-widest transition-all ${
              activeTab === 'studio' ? 'bg-white text-brand scale-105' : 'text-white/50 hover:text-white hover:bg-white/10'
            }`}
          >
            <Sparkles className="w-6 h-6" /> Creative Lab
          </button>
        </nav>

        <div className="p-10 border-t-4 border-white/20 bg-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-6 p-6 bg-white text-brand rounded-[40px] border-4 border-white shadow-2xl">
            <img src={currentUser.avatar} className="w-16 h-16 rounded-2xl border-4 border-brand shadow-xl" alt="Avatar" />
            <div className="flex-1 overflow-hidden">
              <p className="text-xl font-black truncate uppercase tracking-tighter">{currentUser.name}</p>
              <p className="text-[10px] opacity-60 truncate uppercase font-black tracking-widest">{currentUser.role}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="mt-8 w-full flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors p-4">
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen flex flex-col">
        {/* Header (THE STATUS BAR - PRESERVED) */}
        <header className="h-28 bg-brand/50 backdrop-blur-3xl border-b-4 border-white/20 sticky top-0 z-40 px-12 flex items-center justify-between">
          <div className="flex items-center gap-6 flex-1 max-w-3xl">
            <div className="relative flex-1">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-white/40" />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="w-full pl-16 pr-8 py-5 bg-white/10 border-4 border-transparent rounded-[35px] text-lg font-black focus:border-white transition-all outline-none text-white placeholder:text-white/40 shadow-inner"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-6 pl-8">
            <div className="hidden lg:flex items-center gap-4 bg-white/10 px-6 py-3 rounded-full border border-white/20">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-widest">Portal Active</span>
            </div>
            <button className="w-16 h-16 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 rounded-[25px] transition-all border-4 border-white/20">
              <Bell className="w-8 h-8" />
            </button>
          </div>
        </header>

        <div className="p-12 flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'training' ? (
              <div className="space-y-16">
                {/* DIVISION LANDING PAGE (Inside the LMS Shell) */}
                <div className="bg-white rounded-[80px] p-20 text-brand relative overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)] border-[12px] border-white/10">
                  <div className="relative z-10 max-w-4xl">
                    <div className="bg-brand text-white px-8 py-3 rounded-full text-[12px] font-black uppercase tracking-widest mb-12 inline-block shadow-2xl italic">
                      {currentUser.role.toUpperCase()} DOMAIN
                    </div>
                    <h2 className="text-8xl md:text-9xl font-black mb-10 uppercase tracking-tighter leading-[0.8] text-brand drop-shadow-xl italic">Guru <br />{currentUser.name.split(' ')[1]}</h2>
                    <p className="text-brand text-2xl leading-tight mb-12 font-black uppercase tracking-tighter opacity-80 border-l-[12px] border-brand pl-12 italic">
                      &quot;{ROLE_CONFIG[currentUser.role].motto}&quot;
                    </p>
                    
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      {/* SPECIFIC LINK ACTION FOR SPECIALIZED SERVICE PAGES */}
                      {(currentUser.role === UserRole.FRANCHISE_DIRECTOR || currentUser.role === UserRole.ADMIN || currentUser.role === UserRole.SITE_ENGINEER || currentUser.role === UserRole.MARKETING_EXECUTIVE) ? (
                        <a 
                          href={
                            currentUser.role === UserRole.FRANCHISE_DIRECTOR 
                            ? "https://guru.buildingdoctor.online/services/directors" 
                            : currentUser.role === UserRole.ADMIN
                            ? "https://guru.buildingdoctor.online/services/admins"
                            : currentUser.role === UserRole.SITE_ENGINEER
                            ? "https://guru.buildingdoctor.online/services/siteengineers"
                            : "https://guru.buildingdoctor.online/services/marketing"
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-brand text-white px-12 py-8 rounded-[40px] font-black text-2xl uppercase tracking-widest shadow-[0_30px_60px_rgba(0,0,0,0.3)] hover:scale-105 transition-all flex items-center gap-6 group"
                        >
                          Launch Service Portal <ExternalLink className="w-8 h-8 group-hover:rotate-12 transition-transform" />
                        </a>
                      ) : (
                        <button className="bg-brand text-white px-12 py-8 rounded-[40px] font-black text-2xl uppercase tracking-widest shadow-[0_30px_60px_rgba(0,0,0,0.3)] hover:scale-105 transition-all flex items-center gap-6">
                          Resume Training <PlayCircle className="w-8 h-8" />
                        </button>
                      )}
                      
                      <div className="flex gap-8">
                        <div className="bg-brand/5 border-4 border-brand/10 p-10 rounded-[40px] flex flex-col items-center min-w-[160px]">
                          <span className="text-6xl font-black text-brand tracking-tighter">12</span>
                          <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Modules</span>
                        </div>
                        <div className="bg-brand text-white p-10 rounded-[40px] flex flex-col items-center min-w-[160px] shadow-2xl">
                          <span className="text-6xl font-black tracking-tighter">100%</span>
                          <span className="text-[10px] font-black uppercase tracking-widest opacity-70">Focus</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -right-20 -top-20 w-[600px] h-[600px] bg-brand/5 rounded-full blur-[120px]"></div>
                </div>

                {/* Training Grid */}
                <section>
                  <div className="flex items-center justify-between mb-16 border-b-8 border-white/20 pb-12">
                    <div className="flex items-center gap-8">
                      <div className="w-6 h-20 bg-white rounded-full shadow-[0_0_40px_rgba(255,255,255,0.4)]"></div>
                      <h3 className="text-6xl font-black uppercase tracking-tighter italic">Recommended Modules</h3>
                    </div>
                    <span className="text-sm font-black bg-white text-brand px-12 py-5 rounded-[40px] uppercase tracking-widest shadow-2xl border-4 border-brand">
                      {filteredVideos.length} AVAILABLE
                    </span>
                  </div>
                  
                  {filteredVideos.length > 0 ? (
                    <VideoGrid videos={filteredVideos} onVideoSelect={(v) => setSelectedVideo(v)} />
                  ) : (
                    <div className="bg-white/5 border-8 border-dashed border-white/10 rounded-[80px] p-48 text-center backdrop-blur-xl">
                       <PlayCircle className="w-32 h-32 text-white/10 mx-auto mb-12 animate-pulse" />
                       <p className="font-black text-5xl uppercase tracking-tighter opacity-20">Syncing Division Content...</p>
                    </div>
                  )}
                </section>
              </div>
            ) : (
              <ImageEditor />
            )}
          </div>
        </div>
      </main>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-brand/95 backdrop-blur-[120px]" onClick={() => setSelectedVideo(null)}></div>
          <div className="relative bg-brand w-full max-w-7xl rounded-[90px] shadow-[0_100px_200px_rgba(0,0,0,1)] overflow-hidden animate-in zoom-in-95 duration-700 border-[16px] border-white">
            <div className="aspect-video bg-black relative">
              <img src={selectedVideo.thumbnail} className="w-full h-full object-cover opacity-50 grayscale contrast-150" alt="Video player" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-48 h-48 bg-white text-brand rounded-full flex items-center justify-center shadow-[0_0_120px_rgba(255,255,255,0.6)] transform hover:scale-110 transition-all cursor-pointer">
                  <PlayCircle className="w-24 h-24 fill-current ml-3" />
                </div>
                <p className="text-2xl font-black tracking-[0.6em] uppercase mt-16 animate-pulse text-white drop-shadow-2xl italic">Initializing Stream</p>
              </div>
            </div>
            <div className="p-20 md:p-32 flex flex-col lg:flex-row gap-24 text-white">
              <div className="flex-1">
                <div className="flex items-center gap-8 mb-12">
                  <span className="px-12 py-4 bg-white text-brand text-sm font-black uppercase tracking-widest rounded-full shadow-2xl">
                    {selectedVideo.category}
                  </span>
                  <span className="font-black opacity-50 text-2xl uppercase tracking-widest">{selectedVideo.duration}m</span>
                </div>
                <h2 className="text-7xl md:text-9xl font-black mb-12 uppercase tracking-tighter leading-[0.8] italic">{selectedVideo.title}</h2>
                <p className="text-white/80 font-black text-3xl leading-tight opacity-90 border-l-[16px] border-white pl-16 italic">{selectedVideo.description}</p>
              </div>
              <div className="w-full lg:w-[450px] space-y-8">
                <button className="w-full bg-white text-brand py-12 rounded-[50px] font-black text-4xl uppercase tracking-widest hover:scale-105 transition-all shadow-[0_40px_80px_rgba(0,0,0,0.5)] active:scale-95">
                  Begin Exam
                </button>
                <button className="w-full bg-brand border-4 border-white text-white py-12 rounded-[50px] font-black text-lg uppercase tracking-widest hover:bg-white hover:text-brand transition-all">
                  Resources
                </button>
              </div>
            </div>
            <button onClick={() => setSelectedVideo(null)} className="absolute top-16 right-16 bg-white text-brand p-6 rounded-full hover:scale-110 transition-all shadow-2xl">
              <X className="w-12 h-12" />
            </button>
          </div>
        </div>
      )}

      {/* AI Guru */}
      <GuruAssistant role={currentUser.role} />
    </div>
  );
};

export default App;
