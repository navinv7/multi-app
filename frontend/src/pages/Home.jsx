import { Play, Flame, Music, Gamepad2, Sparkles, BookOpen } from 'lucide-react';

export default function Home() {
    const trendingItems = [
        { title: 'The AI Revolution', type: 'Movie', img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop' },
        { title: 'Cyber-Synth Dreams', type: 'Music', img: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?q=80&w=600&auto=format&fit=crop' },
        { title: 'Advanced React Patterns', type: 'Course', img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop' },
        { title: 'Neon Racer', type: 'Game', img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=600&auto=format&fit=crop' }
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Hero Banner */}
            <div className="relative h-[300px] w-full rounded-3xl overflow-hidden shadow-2xl card-hover group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Cinema" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                    <span className="bg-red-500/80 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">Featured Premiere</span>
                    <h2 className="text-4xl font-extrabold text-white mb-2 shadow-sm">Interstellar Journey</h2>
                    <p className="text-gray-300 max-w-xl text-sm mb-4 line-clamp-2">Experience the mind-bending visual masterpiece. Now available in stunning 4K streaming only on SuperApp.</p>
                    <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                        <Play size={20} fill="currentColor" /> Watch Now
                    </button>
                </div>
            </div>

            {/* Quick Access */}
            <div>
                <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2"><Flame size={20} className="text-orange-500" /> Trending Weekly</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {trendingItems.map((item, idx) => (
                        <div key={idx} className="relative aspect-[4/5] rounded-2xl overflow-hidden card-hover group cursor-pointer shadow-lg border border-[rgba(255,255,255,0.05)]">
                            <img src={item.img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={item.title} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-5">
                                <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-1">{item.type}</span>
                                <h4 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">{item.title}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Activity Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="frosted-glass p-6 rounded-2xl flex items-center justify-between">
                    <div>
                        <p className="text-slate-400 text-sm font-medium">Continue Learning</p>
                        <h4 className="text-white font-bold text-lg mt-1">Python Mastery</h4>
                        <div className="w-full bg-slate-800 rounded-full h-2 mt-3 w-40">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                    </div>
                    <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center">
                        <BookOpen size={24} />
                    </div>
                </div>

                <div className="frosted-glass p-6 rounded-2xl flex items-center justify-between">
                    <div>
                        <p className="text-slate-400 text-sm font-medium">Recently Played</p>
                        <h4 className="text-white font-bold text-lg mt-1">Lofi Chill Vibes</h4>
                        <p className="text-xs text-slate-500 mt-1">Playlist • 45 Tracks</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center">
                        <Music size={24} />
                    </div>
                </div>

                <div className="frosted-glass p-6 rounded-2xl flex justify-between items-center bg-gradient-to-br from-indigo-900/40 to-fuchsia-900/20 border border-fuchsia-500/20">
                    <div>
                        <p className="text-fuchsia-300 text-sm font-medium flex items-center gap-1"><Sparkles size={14} /> AI Assistant</p>
                        <h4 className="text-white font-bold text-lg mt-1">Generate Artwork</h4>
                        <button className="text-xs bg-fuchsia-500/20 text-fuchsia-300 px-3 py-1 rounded-full mt-2 hover:bg-fuchsia-500/40 transition">Start Prompting</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
