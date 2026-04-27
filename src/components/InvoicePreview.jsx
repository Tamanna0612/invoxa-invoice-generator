import React from 'react';

export default function InvoicePreview({ data }) {
  const {
    invoiceNumber,
    date,
    dueDate,
    fromName,
    fromEmail,
    fromAddress,
    toName,
    toEmail,
    toAddress,
    items,
    taxRate,
    discount,
    notes,
  } = data;

  const subtotal = items.reduce((acc, item) => acc + (Number(item.quantity) || 0) * (Number(item.rate) || 0), 0);
  const taxAmount = (subtotal * (parseFloat(taxRate) || 0)) / 100;
  const discountAmount = parseFloat(discount) || 0;
  const total = subtotal + taxAmount - discountAmount;

  return (
    <div className="w-[800px] min-h-[1131px] bg-white text-gray-900 mx-auto relative overflow-hidden">
      {/* Decorative Top Accent */}
      <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-primary-500 via-primary-400 to-primary-600" />
      
      <div className="p-14 space-y-12">
        {/* Header Section */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-5xl font-black tracking-tight text-gray-900 mb-2">INVOICE</h1>
            <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">No. {invoiceNumber}</p>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{fromName || 'Your Business Name'}</h2>
            <p className="text-gray-500 whitespace-pre-wrap text-sm leading-relaxed">{fromAddress}</p>
            <p className="text-gray-500 text-sm mt-1">{fromEmail}</p>
          </div>
        </div>

        {/* Client & Dates Section */}
        <div className="flex justify-between items-end border-y border-gray-100 py-8 bg-gray-50/50 -mx-14 px-14">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Billed To</p>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{toName || 'Client Name'}</h3>
            <p className="text-gray-500 whitespace-pre-wrap text-sm leading-relaxed">{toAddress}</p>
            <p className="text-gray-500 text-sm mt-1">{toEmail}</p>
          </div>
          <div className="text-right space-y-3">
            <div className="flex justify-end items-center gap-8">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Issue Date</span>
              <span className="text-sm font-semibold text-gray-900 w-24 text-right">{date}</span>
            </div>
            <div className="flex justify-end items-center gap-8">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Due Date</span>
              <span className="text-sm font-semibold text-gray-900 w-24 text-right">{dueDate}</span>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="min-h-[400px]">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-900 text-left">
                <th className="py-4 text-xs font-bold text-gray-900 uppercase tracking-widest w-7/12">Description</th>
                <th className="py-4 text-xs font-bold text-gray-900 uppercase tracking-widest text-right w-2/12">Qty</th>
                <th className="py-4 text-xs font-bold text-gray-900 uppercase tracking-widest text-right w-2/12">Rate</th>
                <th className="py-4 text-xs font-bold text-gray-900 uppercase tracking-widest text-right w-3/12">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map((item, index) => {
                const qty = Number(item.quantity) || 0;
                const rate = Number(item.rate) || 0;
                return (
                  <tr key={item.id || index}>
                    <td className="py-5 text-sm font-medium text-gray-800 pr-4">{item.description || 'Item description'}</td>
                    <td className="py-5 text-sm text-gray-600 text-right">{qty}</td>
                    <td className="py-5 text-sm text-gray-600 text-right">${rate.toFixed(2)}</td>
                    <td className="py-5 text-sm text-gray-900 font-bold text-right">${(qty * rate).toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary Section */}
        <div className="flex justify-end">
          <div className="w-1/2 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 font-medium">Subtotal</span>
              <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            {taxRate > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-medium">Tax ({taxRate}%)</span>
                <span className="font-semibold text-gray-900">${taxAmount.toFixed(2)}</span>
              </div>
            )}
            {discount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-medium">Discount</span>
                <span className="font-semibold text-red-500">-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between border-t-2 border-gray-900 pt-4 mt-2">
              <span className="text-lg font-black text-gray-900 uppercase tracking-wide">Total</span>
              <span className="text-2xl font-black text-primary-600">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Footer/Notes */}
        {notes && (
          <div className="pt-8 mt-auto">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Notes & Terms</p>
              <p className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">{notes}</p>
            </div>
          </div>
        )}
        
        {/* Footer Brand */}
        <div className="absolute bottom-12 left-14 right-14 border-t border-gray-100 pt-6 flex justify-between items-center text-xs text-gray-400 font-medium">
          <p>Generated by Invoxa</p>
          <p>{fromEmail}</p>
        </div>
      </div>
    </div>
  );
}
