'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Package, Search, Edit, Trash2, Plus, Loader2 } from 'lucide-react';
import type { Product } from '@/types';
import Toast from '@/components/admin/Toast';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import ProductFormModal from '@/components/admin/ProductFormModal';

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Modals & UI States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  
  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error('Failed to fetch products', err);
      showToast('Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  };

  const ensureSeeded = async () => {
    try {
      const res = await fetch('/api/products/seed', { method: 'POST' });
      const data = await res.json();
      if (data.count > 0) {
        showToast(`Seeded \${data.count} products`, 'success');
        fetchProducts();
      }
    } catch (err) {
      console.error('Failed to seed DB', err);
    }
  };

  useEffect(() => {
    ensureSeeded().then(fetchProducts);
  }, []);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
  };

  const handleAddNew = () => {
    setEditingProduct(undefined);
    setIsFormOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleDelete = async () => {
    if (!deletingId) return;
    
    try {
      const res = await fetch(`/api/products/\${deletingId}`, {
        method: 'DELETE',
      });
      
      if (!res.ok) throw new Error('Delete failed');
      
      showToast('Product deleted successfully', 'success');
      fetchProducts();
    } catch (err) {
      showToast('Failed to delete product', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  const handleFormSave = () => {
    setIsFormOpen(false);
    showToast('Product saved successfully', 'success');
    fetchProducts();
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold text-white flex items-center gap-2">
            <Package className="text-neon-pink" />
            Product Inventory
          </h2>
          <p className="text-text-secondary text-sm mt-1">
            Manage your catalog, stock levels, and pricing.
          </p>
        </div>
        
        <button onClick={handleAddNew} className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          Add New Product
        </button>
      </div>

      {/* Search */}
      <div className="bg-obsidian-light p-4 rounded-xl border border-border">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10 w-full"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-obsidian-light rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-text-secondary">
            <thead className="bg-surface border-b border-border text-white font-heading">
              <tr>
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Price</th>
                <th className="px-6 py-4 font-semibold">Stock</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Flags</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <Loader2 className="animate-spin mx-auto text-neon-pink" size={32} />
                    <p className="mt-4 text-text-muted">Loading products...</p>
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-text-muted">
                    No products found.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-surface/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 rounded-md overflow-hidden bg-obsidian border border-border shrink-0">
                          {product.images?.[0] ? (
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-text-muted text-xs">No img</div>
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-white group-hover:text-neon-pink transition-colors line-clamp-1">{product.name}</div>
                          <div className="text-xs text-text-muted">{product.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 capitalize">{product.category.replace(/-/g, ' ')}</td>
                    <td className="px-6 py-4 text-white font-medium">₹{product.price}</td>
                    <td className="px-6 py-4">
                      <span className={`font-bold \${product.stockCount < 5 ? 'text-warning' : 'text-success'}`}>
                        {product.stockCount} in stock
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold \${
                        product.inStock ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
                      }`}>
                        {product.inStock ? 'Active' : 'Out of Stock'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {product.isFeatured && <span className="badge-pink text-[10px] px-1.5 py-0.5">F</span>}
                        {product.isNew && <span className="badge bg-info/20 text-info text-[10px] px-1.5 py-0.5">N</span>}
                        {product.isLimitedEdition && <span className="badge-gold text-[10px] px-1.5 py-0.5">LE</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button onClick={() => handleEdit(product)} className="p-2 text-text-muted hover:text-neon-pink transition-colors bg-surface rounded-lg hover:bg-surface-hover">
                          <Edit size={16} />
                        </button>
                        <button onClick={() => setDeletingId(product.id)} className="p-2 text-text-muted hover:text-error transition-colors bg-surface rounded-lg hover:bg-surface-hover">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isFormOpen && (
        <ProductFormModal
          product={editingProduct}
          onClose={() => setIsFormOpen(false)}
          onSave={handleFormSave}
        />
      )}

      {deletingId && (
        <ConfirmDialog
          title="Delete Product"
          message="Are you sure you want to delete this product? This action cannot be undone."
          confirmLabel="Delete"
          onConfirm={handleDelete}
          onCancel={() => setDeletingId(null)}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
