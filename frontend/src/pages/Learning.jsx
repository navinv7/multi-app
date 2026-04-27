export default function Learning() {
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold">Academy</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="bg-[#1e293b] rounded-2xl overflow-hidden card-hover border border-slate-800">
                        <img src={`https://picsum.photos/seed/learn${i}/400/200`} className="w-full h-40 object-cover" />
                        <div className="p-5">
                            <span className="text-xs font-bold bg-blue-500/20 text-blue-400 px-2 py-1 rounded">Development</span>
                            <h3 className="text-xl font-bold text-white mt-3 mb-2">Mastering Full-Stack {i}</h3>
                            <p className="text-slate-400 text-sm mb-4">Learn practically by building real world applications...</p>
                            <div className="flex justify-between items-center border-t border-slate-700 pt-4">
                                <span className="text-sm font-medium text-slate-300">12 Lessons</span>
                                <button className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold transition">Start Course</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
