import React from 'react';
import type { SearchParams } from '../types';

const XU030 = [
    'AKBNK', 'ALARK', 'ARCLK', 'ASELS', 'ASTOR', 'BIMAS', 'BRSAN', 'DOAS', 'EKGYO', 'ENKAI',
    'EREGL', 'FROTO', 'GARAN', 'GUBRF', 'HEKTS', 'ISCTR', 'KCHOL', 'KONTR', 'KOZAL', 'KRDMD',
    'ODAS', 'OYAKC', 'PETKM', 'PGSUS', 'SAHOL', 'SASA', 'SISE', 'TCELL', 'THYAO', 'TOASO',
    'TUPRS', 'YKBNK'
];

interface InputFormProps {
    onSearch: (params: SearchParams) => void;
    loading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSearch, loading }) => {
    const [stock, setStock] = React.useState(XU030[0]);
    const [direction, setDirection] = React.useState<'Alım' | 'Satım'>('Alım');
    const [date, setDate] = React.useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch({ stock, direction, date });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 space-y-4">
            <h2 className="text-xl font-bold text-slate-100 mb-4">Varant Arama</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                    <label className="text-sm text-slate-400">Hisse Senedi (XU030)</label>
                    <select
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    >
                        {XU030.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm text-slate-400">Yön</label>
                    <div className="flex space-x-2 bg-slate-900 p-1 rounded-lg border border-slate-700">
                        <button
                            type="button"
                            onClick={() => setDirection('Alım')}
                            className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-colors ${direction === 'Alım' ? 'bg-green-600 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            Alım
                        </button>
                        <button
                            type="button"
                            onClick={() => setDirection('Satım')}
                            className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-colors ${direction === 'Satım' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                            Satım
                        </button>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm text-slate-400">Vade Tarihi</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all [color-scheme:dark]"
                        required
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-lg font-bold text-white shadow-lg transition-all transform active:scale-95 ${loading
                    ? 'bg-slate-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-500/20'
                    }`}
            >
                {loading ? 'Aranıyor...' : 'Varantları Bul'}
            </button>
        </form>
    );
};
