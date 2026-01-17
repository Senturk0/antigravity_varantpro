import React from 'react';
import type { Warrant } from '../types';

interface ResultTableProps {
    warrants: Warrant[];
}

export const ResultTable: React.FC<ResultTableProps> = ({ warrants }) => {
    if (warrants.length === 0) return null;

    return (
        <div className="overflow-x-auto bg-slate-800 rounded-xl shadow-lg border border-slate-700 mt-6">
            <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-900/50 text-slate-200 uppercase text-xs">
                    <tr>
                        <th className="px-6 py-4 font-semibold">Sembol</th>
                        <th className="px-6 py-4 font-semibold">Dayanak</th>
                        <th className="px-6 py-4 font-semibold">Tip</th>
                        <th className="px-6 py-4 font-semibold">Vade</th>
                        <th className="px-6 py-4 font-semibold">Kullanım Fiyatı</th>
                        <th className="px-6 py-4 font-semibold">Fiyat</th>
                        <th className="px-6 py-4 font-semibold">İhraççı</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                    {warrants.map((w, idx) => (
                        <tr key={idx} className="hover:bg-slate-700/30 transition-colors">
                            <td className="px-6 py-4 font-medium text-white">{w.symbol}</td>
                            <td className="px-6 py-4">{w.stock}</td>
                            <td className={`px-6 py-4 font-medium ${w.type === 'Alım' ? 'text-green-400' : 'text-red-400'}`}>
                                {w.type}
                            </td>
                            <td className="px-6 py-4">{w.expiry}</td>
                            <td className="px-6 py-4 font-mono text-slate-200">{w.strikePrice}</td>
                            <td className="px-6 py-4 font-bold text-white">{w.price}</td>
                            <td className="px-6 py-4 text-slate-400">{w.issuer}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
