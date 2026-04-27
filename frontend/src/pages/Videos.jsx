import { ThumbsUp, MessageSquare, Share2 } from "lucide-react";

export default function Videos() {
    return (
        <div className="h-full flex items-center justify-center py-10">
            <div className="relative w-full max-w-sm h-[700px] bg-black rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
                <img src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" />
                <div className="absolute right-4 bottom-20 flex flex-col gap-6 items-center">
                    <button className="flex flex-col items-center gap-1 text-white hover:text-red-500 transition"><div className="bg-white/10 p-3 rounded-full backdrop-blur"><ThumbsUp /></div><span className="text-xs font-bold">124K</span></button>
                    <button className="flex flex-col items-center gap-1 text-white hover:text-blue-500 transition"><div className="bg-white/10 p-3 rounded-full backdrop-blur"><MessageSquare /></div><span className="text-xs font-bold">1.2K</span></button>
                    <button className="flex flex-col items-center gap-1 text-white hover:text-green-500 transition"><div className="bg-white/10 p-3 rounded-full backdrop-blur"><Share2 /></div><span className="text-xs font-bold">Share</span></button>
                </div>
                <div className="absolute bottom-4 left-4 right-20">
                    <h3 className="text-white font-bold text-lg drop-shadow-md">@supercreator</h3>
                    <p className="text-white text-sm drop-shadow-md">Building the ultimate app in 10 minutes! #coding #tech</p>
                </div>
            </div>
        </div>
    );
}
