import { useState, useEffect } from 'react';
import { Download, Calculator, CheckCircle2, AlertCircle } from 'lucide-react';
import { calculatePayroll, formatINR } from '../utils/payroll';
import type { SalaryComponents } from '../utils/payroll';

const Payroll = () => {
    const [grossInput, setGrossInput] = useState<number>(75000);
    const [payroll, setPayroll] = useState<SalaryComponents | null>(null);

    useEffect(() => {
        setPayroll(calculatePayroll(grossInput));
    }, [grossInput]);

    const components = [
        { label: 'Basic Salary (50% of Gross)', value: payroll?.basic, type: 'earning' },
        { label: 'HRA (40% of Basic)', value: payroll?.hra, type: 'earning' },
        { label: 'Special Allowance', value: payroll?.specialAllowance, type: 'earning' },
        { label: 'Employee PF (12% of Basic)', value: payroll?.employeePf, type: 'deduction' },
        { label: 'ESI (0.75% if Gross <= 21k)', value: payroll?.employeeEsi, type: 'deduction' },
        { label: 'Professional Tax (PT)', value: payroll?.professionalTax, type: 'deduction' },
        { label: 'TDS (Income Tax)', value: payroll?.tds, type: 'deduction' },
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-100 mb-2 font-outfit">Payroll Processing</h2>
                    <p className="text-slate-400">Generate India-compliant payslips with statutory deductions.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl transition-colors border border-slate-700/50 flex-1 md:flex-none">
                        <Download size={18} /> Export Reports
                    </button>
                    <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 flex-1 md:flex-none">
                        <CheckCircle2 size={18} /> Finalize Payroll
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Input & Summary Card */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="glass-card p-6 bg-slate-900/50 border border-slate-800/80 shadow-xl backdrop-blur-xl">
                        <h3 className="text-lg font-bold text-slate-100 mb-6 font-outfit">Select Employee / Set Gross</h3>
                        <div className="space-y-6">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Monthly Gross Salary (₹)</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium tracking-wide">₹</span>
                                    <input
                                        type="number"
                                        value={grossInput}
                                        onChange={(e) => setGrossInput(Number(e.target.value))}
                                        className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3 pl-10 pr-4 outline-none text-slate-200 placeholder-slate-500 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all font-inter font-medium"
                                    />
                                </div>
                            </div>

                            <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-indigo-900/10 border border-indigo-500/20">
                                <div className="flex items-center gap-2 text-indigo-400 mb-4">
                                    <Calculator size={18} />
                                    <span className="text-sm font-bold uppercase tracking-wider">Quick Summary</span>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-400">Gross</span>
                                        <span className="font-bold text-slate-200">{formatINR(grossInput)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-400">Total Deductions</span>
                                        <span className="text-rose-400 font-medium">-{formatINR(payroll?.totalDeductions || 0)}</span>
                                    </div>
                                    <div className="flex justify-between text-lg pt-3 border-t border-indigo-500/20 mt-2">
                                        <span className="text-indigo-200 font-bold">Take Home</span>
                                        <span className="font-bold text-indigo-400">{formatINR(payroll?.netSalary || 0)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 bg-slate-800/40 border-slate-700/50 shadow-lg relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-amber-500/10 transition-colors duration-500"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 text-amber-500 mb-3">
                                <AlertCircle size={20} />
                                <h4 className="font-bold tracking-wide">Compliance Note</h4>
                            </div>
                            <p className="text-sm text-slate-400 leading-relaxed font-medium">
                                PF is calculated at 12% of Basic. ESI is only applicable if Gross is below ₹21,000. Professional Tax is auto-calculated based on state slabs.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Detailed Breakdown */}
                <div className="lg:col-span-2">
                    <div className="glass-card overflow-hidden bg-slate-900/50 border border-slate-800/80 shadow-xl backdrop-blur-xl">
                        <div className="px-8 py-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/80">
                            <h3 className="text-lg font-bold text-slate-100 font-outfit">Earnings & Deductions</h3>
                            <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20 uppercase tracking-widest">FY 2026-27</span>
                        </div>
                        <div className="p-0 overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-800/30 text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-800/80">
                                        <th className="px-8 py-4">Component</th>
                                        <th className="px-8 py-4">Type</th>
                                        <th className="px-8 py-4 text-right">Amount (Monthly)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800/50">
                                    {components.map((comp, i) => (
                                        <tr key={i} className="hover:bg-slate-800/40 transition-colors group">
                                            <td className="px-8 py-4.5 font-medium text-slate-300 group-hover:text-slate-200 transition-colors">{comp.label}</td>
                                            <td className="px-8 py-4.5">
                                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border ${comp.type === 'earning' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                                                    {comp.type}
                                                </span>
                                            </td>
                                            <td className={`px-8 py-4.5 text-right font-bold ${comp.type === 'earning' ? 'text-slate-200' : 'text-rose-400'}`}>
                                                {comp.type === 'deduction' && '- '} {formatINR(comp.value || 0)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot className="bg-slate-900/80 border-t border-slate-800 font-bold">
                                    <tr>
                                        <td className="px-8 py-6 text-slate-300 uppercase tracking-widest text-sm" colSpan={2}>Net Monthly Disbursement</td>
                                        <td className="px-8 py-6 text-right text-2xl text-indigo-400 tracking-tight">{formatINR(payroll?.netSalary || 0)}</td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payroll;
