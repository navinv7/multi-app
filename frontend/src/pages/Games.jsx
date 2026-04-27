export default function Games() {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Arcade Zone</h2>
                <span className="bg-yellow-500/20 text-yellow-400 px-4 py-1.5 rounded-full text-sm font-bold border border-yellow-500/30">Your Rank: #420</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="w-full aspect-video bg-black rounded-3xl border border-white/10 shadow-2xl overflow-hidden relative group">
                        <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-60" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm group-hover:backdrop-blur-none transition-all duration-500">
                            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-black text-2xl px-8 py-4 rounded-full shadow-[0_0_40px_rgba(250,204,21,0.5)] hover:scale-110 transition-transform">PLAY NOW</button>
                        </div>
                    </div>
                </div>
                <div className="bg-[#1e293b]/80 border border-white/5 rounded-3xl p-6 backdrop-blur">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">🏆 Global Leaderboard</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="flex items-center gap-4 bg-black/40 p-3 rounded-2xl">
                                <span className={`font-black text-xl ${i === 1 ? 'text-yellow-400' : i === 2 ? 'text-gray-300' : i === 3 ? 'text-amber-700' : 'text-slate-600'}`}>#{i}</span>
                                <img src={`https://i.pravatar.cc/150?img=${i + 20}`} className="w-10 h-10 rounded-full" />
                                <div className="flex-1">
                                    <h4 className="font-bold text-white text-sm">PlayerOne_{i}</h4>
                                </div>
                                <span className="text-blue-400 font-mono font-bold">9,4{i}0</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
