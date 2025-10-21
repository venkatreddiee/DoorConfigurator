import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter, ArrowRight, Package } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { CatalogProduct } from "@shared/schema";

const productFamilyLabels: Record<string, string> = {
  cleanroom_doors: "Cleanroom Doors",
  fire_rated_doors: "Fire Rated Doors",
  residential_doors: "Residential Doors",
  duct_shaft_doors: "Duct Shaft Doors",
  clean_room_panels: "Clean Room Panels",
  stainless_steel_doors: "Stainless Steel Doors",
  cleanroom_accessories: "Cleanroom Accessories"
};

const productFamilyColors: Record<string, string> = {
  cleanroom_doors: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  fire_rated_doors: "bg-red-500/10 text-red-700 dark:text-red-400",
  residential_doors: "bg-green-500/10 text-green-700 dark:text-green-400",
  duct_shaft_doors: "bg-purple-500/10 text-purple-700 dark:text-purple-400",
  clean_room_panels: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400",
  stainless_steel_doors: "bg-gray-500/10 text-gray-700 dark:text-gray-400",
  cleanroom_accessories: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
};

export default function Catalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFamily, setSelectedFamily] = useState<string>("all");

  const { data: products, isLoading } = useQuery<CatalogProduct[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = products?.filter((product) => {
    const matchesSearch = searchQuery === "" || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.modelCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFamily = selectedFamily === "all" || product.productFamily === selectedFamily;
    
    return matchesSearch && matchesFamily && product.isActive;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Product Catalog</h1>
          <p className="text-lg text-muted-foreground">
            Browse and configure your custom door solutions
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, model code, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
            
            <div className="sm:w-64">
              <Select value={selectedFamily} onValueChange={setSelectedFamily}>
                <SelectTrigger data-testid="select-product-family">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="All Products" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Products</SelectItem>
                  {Object.entries(productFamilyLabels).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-20 w-full" />
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : filteredProducts && filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="hover-elevate transition-all flex flex-col" data-testid={`card-product-${product.id}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-xl line-clamp-2">{product.name}</CardTitle>
                    <Badge variant="secondary" className={productFamilyColors[product.productFamily]}>
                      {productFamilyLabels[product.productFamily]}
                    </Badge>
                  </div>
                  <CardDescription className="font-mono text-sm">
                    {product.modelCode}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="flex-1">
                  {product.description && (
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                      {product.description}
                    </p>
                  )}
                  
                  <div className="space-y-2 text-sm">
                    {product.minWidth && product.maxWidth && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Width Range:</span>
                        <span className="font-medium">{product.minWidth} - {product.maxWidth} mm</span>
                      </div>
                    )}
                    {product.minHeight && product.maxHeight && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Height Range:</span>
                        <span className="font-medium">{product.minHeight} - {product.maxHeight} mm</span>
                      </div>
                    )}
                    {product.fireRatings && product.fireRatings.length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Fire Ratings:</span>
                        <span className="font-medium">{product.fireRatings.join(", ")} min</span>
                      </div>
                    )}
                    {product.cleanroomClasses && product.cleanroomClasses.length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Cleanroom:</span>
                        <span className="font-medium">{product.cleanroomClasses.join(", ")}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
                
                <CardFooter>
                  <Button className="w-full" asChild>
                    <Link href={`/configurator?product=${product.id}`} data-testid={`button-configure-${product.id}`}>
                      Configure
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Products Found</h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery || selectedFamily !== "all" 
                ? "Try adjusting your filters or search query" 
                : "No products available in the catalog"}
            </p>
            {(searchQuery || selectedFamily !== "all") && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedFamily("all");
                }}
                data-testid="button-clear-filters"
              >
                Clear Filters
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
