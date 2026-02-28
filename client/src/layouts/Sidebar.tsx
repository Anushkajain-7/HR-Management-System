import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    CalendarDays,
    IndianRupee,
    Briefcase,
    BarChart3,
    LogOut,
    UserCircle,
    FileText
} from 'lucide-react';

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
    const menuItems = [
        { icon: <LayoutDashboard size={22} />, label: 'Dashboard', path: '/' },
        { icon: <Users size={22} />, label: 'Employees', path: '/employees' },
        { icon: <CalendarDays size={22} />, label: 'Attendance', path: '/attendance' },
        { icon: <IndianRupee size={22} />, label: 'Payroll', path: '/payroll' },
        { icon: <Briefcase size={22} />, label: 'Recruitment', path: '/recruitment' },
        { icon: <FileText size={22} />, label: 'Leave Requests', path: '/leaves' },
        { icon: <BarChart3 size={22} />, label: 'Reports', path: '/reports' },
        { icon: <UserCircle size={22} />, label: 'Profile', path: '/profile' },
    ];

    return (
        <aside
            className={`fixed left-0 top-0 h-screen bg-slate-950 border-r border-slate-800 flex flex-col justify-between transition-all duration-300 ease-in-out z-50 ${isOpen ? 'w-[260px] px-4' : 'w-[80px] px-2'
                }`}
        >
            <div>
                {/* Logo Area */}
                <div className={`flex items-center gap-3 pt-6 pb-8 ${isOpen ? 'justify-start px-2' : 'justify-center'}`}>
                    <div className="min-w-10 h-10 w-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
                        <Briefcase size={22} />
                    </div>
                    {isOpen && (
                        <div className="overflow-hidden whitespace-nowrap">
                            <h1 className="text-xl font-bold tracking-tight text-white font-outfit">HRMS</h1>
                            <span className="text-indigo-400 text-xs font-semibold uppercase tracking-wider block">India Portal</span>
                        </div>
                    )}
                </div>

                {/* Navigation Links */}
                <nav className="space-y-1.5 flex flex-col">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                                flex items-center gap-3 py-3 rounded-xl transition-all duration-200 group relative
                                ${isOpen ? 'px-4' : 'justify-center px-0'}
                                ${isActive
                                    ? 'bg-indigo-500/10 text-indigo-400'
                                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'}
                            `}
                        >
                            {({ isActive }) => (
                                <>
                                    <span className={isActive ? 'text-indigo-500' : 'text-slate-400 group-hover:text-indigo-400 transition-colors'}>
                                        {item.icon}
                                    </span>

                                    {isOpen && <span className="font-medium tracking-wide text-sm whitespace-nowrap">{item.label}</span>}

                                    {/* Tooltip on closed sidebar */}
                                    {!isOpen && (
                                        <div className="absolute left-full ml-4 px-3 py-1.5 bg-slate-800 text-slate-100 text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-xl border border-slate-700">
                                            {item.label}
                                        </div>
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>
            </div>

            {/* Logout Section */}
            <div className={`pb-6 pt-4 border-t border-slate-800/50 mt-4 ${!isOpen && 'flex justify-center'}`}>
                <button className={`flex items-center gap-3 py-3 rounded-xl text-slate-400 hover:bg-rose-500/10 hover:text-rose-400 transition-all duration-200 group relative ${isOpen ? 'px-4 w-full' : 'px-0 justify-center w-12 h-12'}`}>
                    <LogOut size={22} className="group-hover:text-rose-500" />
                    {isOpen && <span className="font-medium tracking-wide text-sm">Logout</span>}

                    {!isOpen && (
                        <div className="absolute left-full ml-4 px-3 py-1.5 bg-slate-800 text-rose-400 text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-xl border border-slate-700">
                            Logout
                        </div>
                    )}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
