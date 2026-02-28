import { useState } from 'react';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    FileText,
    Trash2,
    Edit
} from 'lucide-react';
import { format } from 'date-fns';

const Employees = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const employees = [
        { id: 'EMP001', name: 'Arjun Mehta', role: 'Senior Developer', dept: 'Engineering', type: 'Full-time', joined: new Date('2023-05-15'), status: 'Active', email: 'arjun@example.com' },
        { id: 'EMP002', name: 'Priya Sharma', role: 'HR Specialist', dept: 'Human Resources', type: 'Full-time', joined: new Date('2024-01-10'), status: 'Active', email: 'priya@example.com' },
        { id: 'EMP003', name: 'Rahul Verma', role: 'UI Designer', dept: 'Design', type: 'Contract', joined: new Date('2023-11-20'), status: 'Active', email: 'rahul@example.com' },
        { id: 'EMP004', name: 'Sneha Gupta', role: 'Finance Analyst', dept: 'Finance', type: 'Full-time', joined: new Date('2023-08-05'), status: 'Active', email: 'sneha@example.com' },
        { id: 'EMP005', name: 'Vikram Singh', role: 'Backend Dev', dept: 'Engineering', type: 'Full-time', joined: new Date('2024-02-01'), status: 'Onboarding', email: 'vikram@example.com' },
    ];

    const filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-100 mb-2 font-outfit">Employee Directory</h2>
                    <p className="text-slate-400">Manage your workforce, roles, and statutory documents.</p>
                </div>
                <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2">
                    <Plus size={18} /> Add New Employee
                </button>
            </div>

            <div className="glass-card p-6 bg-slate-900/50 border border-slate-800/80 shadow-xl backdrop-blur-xl">
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8 border-b border-slate-800 pb-6">
                    <div className="relative w-full md:w-[400px]">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name, ID, or department..."
                            className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-2.5 pl-11 pr-4 outline-none text-slate-200 placeholder-slate-500 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all font-inter"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                        <button className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl transition-colors border border-slate-700/50 flex-1 md:flex-none">
                            <Filter size={18} /> Filter
                        </button>
                        <button className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl transition-colors border border-slate-700/50 flex-1 md:flex-none">
                            <FileText size={18} /> Export JSON
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-800/80 bg-slate-900/30">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-800/50 text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-800/80">
                                <th className="px-6 py-4">Employee</th>
                                <th className="px-6 py-4">ID & Dept</th>
                                <th className="px-6 py-4">Join Date</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50">
                            {filteredEmployees.map((emp) => (
                                <tr key={emp.id} className="hover:bg-slate-800/40 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="min-w-10 h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-900 to-indigo-800/50 text-indigo-400 font-bold flex items-center justify-center border border-indigo-500/20 group-hover:from-indigo-800 group-hover:text-indigo-300 transition-all">
                                                {emp.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-200">{emp.name}</p>
                                                <p className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">{emp.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-medium text-slate-300 mb-0.5">{emp.id}</p>
                                        <p className="text-xs text-slate-500">{emp.dept} • <span className="text-slate-400">{emp.role}</span></p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-slate-400 font-medium">
                                            {format(emp.joined, 'MMM dd, yyyy')}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs font-medium text-slate-400 bg-slate-800/80 border border-slate-700/50 px-2.5 py-1 rounded-md">
                                            {emp.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${emp.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'}`}>
                                            {emp.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                                            <button className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition-colors" title="Edit Employee">
                                                <Edit size={18} />
                                            </button>
                                            <button className="p-2 text-slate-500 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors" title="Delete Employee">
                                                <Trash2 size={18} />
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
        </div>
    );
};

export default Employees;
