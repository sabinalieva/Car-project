import { useNavigate } from "react-router"



export const Sidebar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/admin/login");
    }


    return (
        <aside className="w-64 shrink-0 min-h-screen flex flex-col bg-background-primary border-r border-border-lightgray z-20">
            <div className="flex h-full flex-col justify-between p-4">
                <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-3 px-2">
                        <div
                            className="bg-accent-blue/10 flex items-center justify-center aspect-square rounded-xl size-10">
                            <span className="material-symbols-outlined text-accent-blue">directions_car</span>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-text-charcoal text-base font-bold leading-none">AutoAdmin</h1>
                            <p className="text-gray-500 text-xs font-normal mt-1">Dealer Panel v2.0</p>
                        </div>
                    </div>
                    <nav className="flex flex-col gap-2">
                        <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent-blue/10 text-accent-blue"
                            href="#">
                            <span className="material-symbols-outlined">
                                traffic_jam
                            </span>
                            <span className="text-sm font-bold">Cars</span>
                        </a>

                        <div className="my-2 border-t border-border-lightgray"></div>
                        <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-surface-secondary transition-colors group"
                            href="#">
                            <span
                                className="material-symbols-outlined group-hover:text-accent-blue transition-colors">settings</span>
                            <span className="text-sm font-medium">Settings</span>
                        </a>
                        <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-surface-secondary transition-colors group"
                            href="#">
                            <span
                                className="text-[#ff0000] material-symbols-outlined">Logout</span>
                            <span className="text-[#ff0000] text-sm font-medium">Log out</span>
                        </button>
                    </nav>
                </div>
                <div
                    className="flex items-center gap-3 px-3 py-3 mt-auto rounded-lg bg-surface-secondary border border-border-lightgray">
                    <div className="h-8 w-8 rounded-full bg-cover bg-center" data-alt="Portrait of admin user"
                        style={{ backgroundImage: "url(https://lh3.googleusercontent.com/aida-public/AB6AXuBcBZjQrhGtNLbsmDvzDwBm2AglsQGz0rKW5RBqyxh7LOtR0WlXjuy2CmD18a0ePIeMzkRLUv6d5FNOpYp6Pu2UikFidyFnD6ehqxjRKIMa_NhVJI-GsfGsYzo4gGwffGETrYTiIdIFkPEG6ViwUumVdKjR6Zr_7wm_cQYQwbKPsvJAaAhN_JU4YZdZQkBukl82FZk7Cjr0EamHQGqA2De9qhAUdYUBKuW0LkoRomzwDOlVI3XXbGweTyyjZH2Tj8fbPamb0hBg_ps)" }}>
                    </div>
                    <div className="flex flex-col min-w-0">
                        <p className="text-sm font-semibold text-text-charcoal truncate">James Anderson</p>
                        <p className="text-xs text-gray-500 truncate">Admin</p>
                    </div>
                </div>
            </div>
        </aside >
    )
}