import Database from 'better-sqlite3';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { 
  products as initialProducts,
  sampleOrders as initialOrders,
  sampleCustomOrders as initialCustomOrders,
  sampleSubscribers as initialSubscribers
} from '@/data';
import type { 
  Product, ProductCategory, ProductColor, 
  Order, CustomOrder, NewsletterSubscriber 
} from '@/types';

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
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      items TEXT NOT NULL,
      totalAmount REAL NOT NULL,
      subtotal REAL NOT NULL,
      shipping REAL NOT NULL,
      discount REAL NOT NULL DEFAULT 0,
      status TEXT NOT NULL,
      paymentMethod TEXT NOT NULL,
      paymentStatus TEXT NOT NULL,
      shippingAddress TEXT NOT NULL,
      customerEmail TEXT NOT NULL,
      customerPhone TEXT NOT NULL,
      estimatedDelivery TEXT NOT NULL,
      trackingId TEXT,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS custom_orders (
      id TEXT PRIMARY KEY,
      customerName TEXT NOT NULL,
      customerEmail TEXT NOT NULL,
      customerPhone TEXT NOT NULL,
      yarnType TEXT NOT NULL,
      colors TEXT NOT NULL,
      itemType TEXT NOT NULL,
      measurements TEXT NOT NULL,
      referenceImages TEXT NOT NULL,
      additionalNotes TEXT,
      status TEXT NOT NULL,
      quotedPrice REAL,
      estimatedDays INTEGER,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS subscribers (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT,
      referralCode TEXT NOT NULL,
      referredBy TEXT,
      discountUsed INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL
    );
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
    const likeQuery = `%${query}%`;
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

export function seedDatabase(): number {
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

// ============================================================
// ORDERS
// ============================================================

function parseOrder(row: any): Order {
  return {
    id: row.id,
    items: JSON.parse(row.items || '[]'),
    totalAmount: row.totalAmount,
    subtotal: row.subtotal,
    shipping: row.shipping,
    discount: row.discount,
    status: row.status as Order['status'],
    paymentMethod: row.paymentMethod as Order['paymentMethod'],
    paymentStatus: row.paymentStatus as Order['paymentStatus'],
    shippingAddress: JSON.parse(row.shippingAddress || '{}'),
    customerEmail: row.customerEmail,
    customerPhone: row.customerPhone,
    estimatedDelivery: row.estimatedDelivery,
    trackingId: row.trackingId,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export function getAllOrders(): Order[] {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM orders ORDER BY createdAt DESC').all();
  return rows.map(parseOrder);
}

export function getOrderById(id: string): Order | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
  return row ? parseOrder(row) : null;
}

export function createOrder(data: Partial<Order>): Order {
  const db = getDb();
  const id = data.id || uuidv4();
  const now = new Date().toISOString();

  const stmt = db.prepare(`
    INSERT INTO orders (
      id, items, totalAmount, subtotal, shipping, discount, status, 
      paymentMethod, paymentStatus, shippingAddress, customerEmail, 
      customerPhone, estimatedDelivery, trackingId, createdAt, updatedAt
    ) VALUES (
      @id, @items, @totalAmount, @subtotal, @shipping, @discount, @status,
      @paymentMethod, @paymentStatus, @shippingAddress, @customerEmail,
      @customerPhone, @estimatedDelivery, @trackingId, @createdAt, @updatedAt
    )
  `);

  stmt.run({
    id,
    items: JSON.stringify(data.items || []),
    totalAmount: data.totalAmount || 0,
    subtotal: data.subtotal || 0,
    shipping: data.shipping || 0,
    discount: data.discount || 0,
    status: data.status || 'pending',
    paymentMethod: data.paymentMethod || 'upi',
    paymentStatus: data.paymentStatus || 'pending',
    shippingAddress: JSON.stringify(data.shippingAddress || {}),
    customerEmail: data.customerEmail || '',
    customerPhone: data.customerPhone || '',
    estimatedDelivery: data.estimatedDelivery || '',
    trackingId: data.trackingId || null,
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now,
  });

  return getOrderById(id)!;
}

export function updateOrder(id: string, data: Partial<Order>): Order | null {
  const db = getDb();
  const existing = getOrderById(id);
  if (!existing) return null;

  const merged = { ...existing, ...data };
  const now = new Date().toISOString();

  const stmt = db.prepare(`
    UPDATE orders SET
      status = @status, paymentStatus = @paymentStatus, trackingId = @trackingId, updatedAt = @updatedAt
    WHERE id = @id
  `);

  stmt.run({
    id,
    status: merged.status,
    paymentStatus: merged.paymentStatus,
    trackingId: merged.trackingId,
    updatedAt: now,
  });

  return getOrderById(id);
}

// ============================================================
// CUSTOM ORDERS
// ============================================================

function parseCustomOrder(row: any): CustomOrder {
  return {
    id: row.id,
    customerName: row.customerName,
    customerEmail: row.customerEmail,
    customerPhone: row.customerPhone,
    yarnType: row.yarnType as CustomOrder['yarnType'],
    colors: JSON.parse(row.colors || '[]'),
    itemType: row.itemType,
    measurements: JSON.parse(row.measurements || '{}'),
    referenceImages: JSON.parse(row.referenceImages || '[]'),
    additionalNotes: row.additionalNotes,
    status: row.status as CustomOrder['status'],
    quotedPrice: row.quotedPrice,
    estimatedDays: row.estimatedDays,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export function getAllCustomOrders(): CustomOrder[] {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM custom_orders ORDER BY createdAt DESC').all();
  return rows.map(parseCustomOrder);
}

export function getCustomOrderById(id: string): CustomOrder | null {
  const db = getDb();
  const row = db.prepare('SELECT * FROM custom_orders WHERE id = ?').get(id);
  return row ? parseCustomOrder(row) : null;
}

export function createCustomOrder(data: Partial<CustomOrder>): CustomOrder {
  const db = getDb();
  const id = data.id || uuidv4();
  const now = new Date().toISOString();

  const stmt = db.prepare(`
    INSERT INTO custom_orders (
      id, customerName, customerEmail, customerPhone, yarnType, colors,
      itemType, measurements, referenceImages, additionalNotes, status,
      quotedPrice, estimatedDays, createdAt, updatedAt
    ) VALUES (
      @id, @customerName, @customerEmail, @customerPhone, @yarnType, @colors,
      @itemType, @measurements, @referenceImages, @additionalNotes, @status,
      @quotedPrice, @estimatedDays, @createdAt, @updatedAt
    )
  `);

  stmt.run({
    id,
    customerName: data.customerName || '',
    customerEmail: data.customerEmail || '',
    customerPhone: data.customerPhone || '',
    yarnType: data.yarnType || 'organic-cotton',
    colors: JSON.stringify(data.colors || []),
    itemType: data.itemType || '',
    measurements: JSON.stringify(data.measurements || {}),
    referenceImages: JSON.stringify(data.referenceImages || []),
    additionalNotes: data.additionalNotes || '',
    status: data.status || 'submitted',
    quotedPrice: data.quotedPrice || null,
    estimatedDays: data.estimatedDays || null,
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now,
  });

  return getCustomOrderById(id)!;
}

export function updateCustomOrder(id: string, data: Partial<CustomOrder>): CustomOrder | null {
  const db = getDb();
  const existing = getCustomOrderById(id);
  if (!existing) return null;

  const merged = { ...existing, ...data };
  const now = new Date().toISOString();

  const stmt = db.prepare(`
    UPDATE custom_orders SET
      status = @status, quotedPrice = @quotedPrice, estimatedDays = @estimatedDays, updatedAt = @updatedAt
    WHERE id = @id
  `);

  stmt.run({
    id,
    status: merged.status,
    quotedPrice: merged.quotedPrice,
    estimatedDays: merged.estimatedDays,
    updatedAt: now,
  });

  return getCustomOrderById(id);
}

// ============================================================
// SUBSCRIBERS
// ============================================================

export function getAllSubscribers(): NewsletterSubscriber[] {
  const db = getDb();
  return db.prepare('SELECT * FROM subscribers ORDER BY createdAt DESC').all() as NewsletterSubscriber[];
}

export function createSubscriber(data: Partial<NewsletterSubscriber>): NewsletterSubscriber {
  const db = getDb();
  const id = data.id || uuidv4();
  const now = new Date().toISOString();

  const stmt = db.prepare(`
    INSERT INTO subscribers (
      id, email, name, referralCode, referredBy, discountUsed, createdAt
    ) VALUES (
      @id, @email, @name, @referralCode, @referredBy, @discountUsed, @createdAt
    )
  `);

  stmt.run({
    id,
    email: data.email || '',
    name: data.name || null,
    referralCode: data.referralCode || uuidv4().substring(0, 8).toUpperCase(),
    referredBy: data.referredBy || null,
    discountUsed: data.discountUsed ? 1 : 0,
    createdAt: data.createdAt || now,
  });

  return db.prepare('SELECT * FROM subscribers WHERE id = ?').get(id) as NewsletterSubscriber;
}

// ============================================================
// SEED EXTENSION
// ============================================================

export function seedExtraData(): number {
  const db = getDb();
  let seededCount = 0;

  // Orders
  const orderCount = db.prepare('SELECT COUNT(*) as count FROM orders').get() as { count: number };
  if (orderCount.count === 0 && initialOrders.length > 0) {
    const insertOrder = db.transaction((ords) => {
      for (const o of ords) {
        createOrder(o);
      }
    });
    insertOrder(initialOrders);
    console.log(`Seeded ${initialOrders.length} orders.`);
    seededCount += initialOrders.length;
  }

  // Custom Orders
  const customOrderCount = db.prepare('SELECT COUNT(*) as count FROM custom_orders').get() as { count: number };
  if (customOrderCount.count === 0 && initialCustomOrders.length > 0) {
    const insertCustom = db.transaction((cords) => {
      for (const c of cords) {
        createCustomOrder(c);
      }
    });
    insertCustom(initialCustomOrders);
    console.log(`Seeded ${initialCustomOrders.length} custom orders.`);
    seededCount += initialCustomOrders.length;
  }

  // Subscribers
  const subCount = db.prepare('SELECT COUNT(*) as count FROM subscribers').get() as { count: number };
  if (subCount.count === 0 && initialSubscribers.length > 0) {
    const insertSub = db.transaction((subs) => {
      for (const s of subs) {
        createSubscriber(s);
      }
    });
    insertSub(initialSubscribers);
    console.log(`Seeded ${initialSubscribers.length} subscribers.`);
    seededCount += initialSubscribers.length;
  }

  return seededCount;
}
