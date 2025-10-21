// Reference: javascript_database blueprint - adapted for Doorwin schema
import {
  catalogProducts,
  orders,
  orderItems,
  attachments,
  appSettings,
  type CatalogProduct,
  type InsertCatalogProduct,
  type Order,
  type InsertOrder,
  type OrderItem,
  type InsertOrderItem,
  type Attachment,
  type InsertAttachment,
  type AppSetting,
  type InsertAppSetting,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql } from "drizzle-orm";

export interface IStorage {
  // Products
  getProducts(): Promise<CatalogProduct[]>;
  getProduct(id: string): Promise<CatalogProduct | undefined>;
  createProduct(product: InsertCatalogProduct): Promise<CatalogProduct>;
  updateProduct(id: string, product: Partial<InsertCatalogProduct>): Promise<CatalogProduct | undefined>;
  
  // Orders
  getOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrder(id: string, order: Partial<InsertOrder>): Promise<Order | undefined>;
  generateOrderNumber(): Promise<string>;
  
  // Order Items
  getOrderItems(orderId: string): Promise<OrderItem[]>;
  createOrderItem(item: InsertOrderItem): Promise<OrderItem>;
  updateOrderItem(id: string, item: Partial<InsertOrderItem>): Promise<OrderItem | undefined>;
  deleteOrderItem(id: string): Promise<void>;
  
  // Attachments
  getAttachments(orderId: string): Promise<Attachment[]>;
  createAttachment(attachment: InsertAttachment): Promise<Attachment>;
  deleteAttachment(id: string): Promise<void>;
  
  // Settings
  getSetting(key: string): Promise<AppSetting | undefined>;
  setSetting(key: string, value: string, description?: string): Promise<AppSetting>;
}

export class DatabaseStorage implements IStorage {
  // Products
  async getProducts(): Promise<CatalogProduct[]> {
    return await db.select().from(catalogProducts).where(eq(catalogProducts.isActive, true)).orderBy(catalogProducts.productFamily, catalogProducts.name);
  }

  async getProduct(id: string): Promise<CatalogProduct | undefined> {
    const [product] = await db.select().from(catalogProducts).where(eq(catalogProducts.id, id));
    return product || undefined;
  }

  async createProduct(product: InsertCatalogProduct): Promise<CatalogProduct> {
    const [created] = await db.insert(catalogProducts).values(product).returning();
    return created;
  }

  async updateProduct(id: string, product: Partial<InsertCatalogProduct>): Promise<CatalogProduct | undefined> {
    const [updated] = await db
      .update(catalogProducts)
      .set({ ...product, updatedAt: new Date() })
      .where(eq(catalogProducts.id, id))
      .returning();
    return updated || undefined;
  }

  // Orders
  async getOrders(): Promise<Order[]> {
    return await db.select().from(orders).orderBy(desc(orders.createdAt));
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order || undefined;
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const orderNumber = await this.generateOrderNumber();
    const [created] = await db.insert(orders).values({
      ...order,
      orderNumber,
    }).returning();
    return created;
  }

  async updateOrder(id: string, order: Partial<InsertOrder>): Promise<Order | undefined> {
    const [updated] = await db
      .update(orders)
      .set({ ...order, updatedAt: new Date() })
      .where(eq(orders.id, id))
      .returning();
    return updated || undefined;
  }

  async generateOrderNumber(): Promise<string> {
    const year = new Date().getFullYear();
    const [result] = await db
      .select({ count: sql<number>`count(*)` })
      .from(orders)
      .where(sql`EXTRACT(YEAR FROM ${orders.createdAt}) = ${year}`);
    
    const count = (result?.count || 0) + 1;
    return `ORD-${year}-${String(count).padStart(4, '0')}`;
  }

  // Order Items
  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    return await db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
  }

  async createOrderItem(item: InsertOrderItem): Promise<OrderItem> {
    // Auto-generate part code
    const partCode = this.generatePartCode(item);
    const [created] = await db.insert(orderItems).values({
      ...item,
      partCode,
    }).returning();
    return created;
  }

  async updateOrderItem(id: string, item: Partial<InsertOrderItem>): Promise<OrderItem | undefined> {
    const [updated] = await db
      .update(orderItems)
      .set({ ...item, updatedAt: new Date() })
      .where(eq(orderItems.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteOrderItem(id: string): Promise<void> {
    await db.delete(orderItems).where(eq(orderItems.id, id));
  }

  private generatePartCode(item: InsertOrderItem): string {
    const family = item.productFamily?.substring(0, 3).toUpperCase() || 'XXX';
    const model = item.modelCode?.substring(0, 4).toUpperCase() || 'XXXX';
    const dims = `${item.width || 0}x${item.height || 0}`;
    const hash = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${family}-${model}-${dims}-${hash}`;
  }

  // Attachments
  async getAttachments(orderId: string): Promise<Attachment[]> {
    return await db.select().from(attachments).where(eq(attachments.orderId, orderId));
  }

  async createAttachment(attachment: InsertAttachment): Promise<Attachment> {
    const [created] = await db.insert(attachments).values(attachment).returning();
    return created;
  }

  async deleteAttachment(id: string): Promise<void> {
    await db.delete(attachments).where(eq(attachments.id, id));
  }

  // Settings
  async getSetting(key: string): Promise<AppSetting | undefined> {
    const [setting] = await db.select().from(appSettings).where(eq(appSettings.key, key));
    return setting || undefined;
  }

  async setSetting(key: string, value: string, description?: string): Promise<AppSetting> {
    const existing = await this.getSetting(key);
    
    if (existing) {
      const [updated] = await db
        .update(appSettings)
        .set({ value, description, updatedAt: new Date() })
        .where(eq(appSettings.key, key))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(appSettings)
        .values({ key, value, description })
        .returning();
      return created;
    }
  }
}

export const storage = new DatabaseStorage();
