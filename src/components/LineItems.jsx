import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';

export default function LineItems({ items, onChange }) {
  const handleItemChange = (id, field, value) => {
    const newItems = items.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        // Auto-calculate amount if quantity or rate changes
        if (field === 'quantity' || field === 'rate') {
          const q = Number(updated.quantity) || 0;
          const r = Number(updated.rate) || 0;
          updated.amount = q * r;
        }
        return updated;
      }
      return item;
    });
    onChange('items', newItems);
  };

  const addItem = () => {
    const newItem = {
      id: Math.random().toString(36).substring(7),
      description: '',
      quantity: 1,
      rate: 0,
      amount: 0
    };
    onChange('items', [...items, newItem]);
  };

  const removeItem = (id) => {
    onChange('items', items.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-4 mt-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Line Items</h3>
      </div>
      
      <div className="space-y-3">
        {/* Table Header */}
        <div className="hidden md:grid grid-cols-12 gap-4 text-xs font-semibold text-gray-500 uppercase tracking-wider px-2">
          <div className="col-span-6">Description</div>
          <div className="col-span-2">Qty</div>
          <div className="col-span-3">Rate</div>
          <div className="col-span-1"></div>
        </div>

        <AnimatePresence initial={false}>
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              transition={{ duration: 0.3 }}
              className="group glass-panel p-3 md:p-2 relative grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center bg-white"
            >
              <div className="col-span-1 md:col-span-6">
                <input
                  type="text"
                  placeholder="Item description"
                  value={item.description}
                  onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                  className="w-full bg-transparent border-0 focus:ring-0 text-sm font-medium text-gray-800 placeholder-gray-400 p-2"
                />
              </div>
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center md:block">
                  <label className="text-xs text-gray-400 w-16 md:hidden">Qty</label>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                    className="w-full bg-transparent border-0 focus:ring-0 text-sm text-gray-700 p-2"
                  />
                </div>
              </div>
              <div className="col-span-1 md:col-span-3 relative">
                 <div className="flex items-center md:block">
                  <label className="text-xs text-gray-400 w-16 md:hidden">Rate</label>
                  <div className="relative w-full">
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                    <input
                      type="number"
                      min="0"
                      value={item.rate}
                      onChange={(e) => handleItemChange(item.id, 'rate', e.target.value)}
                      className="w-full bg-transparent border-0 focus:ring-0 text-sm text-gray-700 pl-6 p-2"
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-1 flex justify-end md:justify-center">
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors md:opacity-0 md:group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={addItem}
        className="mt-4 flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 px-4 py-2 rounded-xl transition-colors"
      >
        <Plus className="w-4 h-4" />
        Add Item
      </button>
    </div>
  );
}
