'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { X, Plus, Trash2, Upload, Loader2 } from 'lucide-react';
import type { Product, ProductCategory, ProductColor } from '@/types';

interface ProductFormModalProps {
  product?: Product;
  onClose: () => void;
  onSave: () => void;
}

const CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: 'bouquet', label: 'Bouquet' },
  { value: 'flowers', label: 'Flowers' },
  { value: 'keychains', label: 'Keychains' },
  { value: 'corporate-gifting', label: 'Corporate Gifting' },
  { value: 'mini-purses', label: 'Mini Purses' },
  { value: 'amigurumi-toys', label: 'Amigurumi Toys' },
  { value: 'premium-jewelry', label: 'Premium Jewelry' },
];

export default function ProductFormModal({ product, onClose, onSave }: ProductFormModalProps) {
  const isEdit = !!product;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Form State
  const [name, setName] = useState(product?.name || '');
  const [slug, setSlug] = useState(product?.slug || '');
  const [description, setDescription] = useState(product?.description || '');
  const [longDescription, setLongDescription] = useState(product?.longDescription || '');
  const [price, setPrice] = useState(product?.price || 0);
  const [compareAtPrice, setCompareAtPrice] = useState(product?.compareAtPrice || '');
  const [category, setCategory] = useState<ProductCategory>(product?.category || 'flowers');
  const [yarnType, setYarnType] = useState(product?.yarnType || '');
  
  const [stockCount, setStockCount] = useState(product?.stockCount || 0);
  const [inStock, setInStock] = useState(product ? product.inStock : true);
  
  const [images, setImages] = useState<string[]>(product?.images || []);
  const [tags, setTags] = useState<string>(product?.tags?.join(', ') || '');
  const [sizes, setSizes] = useState<string>(product?.sizes?.join(', ') || '');
  const [weight, setWeight] = useState(product?.weight || '');
  const [dimensions, setDimensions] = useState(product?.dimensions || '');
  
  const [colors, setColors] = useState<ProductColor[]>(product?.colors || []);
  const [careInstructions, setCareInstructions] = useState<string[]>(product?.careInstructions || ['']);
  const [stylingTips, setStylingTips] = useState<string[]>(product?.stylingTips || ['']);
  
  const [isFeatured, setIsFeatured] = useState(product?.isFeatured || false);
  const [isNew, setIsNew] = useState(product?.isNew || false);
  const [isLimitedEdition, setIsLimitedEdition] = useState(product?.isLimitedEdition || false);
  const [rating, setRating] = useState(product?.rating || 0);
  const [reviewCount, setReviewCount] = useState(product?.reviewCount || 0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-generate slug
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    if (!isEdit) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
    }
  };

  // Image Upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        setImages([...images, data.url]);
      } else {
        setError(data.error || 'Upload failed');
      }
    } catch (err: any) {
      setError('Upload failed');
    } finally {
      setLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!name || !price || !category || !description || !yarnType) {
      setError('Please fill in all required fields (Name, Price, Category, Description, Yarn Type)');
      return;
    }

    setLoading(true);
    try {
      const payload: Partial<Product> = {
        name,
        slug,
        description,
        longDescription,
        price: Number(price),
        compareAtPrice: compareAtPrice ? Number(compareAtPrice) : undefined,
        category,
        yarnType,
        stockCount: Number(stockCount),
        inStock,
        images: images.filter(Boolean),
        tags: tags.split(',').map(t => t.trim()).filter(Boolean),
        sizes: sizes.split(',').map(s => s.trim()).filter(Boolean),
        weight,
        dimensions,
        colors: colors.filter(c => c.name && c.hex),
        careInstructions: careInstructions.filter(Boolean),
        stylingTips: stylingTips.filter(Boolean),
        isFeatured,
        isNew,
        isLimitedEdition,
        rating: Number(rating),
        reviewCount: Number(reviewCount),
      };

      const url = isEdit ? `/api/products/\${product.id}` : '/api/products';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Operation failed');
      }

      onSave();
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in p-4 sm:p-6 overflow-hidden">
      <div className="flex flex-col w-full max-w-4xl bg-obsidian border border-border rounded-xl shadow-2xl max-h-[95vh] overflow-hidden animate-scale-in">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border bg-surface shrink-0">
          <h2 className="text-xl font-heading font-bold text-white">
            {isEdit ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button onClick={onClose} className="text-text-muted hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-8">
          {error && (
            <div className="p-4 rounded-lg bg-error/10 border border-error/30 text-error text-sm">
              {error}
            </div>
          )}

          <form id="product-form" onSubmit={handleSubmit} className="space-y-8">
            
            {/* Basic Info */}
            <section className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-secondary border-b border-border pb-2">Basic Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-text-muted mb-1">Product Name *</label>
                  <input type="text" value={name} onChange={handleNameChange} className="input-field w-full" required />
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1">Slug</label>
                  <input type="text" value={slug} onChange={e => setSlug(e.target.value)} className="input-field w-full" />
                  <p className="text-[10px] text-text-muted mt-1">Auto-generated from name if left empty.</p>
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1">Category *</label>
                  <select value={category} onChange={e => setCategory(e.target.value as ProductCategory)} className="input-field w-full">
                    {CATEGORIES.map(c => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1">Yarn Type *</label>
                  <input type="text" value={yarnType} onChange={e => setYarnType(e.target.value)} className="input-field w-full" required placeholder="e.g. Organic Cotton" />
                </div>
              </div>
            </section>

            {/* Description */}
            <section className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-secondary border-b border-border pb-2">Description</h3>
              <div>
                <label className="block text-sm text-text-muted mb-1">Short Description *</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} className="input-field w-full resize-none" rows={2} required />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-1">Long Description</label>
                <textarea value={longDescription} onChange={e => setLongDescription(e.target.value)} className="input-field w-full resize-none" rows={4} />
              </div>
            </section>

            {/* Pricing & Stock */}
            <section className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-secondary border-b border-border pb-2">Pricing & Stock</h3>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm text-text-muted mb-1">Price (₹) *</label>
                  <input type="number" value={price} onChange={e => setPrice(Number(e.target.value))} className="input-field w-full" min="0" required />
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1">Compare At (₹)</label>
                  <input type="number" value={compareAtPrice} onChange={e => setCompareAtPrice(e.target.value)} className="input-field w-full" min="0" />
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1">Stock Count</label>
                  <input type="number" value={stockCount} onChange={e => setStockCount(Number(e.target.value))} className="input-field w-full" min="0" />
                </div>
                <div className="flex flex-col justify-end pb-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative">
                      <input type="checkbox" checked={inStock} onChange={e => setInStock(e.target.checked)} className="sr-only peer" />
                      <div className="w-10 h-6 bg-surface rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-neon-pink"></div>
                    </div>
                    <span className="text-sm text-text-muted group-hover:text-white transition-colors">In Stock</span>
                  </label>
                </div>
              </div>
            </section>

            {/* Images */}
            <section className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-secondary border-b border-border pb-2">Images</h3>
              
              <div className="space-y-3">
                {images.map((img, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-10 w-10 relative rounded-md overflow-hidden bg-surface border border-border shrink-0">
                      {img && <Image src={img} alt="preview" fill className="object-cover" />}
                    </div>
                    <input type="text" value={img} onChange={e => {
                      const newImgs = [...images];
                      newImgs[i] = e.target.value;
                      setImages(newImgs);
                    }} className="input-field flex-1" placeholder="Image URL" />
                    <button type="button" onClick={() => setImages(images.filter((_, idx) => idx !== i))} className="p-2 text-text-muted hover:text-error transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setImages([...images, ''])} className="btn-secondary text-sm py-1.5 px-3 flex items-center gap-2">
                  <Plus size={16} /> Add Image URL
                </button>
                <div className="h-4 w-[1px] bg-border" />
                <button type="button" onClick={() => fileInputRef.current?.click()} className="btn-secondary text-sm py-1.5 px-3 flex items-center gap-2 relative">
                  <Upload size={16} /> Upload File
                </button>
                <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
              </div>
            </section>

            {/* Tags & Sizes */}
            <section className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-secondary border-b border-border pb-2">Attributes</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-text-muted mb-1">Tags (comma separated)</label>
                  <input type="text" value={tags} onChange={e => setTags(e.target.value)} className="input-field w-full" placeholder="e.g. handmade, bestseller" />
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1">Sizes (comma separated)</label>
                  <input type="text" value={sizes} onChange={e => setSizes(e.target.value)} className="input-field w-full" placeholder="e.g. S, M, L or One Size" />
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1">Weight</label>
                  <input type="text" value={weight} onChange={e => setWeight(e.target.value)} className="input-field w-full" placeholder="e.g. 250g" />
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1">Dimensions</label>
                  <input type="text" value={dimensions} onChange={e => setDimensions(e.target.value)} className="input-field w-full" placeholder="e.g. 20cm x 15cm" />
                </div>
              </div>
            </section>

            {/* Colors */}
            <section className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-secondary border-b border-border pb-2">Colors</h3>
              <div className="space-y-3">
                {colors.map((c, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <input type="text" value={c.name} onChange={e => {
                      const newColors = [...colors];
                      newColors[i].name = e.target.value;
                      setColors(newColors);
                    }} className="input-field flex-1" placeholder="Color Name (e.g. Neon Pink)" />
                    <input type="color" value={c.hex || '#000000'} onChange={e => {
                      const newColors = [...colors];
                      newColors[i].hex = e.target.value;
                      setColors(newColors);
                    }} className="h-10 w-16 p-1 bg-surface border border-border rounded-lg cursor-pointer" />
                    <button type="button" onClick={() => setColors(colors.filter((_, idx) => idx !== i))} className="p-2 text-text-muted hover:text-error transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => setColors([...colors, { name: '', hex: '#000000' }])} className="btn-secondary text-sm py-1.5 px-3 flex items-center gap-2">
                <Plus size={16} /> Add Color
              </button>
            </section>

            {/* Care & Styling */}
            <section className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-secondary border-b border-border pb-2">Care & Styling</h3>
              
              <div className="space-y-2">
                <label className="block text-sm text-text-muted">Care Instructions</label>
                {careInstructions.map((care, i) => (
                  <div key={i} className="flex gap-2">
                    <input type="text" value={care} onChange={e => {
                      const newCare = [...careInstructions];
                      newCare[i] = e.target.value;
                      setCareInstructions(newCare);
                    }} className="input-field flex-1" />
                    <button type="button" onClick={() => setCareInstructions(careInstructions.filter((_, idx) => idx !== i))} className="p-2 text-text-muted hover:text-error transition-colors">
                      <X size={18} />
                    </button>
                  </div>
                ))}
                <button type="button" onClick={() => setCareInstructions([...careInstructions, ''])} className="text-xs text-neon-pink hover:text-white transition-colors">+ Add Instruction</button>
              </div>

              <div className="space-y-2 mt-4">
                <label className="block text-sm text-text-muted">Styling Tips</label>
                {stylingTips.map((tip, i) => (
                  <div key={i} className="flex gap-2">
                    <input type="text" value={tip} onChange={e => {
                      const newTips = [...stylingTips];
                      newTips[i] = e.target.value;
                      setStylingTips(newTips);
                    }} className="input-field flex-1" />
                    <button type="button" onClick={() => setStylingTips(stylingTips.filter((_, idx) => idx !== i))} className="p-2 text-text-muted hover:text-error transition-colors">
                      <X size={18} />
                    </button>
                  </div>
                ))}
                <button type="button" onClick={() => setStylingTips([...stylingTips, ''])} className="text-xs text-neon-pink hover:text-white transition-colors">+ Add Tip</button>
              </div>
            </section>

            {/* Flags */}
            <section className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-text-secondary border-b border-border pb-2">Flags & Ratings</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input type="checkbox" checked={isFeatured} onChange={e => setIsFeatured(e.target.checked)} className="sr-only peer" />
                    <div className="w-10 h-6 bg-surface rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-neon-pink"></div>
                  </div>
                  <span className="text-sm text-text-muted group-hover:text-white">Featured</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input type="checkbox" checked={isNew} onChange={e => setIsNew(e.target.checked)} className="sr-only peer" />
                    <div className="w-10 h-6 bg-surface rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-neon-pink"></div>
                  </div>
                  <span className="text-sm text-text-muted group-hover:text-white">New</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input type="checkbox" checked={isLimitedEdition} onChange={e => setIsLimitedEdition(e.target.checked)} className="sr-only peer" />
                    <div className="w-10 h-6 bg-surface rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-neon-pink"></div>
                  </div>
                  <span className="text-sm text-text-muted group-hover:text-white">Limited Edition</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-sm text-text-muted mb-1">Initial Rating (0-5)</label>
                  <input type="number" step="0.1" min="0" max="5" value={rating} onChange={e => setRating(Number(e.target.value))} className="input-field w-full" />
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1">Review Count</label>
                  <input type="number" min="0" value={reviewCount} onChange={e => setReviewCount(Number(e.target.value))} className="input-field w-full" />
                </div>
              </div>
            </section>

          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-5 border-t border-border bg-surface shrink-0">
          <button onClick={onClose} disabled={loading} className="btn-ghost px-5 py-2">
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={loading} className="btn-primary px-6 py-2 flex items-center gap-2">
            {loading ? <><Loader2 size={16} className="animate-spin" /> Saving...</> : 'Save Product'}
          </button>
        </div>

      </div>
    </div>
  );
}
