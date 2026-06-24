import Database from 'better-sqlite3';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { products as initialProducts } from '@/data';
import type { Product, ProductCategory, ProductColor } from '@/types';

let db: Database.Database | null = null;

export function getDb() {
  if (db) return db;
  
  const dbPath = path.join(process.cwd(), 'data.db');
  db = new Database(dbPath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT NOT NULL,
      longDescription TEXT NOT NULL,
      price INTEGER NOT NULL,
      compareAtPrice INTEGER,
      images TEXT NOT NULL,
      category TEXT NOT NULL,
      tags TEXT NOT NULL,
      inStock INTEGER NOT NULL DEFAULT 1,
      stockCount INTEGER NOT NULL DEFAULT 0,
      sizes TEXT,
      colors TEXT,
      yarnType TEXT NOT NULL,
      careInstructions TEXT NOT NULL,
      stylingTips TEXT NOT NULL,
      weight TEXT,
      dimensions TEXT,
      rating REAL NOT NULL DEFAULT 0,
      reviewCount INTEGER NOT NULL DEFAULT 0,
      isFeatured INTEGER NOT NULL DEFAULT 0,
      isNew INTEGER NOT NULL DEFAULT 0,
      isLimitedEdition INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL
    )
  `);

  return db;
}

function parseProduct(row: any): Product {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    longDescription: row.longDescription,
    price: row.price,
    compareAtPrice: row.compareAtPrice,
    images: JSON.parse(row.images || '[]'),
    category: row.category as ProductCategory,
    tags: JSON.parse(row.tags || '[]'),
    inStock: !!row.inStock,
    stockCount: row.stockCount,
    sizes: row.sizes ? JSON.parse(row.sizes) : undefined,
    colors: row.colors ? JSON.parse(row.colors) : undefined,
    yarnType: row.yarnType,
    careInstructions: JSON.parse(row.careInstructions || '[]'),
    stylingTips: JSON.parse(row.stylingTips || '[]'),
    weight: row.weight,
    dimensions: row.dimensions,
    rating: row.rating,
    reviewCount: row.reviewCount,
    isFeatured: !!row.isFeatured,
    isNew: !!row.isNew,
    isLimitedEdition: !!row.isLimitedEdition,
    createdAt: row.createdAt,
  };
}

export function getAllProducts(): Product[] {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM products ORDER BY createdAt DESC').all();
  return rows.map(parseProduct);
}

export function getProductBySlug(slug: string): Product | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM products WHERE slug = ?').get(slug);
  return row ? parseProduct(row) : null;
}

export function getProductById(id: string): Product | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
  return row ? parseProduct(row) : null;
}

export function createProduct(data: Partial<Product>): Product {
  const db = getDb();
  const id = data.id || uuidv4();
  let slug = data.slug;
  if (!slug && data.name) {
    slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    slug += '-' + Math.floor(Math.random() * 1000);
  }

  const stmt = db.prepare(`
    INSERT INTO products (
      id, name, slug, description, longDescription, price, compareAtPrice, 
      images, category, tags, inStock, stockCount, sizes, colors, yarnType, 
      careInstructions, stylingTips, weight, dimensions, rating, reviewCount, 
      isFeatured, isNew, isLimitedEdition, createdAt
    ) VALUES (
      @id, @name, @slug, @description, @longDescription, @price, @compareAtPrice,
      @images, @category, @tags, @inStock, @stockCount, @sizes, @colors, @yarnType,
      @careInstructions, @stylingTips, @weight, @dimensions, @rating, @reviewCount,
      @isFeatured, @isNew, @isLimitedEdition, @createdAt
    )
  `);

  const now = new Date().toISOString();

  stmt.run({
    id,
    name: data.name || 'Unnamed Product',
    slug: slug || id,
    description: data.description || '',
    longDescription: data.longDescription || '',
    price: data.price || 0,
    compareAtPrice: data.compareAtPrice || null,
    images: JSON.stringify(data.images || []),
    category: data.category || 'flowers',
    tags: JSON.stringify(data.tags || []),
    inStock: data.inStock ? 1 : 0,
    stockCount: data.stockCount || 0,
    sizes: data.sizes ? JSON.stringify(data.sizes) : null,
    colors: data.colors ? JSON.stringify(data.colors) : null,
    yarnType: data.yarnType || '',
    careInstructions: JSON.stringify(data.careInstructions || []),
    stylingTips: JSON.stringify(data.stylingTips || []),
    weight: data.weight || '',
    dimensions: data.dimensions || null,
    rating: data.rating || 0,
    reviewCount: data.reviewCount || 0,
    isFeatured: data.isFeatured ? 1 : 0,
    isNew: data.isNew ? 1 : 0,
    isLimitedEdition: data.isLimitedEdition ? 1 : 0,
    createdAt: data.createdAt || now,
  });

  return getProductById(id)!;
}

export function updateProduct(id: string, data: Partial<Product>): Product | null {
  const db = getDb();
  const existing = getProductById(id);
  if (!existing) return null;

  const merged = { ...existing, ...data };

  const stmt = db.prepare(`
    UPDATE products SET
      name = @name, slug = @slug, description = @description, longDescription = @longDescription,
      price = @price, compareAtPrice = @compareAtPrice, images = @images, category = @category,
      tags = @tags, inStock = @inStock, stockCount = @stockCount, sizes = @sizes, colors = @colors,
      yarnType = @yarnType, careInstructions = @careInstructions, stylingTips = @stylingTips,
      weight = @weight, dimensions = @dimensions, rating = @rating, reviewCount = @reviewCount,
      isFeatured = @isFeatured, isNew = @isNew, isLimitedEdition = @isLimitedEdition
    WHERE id = @id
  `);

  stmt.run({
    id,
    name: merged.name,
    slug: merged.slug,
    description: merged.description,
    longDescription: merged.longDescription,
    price: merged.price,
    compareAtPrice: merged.compareAtPrice,
    images: JSON.stringify(merged.images),
    category: merged.category,
    tags: JSON.stringify(merged.tags),
    inStock: merged.inStock ? 1 : 0,
    stockCount: merged.stockCount,
    sizes: merged.sizes ? JSON.stringify(merged.sizes) : null,
    colors: merged.colors ? JSON.stringify(merged.colors) : null,
    yarnType: merged.yarnType,
    careInstructions: JSON.stringify(merged.careInstructions),
    stylingTips: JSON.stringify(merged.stylingTips),
    weight: merged.weight,
    dimensions: merged.dimensions,
    rating: merged.rating,
    reviewCount: merged.reviewCount,
    isFeatured: merged.isFeatured ? 1 : 0,
    isNew: merged.isNew ? 1 : 0,
    isLimitedEdition: merged.isLimitedEdition ? 1 : 0,
  });

  return getProductById(id);
}

export function deleteProduct(id: string): boolean {
  const db = getDb();
  const result = db.prepare('DELETE FROM products WHERE id = ?').run(id);
  return result.changes > 0;
}

export function searchProducts(query?: string, category?: string, sort?: string, featured?: string): { products: Product[], total: number } {
  const db = getDb();
  
  let sql = 'SELECT * FROM products WHERE 1=1';
  const params: any[] = [];

  if (category && category !== 'all') {
    sql += ' AND category = ?';
    params.push(category);
  }

  if (query) {
    sql += ' AND (name LIKE ? OR description LIKE ? OR tags LIKE ?)';
    const likeQuery = `%\${query}%`;
    params.push(likeQuery, likeQuery, likeQuery);
  }

  if (featured === 'true') {
    sql += ' AND isFeatured = 1';
  }

  const rows = db.prepare(sql).all(params);
  let products = rows.map(parseProduct);

  switch (sort) {
    case 'price-asc':
      products.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      products.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case 'rating':
      products.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // Default: featured first, then newest
      products.sort((a, b) => {
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }

  return { products, total: products.length };
}

export function seedDatabase() {
  const db = getDb();
  const count = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
  
  if (count.count === 0) {
    console.log('Seeding database with initial products...');
    const insert = db.prepare(`
      INSERT INTO products (
        id, name, slug, description, longDescription, price, compareAtPrice, 
        images, category, tags, inStock, stockCount, sizes, colors, yarnType, 
        careInstructions, stylingTips, weight, dimensions, rating, reviewCount, 
        isFeatured, isNew, isLimitedEdition, createdAt
      ) VALUES (
        @id, @name, @slug, @description, @longDescription, @price, @compareAtPrice,
        @images, @category, @tags, @inStock, @stockCount, @sizes, @colors, @yarnType,
        @careInstructions, @stylingTips, @weight, @dimensions, @rating, @reviewCount,
        @isFeatured, @isNew, @isLimitedEdition, @createdAt
      )
    `);

    const insertMany = db.transaction((prods) => {
      for (const p of prods) {
        insert.run({
          id: p.id,
          name: p.name,
          slug: p.slug,
          description: p.description,
          longDescription: p.longDescription,
          price: p.price,
          compareAtPrice: p.compareAtPrice || null,
          images: JSON.stringify(p.images || []),
          category: p.category,
          tags: JSON.stringify(p.tags || []),
          inStock: p.inStock ? 1 : 0,
          stockCount: p.stockCount || 0,
          sizes: p.sizes ? JSON.stringify(p.sizes) : null,
          colors: p.colors ? JSON.stringify(p.colors) : null,
          yarnType: p.yarnType,
          careInstructions: JSON.stringify(p.careInstructions || []),
          stylingTips: JSON.stringify(p.stylingTips || []),
          weight: p.weight || '',
          dimensions: p.dimensions || null,
          rating: p.rating || 0,
          reviewCount: p.reviewCount || 0,
          isFeatured: p.isFeatured ? 1 : 0,
          isNew: p.isNew ? 1 : 0,
          isLimitedEdition: p.isLimitedEdition ? 1 : 0,
          createdAt: p.createdAt || new Date().toISOString(),
        });
      }
    });

    insertMany(initialProducts);
    console.log(`Seeded ${initialProducts.length} products.`);
    return initialProducts.length;
  }
  return 0;
}
