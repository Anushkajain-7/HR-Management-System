import { useState } from 'react';
import {
    User,
    MapPin,
    Mail,
    Calendar,
    FileText,
    Download,
    Clock,
    ArrowRight
} from 'lucide-react';
import { formatINR } from '../utils/payroll';

const Profile = () => {
    const [activeTab, setActiveTab] = useState('overview');

    const employee = {
        name: 'Arjun Mehta',
        id: 'EMP001',
        role: 'Senior Full Stack Developer',
        dept: 'Engineering',
        email: 'arjun@example.com',
        phone: '+91 98765 43210',
        joined: 'May 15, 2023',
        location: 'Bangalore, India',
        pan: 'ABCDE1234F',
        aadhaar: 'XXXX XXXX 9012',
        uan: '100012345678',
    };

    const payslips = [
        { month: 'January 2026', gross: 75000, net: 64200, status: 'Paid' },
        { month: 'December 2025', gross: 75000, net: 64200, status: 'Paid' },
        { month: 'November 2025', gross: 75000, net: 64200, status: 'Paid' },
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Header Profile Card */}
            <div className="glass-card p-8 bg-slate-900/80 border border-slate-800/80 shadow-xl backdrop-blur-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-indigo-500/20 transition-colors duration-700"></div>
                <div className="relative flex flex-col md:flex-row items-center gap-8 z-10">
                    <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-indigo-900 to-indigo-800/50 flex items-center justify-center text-4xl font-bold border border-indigo-500/20 text-indigo-400 group-hover:scale-105 transition-transform duration-500 shadow-lg shadow-indigo-900/20">
                        AM
                    </div>
                    <div className="text-center md:text-left space-y-3">
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                            <h2 className="text-4xl font-bold text-slate-100 font-outfit tracking-tight">{employee.name}</h2>
                            <span className="bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-indigo-400 shadow-inner">
                                {employee.id}
                            </span>
                        </div>
                        <p className="text-slate-400 font-medium text-lg">{employee.role} <span className="text-slate-600 px-2">•</span> <span className="text-slate-300">{employee.dept}</span></p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-3 text-sm text-slate-400 pt-2 font-medium">
                            <span className="flex items-center gap-2"><MapPin size={16} className="text-slate-500" /> {employee.location}</span>
                            <span className="flex items-center gap-2"><Mail size={16} className="text-slate-500" /> {employee.email}</span>
                            <span className="flex items-center gap-2"><Calendar size={16} className="text-slate-500" /> Joined {employee.joined}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex gap-8 border-b border-slate-800">
                <button
                    onClick={() => setActiveTab('overview')}
                    className={`pb-4 px-2 font-bold text-sm transition-colors relative tracking-wide ${activeTab === 'overview' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    Overview
                    {activeTab === 'overview' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 rounded-t-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>}
                </button>
                <button
                    onClick={() => setActiveTab('documents')}
                    className={`pb-4 px-2 font-bold text-sm transition-colors relative tracking-wide ${activeTab === 'documents' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
                >
                    Payslips & Documents
                    {activeTab === 'documents' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 rounded-t-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {activeTab === 'overview' ? (
                        <div className="space-y-8">
                            <div className="glass-card p-8 bg-slate-900/50 border border-slate-800/80 shadow-lg backdrop-blur-xl">
                                <h3 className="font-bold text-xl text-slate-100 mb-8 flex items-center gap-3 font-outfit">
                                    <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                                        <User size={20} className="text-indigo-400" />
                                    </div>
                                    Personal Information
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Full Name</p>
                                        <p className="text-slate-200 font-medium text-lg">{employee.name}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Email Address</p>
                                        <p className="text-slate-200 font-medium text-lg">{employee.email}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Phone Number</p>
                                        <p className="text-slate-200 font-medium text-lg">{employee.phone}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Work Location</p>
                                        <p className="text-slate-200 font-medium text-lg">{employee.location}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="glass-card p-8 bg-slate-900/50 border border-slate-800/80 shadow-lg backdrop-blur-xl">
                                <h3 className="font-bold text-xl text-slate-100 mb-8 flex items-center gap-3 font-outfit">
                                    <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                                        <FileText size={20} className="text-indigo-400" />
                                    </div>
                                    Statutory Details
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">PAN Number</p>
                                        <p className="text-slate-200 font-medium font-mono text-lg">{employee.pan}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Aadhaar Number</p>
                                        <p className="text-slate-200 font-medium font-mono text-lg">{employee.aadhaar}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">UAN Number</p>
                                        <p className="text-slate-200 font-medium font-mono text-lg">{employee.uan}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div className="glass-card overflow-hidden bg-slate-900/50 border border-slate-800/80 shadow-xl backdrop-blur-xl">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse mt-2">
                                        <thead>
                                            <tr className="bg-slate-800/30 text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-800/80">
                                                <th className="px-8 py-5">Month</th>
                                                <th className="px-8 py-5">Gross Amount</th>
                                                <th className="px-8 py-5">Net Amount</th>
                                                <th className="px-8 py-5 text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-800/50">
                                            {payslips.map((slip, i) => (
                                                <tr key={i} className="hover:bg-slate-800/40 transition-colors group">
                                                    <td className="px-8 py-5 font-bold text-slate-200">{slip.month}</td>
                                                    <td className="px-8 py-5 text-sm text-slate-400 font-medium">{formatINR(slip.gross)}</td>
                                                    <td className="px-8 py-5 text-sm font-bold text-emerald-400">{formatINR(slip.net)}</td>
                                                    <td className="px-8 py-5 text-right">
                                                        <button className="text-indigo-400 hover:text-indigo-300 hover:bg-slate-800 p-2.5 rounded-xl flex items-center gap-2 ml-auto text-sm font-bold transition-colors group-hover:bg-slate-800/60 border border-transparent hover:border-slate-700/50">
                                                            <Download size={16} /> Download
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="space-y-8">
                    {/* Quick Actions / Leave Balance */}
                    <div className="glass-card p-6 bg-slate-900/50 border border-slate-800/80 shadow-lg backdrop-blur-xl">
                        <h3 className="font-bold text-lg text-slate-100 mb-6 flex items-center gap-3 font-outfit">
                            <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                                <Clock size={18} className="text-indigo-400" />
                            </div>
                            Leave Balance
                        </h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
                                <span className="text-sm font-bold text-indigo-400 tracking-wide">Casual Leave (CL)</span>
                                <span className="font-bold text-slate-200">6 / <span className="text-slate-500">12</span></span>
                            </div>
                            <div className="flex justify-between items-center p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
                                <span className="text-sm font-bold text-amber-500 tracking-wide">Sick Leave (SL)</span>
                                <span className="font-bold text-slate-200">4 / <span className="text-slate-500">10</span></span>
                            </div>
                            <div className="flex justify-between items-center p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
                                <span className="text-sm font-bold text-emerald-400 tracking-wide">Earned Leave (EL)</span>
                                <span className="font-bold text-slate-200">12 / <span className="text-slate-500">18</span></span>
                            </div>
                            <button className="bg-indigo-600 hover:bg-indigo-500 text-white w-full mt-6 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 flex justify-center items-center gap-2 group">
                                Apply for Leave <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>

                    <div className="glass-card p-6 bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/20 shadow-lg relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-xl -mr-10 -mt-10 group-hover:bg-amber-500/20 transition-colors duration-500"></div>
                        <h4 className="font-bold text-amber-500 mb-4 font-outfit text-lg relative z-10">Upcoming Holidays</h4>
                        <div className="space-y-4 relative z-10">
                            <div className="flex gap-4 items-center">
                                <div className="font-bold text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 text-sm w-16 text-center">Mar 25</div>
                                <div className="text-slate-300 font-medium">Holi<span className="hidden sm:inline text-slate-500 font-normal ml-1">(Festival of Colors)</span></div>
                            </div>
                            <div className="flex gap-4 items-center">
                                <div className="font-bold text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 text-sm w-16 text-center">Apr 10</div>
                                <div className="text-slate-300 font-medium">Eid-ul-Fitr</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
