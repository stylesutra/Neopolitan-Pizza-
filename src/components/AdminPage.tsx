import { useState } from 'react';
import { Pencil, RotateCcw, Star, Store } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menuData';
import type {
  DietaryType,
  MenuCategory,
  OrderRecord,
  OrderStatus,
  Product,
  ReservationRecord,
  ReservationStatus,
  SiteConfig,
} from '../types';
import { OFFICIAL_PRODUCT_IMAGES } from '../utils/assets';

interface AdminPageProps {
  products: Product[];
  orders: OrderRecord[];
  reservations: ReservationRecord[];
  config: SiteConfig;
  onUpdateProduct: (updated: Product) => void;
  onUpdateOrderStatus: (orderNumber: string, status: OrderStatus) => void;
  onUpdateReservationStatus: (reservationId: string, status: ReservationStatus) => void;
  onUpdateConfig: (next: SiteConfig) => void;
  onViewInvoice: (order: OrderRecord) => void;
  onResetDefaults: () => void;
}

type AdminTab = 'products' | 'orders' | 'reservations' | 'settings';

export function AdminPage({
  products,
  orders,
  reservations,
  config,
  onUpdateProduct,
  onUpdateOrderStatus,
  onUpdateReservationStatus,
  onUpdateConfig,
  onViewInvoice,
  onResetDefaults,
}: AdminPageProps) {
  const [tab, setTab] = useState<AdminTab>('products');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | MenuCategory>('All');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [comboLinesText, setComboLinesText] = useState('');
  const [ingredientsText, setIngredientsText] = useState('');

  const filteredProducts = products.filter((p) => {
    if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  const openEditor = (p: Product) => {
    setEditingProduct({ ...p });
    setComboLinesText((p.comboContents || []).join('\n'));
    setIngredientsText((p.ingredients || []).join(', '));
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const parsedCombo = comboLinesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedIngredients = ingredientsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onUpdateProduct({
      ...editingProduct,
      name: editingProduct.name.trim() || editingProduct.id,
      price: Math.max(1, Number(editingProduct.price) || 1),
      description: editingProduct.description.trim(),
      image: editingProduct.image.trim() || OFFICIAL_PRODUCT_IMAGES[editingProduct.id] || '',
      comboContents: parsedCombo.length > 0 ? parsedCombo : undefined,
      ingredients:
        parsedCombo.length > 0
          ? parsedCombo
          : parsedIngredients.length > 0
          ? parsedIngredients
          : editingProduct.ingredients,
      jainAvailable:
        editingProduct.dietary === 'non-veg' ? false : editingProduct.jainAvailable,
    });
    setEditingProduct(null);
  };

  return (
    <div className="bg-[#FAF6EE] text-[#1C1B19] py-10 sm:py-14 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="bg-[#120E0C] text-[#FAF6EE] rounded-2xl border border-[#E0B45C]/25 shadow-lg p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Store className="w-6 h-6 text-[#E0B45C] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                Central Menu, Orders &amp; Reservations Manager
              </h1>
              <p className="text-xs sm:text-sm text-[#FAF6EE]/75 mt-1.5 max-w-3xl">
                Edit dish names, prices, descriptions, images, Veg/Non-Veg classifications,
                categories, availability, bestseller flags, and combo contents with instant updates.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#E0B45C] text-[#120E0C] text-xs font-semibold hover:bg-white transition-colors shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Menu Defaults</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-nowrap sm:flex-wrap gap-2 p-1.5 bg-white rounded-full border border-[#1C1B19]/12 w-full sm:w-fit overflow-x-auto no-scrollbar">
          {(
            [
              ['products', 'Menu Catalog'],
              ['orders', `Orders (${orders.length})`],
              ['reservations', `Table Reservations (${reservations.length})`],
              ['settings', 'Delivery, Tax & Store Settings'],
            ] as [AdminTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                tab === id
                  ? 'bg-[#B82925] text-white'
                  : 'text-[#1C1B19]/75 hover:text-[#1C1B19]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Products Management */}
        {tab === 'products' && (
          <div className="bg-white rounded-2xl border border-[#20201E]/10 p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-col sm:flex-row gap-3 flex-1">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by dish name or category..."
                  className="w-full sm:max-w-sm px-3.5 py-2 rounded-lg bg-[#F7F1E7]/65 border border-[#20201E]/15 text-sm"
                />
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as 'All' | MenuCategory)}
                  className="px-3.5 py-2 rounded-lg bg-[#F7F1E7]/65 border border-[#20201E]/15 text-xs font-semibold"
                >
                  <option value="All">All Categories</option>
                  {MENU_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              {(search.trim().length > 0 || categoryFilter !== 'All') && (
                <span className="text-xs font-medium text-[#20201E]/65 tabular-nums">
                  {filteredProducts.length} matching {filteredProducts.length === 1 ? 'dish' : 'dishes'}
                </span>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#20201E]/15 text-xs uppercase text-[#20201E]/60">
                    <th className="py-2.5 pr-3">Dish</th>
                    <th className="py-2.5 pr-3">Category</th>
                    <th className="py-2.5 pr-3">Dietary</th>
                    <th className="py-2.5 pr-3">Price</th>
                    <th className="py-2.5 pr-3">Bestseller</th>
                    <th className="py-2.5 pr-3">Availability</th>
                    <th className="py-2.5 text-right">Edit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#20201E]/10 tabular-nums">
                  {filteredProducts.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-10 h-10 rounded-lg object-cover shrink-0 bg-[#EAE2D3]"
                          />
                          <div>
                            <span className="font-medium text-[#20201E] block">{p.name}</span>
                            {p.comboContents && p.comboContents.length > 0 && (
                              <span className="text-[11px] text-[#59634A]">
                                {p.comboContents.length} combo items included
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-3 text-xs text-[#20201E]/75">{p.category}</td>
                      <td className="py-3 pr-3">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateProduct({
                              ...p,
                              dietary: p.dietary === 'veg' ? 'non-veg' : 'veg',
                              jainAvailable: p.dietary === 'veg' ? false : p.jainAvailable,
                            })
                          }
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            p.dietary === 'veg'
                              ? 'bg-[#59634A]/15 text-[#59634A]'
                              : 'bg-[#B83A2D]/15 text-[#B83A2D]'
                          }`}
                        >
                          {p.dietary === 'veg' ? 'Veg' : 'Non-Veg'}
                        </button>
                      </td>
                      <td className="py-3 pr-3 font-semibold">₹{p.price}</td>
                      <td className="py-3 pr-3">
                        <button
                          type="button"
                          onClick={() => onUpdateProduct({ ...p, bestseller: !p.bestseller })}
                          aria-label={`Toggle bestseller for ${p.name}`}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold ${
                            p.bestseller
                              ? 'bg-[#C5A36A]/25 text-[#20201E]'
                              : 'bg-[#20201E]/5 text-[#20201E]/50'
                          }`}
                        >
                          <Star
                            className={`w-3 h-3 ${
                              p.bestseller ? 'fill-[#C5A36A] text-[#C5A36A]' : ''
                            }`}
                            aria-hidden="true"
                          />
                          <span>{p.bestseller ? 'Yes' : 'No'}</span>
                        </button>
                      </td>
                      <td className="py-3 pr-3">
                        <button
                          type="button"
                          onClick={() => onUpdateProduct({ ...p, available: !p.available })}
                          className={`px-2.5 py-1 rounded text-xs font-semibold ${
                            p.available
                              ? 'bg-[#59634A]/15 text-[#59634A]'
                              : 'bg-[#B83A2D]/15 text-[#B83A2D]'
                          }`}
                        >
                          {p.available ? 'Available' : 'Unavailable'}
                        </button>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => openEditor(p)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#B83A2D] hover:underline"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Management */}
        {tab === 'orders' && (
          <div className="bg-white rounded-2xl border border-[#20201E]/10 p-5 sm:p-6">
            {orders.length === 0 ? (
              <p className="text-sm text-[#20201E]/70 py-8 text-center">
                No orders placed yet. Orders submitted at checkout will appear here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#20201E]/15 text-xs uppercase text-[#20201E]/60">
                      <th className="py-2.5 pr-3">Order #</th>
                      <th className="py-2.5 pr-3">Customer</th>
                      <th className="py-2.5 pr-3">Mode</th>
                      <th className="py-2.5 pr-3">Total</th>
                      <th className="py-2.5 pr-3">Status</th>
                      <th className="py-2.5 text-right">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#20201E]/10 tabular-nums">
                    {orders.map((order) => (
                      <tr key={order.orderNumber}>
                        <td className="py-3 pr-3 font-semibold">{order.orderNumber}</td>
                        <td className="py-3 pr-3">
                          <span className="block font-medium">{order.customer.name}</span>
                          <span className="text-xs text-[#20201E]/60">{order.customer.mobile}</span>
                        </td>
                        <td className="py-3 pr-3 text-xs uppercase">{order.customer.orderType}</td>
                        <td className="py-3 pr-3 font-bold text-[#B83A2D]">
                          ₹{order.billing.grandTotal}
                        </td>
                        <td className="py-3 pr-3">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              onUpdateOrderStatus(order.orderNumber, e.target.value as OrderStatus)
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-[#F7F1E7] border border-[#20201E]/15 text-xs font-semibold"
                          >
                            {(
                              [
                                'Received',
                                'Preparing',
                                'Baking',
                                'Ready / Out for Delivery',
                                'Completed',
                              ] as OrderStatus[]
                            ).map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => onViewInvoice(order)}
                            className="text-xs font-semibold text-[#20201E] underline hover:text-[#B83A2D]"
                          >
                            Open Bill
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Table Reservations Management */}
        {tab === 'reservations' && (
          <div className="bg-white rounded-2xl border border-[#20201E]/10 p-5 sm:p-6">
            {reservations.length === 0 ? (
              <p className="text-sm text-[#20201E]/70 py-8 text-center">
                No table reservations yet. Bookings submitted from the Reserve a Table page will
                appear here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#20201E]/15 text-xs uppercase text-[#20201E]/60">
                      <th className="py-2.5 pr-3">Booking ID</th>
                      <th className="py-2.5 pr-3">Guest</th>
                      <th className="py-2.5 pr-3">Date & Slot</th>
                      <th className="py-2.5 pr-3">Guests & Seating</th>
                      <th className="py-2.5 pr-3">Notes</th>
                      <th className="py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#20201E]/10 tabular-nums">
                    {reservations.map((res) => (
                      <tr key={res.reservationId}>
                        <td className="py-3 pr-3 font-mono text-xs font-bold text-[#B83A2D]">
                          {res.reservationId}
                        </td>
                        <td className="py-3 pr-3">
                          <span className="block font-medium text-[#20201E]">{res.guestName}</span>
                          <span className="text-xs text-[#20201E]/60">{res.guestPhone}</span>
                        </td>
                        <td className="py-3 pr-3 text-xs">
                          <span className="block font-semibold">{res.date}</span>
                          <span className="text-[#20201E]/70">{res.timeSlot}</span>
                        </td>
                        <td className="py-3 pr-3 text-xs">
                          <span className="block font-medium">
                            {res.partySize} Guests · {res.diningSession}
                          </span>
                          <span className="text-[#20201E]/65">{res.seatingArea}</span>
                        </td>
                        <td className="py-3 pr-3 text-xs text-[#20201E]/75 max-w-[180px] truncate">
                          {res.notes || 'Standard table setup'}
                        </td>
                        <td className="py-3">
                          <select
                            value={res.status}
                            onChange={(e) =>
                              onUpdateReservationStatus(
                                res.reservationId,
                                e.target.value as ReservationStatus
                              )
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-[#F7F1E7] border border-[#20201E]/15 text-xs font-semibold"
                          >
                            {(['Confirmed', 'Seated', 'Completed', 'Cancelled'] as ReservationStatus[]).map(
                              (s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              )
                            )}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Store & Billing Settings */}
        {tab === 'settings' && (
          <div className="bg-white rounded-2xl border border-[#20201E]/10 p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#20201E] mb-1">
                Standard Delivery Fee (₹ for orders ₹499 or below)
              </label>
              <input
                type="number"
                min={0}
                value={config.deliveryFee}
                onChange={(e) =>
                  onUpdateConfig({ ...config, deliveryFee: Math.max(0, Number(e.target.value) || 0) })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F1E7]/55 border border-[#20201E]/15 text-sm tabular-nums"
              />
              <p className="mt-1 text-[11px] text-[#20201E]/60">
                Automatically waived to ₹0 when order subtotal exceeds ₹499.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#20201E] mb-1">
                Tax / GST Percentage (%)
              </label>
              <input
                type="number"
                min={0}
                max={28}
                step={0.5}
                value={config.taxRate}
                onChange={(e) =>
                  onUpdateConfig({ ...config, taxRate: Math.max(0, Number(e.target.value) || 0) })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F1E7]/55 border border-[#20201E]/15 text-sm tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#20201E] mb-1">
                Weekend Campaign Note (Offers Page)
              </label>
              <input
                type="text"
                value={config.weekendCampaignNote}
                onChange={(e) => onUpdateConfig({ ...config, weekendCampaignNote: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F1E7]/55 border border-[#20201E]/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#20201E] mb-1">
                Festival & Student Campaign Note (Offers Page)
              </label>
              <input
                type="text"
                value={config.festivalCampaignNote}
                onChange={(e) =>
                  onUpdateConfig({ ...config, festivalCampaignNote: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F1E7]/55 border border-[#20201E]/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#20201E] mb-1">
                Contact Email
              </label>
              <input
                type="text"
                value={config.email}
                onChange={(e) => onUpdateConfig({ ...config, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#F7F1E7]/55 border border-[#20201E]/15 text-sm"
              />
            </div>

          </div>
        )}
      </div>

      {/* Comprehensive Product & Combo Editor Modal */}
      {editingProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Edit ${editingProduct.name}`}
        >
          <div
            className="fixed inset-0 bg-[#20201E]/65"
            onClick={() => setEditingProduct(null)}
          />
          <form
            onSubmit={handleSaveEdit}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#20201E]/10">
              <div>
                <span className="text-xs font-semibold text-[#B83A2D]">
                  {editingProduct.category}
                </span>
                <h2 className="font-serif text-xl font-bold text-[#20201E]">
                  Edit {editingProduct.name}
                </h2>
              </div>
              <img
                src={editingProduct.image}
                alt={editingProduct.name}
                className="w-12 h-12 rounded-lg object-cover bg-[#EAE2D3]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#20201E]/20 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Category *</label>
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value as MenuCategory,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#20201E]/20 text-sm"
                >
                  {MENU_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  {editingProduct.category === 'Student & Café Combos'
                    ? 'Combo Price (₹) *'
                    : 'Product Price (₹) *'}
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      price: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#20201E]/20 text-sm tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Veg / Non-Veg Classification
                </label>
                <select
                  value={editingProduct.dietary}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      dietary: e.target.value as DietaryType,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#20201E]/20 text-sm"
                >
                  <option value="veg">Vegetarian</option>
                  <option value="non-veg">Non-Vegetarian</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Product Description *</label>
              <textarea
                rows={3}
                required
                value={editingProduct.description}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, description: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg border border-[#20201E]/20 text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold">
                  Product Image Path or URL
                </label>
                {OFFICIAL_PRODUCT_IMAGES[editingProduct.id] && (
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProduct({
                        ...editingProduct,
                        image: OFFICIAL_PRODUCT_IMAGES[editingProduct.id],
                      })
                    }
                    className="text-[11px] font-semibold text-[#B83A2D] hover:underline"
                  >
                    Restore Default Photo
                  </button>
                )}
              </div>
              <input
                type="text"
                value={editingProduct.image}
                onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#20201E]/20 text-xs font-mono"
              />
            </div>

            {(editingProduct.category === 'Student & Café Combos' ||
              comboLinesText.trim().length > 0) && (
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Combo Contents (one included item per line)
                </label>
                <textarea
                  rows={4}
                  value={comboLinesText}
                  onChange={(e) => setComboLinesText(e.target.value)}
                  placeholder="1 Classic Margherita Pizza&#10;1 Classic Salted Fries&#10;1 Peach Iced Tea"
                  className="w-full px-3 py-2 rounded-lg border border-[#20201E]/20 text-sm"
                />
              </div>
            )}

            {editingProduct.category !== 'Student & Café Combos' && (
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Key Ingredients (comma-separated)
                </label>
                <input
                  type="text"
                  value={ingredientsText}
                  onChange={(e) => setIngredientsText(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#20201E]/20 text-sm"
                />
              </div>
            )}

            <div className="flex flex-wrap gap-5 pt-1">
              <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingProduct.available}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, available: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#59634A]"
                />
                <span>Available on Menu</span>
              </label>

              <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editingProduct.bestseller)}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, bestseller: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#C5A36A]"
                />
                <span>Featured Bestseller</span>
              </label>

              {editingProduct.dietary === 'veg' && (
                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProduct.jainAvailable}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, jainAvailable: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#59634A]"
                  />
                  <span>Jain Option Eligible</span>
                </label>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[#20201E]/10">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2 rounded-lg bg-[#F7F1E7] text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#B83A2D] text-white text-xs font-semibold hover:bg-[#9E2F23]"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
