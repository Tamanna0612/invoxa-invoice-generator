import { MapPin, Building2, User, FileText, Calendar, StickyNote } from 'lucide-react';
import LineItems from './LineItems';

export default function InvoiceForm({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange(prev => ({ ...prev, [field]: value }));
  };

  const InputGroup = ({ label, icon: Icon, children }) => (
    <div className="space-y-1.5">
      <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
        {Icon && <Icon className="w-4 h-4 text-gray-400" />}
        {label}
      </label>
      {children}
    </div>
  );

  return (
    <form className="space-y-8 pb-20">
      {/* Invoice Details section */}
      <div className="glass-panel p-6 space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <FileText className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900">Invoice Details</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <InputGroup label="Invoice Number">
            <input
              type="text"
              value={data.invoiceNumber}
              onChange={(e) => handleChange('invoiceNumber', e.target.value)}
              className="glass-input w-full font-medium"
            />
          </InputGroup>
          <InputGroup label="Issue Date" icon={Calendar}>
            <input
              type="date"
              value={data.date}
              onChange={(e) => handleChange('date', e.target.value)}
              className="glass-input w-full"
            />
          </InputGroup>
          <InputGroup label="Due Date" icon={Calendar}>
            <input
              type="date"
              value={data.dueDate}
              onChange={(e) => handleChange('dueDate', e.target.value)}
              className="glass-input w-full"
            />
          </InputGroup>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* From Section */}
        <div className="glass-panel p-6 space-y-5">
           <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">From (Your Details)</h2>
          </div>
          <InputGroup label="Business Name">
            <input
              type="text"
              value={data.fromName}
              onChange={(e) => handleChange('fromName', e.target.value)}
              className="glass-input w-full"
            />
          </InputGroup>
          <InputGroup label="Email Address">
            <input
              type="email"
              value={data.fromEmail}
              onChange={(e) => handleChange('fromEmail', e.target.value)}
              className="glass-input w-full"
            />
          </InputGroup>
          <InputGroup label="Address" icon={MapPin}>
            <textarea
              value={data.fromAddress}
              onChange={(e) => handleChange('fromAddress', e.target.value)}
              className="glass-input w-full resize-none h-24"
            />
          </InputGroup>
        </div>

        {/* To Section */}
        <div className="glass-panel p-6 space-y-5">
           <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">To (Client Details)</h2>
          </div>
          <InputGroup label="Client Name">
            <input
              type="text"
              value={data.toName}
              onChange={(e) => handleChange('toName', e.target.value)}
              className="glass-input w-full"
            />
          </InputGroup>
          <InputGroup label="Client Email">
            <input
              type="email"
              value={data.toEmail}
              onChange={(e) => handleChange('toEmail', e.target.value)}
              className="glass-input w-full"
            />
          </InputGroup>
          <InputGroup label="Client Address" icon={MapPin}>
            <textarea
              value={data.toAddress}
              onChange={(e) => handleChange('toAddress', e.target.value)}
              className="glass-input w-full resize-none h-24"
            />
          </InputGroup>
        </div>
      </div>

      <LineItems items={data.items} onChange={handleChange} />

      {/* Totals & Notes Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="glass-panel p-6 space-y-5">
           <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <StickyNote className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Notes & Terms</h2>
          </div>
          <textarea
            value={data.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            className="glass-input w-full resize-none h-32"
            placeholder="Thank you for your business..."
          />
        </div>

        <div className="glass-panel p-6 space-y-5">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Tax & Discounts</h2>
          <div className="grid grid-cols-2 gap-4">
             <InputGroup label="Tax Rate (%)">
              <input
                type="number"
                min="0"
                value={data.taxRate}
                onChange={(e) => handleChange('taxRate', e.target.value)}
                className="glass-input w-full"
              />
            </InputGroup>
             <InputGroup label="Discount ($)">
              <input
                type="number"
                min="0"
                value={data.discount}
                onChange={(e) => handleChange('discount', e.target.value)}
                className="glass-input w-full"
              />
            </InputGroup>
          </div>
        </div>
      </div>
    </form>
  );
}
