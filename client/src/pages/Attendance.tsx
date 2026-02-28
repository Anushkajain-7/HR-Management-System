import {
    Calendar as CalendarIcon,
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    Filter
} from 'lucide-react';

const Attendance = () => {

    const attendanceData = [
        { date: 'Feb 19, 2026', checkIn: '09:12 AM', checkOut: '06:30 PM', workHours: '9h 18m', status: 'Present' },
        { date: 'Feb 18, 2026', checkIn: '08:55 AM', checkOut: '06:15 PM', workHours: '9h 20m', status: 'Present' },
        { date: 'Feb 17, 2026', checkIn: '09:45 AM', checkOut: '06:00 PM', workHours: '8h 15m', status: 'Late' },
        { date: 'Feb 16, 2026', checkIn: '-', checkOut: '-', workHours: '-', status: 'On Leave' },
        { date: 'Feb 13, 2026', checkIn: '09:05 AM', checkOut: '06:10 PM', workHours: '9h 05m', status: 'Present' },
    ];

    const leaveRequests = [
        { employee: 'Sneha Gupta', type: 'Sick Leave', duration: '2 days', dates: 'Feb 24 - Feb 25', reason: 'Viral Fever', status: 'Pending' },
        { employee: 'Rahul Verma', type: 'Casual Leave', duration: '1 day', dates: 'Feb 27', reason: 'Personal work', status: 'Approved' },
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-100 mb-2 font-outfit">Attendance & Time</h2>
                    <p className="text-slate-400">Monitor daily attendance, shifts, and leave approvals.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl transition-colors border border-slate-700/50 flex-1 md:flex-none">
                        <Filter size={18} /> Shift Settings
                    </button>
                    <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20 flex flex-1 items-center justify-center md:flex-none">
                        Manual Punch In
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Quick Stats */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="glass-card p-6 bg-gradient-to-br from-indigo-600 to-indigo-800 text-white border-none shadow-xl shadow-indigo-500/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-white/20 transition-colors duration-500"></div>
                        <h3 className="font-bold mb-6 font-outfit text-lg relative z-10">Today's Snapshot</h3>
                        <div className="space-y-6 relative z-10">
                            <div className="flex justify-between items-end">
                                <span className="text-indigo-200 text-sm font-medium tracking-wide">On Time</span>
                                <span className="text-3xl font-bold tracking-tight">84%</span>
                            </div>
                            <div className="w-full bg-indigo-950/50 h-2 rounded-full overflow-hidden border border-indigo-400/20">
                                <div className="bg-gradient-to-r from-emerald-400 to-emerald-300 h-full rounded-full" style={{ width: '84%' }}></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-indigo-500/30">
                                <div>
                                    <p className="text-indigo-200 text-[10px] font-bold uppercase tracking-widest mb-1">Present</p>
                                    <p className="text-2xl font-bold text-white tracking-tight">1,024</p>
                                </div>
                                <div>
                                    <p className="text-indigo-200 text-[10px] font-bold uppercase tracking-widest mb-1">Absent</p>
                                    <p className="text-2xl font-bold text-white tracking-tight">42</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 bg-slate-900/50 border border-slate-800/80 shadow-lg backdrop-blur-xl">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-slate-100 font-outfit text-lg">Upcoming Leaves</h3>
                        </div>
                        <div className="space-y-4">
                            {leaveRequests.map((req, i) => (
                                <div key={i} className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 hover:bg-slate-800/80 hover:border-indigo-500/30 transition-all group">
                                    <div className="flex justify-between items-start mb-2">
                                        <p className="font-bold text-slate-200 text-sm">{req.employee}</p>
                                        <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${req.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'}`}>
                                            {req.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-400 mb-2 font-medium">{req.type} • <span className="text-slate-500">{req.duration}</span></p>
                                    <p className="text-xs font-bold text-indigo-400 bg-indigo-500/10 inline-block px-2 py-1 rounded-md border border-indigo-500/10">{req.dates}</p>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold transition-all border border-slate-700/50 text-sm">
                            Manage All Requests
                        </button>
                    </div>
                </div>

                {/* Detailed Logs */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="glass-card overflow-hidden bg-slate-900/50 border border-slate-800/80 shadow-xl backdrop-blur-xl">
                        <div className="bg-slate-900/80 px-8 py-6 border-b border-slate-800 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                                <h3 className="text-lg font-bold text-slate-100 font-outfit">Attendance Logs</h3>
                                <div className="flex items-center gap-2 bg-slate-950/50 border border-slate-800 rounded-lg px-3 py-1.5 shadow-inner">
                                    <button className="text-slate-500 hover:text-indigo-400 transition-colors"><ChevronLeft size={16} /></button>
                                    <span className="text-xs font-bold text-slate-300 min-w-28 text-center uppercase tracking-wider">February 2026</span>
                                    <button className="text-slate-500 hover:text-indigo-400 transition-colors"><ChevronRight size={16} /></button>
                                </div>
                            </div>
                            <button className="text-indigo-400 text-sm font-semibold hover:text-indigo-300 hover:underline transition-all flex items-center gap-2 w-fit">
                                <CalendarIcon size={16} /> View Calendar
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-slate-800/30 text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-800/80">
                                    <tr>
                                        <th className="px-8 py-5">Date</th>
                                        <th className="px-8 py-5">Check In</th>
                                        <th className="px-8 py-5">Check Out</th>
                                        <th className="px-8 py-5">Work Hours</th>
                                        <th className="px-8 py-5">Status</th>
                                        <th className="px-8 py-5 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800/50">
                                    {attendanceData.map((log, i) => (
                                        <tr key={i} className="hover:bg-slate-800/40 transition-colors group">
                                            <td className="px-8 py-4.5 font-medium text-slate-200">{log.date}</td>
                                            <td className="px-8 py-4.5 text-sm font-medium text-slate-400">{log.checkIn}</td>
                                            <td className="px-8 py-4.5 text-sm font-medium text-slate-400">{log.checkOut}</td>
                                            <td className="px-8 py-4.5 text-sm font-bold text-slate-300">{log.workHours}</td>
                                            <td className="px-8 py-4.5">
                                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${log.status === 'Present' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                                    log.status === 'Late' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                                        'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                                                    }`}>
                                                    {log.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-4.5 text-right">
                                                <button className="text-slate-500 hover:text-indigo-400 p-2 rounded-lg hover:bg-slate-800 transition-colors translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">
                                                    <AlertCircle size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Attendance;
