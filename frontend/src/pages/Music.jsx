import { PlayCircle, PauseCircle } from "lucide-react";

export default function Music() {
    return (
        <div className="space-y-6 flex flex-col h-full">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">Music Stream</h2>
                    <p className="text-slate-400 mt-2">Your personalized audio experience</p>
                </div>
            </div>
            <div className="flex-1 bg-[#1e293b]/50 rounded-2xl border border-white/5 p-6 backdrop-blur">
                <h3 className="text-xl font-semibold mb-4 text-white">Top Tracks</h3>
                <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 cursor-pointer transition">
                            <img src={`https://picsum.photos/seed/music${i}/60/60`} className="w-12 h-12 rounded-md object-cover" />
                            <div className="flex-1">
                                <h4 className="text-white font-medium">Neon Nights {i}</h4>
                                <p className="text-slate-400 text-sm">Synthwave Artist</p>
                            </div>
                            <p className="text-slate-500 text-sm">3:4{i}</p>
                            <button className="text-blue-400 hover:text-blue-300"><PlayCircle size={28} /></button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
