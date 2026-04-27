import { Link, useLocation } from 'react-router-dom';
import { Home, Film, Music, Tv2, GraduationCap, MessageCircle, Bot, Gamepad2, Download } from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();

    const navItems = [
        { name: 'Home', path: '/', icon: <Home size={20} /> },
        { name: 'Movies', path: '/movies', icon: <Film size={20} /> },
        { name: 'Music', path: '/music', icon: <Music size={20} /> },
        { name: 'Shorts', path: '/videos', icon: <Tv2 size={20} /> },
        { name: 'Learning', path: '/learning', icon: <GraduationCap size={20} /> },
        { name: 'Chat', path: '/chat', icon: <MessageCircle size={20} /> },
        { name: 'AI Tools', path: '/ai', icon: <Bot size={20} /> },
        { name: 'Games', path: '/games', icon: <Gamepad2 size={20} /> },
        { name: 'App Store', path: '/download', icon: <Download size={20} /> },
    ];

    return (
        <div className="w-64 h-screen border-r border-[rgba(255,255,255,0.05)] bg-[#0f1115] text-[var(--foreground)] flex flex-col pt-6 sticky top-0 flex-shrink-0">
            <div className="px-6 mb-8 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                    <span className="font-bold text-white">S</span>
                </div>
                <h1 className="text-xl font-bold tracking-tight text-white">SuperApp</h1>
            </div>

            <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${isActive
                                    ? 'bg-gradient-to-r from-blue-600/20 to-indigo-600/10 text-blue-400 border border-blue-500/20'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <span className={`${isActive ? 'text-blue-400' : 'text-slate-500'}`}>
                                {item.icon}
                            </span>
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 mt-auto border-t border-[rgba(255,255,255,0.05)]">
                <div className="flex items-center gap-3 px-3 py-2">
                    <img src="https://i.pravatar.cc/100?img=11" alt="Profile" className="w-10 h-10 rounded-full border-2 border-slate-700" />
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-medium text-white truncate">Alex J.</p>
                        <p className="text-xs text-slate-500 truncate">Premium Member</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
