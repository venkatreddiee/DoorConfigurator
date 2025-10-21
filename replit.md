# Doorwin Configurator

A comprehensive door configurator tool for cleanroom steel doors, fire safety doors, residential doors, and industrial door solutions.

## Project Overview

**Purpose**: Enable customers and sales teams to configure custom door solutions with precision specifications, real-time visual preview, and automated order generation.

**Tech Stack**:
- Frontend: React + TypeScript, Wouter routing, TanStack Query, Shadcn UI
- Backend: Express.js + TypeScript
- Database: PostgreSQL (Neon) with Drizzle ORM
- Styling: Tailwind CSS with custom design system

## Features

### Core Functionality
1. **Product Catalog** - Browse and search door products by family, fire rating, cleanroom class
2. **Multi-Step Configurator** - Configure doors with conditional fields based on product type
3. **Live SVG Preview** - Real-time door visualization with dimensions, materials, hardware
4. **Order Management** - Create, save drafts, submit orders with complete specifications
5. **Admin Portal** - Excel catalog import, system settings management

### Product Families
- Cleanroom Doors (ISO 3-8 certified)
- Fire Rated Doors (30-120 min ratings)
- Residential Doors
- Duct Shaft Doors
- Clean Room Panels
- Stainless Steel Doors
- Cleanroom Accessories

## Architecture

### Data Model
- **Catalog Products**: Model code, family, dimension constraints, allowed materials/finishes
- **Orders**: Customer info, delivery details, status tracking
- **Order Items**: Complete door configuration with product-specific fields
- **Attachments**: Site photos, technical drawings
- **App Settings**: Admin-configurable system settings

### Frontend Structure
```
client/src/
├── pages/              # Route pages
│   ├── home.tsx        # Landing page
│   ├── catalog.tsx     # Product catalog
│   ├── configurator.tsx # Multi-step configurator
│   ├── orders.tsx      # Orders list
│   └── admin.tsx       # Admin portal
├── components/
│   ├── configurator/   # Configuration step components
│   ├── door-preview.tsx # SVG preview component
│   ├── theme-toggle.tsx
│   └── ui/            # Shadcn UI components
└── lib/
    └── queryClient.ts # TanStack Query setup
```

### Backend Structure
```
server/
├── routes.ts          # API endpoints
├── storage.ts         # Database abstraction layer
└── db.ts             # Drizzle database connection
```

## API Routes

### Products
- `GET /api/products` - List all active products
- `GET /api/products/:id` - Get product details
- `POST /api/admin/import-catalog` - Import from Excel

### Orders
- `GET /api/orders` - List orders
- `GET /api/orders/:id` - Get order details
- `POST /api/orders` - Create order
- `POST /api/orders/draft` - Save draft order
- `PATCH /api/orders/:id` - Update order

## Configuration Steps

1. **Basic Info** - Quantity, opening type, handed, orientation, panel type
2. **Dimensions** - Width, height, thickness with validation
3. **Materials & Finish** - Core, skin, frame materials, RAL color, finish type
4. **Hardware** - Hinges, locks, handles, closers, panic bars, accessories
5. **Special Fields** - Product-specific (fire rating, cleanroom class, SS grade)
6. **Review** - Complete specification summary

## Design System

**Colors**:
- Primary: Professional Blue (HSL 199 89% 48%)
- Background: Cool Gray variations
- Semantic: Success green, Error red, Warning yellow

**Typography**: Inter (sans-serif), Roboto Mono (monospace)

**Spacing**: Consistent 2, 4, 6, 8, 12, 16 units

**Components**: Material Design patterns with Shadcn UI

## Development

**Install dependencies**: Already installed via Replit
**Start dev server**: `npm run dev` (auto-configured workflow)
**Database push**: `npm run db:push`

## Recent Changes

- 2025-01-21: Initial project setup with complete data schema
- 2025-01-21: All frontend components built with exceptional design quality
- 2025-01-21: Multi-step configurator with conditional fields and live preview

## User Preferences

- Clean, professional B2B interface
- Emphasis on precision and clarity
- Real-time visual feedback
- Comprehensive validation

## Next Steps

- Backend API implementation
- PostgreSQL database integration
- Excel catalog import functionality
- Email notifications (post-testing)
