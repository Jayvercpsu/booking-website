import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, Edit, Minus, Plus, X, Undo2, Save } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import ActionMenu from '../../components/admin/ActionMenu';
import { mockRentals, mockSales } from '../../utils/mockData';
import toast from 'react-hot-toast';

const statusBadge = (status) => {
  const map = {
    'in-stock': 'bg-emerald-500/10 text-emerald-400',
    'low-stock': 'bg-amber-500/10 text-amber',
    'out-of-stock': 'bg-rose-500/10 text-rose',
  };
  return map[status] || 'bg-gray-500/10 text-gray-400';
};

const autoStatus = (qty) => {
  if (qty <= 0) return 'out-of-stock';
  if (qty <= 10) return 'low-stock';
  return 'in-stock';
};

const initialInventory = [
  ...mockRentals.map((r) => ({ ...r, itemType: 'rental', quantity: r.status === 'rented' ? 0 : 1 })),
  ...mockSales.map((s) => ({ ...s, itemType: 'sale', quantity: s.stock })),
];

export default function Inventory() {
  const [items, setItems] = useState(initialInventory);
  const [editTarget, setEditTarget] = useState(null);

  const handleQuantity = (itemType, id, delta, absolute) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.itemType !== itemType || item.id !== id) return item;
        const current = item.quantity ?? 0;
        const newQty = absolute !== undefined ? Math.max(0, absolute) : Math.max(0, current + delta);
        const newStatus = autoStatus(newQty);
        if (item.status !== newStatus) {
          toast(`"${item.name}" is now ${newStatus.replace('-', ' ')}`, { icon: newStatus === 'in-stock' ? '🟢' : newStatus === 'low-stock' ? '🟡' : '🔴' });
        }
        return { ...item, quantity: newQty, status: newStatus };
      })
    );
  };

  const displayItems = items.map((item) => ({
    ...item,
    _key: `${item.itemType}-${item.id}`,
  }));

  const columns = [
    {
      accessor: 'image',
      header: 'Item',
      sortable: false,
      render: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.image} alt={row.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
          <span className="text-sm text-gray-300">{row.name}</span>
        </div>
      ),
    },
    {
      accessor: 'itemType',
      header: 'Type',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          row.itemType === 'rental' ? 'bg-cyan/10 text-cyan' : 'bg-amber/10 text-amber'
        }`}>
          {row.itemType}
        </span>
      ),
    },
    { accessor: 'category', header: 'Category' },
    {
      accessor: 'price',
      header: 'Price',
      render: (row) => {
        const price = row.price || row.pricePerDay || 0;
        return (
          <>
            ₱{price.toLocaleString()}
            {row.pricePerDay && <span className="text-gray-500 text-xs"> /day</span>}
          </>
        );
      },
    },
    {
      accessor: 'quantity',
      header: 'Quantity',
      sortable: false,
      render: (row) => (
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleQuantity(row.itemType, row.id, -1)}
            className="p-1.5 rounded-lg glass text-gray-400 hover:text-rose hover:border-rose/30 transition-all"
            aria-label="Decrease"
          >
            <Minus size={14} />
          </button>
          <input
            type="text"
            inputMode="numeric"
            value={row.quantity ?? 0}
            onChange={(e) => {
              const raw = e.target.value;
              if (raw === '') {
                handleQuantity(row.itemType, row.id, 0, 0);
              } else {
                const num = Number(raw);
                if (!isNaN(num)) handleQuantity(row.itemType, row.id, 0, num);
              }
            }}
            className="w-16 text-center px-2 py-1 rounded-lg bg-brand-dark2/50 border border-brand-border text-brand-white text-sm font-semibold focus:outline-none focus:border-cyan/50"
          />
          <button
            onClick={() => handleQuantity(row.itemType, row.id, 1)}
            className="p-1.5 rounded-lg glass text-gray-400 hover:text-cyan hover:border-cyan/30 transition-all"
            aria-label="Increase"
          >
            <Plus size={14} />
          </button>
        </div>
      ),
    },
    {
      accessor: 'status',
      header: 'Status',
      sortable: false,
      render: (row) => {
        const status = row.status || autoStatus(row.quantity ?? 0);
        return (
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadge(status)}`}>
            {status.replace('-', ' ')}
          </span>
        );
      },
    },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <ClipboardList size={28} className="text-cyan" />
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-white">Inventory</h1>
          <p className="text-gray-400 text-sm mt-1">Track stock levels for all rentals and products</p>
        </div>
      </div>

      <motion.div
        className="glass rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <DataTable
          columns={columns}
          data={displayItems}
          pageSize={10}
          searchPlaceholder="Search by name or category..."
          actions={(row) => (
            <ActionMenu
              items={[
                {
                  label: 'Edit Stock',
                  icon: Edit,
                  onClick: () => setEditTarget(row),
                },
              ]}
            />
          )}
        />
      </motion.div>

      <AnimatePresence>
        {editTarget && <EditStockModal item={editTarget} onClose={() => setEditTarget(null)} onSave={(updated) => {
          setItems((prev) =>
            prev.map((item) =>
              item.itemType === updated.itemType && item.id === updated.id ? { ...item, ...updated } : item
            )
          );
          setEditTarget(null);
        }} />}
      </AnimatePresence>
    </div>
  );
}

function EditStockModal({ item, onClose, onSave }) {
  const originalStock = item.quantity ?? 0;
  const [newStock, setNewStock] = useState(originalStock);

  const currentStatus = autoStatus(newStock);
  const diff = newStock - originalStock;

  const handleSave = () => {
    const updatedItem = {
      ...item,
      quantity: newStock,
      stock: newStock,
      status: currentStatus,
    };

    if (item.itemType === 'rental') {
      const rental = mockRentals.find((r) => r.id === item.id);
      if (rental) rental.status = currentStatus;
    }
    if (item.itemType === 'sale') {
      const sale = mockSales.find((s) => s.id === item.id);
      if (sale) {
        sale.stock = newStock;
        sale.status = currentStatus;
      }
    }

    onSave(updatedItem);
    toast.success(`Stock updated to ${newStock}`);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark/70 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="glass rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between p-6 pb-4 border-b border-brand-border/50">
          <div className="flex items-center gap-4">
            <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  item.itemType === 'rental' ? 'bg-cyan/10 text-cyan' : 'bg-amber/10 text-amber'
                }`}>
                  {item.itemType}
                </span>
                <span className="text-xs text-gray-500">{item.category}</span>
              </div>
              <h2 className="text-lg font-bold text-brand-white">{item.name}</h2>
              <p className="text-sm text-cyan font-semibold">
                ₱{(item.price || item.pricePerDay || 0).toLocaleString()}
                {item.pricePerDay && <span className="text-gray-500 text-xs font-normal"> /day</span>}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-500 hover:text-brand-white hover:bg-brand-dark2/50 transition-all"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-4 pb-4 border-b border-brand-border/50">
            <span className="text-sm text-gray-500">Original Stock: </span>
            <span className="text-lg font-bold text-gray-400">{originalStock}</span>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-400 mb-3">New Stock</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setNewStock(Math.max(0, newStock - 1))}
                className="p-2.5 rounded-xl glass text-gray-400 hover:text-rose hover:border-rose/30 transition-all"
                aria-label="Decrease stock"
              >
                <Minus size={18} />
              </button>
              <input
                type="text"
                inputMode="numeric"
                value={newStock}
                onChange={(e) => {
                  const raw = e.target.value;
                  if (raw === '') {
                    setNewStock(0);
                  } else {
                    const num = Number(raw);
                    if (!isNaN(num)) setNewStock(Math.max(0, num));
                  }
                }}
                className="w-24 text-center px-4 py-2.5 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-lg font-bold focus:outline-none focus:border-cyan/50 transition-colors"
              />
              <button
                onClick={() => setNewStock(newStock + 1)}
                className="p-2.5 rounded-xl glass text-gray-400 hover:text-cyan hover:border-cyan/30 transition-all"
                aria-label="Increase stock"
              >
                <Plus size={18} />
              </button>
              <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${statusBadge(currentStatus)}`}>
                {currentStatus === 'in-stock' ? 'In Stock' : currentStatus === 'low-stock' ? 'Low Stock' : 'Out of Stock'}
              </span>
            </div>
          </div>

          {diff !== 0 && (
            <div className="text-sm mb-4">
              <span className={diff > 0 ? 'text-emerald-400' : 'text-rose-400'}>
                Change: {diff > 0 ? '+' : ''}{diff} unit{diff === 1 || diff === -1 ? '' : 's'}
              </span>
            </div>
          )}

          <div className="flex items-center gap-4 pt-2">
            <button
              onClick={() => setNewStock(originalStock)}
              disabled={newStock === originalStock}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-gray-400 hover:text-brand-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <Undo2 size={16} />
              Undo
            </button>
            <button
              onClick={handleSave}
              disabled={newStock === originalStock}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan to-lime text-brand-dark font-bold text-sm hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
