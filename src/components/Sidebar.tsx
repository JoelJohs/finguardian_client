export default function Sidebar({ open, setOpen }: { open: boolean; setOpen: (b: boolean) => void }) {
    return (
        <aside
            className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                } md:relative`}
        >
            <nav className="p-4">
                <h2 className="text-lg font-bold mb-4">Menú</h2>
                {/* Aquí irán los enlaces */}
            </nav>
        </aside>
    );
}