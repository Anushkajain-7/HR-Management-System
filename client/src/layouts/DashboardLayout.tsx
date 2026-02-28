import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Bell, Search, Menu } from 'lucide-react';

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="flex min-h-screen bg-slate-950 text-slate-50 overflow-hidden font-outfit">
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            <main
                className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${isSidebarOpen ? 'ml-[260px]' : 'ml-[80px]'
                    }`}
            >
                {/* Header */}
                <header className="h-20 bg-slate-900 border-b border-slate-800 px-8 flex items-center justify-between sticky top-0 z-40 shadow-sm backdrop-blur-md bg-opacity-80">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                        >
                            <Menu size={24} />
                        </button>

                        <div className="hidden md:flex items-center gap-3 bg-slate-800/50 border border-slate-700/50 px-4 py-2.5 rounded-xl w-80 focus-within:ring-2 ring-primary/50 transition-all">
                            <Search size={18} className="text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search everything..."
                                className="bg-transparent border-none outline-none text-sm w-full text-slate-200 placeholder-slate-500 font-inter"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative p-2.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all hover:shadow-md">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-900 animate-pulse"></span>
                        </button>
                        <div className="h-8 w-px bg-slate-800/80"></div>
                        <div className="flex items-center gap-4 cursor-pointer group">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-semibold text-slate-100 group-hover:text-primary transition-colors">Satoshi Nakamoto</p>
                                <p className="text-xs text-slate-500 font-medium">Super Admin</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                                SN
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-8 animate-fade-in flex-1 overflow-auto bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 font-inter">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
