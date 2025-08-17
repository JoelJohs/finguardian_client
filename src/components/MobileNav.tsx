export default function MobileNav({ onToggle }: { onToggle: () => void }) {
    return (
        <header className="md:hidden bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20 p-4 flex items-center justify-between sticky top-0 z-40">
            <button
                onClick={onToggle}
                className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
                <span className="text-lg font-bold">☰</span>
            </button>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                FinGuardian
            </h1>
            <button className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                <span className="text-lg">🔔</span>
            </button>
        </header>
    );
}