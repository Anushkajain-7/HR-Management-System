import {
    Users,
    TrendingUp,
    Clock,
    UserCheck,
    Briefcase
} from 'lucide-react';
import { formatINR } from '../utils/payroll';

const StatCard = ({ icon, label, value, trend, trendUp, color }: any) => (
    <div className="glass-card p-6 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-500`}>
                {icon}
            </div>
            {trend && (
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${trendUp ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                    {trendUp ? '↑' : '↓'} {trend}
                </span>
            )}
        </div>
        <div>
            <p className="text-slate-500 text-sm font-medium mb-1">{label}</p>
            <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        </div>
    </div>
);

const Dashboard = () => {
    // Mock data for initial view
    const stats = [
        { label: 'Total Employees', value: '1,284', icon: <Users size={20} />, trend: '12%', trendUp: true, color: 'indigo' },
        { label: 'Attendance Total', value: '94.2%', icon: <UserCheck size={20} />, trend: '2.4%', trendUp: true, color: 'emerald' },
        { label: 'Pending Leaves', value: '28', icon: <Clock size={20} />, trend: '5%', trendUp: false, color: 'amber' },
        { label: 'Open Positions', value: '12', icon: <Briefcase size={20} />, trend: '2', trendUp: true, color: 'rose' },
    ];

    const recentEmployees = [
        { name: 'Arjun Mehta', role: 'Senior Developer', dept: 'Engineering', status: 'Active', joined: '2 days ago' },
        { name: 'Priya Sharma', role: 'HR Specialist', dept: 'Human Resources', status: 'Onboarding', joined: '5 days ago' },
        { name: 'Rahul Verma', role: 'UI Designer', dept: 'Design', status: 'Active', joined: '1 week ago' },
        { name: 'Sneha Gupta', role: 'Finance Analyst', dept: 'Finance', status: 'Active', joined: '2 weeks ago' },
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-100 mb-2 font-outfit">Welcome back, Satoshi</h2>
                    <p className="text-slate-400">Here's your workforce overview for <span className="text-indigo-400 font-medium tracking-wide">February 2026</span>.</p>
                </div>
                <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20">
                    Download Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <StatCard key={i} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 glass-card p-8 bg-slate-900/50 border border-slate-800/80 shadow-xl backdrop-blur-xl">
                    <div className="flex justify-between items-center mb-8 border-b border-slate-800 pb-4">
                        <h3 className="text-xl font-bold text-slate-100 font-outfit">Recent Hires</h3>
                        <button className="text-indigo-400 text-sm font-semibold hover:text-indigo-300 hover:underline transition-all">View All</button>
                    </div>
                    <div className="space-y-4">
                        {recentEmployees.map((emp, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/40 hover:bg-slate-800/80 transition-all border border-transparent hover:border-slate-700/50 group">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center font-bold text-slate-400 border border-slate-700/50 group-hover:text-indigo-400 group-hover:border-indigo-500/20 transition-colors">
                                        {emp.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-200">{emp.name}</p>
                                        <p className="text-sm text-slate-500">{emp.role} • <span className="text-slate-400">{emp.dept}</span></p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${emp.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'}`}>
                                        {emp.status}
                                    </span>
                                    <p className="text-xs text-slate-500 mt-2">{emp.joined}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Payroll Summary */}
                <div className="glass-card p-8 bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-900 border border-indigo-500/20 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-indigo-500/20 transition-colors duration-500"></div>
                    <div className="relative z-10">
                        <h3 className="text-xl font-bold text-white mb-2 font-outfit">Payroll Preview</h3>
                        <p className="text-indigo-200 text-sm mb-8 font-medium">Estimated for February 2026</p>

                        <div className="space-y-6">
                            <div className="flex justify-between items-end border-b border-indigo-500/20 pb-6">
                                <div>
                                    <p className="text-slate-400 text-xs mb-1 uppercase tracking-wider font-semibold">Total Gross Payout</p>
                                    <p className="text-3xl font-bold text-white tracking-tight">{formatINR(4500000)}</p>
                                </div>
                                <div className="bg-emerald-500/20 p-2 rounded-lg border border-emerald-500/30">
                                    <TrendingUp className="text-emerald-400" size={24} />
                                </div>
                            </div>

                            <div className="space-y-4 pt-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-400">Total Statutory (PF/ESI/PT)</span>
                                    <span className="font-medium text-slate-200">{formatINR(540000)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-400">Total TDS</span>
                                    <span className="font-medium text-slate-200">{formatINR(320000)}</span>
                                </div>
                                <div className="flex justify-between text-base py-4 border-y border-indigo-500/20 my-4 bg-indigo-500/5 px-4 rounded-xl">
                                    <span className="text-indigo-100 font-bold">Net Disbursements</span>
                                    <span className="text-indigo-400 font-bold">{formatINR(3640000)}</span>
                                </div>
                            </div>

                            <button className="w-full mt-4 py-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold transition-all shadow-lg shadow-indigo-500/25 active:scale-95">
                                Process Payroll
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
