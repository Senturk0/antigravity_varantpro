import { useState } from 'react';
import { InputForm } from './components/InputForm';
import { ResultTable } from './components/ResultTable';
import { searchWarrants } from './services/geminiService';
import type { SearchParams, Warrant } from './types';

function App() {
  const [warrants, setWarrants] = useState<Warrant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (params: SearchParams) => {
    setLoading(true);
    setError(null);
    setWarrants([]);

    try {
      const results = await searchWarrants(params);
      setWarrants(results);
      if (results.length === 0) {
        setError('Kriterlere uygun varant bulunamadı.');
      }
    } catch (err) {
      setError('Arama sırasında bir hata oluştu. Lütfen tekrar deneyin.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-blue-500/30">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-4">
            VarantPro v3
          </h1>
          <p className="text-slate-400 text-lg">
            AI Destekli Varant Analiz ve Takip Sistemi
          </p>
        </header>

        <main className="space-y-8">
          <InputForm onSearch={handleSearch} loading={loading} />

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-lg text-center animate-fade-in">
              {error}
            </div>
          )}

          <ResultTable warrants={warrants} />
        </main>

        <footer className="mt-20 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} VarantPro. Powered by Google Gemini.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
