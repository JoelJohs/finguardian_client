export default function MobileNav({ onToggle }: { onToggle: () => void }) {
    return (
        <header className="md:hidden bg-white shadow p-2 flex items-center justify-between">
            <button onClick={onToggle}>☰</button>
            <h1 className="font-bold">FinGuardian</h1>
            <span>🔔</span>
        </header>
    );
}