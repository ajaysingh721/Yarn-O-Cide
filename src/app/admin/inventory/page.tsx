import Image from 'next/image';
import { products } from '@/data';
import { Package, Search, Filter, Edit, Trash2 } from 'lucide-react';

export default function InventoryPage() {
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
        
        <button className="btn-primary">
          + Add New Product
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 bg-obsidian-light p-4 rounded-xl border border-border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
          <input
            type="text"
            placeholder="Search products..."
            className="input-field pl-10 w-full"
          />
        </div>
        <div className="flex gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Filter size={18} />
            Filter
          </button>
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
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-surface/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 rounded-md overflow-hidden bg-obsidian">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="font-medium text-white">{product.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 capitalize">{product.category.replace('-', ' ')}</td>
                  <td className="px-6 py-4 text-white font-medium">₹{product.price}</td>
                  <td className="px-6 py-4">
                    <span className={`font-bold ${product.stockCount < 5 ? 'text-warning' : 'text-success'}`}>
                      {product.stockCount} in stock
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      product.inStock ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
                    }`}>
                      {product.inStock ? 'Active' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button className="text-text-muted hover:text-neon-pink transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="text-text-muted hover:text-error transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
