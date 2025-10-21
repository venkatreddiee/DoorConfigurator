import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Info } from "lucide-react";
import type { InsertOrderItem, CatalogProduct } from "@shared/schema";

interface DimensionsStepProps {
  config: Partial<InsertOrderItem>;
  updateConfig: (updates: Partial<InsertOrderItem>) => void;
  product?: CatalogProduct;
}

export function DimensionsStep({ config, updateConfig, product }: DimensionsStepProps) {
  const isOutOfRange = (value: number | undefined, min?: number | null, max?: number | null) => {
    if (!value || !min || !max) return false;
    return value < min || value > max;
  };

  const widthOutOfRange = isOutOfRange(config.width, product?.minWidth, product?.maxWidth);
  const heightOutOfRange = isOutOfRange(config.height, product?.minHeight, product?.maxHeight);
  const thicknessOutOfRange = isOutOfRange(config.thickness, product?.minThickness, product?.maxThickness);

  return (
    <div className="space-y-6">
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Measure the clear opening size. Do not include the door frame. All dimensions are in millimeters (mm).
        </AlertDescription>
      </Alert>

      {product && (
        <div className="p-4 bg-muted/30 rounded-md space-y-2 text-sm">
          <h4 className="font-semibold">Product Constraints</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-muted-foreground">
            {product.minWidth && product.maxWidth && (
              <div>
                <span className="font-medium text-foreground">Width:</span> {product.minWidth} - {product.maxWidth} mm
              </div>
            )}
            {product.minHeight && product.maxHeight && (
              <div>
                <span className="font-medium text-foreground">Height:</span> {product.minHeight} - {product.maxHeight} mm
              </div>
            )}
            {product.minThickness && product.maxThickness && (
              <div>
                <span className="font-medium text-foreground">Thickness:</span> {product.minThickness} - {product.maxThickness} mm
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="width">Width (mm) *</Label>
          <Input
            id="width"
            type="number"
            min={product?.minWidth || 600}
            max={product?.maxWidth || 2000}
            value={config.width || 900}
            onChange={(e) => updateConfig({ width: parseInt(e.target.value) })}
            className={widthOutOfRange ? "border-destructive" : ""}
            data-testid="input-width"
          />
          {widthOutOfRange && (
            <p className="text-xs text-destructive">
              Width must be between {product?.minWidth} and {product?.maxWidth} mm
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="height">Height (mm) *</Label>
          <Input
            id="height"
            type="number"
            min={product?.minHeight || 1800}
            max={product?.maxHeight || 3000}
            value={config.height || 2100}
            onChange={(e) => updateConfig({ height: parseInt(e.target.value) })}
            className={heightOutOfRange ? "border-destructive" : ""}
            data-testid="input-height"
          />
          {heightOutOfRange && (
            <p className="text-xs text-destructive">
              Height must be between {product?.minHeight} and {product?.maxHeight} mm
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="thickness">Door Thickness (mm) *</Label>
          <Input
            id="thickness"
            type="number"
            min={product?.minThickness || 40}
            max={product?.maxThickness || 100}
            value={config.thickness || 50}
            onChange={(e) => updateConfig({ thickness: parseInt(e.target.value) })}
            className={thicknessOutOfRange ? "border-destructive" : ""}
            data-testid="input-thickness"
          />
          {thicknessOutOfRange && (
            <p className="text-xs text-destructive">
              Thickness must be between {product?.minThickness} and {product?.maxThickness} mm
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="sheet-thickness">Sheet Thickness (mm)</Label>
          <Input
            id="sheet-thickness"
            type="number"
            min="0.5"
            max="3"
            step="0.1"
            value={config.sheetThickness || 1}
            onChange={(e) => updateConfig({ sheetThickness: parseFloat(e.target.value) })}
            data-testid="input-sheet-thickness"
          />
          <p className="text-xs text-muted-foreground">Skin/cladding thickness</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tolerance">Tolerance (± mm)</Label>
          <Input
            id="tolerance"
            type="number"
            min="0"
            max="5"
            step="0.5"
            value={config.tolerance || 2}
            onChange={(e) => updateConfig({ tolerance: parseFloat(e.target.value) })}
            data-testid="input-tolerance"
          />
          <p className="text-xs text-muted-foreground">Manufacturing tolerance</p>
        </div>
      </div>

      {(widthOutOfRange || heightOutOfRange || thicknessOutOfRange) && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Some dimensions are outside the standard range. This may require custom manufacturing, additional lead time, and extra costs.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
