import { type Product, type InsertProduct, type CartItem, type InsertCartItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Products
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  // Cart Items
  getCartItems(): Promise<CartItem[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(): Promise<void>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;

  constructor() {
    this.products = new Map();
    this.cartItems = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const initialProducts: InsertProduct[] = [
      {
        name: 'Kopi Arabika Wonosalam',
        price: 45000,
        description: 'Kopi Arabika premium dari perkebunan Wonosalam dengan cita rasa yang halus, aroma bunga yang khas, dan tingkat keasaman yang seimbang. Cocok untuk pecinta kopi dengan karakter mild dan fruity.',
        imageUrl: '/api/images/arabika.png',
        category: 'Premium',
        weight: '250g',
        roastLevel: 'Medium',
        origin: 'Wonosalam, Jombang',
      },
      {
        name: 'Kopi Robusta Wonosalam',
        price: 55000,
        description: 'Kopi Robusta pilihan dengan body yang kuat, rasa yang bold, dan kandungan kafein tinggi. Sempurna untuk Anda yang menyukai kopi dengan karakter kuat dan creamy.',
        imageUrl: '/api/images/robusta.png',
        category: 'Premium',
        weight: '250g',
        roastLevel: 'Dark',
        origin: 'Wonosalam, Jombang',
      },
      {
        name: 'Kopi Excelsa',
        price: 70000,
        description: 'Kopi Excelsa yang langka dengan profil rasa unik, kombinasi antara fruity dan dark. Memiliki aroma yang kompleks dan after taste yang panjang. Pilihan untuk penikmat kopi sejati.',
        imageUrl: '/api/images/excelsa.png',
        category: 'Special',
        weight: '250g',
        roastLevel: 'Medium Dark',
        origin: 'Wonosalam, Jombang',
      },
      {
        name: 'Kopi Lanang (Peaberry)',
        price: 50000,
        description: 'Kopi Lanang atau Peaberry yang istimewa, biji kopi tunggal dengan konsentrasi rasa yang lebih intense. Produksi terbatas dengan kualitas premium dan rasa yang lebih complex.',
        imageUrl: '/api/images/peaberry.png',
        category: 'Special',
        weight: '250g',
        roastLevel: 'Medium',
        origin: 'Wonosalam, Jombang',
      },
      {
        name: 'Kopi Tubruk',
        price: 45000,
        description: 'Kopi Tubruk tradisional Indonesia yang sudah digiling halus, siap seduh. Praktis dan menghasilkan kopi dengan rasa autentik khas Indonesia. Cocok untuk penyajian tradisional.',
        imageUrl: '/api/images/tubruk.png',
        category: 'Traditional',
        weight: '250g',
        roastLevel: 'Medium Dark',
        origin: 'Wonosalam, Jombang',
      },
      {
        name: 'Kopi Kemasan Petani Wonosalam',
        price: 20000,
        description: 'Kopi langsung dari petani Wonosalam dengan kemasan sederhana. Harga terjangkau dengan kualitas terjamin. Dukung petani lokal dengan membeli kopi asli Wonosalam.',
        imageUrl: '/api/images/petani.png',
        category: 'Budget',
        weight: '200g',
        roastLevel: 'Medium',
        origin: 'Wonosalam, Jombang',
      },
    ];

    initialProducts.forEach(product => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updated: Product = { ...product, ...updates };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  async getCartItems(): Promise<CartItem[]> {
    return Array.from(this.cartItems.values());
  }

  async addToCart(insertItem: InsertCartItem): Promise<CartItem> {
    const id = randomUUID();
    const item: CartItem = { 
      id, 
      productId: insertItem.productId, 
      quantity: insertItem.quantity ?? 1 
    };
    this.cartItems.set(id, item);
    return item;
  }

  async updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      const updated = { ...item, quantity };
      this.cartItems.set(id, updated);
      return updated;
    }
    return undefined;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(): Promise<void> {
    this.cartItems.clear();
  }
}

export const storage = new MemStorage();
