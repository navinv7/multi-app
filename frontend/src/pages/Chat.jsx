import { Send, Smile, Paperclip } from "lucide-react";

export default function Chat() {
    return (
        <div className="flex h-[80vh] border border-white/10 rounded-2xl overflow-hidden bg-[#1e293b]/50 backdrop-blur">
            <div className="w-1/3 border-r border-white/5 bg-black/20 p-4">
                <h3 className="text-xl font-bold mb-4">Messages</h3>
                <div className="space-y-2">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 cursor-pointer hover:bg-white/10 transition">
                            <div className="relative">
                                <img src={`https://i.pravatar.cc/150?img=${i + 10}`} className="w-12 h-12 rounded-full border-2 border-slate-700" />
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <div className="flex justify-between">
                                    <h4 className="font-semibold text-white">User {i}</h4>
                                    <span className="text-xs text-slate-500">12:30</span>
                                </div>
                                <p className="text-sm text-slate-400 truncate">Hey! Check out this new movie...</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex-1 flex flex-col">
                <div className="p-4 border-b border-white/5 flex items-center gap-3 bg-black/10">
                    <img src="https://i.pravatar.cc/150?img=11" className="w-10 h-10 rounded-full" />
                    <h4 className="font-semibold text-white text-lg">User 1</h4>
                </div>
                <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4">
                    <div className="self-start bg-slate-800 text-white p-3 rounded-2xl rounded-tl-sm max-w-[70%] shadow-md">Hi there! What are you learning today?</div>
                    <div className="self-end bg-blue-600 text-white p-3 rounded-2xl rounded-tr-sm max-w-[70%] shadow-md">I am exploring the new AI tools in SuperApp! It's amazing.</div>
                    <div className="self-start bg-slate-800 text-white p-3 rounded-2xl rounded-tl-sm max-w-[70%] shadow-md">That's dope! Send me the link.</div>
                </div>
                <div className="p-4 bg-black/20 border-t border-white/5 flex gap-2">
                    <button className="text-slate-400 hover:text-white p-2"><Paperclip /></button>
                    <input type="text" placeholder="Type a message..." className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-blue-500" />
                    <button className="text-slate-400 hover:text-white p-2"><Smile /></button>
                    <button className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-500 transition"><Send size={20} /></button>
                </div>
            </div>
        </div>
    );
}
