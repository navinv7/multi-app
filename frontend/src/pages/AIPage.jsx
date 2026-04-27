export default function AIPage() {
    return (
        <div className="space-y-8 max-w-4xl mx-auto py-10 text-center animate-in slide-in-from-bottom-5">
            <div className="inline-block p-4 rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-xl mb-4">
                <h2 className="text-5xl font-black text-white px-8 py-2">Super AI</h2>
            </div>
            <p className="text-xl text-slate-400">Your intelligent creative assistant</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 text-left">
                <div className="bg-[#1e293b]/80 border border-indigo-500/30 p-8 rounded-3xl card-hover relative overflow-hidden">
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full"></div>
                    <h3 className="text-2xl font-bold text-indigo-400 mb-4 tracking-tight">Image Generator</h3>
                    <p className="text-slate-400 mb-6">Describe anything and watch our AI turn your words into stunning artwork in seconds.</p>
                    <div className="flex flex-col gap-3">
                        <input type="text" placeholder="A futuristic city in cyberpunk style..." className="bg-black/40 border border-slate-700/50 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500" />
                        <button className="bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-500">Generate Art</button>
                    </div>
                </div>

                <div className="bg-[#1e293b]/80 border border-pink-500/30 p-8 rounded-3xl card-hover relative overflow-hidden">
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-pink-500/20 blur-3xl rounded-full"></div>
                    <h3 className="text-2xl font-bold text-pink-400 mb-4 tracking-tight">Smart Assistant</h3>
                    <p className="text-slate-400 mb-6">Ask questions, get help with coding, or brainstorm ideas with our advanced AI model.</p>
                    <div className="flex flex-col gap-3">
                        <div className="bg-black/30 h-24 rounded-xl p-3 text-sm text-slate-400 mb-2 border border-slate-800">Hello! How can I help you today?</div>
                        <button className="bg-pink-600 text-white font-bold py-3 rounded-xl hover:bg-pink-500">Start Calling Chat</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
