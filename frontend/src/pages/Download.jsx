export default function AppStore() {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center space-y-8">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl mb-4">
                <span className="text-5xl font-bold text-white">S</span>
            </div>
            <h2 className="text-5xl font-extrabold text-white">Get SuperApp on your device</h2>
            <p className="text-xl text-slate-400 max-w-2xl">Experience the ultimate all-in-one entertainment and learning platform. Download our mobile app now.</p>

            <div className="flex gap-6 mt-10">
                <button className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl hover:bg-gray-200 transition font-bold shadow-xl">
                    <div className="text-2xl">🍎</div>
                    <div className="text-left">
                        <div className="text-xs font-medium">Download on the</div>
                        <div className="text-xl">App Store</div>
                    </div>
                </button>
                <button className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-2xl border border-slate-700 hover:border-slate-500 transition font-bold shadow-xl">
                    <div className="text-2xl">🤖</div>
                    <div className="text-left">
                        <div className="text-xs font-medium">GET IT ON</div>
                        <div className="text-xl">Google Play</div>
                    </div>
                </button>
            </div>

            <div className="mt-16 bg-white p-4 rounded-2xl shadow-2xl">
                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://superapp.com/download`} alt="QR Code" className="w-48 h-48 rounded-xl object-contain" />
            </div>
        </div>
    );
}
