import { Download, Layers, Loader2 } from 'lucide-react';

export default function Header({ onExport, isExporting }) {
  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-50 no-print">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 h-[73px] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/30">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight text-gray-900 leading-none">Invoxa</h1>
            <p className="text-[10px] uppercase font-semibold tracking-widest text-primary-600 mt-1">Premium Invoices</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onExport}
            disabled={isExporting}
            className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-2.5 rounded-full font-medium transition-all duration-300 shadow-lg shadow-gray-900/20 hover:shadow-gray-900/40 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isExporting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>{isExporting ? 'Generating PDF...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
