export default function Movies() {
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold">Movies & Shows</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
                    <div key={i} className="aspect-[2/3] bg-slate-800 rounded-xl overflow-hidden card-hover">
                        <img src={`https://picsum.photos/seed/movie${i}/300/450`} alt={`Movie ${i}`} className="w-full h-full object-cover" />
                    </div>
                ))}
            </div>
        </div>
    );
}
