import { sql } from "drizzle-orm";
import { 
  pgTable, 
  text, 
  varchar, 
  integer, 
  decimal,
  timestamp,
  boolean,
  jsonb,
  pgEnum
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const productFamilyEnum = pgEnum("product_family", [
  "cleanroom_doors",
  "fire_rated_doors", 
  "residential_doors",
  "duct_shaft_doors",
  "clean_room_panels",
  "stainless_steel_doors",
  "cleanroom_accessories"
]);

export const orderStatusEnum = pgEnum("order_status", [
  "draft",
  "submitted", 
  "approved",
  "in_production",
  "shipped",
  "delivered"
]);

export const openingTypeEnum = pgEnum("opening_type", [
  "single_leaf",
  "double_leaf",
  "sliding",
  "revolving",
  "pass_box"
]);

export const orientationEnum = pgEnum("orientation", [
  "inward",
  "outward",
  "left",
  "right"
]);

export const panelTypeEnum = pgEnum("panel_type", [
  "solid",
  "glazed",
  "vision_panel"
]);

export const finishTypeEnum = pgEnum("finish_type", [
  "paint",
  "powder_coat",
  "mirror_polish",
  "anodized"
]);

// Catalog Products Table
export const catalogProducts = pgTable("catalog_products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  modelCode: text("model_code").notNull().unique(),
  productFamily: productFamilyEnum("product_family").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  
  // Dimension constraints
  minWidth: integer("min_width"), // mm
  maxWidth: integer("max_width"),
  minHeight: integer("min_height"),
  maxHeight: integer("max_height"),
  minThickness: integer("min_thickness"),
  maxThickness: integer("max_thickness"),
  
  // Available options (JSON arrays)
  allowedMaterials: jsonb("allowed_materials").$type<string[]>(),
  allowedFinishes: jsonb("allowed_finishes").$type<string[]>(),
  allowedCores: jsonb("allowed_cores").$type<string[]>(),
  standardHardware: jsonb("standard_hardware").$type<string[]>(),
  
  // Specifications
  fireRatings: jsonb("fire_ratings").$type<string[]>(), // e.g., ["30", "60", "90"]
  cleanroomClasses: jsonb("cleanroom_classes").$type<string[]>(), // e.g., ["ISO 5", "ISO 7"]
  
  basePrice: decimal("base_price", { precision: 10, scale: 2 }),
  catalogVersion: integer("catalog_version").notNull().default(1),
  isActive: boolean("is_active").notNull().default(true),
  
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Orders Table
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderNumber: text("order_number").notNull().unique(), // e.g., "ORD-2025-0001"
  
  // Customer Information
  customerName: text("customer_name").notNull(),
  companyName: text("company_name"),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone"),
  
  // Addresses
  billingAddress: text("billing_address"),
  shippingAddress: text("shipping_address"),
  
  // Project Details
  projectReference: text("project_reference"),
  quoteNumber: text("quote_number"),
  requestedDeliveryDate: timestamp("requested_delivery_date"),
  deliveryNotes: text("delivery_notes"),
  
  // Order Management
  status: orderStatusEnum("status").notNull().default("draft"),
  notes: text("notes"),
  specialInstructions: text("special_instructions"),
  approvalRequired: boolean("approval_required").notNull().default(false),
  
  // Terms & Compliance
  termsAccepted: boolean("terms_accepted").notNull().default(false),
  termsAcceptedAt: timestamp("terms_accepted_at"),
  currency: text("currency").notNull().default("USD"),
  paymentTerms: text("payment_terms"),
  
  // Totals (calculated)
  totalItems: integer("total_items").notNull().default(0),
  estimatedWeight: decimal("estimated_weight", { precision: 10, scale: 2 }),
  totalPrice: decimal("total_price", { precision: 10, scale: 2 }),
  
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  submittedAt: timestamp("submitted_at"),
});

// Order Items (Product Configurations)
export const orderItems = pgTable("order_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
  catalogProductId: varchar("catalog_product_id").references(() => catalogProducts.id),
  
  // Basic Configuration
  productFamily: productFamilyEnum("product_family").notNull(),
  modelCode: text("model_code"),
  quantity: integer("quantity").notNull().default(1),
  
  // Door Configuration
  handed: text("handed"), // "left" or "right"
  openingType: openingTypeEnum("opening_type"),
  orientation: orientationEnum("orientation"),
  
  // Dimensions
  width: integer("width"), // mm
  height: integer("height"), // mm
  thickness: integer("thickness"), // mm
  sheetThickness: integer("sheet_thickness"), // mm
  tolerance: decimal("tolerance", { precision: 5, scale: 2 }), // ±mm
  
  // Materials
  coreMaterial: text("core_material"),
  skinMaterial: text("skin_material"),
  frameMaterial: text("frame_material"),
  
  // Panel & Glass
  panelType: panelTypeEnum("panel_type"),
  hasGlass: boolean("has_glass").default(false),
  glassType: text("glass_type"),
  glassThickness: integer("glass_thickness"),
  glassSize: text("glass_size"),
  viewingHeightFromFloor: integer("viewing_height_from_floor"),
  
  // Finish
  finishType: finishTypeEnum("finish_type"),
  ralCode: text("ral_code"),
  finishDetails: text("finish_details"),
  
  // Insulation & Core
  insulationType: text("insulation_type"),
  
  // Ratings & Certifications
  fireRating: text("fire_rating"), // e.g., "60 min"
  fireCertification: text("fire_certification"), // e.g., "EN 1634"
  cleanroomClass: text("cleanroom_class"), // e.g., "ISO 5"
  acousticRating: text("acoustic_rating"),
  
  // Edge & Threshold
  thresholdType: text("threshold_type"),
  sillMaterial: text("sill_material"),
  
  // Hardware (JSON objects)
  hinges: jsonb("hinges").$type<{
    type: string;
    quantity: number;
    finish: string;
  }>(),
  lock: jsonb("lock").$type<{
    type: string;
    masterKeyInfo?: string;
  }>(),
  handle: jsonb("handle").$type<{
    type: string;
    finish: string;
  }>(),
  closer: jsonb("closer").$type<{
    type: string;
  }>(),
  panicBar: boolean("panic_bar").default(false),
  panicBarSpec: text("panic_bar_spec"),
  
  // Accessories
  accessories: jsonb("accessories").$type<string[]>(),
  
  // Product Family Specific Fields (JSON for flexibility)
  cleanroomSpec: jsonb("cleanroom_spec").$type<{
    flushGlazing?: boolean;
    flushDimension?: number;
    selfClosingForce?: number;
    holdOpenRequired?: boolean;
    sealClass?: string;
    sanitaryEdges?: boolean;
    antimicrobialFinish?: boolean;
    transferPassthrough?: {
      hasInterlock: boolean;
      sequence?: string;
      electromechanical?: boolean;
    };
    automation?: {
      speed?: number;
      openingWidthPercent?: number;
      sensorsRequired?: boolean;
    };
  }>(),
  
  fireRatedSpec: jsonb("fire_rated_spec").$type<{
    intumescentSeals?: boolean;
    fireTestedHardware?: string[];
    smokeControl?: boolean;
  }>(),
  
  residentialSpec: jsonb("residential_spec").$type<{
    panelStyle?: string;
    veneerType?: string;
    doorJambSize?: string;
    thresholdRequired?: boolean;
    securityFeatures?: string;
  }>(),
  
  ductShaftSpec: jsonb("duct_shaft_spec").$type<{
    accessOpeningDimensions?: string;
    airtightnessClass?: string;
    ladderHingeLocation?: string;
    sealType?: string;
  }>(),
  
  panelSpec: jsonb("panel_spec").$type<{
    panelThickness?: number;
    jointType?: string;
    edgeTrim?: string;
    fixingMethod?: string;
    uValue?: number;
  }>(),
  
  stainlessSteelSpec: jsonb("stainless_steel_spec").$type<{
    grade?: string; // "304" or "316"
    finish?: string; // "2B", "No.4 brushed", "mirror"
    construction?: string; // "welded" or "folded"
    electropolished?: boolean;
  }>(),
  
  // Special Treatments
  specialTreatments: jsonb("special_treatments").$type<string[]>(),
  
  // Calculated/Auto-generated
  partCode: text("part_code"), // Auto-generated
  estimatedWeight: decimal("estimated_weight", { precision: 10, scale: 2 }),
  price: decimal("price", { precision: 10, scale: 2 }),
  
  // Production Notes
  productionNotes: text("production_notes"),
  machiningRequirements: text("machining_requirements"),
  
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Attachments Table
export const attachments = pgTable("attachments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
  
  fileName: text("file_name").notNull(),
  fileType: text("file_type").notNull(), // "drawing", "photo", "document"
  fileSize: integer("file_size"), // bytes
  filePath: text("file_path").notNull(),
  mimeType: text("mime_type"),
  
  description: text("description"),
  annotations: jsonb("annotations"), // For image annotation data
  
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// App Settings Table (for admin-configurable items)
export const appSettings = pgTable("app_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  description: text("description"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Relations
export const ordersRelations = relations(orders, ({ many }) => ({
  items: many(orderItems),
  attachments: many(attachments),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
  catalogProduct: one(catalogProducts, {
    fields: [orderItems.catalogProductId],
    references: [catalogProducts.id],
  }),
}));

export const attachmentsRelations = relations(attachments, ({ one }) => ({
  order: one(orders, {
    fields: [attachments.orderId],
    references: [orders.id],
  }),
}));

// Insert Schemas
export const insertCatalogProductSchema = createInsertSchema(catalogProducts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  orderNumber: true,
  createdAt: true,
  updatedAt: true,
  submittedAt: true,
});

export const insertOrderItemSchema = createInsertSchema(orderItems).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAttachmentSchema = createInsertSchema(attachments).omit({
  id: true,
  createdAt: true,
});

export const insertAppSettingSchema = createInsertSchema(appSettings).omit({
  id: true,
  updatedAt: true,
});

// Types
export type CatalogProduct = typeof catalogProducts.$inferSelect;
export type InsertCatalogProduct = z.infer<typeof insertCatalogProductSchema>;

export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;

export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = z.infer<typeof insertOrderItemSchema>;

export type Attachment = typeof attachments.$inferSelect;
export type InsertAttachment = z.infer<typeof insertAttachmentSchema>;

export type AppSetting = typeof appSettings.$inferSelect;
export type InsertAppSetting = z.infer<typeof insertAppSettingSchema>;
