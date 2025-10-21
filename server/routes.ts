import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema, insertOrderItemSchema, insertCatalogProductSchema } from "@shared/schema";
import { z } from "zod";
import multer from "multer";

const upload = multer({ dest: "uploads/" });

export async function registerRoutes(app: Express): Promise<Server> {
  // ==================== PRODUCTS ====================
  
  // Get all products
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error: any) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: error.message || "Failed to fetch products" });
    }
  });

  // Get single product
  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error: any) {
      console.error("Error fetching product:", error);
      res.status(500).json({ message: error.message || "Failed to fetch product" });
    }
  });

  // Create product (admin)
  app.post("/api/products", async (req, res) => {
    try {
      const validated = insertCatalogProductSchema.parse(req.body);
      const product = await storage.createProduct(validated);
      res.status(201).json(product);
    } catch (error: any) {
      console.error("Error creating product:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: error.message || "Failed to create product" });
    }
  });

  // ==================== ORDERS ====================
  
  // Get all orders
  app.get("/api/orders", async (req, res) => {
    try {
      const orders = await storage.getOrders();
      res.json(orders);
    } catch (error: any) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: error.message || "Failed to fetch orders" });
    }
  });

  // Get single order with items
  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      
      const items = await storage.getOrderItems(req.params.id);
      const attachments = await storage.getAttachments(req.params.id);
      
      res.json({ ...order, items, attachments });
    } catch (error: any) {
      console.error("Error fetching order:", error);
      res.status(500).json({ message: error.message || "Failed to fetch order" });
    }
  });

  // Create order
  app.post("/api/orders", async (req, res) => {
    try {
      const { items, ...orderData } = req.body;
      
      // Validate order data
      const validatedOrder = insertOrderSchema.parse(orderData);
      
      // Create order
      const order = await storage.createOrder({
        ...validatedOrder,
        status: "submitted",
        termsAccepted: true,
        termsAcceptedAt: new Date(),
        submittedAt: new Date(),
      });

      // Create order items
      if (items && Array.isArray(items)) {
        for (const item of items) {
          const validatedItem = insertOrderItemSchema.parse({
            ...item,
            orderId: order.id,
          });
          await storage.createOrderItem(validatedItem);
        }
      }

      // Get complete order with items
      const completeOrder = await storage.getOrder(order.id);
      const orderItems = await storage.getOrderItems(order.id);
      
      // Update order totals
      await storage.updateOrder(order.id, {
        totalItems: orderItems.length,
      });

      res.status(201).json({ ...completeOrder, items: orderItems });
    } catch (error: any) {
      console.error("Error creating order:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: error.message || "Failed to create order" });
    }
  });

  // Save draft order
  app.post("/api/orders/draft", async (req, res) => {
    try {
      const { items, ...orderData } = req.body;
      
      // Create or update draft order
      const order = await storage.createOrder({
        customerName: orderData.customerName || "Draft Customer",
        customerEmail: orderData.customerEmail || "draft@example.com",
        status: "draft",
        ...orderData,
      });

      // Create order items
      if (items && Array.isArray(items)) {
        for (const item of items) {
          const validatedItem = insertOrderItemSchema.parse({
            ...item,
            orderId: order.id,
          });
          await storage.createOrderItem(validatedItem);
        }
      }

      const orderItems = await storage.getOrderItems(order.id);
      await storage.updateOrder(order.id, {
        totalItems: orderItems.length,
      });

      res.status(201).json({ ...order, items: orderItems });
    } catch (error: any) {
      console.error("Error saving draft:", error);
      res.status(500).json({ message: error.message || "Failed to save draft" });
    }
  });

  // Update order
  app.patch("/api/orders/:id", async (req, res) => {
    try {
      const updated = await storage.updateOrder(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(updated);
    } catch (error: any) {
      console.error("Error updating order:", error);
      res.status(500).json({ message: error.message || "Failed to update order" });
    }
  });

  // ==================== ORDER ITEMS ====================
  
  // Get order items
  app.get("/api/orders/:orderId/items", async (req, res) => {
    try {
      const items = await storage.getOrderItems(req.params.orderId);
      res.json(items);
    } catch (error: any) {
      console.error("Error fetching order items:", error);
      res.status(500).json({ message: error.message || "Failed to fetch order items" });
    }
  });

  // Add order item
  app.post("/api/orders/:orderId/items", async (req, res) => {
    try {
      const validatedItem = insertOrderItemSchema.parse({
        ...req.body,
        orderId: req.params.orderId,
      });
      const item = await storage.createOrderItem(validatedItem);
      
      // Update order total items count
      const items = await storage.getOrderItems(req.params.orderId);
      await storage.updateOrder(req.params.orderId, {
        totalItems: items.length,
      });
      
      res.status(201).json(item);
    } catch (error: any) {
      console.error("Error adding order item:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: error.message || "Failed to add order item" });
    }
  });

  // Delete order item
  app.delete("/api/orders/:orderId/items/:itemId", async (req, res) => {
    try {
      await storage.deleteOrderItem(req.params.itemId);
      
      // Update order total items count
      const items = await storage.getOrderItems(req.params.orderId);
      await storage.updateOrder(req.params.orderId, {
        totalItems: items.length,
      });
      
      res.status(204).send();
    } catch (error: any) {
      console.error("Error deleting order item:", error);
      res.status(500).json({ message: error.message || "Failed to delete order item" });
    }
  });

  // ==================== ADMIN ====================
  
  // Import catalog from Excel
  app.post("/api/admin/import-catalog", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      // TODO: Parse Excel file and import products
      // For now, return success message
      // In a real implementation, you would use a library like 'xlsx' to parse the Excel file
      
      res.json({ 
        message: "Catalog import functionality will be implemented",
        filename: req.file.originalname 
      });
    } catch (error: any) {
      console.error("Error importing catalog:", error);
      res.status(500).json({ message: error.message || "Failed to import catalog" });
    }
  });

  // Seed sample products (for development)
  app.post("/api/admin/seed-products", async (req, res) => {
    try {
      const sampleProducts = [
        {
          modelCode: "CR-ISO5-001",
          productFamily: "cleanroom_doors" as const,
          name: "ISO 5 Cleanroom Door - Standard",
          description: "High-performance cleanroom door with ISO 5 certification, stainless steel construction",
          minWidth: 800,
          maxWidth: 1200,
          minHeight: 2000,
          maxHeight: 2500,
          minThickness: 50,
          maxThickness: 80,
          allowedMaterials: ["SS 304", "SS 316"],
          allowedFinishes: ["2B", "No.4 brushed", "mirror"],
          allowedCores: ["rockwool", "polyurethane"],
          cleanroomClasses: ["ISO 5", "ISO 6", "ISO 7"],
          basePrice: "2500.00",
        },
        {
          modelCode: "FR-60-002",
          productFamily: "fire_rated_doors" as const,
          name: "Fire Rated Door - 60 Min",
          description: "60-minute fire rated door with EN 1634 certification",
          minWidth: 700,
          maxWidth: 1100,
          minHeight: 1900,
          maxHeight: 2400,
          minThickness: 45,
          maxThickness: 60,
          allowedMaterials: ["GI sheet", "painted steel"],
          allowedFinishes: ["powder coat", "paint"],
          allowedCores: ["rockwool", "mineral wool"],
          fireRatings: ["30", "60", "90"],
          basePrice: "1800.00",
        },
        {
          modelCode: "RES-STD-003",
          productFamily: "residential_doors" as const,
          name: "Residential Door - Standard",
          description: "Premium residential door with multiple finish options",
          minWidth: 700,
          maxWidth: 1000,
          minHeight: 2000,
          maxHeight: 2400,
          minThickness: 40,
          maxThickness: 50,
          allowedMaterials: ["MDF", "laminated", "PVC skin"],
          allowedFinishes: ["paint", "powder coat", "veneer"],
          allowedCores: ["honeycomb", "EPS"],
          basePrice: "800.00",
        },
        {
          modelCode: "SS-304-004",
          productFamily: "stainless_steel_doors" as const,
          name: "Stainless Steel Door - Grade 304",
          description: "Industrial-grade stainless steel door",
          minWidth: 800,
          maxWidth: 1500,
          minHeight: 2000,
          maxHeight: 3000,
          minThickness: 50,
          maxThickness: 100,
          allowedMaterials: ["SS 304", "SS 316"],
          allowedFinishes: ["2B", "No.4 brushed", "mirror", "hairline"],
          allowedCores: ["rockwool", "polyurethane"],
          basePrice: "3500.00",
        },
      ];

      const created = [];
      for (const product of sampleProducts) {
        try {
          const p = await storage.createProduct(product);
          created.push(p);
        } catch (e) {
          // Skip if already exists
          console.log(`Product ${product.modelCode} might already exist`);
        }
      }

      res.json({ 
        message: `Seeded ${created.length} sample products`,
        products: created 
      });
    } catch (error: any) {
      console.error("Error seeding products:", error);
      res.status(500).json({ message: error.message || "Failed to seed products" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
