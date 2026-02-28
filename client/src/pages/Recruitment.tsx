import { useState } from 'react';
import {
    Plus,
    MapPin,
    Clock,
    Briefcase,
    ChevronRight,
    Calendar,
    CheckCircle2,
    XCircle,
    MoreVertical
} from 'lucide-react';

const Recruitment = () => {
    const [activeTab, setActiveTab] = useState('jobs');

    const jobs = [
        { id: 'JOB001', title: 'Senior Full Stack Developer', dept: 'Engineering', location: 'Bangalore / Remote', type: 'Full-time', status: 'Open', applicants: 24, posted: '3 days ago' },
        { id: 'JOB002', title: 'Product UI/UX Designer', dept: 'Design', location: 'Mumbai', type: 'Full-time', status: 'Open', applicants: 15, posted: '1 week ago' },
        { id: 'JOB003', title: 'HR Operations Manager', dept: 'Human Resources', location: 'Delhi', type: 'Full-time', status: 'Closed', applicants: 42, posted: '2 weeks ago' },
    ];

    const candidates = [
        { name: 'Kushal Parekh', job: 'Senior Full Stack Developer', status: 'Interview', email: 'kushal@example.com', match: '94%', applied: '1 day ago' },
        { name: 'Ananya Iyer', job: 'Senior Full Stack Developer', status: 'Shortlisted', email: 'ananya@example.com', match: '88%', applied: '2 days ago' },
        { name: 'Rohan Deshmukh', job: 'Product UI/UX Designer', status: 'Applied', email: 'rohan@example.com', match: '72%', applied: '5 hours ago' },
    ];



    <div className="space-y-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <h2 className="text-3xl font-bold text-slate-100 mb-2 font-outfit">Recruitment Hub</h2>
                <p className="text-slate-400">Post jobs, track candidates, and manage your hiring pipeline.</p>
            </div>
            <div className="flex gap-3">
                <button className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl transition-colors border border-slate-700/50 flex-1 md:flex-none">
                    <Calendar size={18} /> Schedule Interview
                </button>
                <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20 flex flex-1 items-center justify-center gap-2 md:flex-none">
                    <Plus size={18} /> Create Job Post
                </button>
            </div>
        </div>

        <div className="flex gap-8 border-b border-slate-800">
            <button
                onClick={() => setActiveTab('jobs')}
                className={`pb-4 px-2 font-bold text-sm transition-colors relative tracking-wide ${activeTab === 'jobs' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
            >
                Active Job Posts
                {activeTab === 'jobs' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 rounded-t-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>}
            </button>
            <button
                onClick={() => setActiveTab('candidates')}
                className={`pb-4 px-2 font-bold text-sm transition-colors relative tracking-wide ${activeTab === 'candidates' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
            >
                Candidate Pipeline
                {activeTab === 'candidates' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-500 rounded-t-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>}
            </button>
        </div>

        {activeTab === 'jobs' ? (
            <div className="grid grid-cols-1 gap-4">
                {jobs.map((job) => (
                    <div key={job.id} className="glass-card p-6 bg-slate-900/50 border border-slate-800/80 shadow-md backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-slate-800/80 hover:border-indigo-500/30 transition-all group gap-6">
                        <div className="flex items-center gap-6">
                            <div className="min-w-14 h-14 bg-gradient-to-br from-indigo-900/50 to-indigo-900/10 rounded-2xl flex items-center justify-center text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-transform duration-300">
                                <Briefcase size={28} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-200 mb-1.5 group-hover:text-indigo-400 transition-colors font-outfit">{job.title}</h3>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400 font-medium">
                                    <span className="flex items-center gap-1.5"><MapPin size={14} className="text-slate-500" /> {job.location}</span>
                                    <span className="flex items-center gap-1.5"><Clock size={14} className="text-slate-500" /> {job.type}</span>
                                    <span className="text-slate-500 font-bold">• <span className="text-slate-400 font-medium ml-1">{job.dept}</span></span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between w-full md:w-auto gap-8 sm:gap-12 pl-20 md:pl-0">
                            <div className="text-center md:text-right">
                                <p className="text-2xl font-bold text-slate-200">{job.applicants}</p>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Applicants</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`text-[10px] font-bold uppercase px-3 py-1.5 rounded-full border tracking-wide ${job.status === 'Open' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-slate-800 text-slate-400 border-slate-700/50'}`}>
                                    {job.status}
                                </span>
                                <button className="p-2 text-slate-500 hover:text-indigo-400 transition-colors bg-slate-950/50 hover:bg-slate-800 rounded-lg group border border-transparent hover:border-slate-700">
                                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <div className="glass-card overflow-hidden bg-slate-900/50 border border-slate-800/80 shadow-xl backdrop-blur-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-800/30 text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-800/80">
                                <th className="px-8 py-5">Candidate</th>
                                <th className="px-8 py-5">Applied For</th>
                                <th className="px-8 py-5">Match Score</th>
                                <th className="px-8 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50">
                            {candidates.map((can, i) => (
                                <tr key={i} className="hover:bg-slate-800/40 transition-colors group">
                                    <td className="px-8 py-4.5">
                                        <div className="flex items-center gap-4">
                                            <div className="min-w-10 h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-900 to-indigo-800/50 text-indigo-400 font-bold flex items-center justify-center border border-indigo-500/20 group-hover:from-indigo-800 transition-colors">
                                                {can.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-200">{can.name}</p>
                                                <p className="text-xs text-slate-500 font-medium">Applied {can.applied}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-4.5">
                                        <p className="text-sm font-medium text-slate-300">{can.job}</p>
                                    </td>
                                    <td className="px-8 py-4.5">
                                        <div className="flex items-center gap-3">
                                            <div className="flex-1 h-1.5 w-24 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
                                                <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full" style={{ width: can.match }}></div>
                                            </div>
                                            <span className="text-xs font-bold text-emerald-400 w-8">{can.match}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-4.5">
                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${can.status === 'Applied' ? 'bg-slate-800/80 text-slate-400 border-slate-700' :
                                            can.status === 'Shortlisted' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                                                can.status === 'Interview' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                                    can.status === 'Selected' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                                        'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                            }`}>
                                            {can.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-4.5 text-right">
                                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                                            <button className="p-2 text-slate-500 hover:text-emerald-400 hover:bg-slate-800 rounded-lg transition-colors" title="Approve">
                                                <CheckCircle2 size={18} />
                                            </button>
                                            <button className="p-2 text-slate-500 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors" title="Reject">
                                                <XCircle size={18} />
                                            </button>
                                            <button className="p-2 text-slate-500 hover:text-slate-300 hover:bg-slate-800 rounded-lg transition-colors ml-1">
                                                <MoreVertical size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}
    </div>
};

export default Recruitment;
