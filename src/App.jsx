import { useState, useRef } from 'react';
import Header from './components/Header';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import { generatePDF } from './utils/pdfExport';
import './App.css';

function App() {
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: 'INV-0001',
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    fromName: 'Acme Corp',
    fromEmail: 'billing@acmecorp.com',
    fromAddress: '123 Innovation Drive\nTech City, TC 90210',
    toName: 'Global Industries',
    toEmail: 'accounts@global.com',
    toAddress: '456 Enterprise Way\nCorporate District, CD 10101',
    items: [
      { id: '1', description: 'UI/UX Design', quantity: 1, rate: 3500 },
      { id: '2', description: 'Frontend Development', quantity: 1, rate: 6500 },
    ],
    taxRate: 5,
    discount: 0,
    notes: 'Thank you for your business. Payment is due within 14 days.',
  });

  const previewRef = useRef(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!previewRef.current) return;
    setIsExporting(true);
    try {
      await generatePDF(previewRef.current, invoiceData.invoiceNumber);
    } catch (error) {
      console.error('Failed to export PDF:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header onExport={handleExport} isExporting={isExporting} />
      
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* Left Side: Form (Scrollable) */}
        <section className="w-full lg:w-1/2 h-full lg:h-[calc(100vh-73px)] overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <div className="max-w-2xl mx-auto space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Create Invoice</h1>
              <p className="text-gray-500 mt-1">Fill out the details below to generate your premium invoice.</p>
            </div>
            
            <InvoiceForm data={invoiceData} onChange={setInvoiceData} />
          </div>
        </section>

        {/* Right Side: Live Preview (Fixed on Desktop, scrollable inside) */}
        <section className="w-full lg:w-1/2 bg-gray-100/50 lg:border-l border-gray-200/60 p-4 md:p-8 h-full lg:h-[calc(100vh-73px)] overflow-y-auto custom-scrollbar flex justify-center items-start">
          <div className="w-full max-w-[800px] mx-auto sticky top-0 transition-all duration-300">
            <div className="flex items-center justify-between mb-4 no-print">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Live Preview</h2>
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs text-emerald-600 font-medium">Updating Real-time</span>
              </div>
            </div>
            
            <div className="shadow-2xl rounded-sm overflow-hidden border border-gray-200 bg-white">
              {/* PDF Target Container */}
              <div ref={previewRef} className="origin-top relative">
                <InvoicePreview data={invoiceData} />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
