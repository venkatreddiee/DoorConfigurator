import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { InsertOrderItem, CatalogProduct } from "@shared/schema";

interface MaterialsStepProps {
  config: Partial<InsertOrderItem>;
  updateConfig: (updates: Partial<InsertOrderItem>) => void;
  product?: CatalogProduct;
}

const commonRALColors = [
  { code: "9016", name: "Traffic White", hex: "#F1F0EA" },
  { code: "9010", name: "Pure White", hex: "#F7F9EF" },
  { code: "7035", name: "Light Grey", hex: "#CBD0CC" },
  { code: "9006", name: "White Aluminium", hex: "#A1A1A0" },
  { code: "3000", name: "Flame Red", hex: "#A72920" },
  { code: "5010", name: "Gentian Blue", hex: "#004F7C" },
  { code: "6005", name: "Moss Green", hex: "#114232" },
  { code: "8017", name: "Chocolate Brown", hex: "#442F29" },
];

export function MaterialsStep({ config, updateConfig, product }: MaterialsStepProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="core-material">Core Material</Label>
          <Select
            value={config.coreMaterial || "rockwool"}
            onValueChange={(value) => updateConfig({ coreMaterial: value })}
          >
            <SelectTrigger id="core-material" data-testid="select-core-material">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rockwool">Rockwool</SelectItem>
              <SelectItem value="honeycomb">Honeycomb</SelectItem>
              <SelectItem value="polyurethane">Polyurethane (PU)</SelectItem>
              <SelectItem value="eps">EPS Foam</SelectItem>
              <SelectItem value="mineral_wool">Mineral Wool</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="skin-material">Skin Material</Label>
          <Select
            value={config.skinMaterial || "gi_sheet"}
            onValueChange={(value) => updateConfig({ skinMaterial: value })}
          >
            <SelectTrigger id="skin-material" data-testid="select-skin-material">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="gi_sheet">GI Sheet</SelectItem>
              <SelectItem value="ss_304">Stainless Steel 304</SelectItem>
              <SelectItem value="ss_316">Stainless Steel 316</SelectItem>
              <SelectItem value="laminated">Laminated</SelectItem>
              <SelectItem value="mdf">MDF</SelectItem>
              <SelectItem value="pvc_skin">PVC Skin</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="frame-material">Frame Material</Label>
          <Select
            value={config.frameMaterial || "galvanized_steel"}
            onValueChange={(value) => updateConfig({ frameMaterial: value })}
          >
            <SelectTrigger id="frame-material" data-testid="select-frame-material">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="galvanized_steel">Galvanized Steel</SelectItem>
              <SelectItem value="stainless_steel">Stainless Steel</SelectItem>
              <SelectItem value="aluminum">Aluminum</SelectItem>
              <SelectItem value="painted_steel">Painted Steel</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="insulation-type">Insulation Type</Label>
          <Select
            value={config.insulationType || config.coreMaterial || "rockwool"}
            onValueChange={(value) => updateConfig({ insulationType: value })}
          >
            <SelectTrigger id="insulation-type" data-testid="select-insulation-type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rockwool">Rockwool</SelectItem>
              <SelectItem value="mineral_wool">Mineral Wool</SelectItem>
              <SelectItem value="polyurethane">Polyurethane</SelectItem>
              <SelectItem value="eps">EPS</SelectItem>
              <SelectItem value="none">None</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t">
        <h4 className="font-semibold text-sm">Finish & Color</h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="finish-type">Finish Type</Label>
            <Select
              value={config.finishType || "powder_coat"}
              onValueChange={(value) => updateConfig({ finishType: value as any })}
            >
              <SelectTrigger id="finish-type" data-testid="select-finish-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="paint">Paint</SelectItem>
                <SelectItem value="powder_coat">Powder Coat</SelectItem>
                <SelectItem value="mirror_polish">Mirror Polish (SS)</SelectItem>
                <SelectItem value="anodized">Anodized</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="ral-code">RAL Color Code</Label>
            <Select
              value={config.ralCode || "9016"}
              onValueChange={(value) => updateConfig({ ralCode: value })}
            >
              <SelectTrigger id="ral-code" data-testid="select-ral-code">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {commonRALColors.map((color) => (
                  <SelectItem key={color.code} value={color.code}>
                    <div className="flex items-center gap-2">
                      <div
                        className="h-4 w-4 rounded border"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>RAL {color.code} - {color.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="finish-details">Finish Details (Optional)</Label>
          <Input
            id="finish-details"
            placeholder="e.g., Matte finish, textured surface..."
            value={config.finishDetails || ""}
            onChange={(e) => updateConfig({ finishDetails: e.target.value })}
            data-testid="input-finish-details"
          />
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t">
        <h4 className="font-semibold text-sm">Threshold & Edge</h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="threshold-type">Threshold Type</Label>
            <Select
              value={config.thresholdType || "flush"}
              onValueChange={(value) => updateConfig({ thresholdType: value })}
            >
              <SelectTrigger id="threshold-type" data-testid="select-threshold-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="flush">Flush</SelectItem>
                <SelectItem value="stepped">Stepped</SelectItem>
                <SelectItem value="ramped">Ramped</SelectItem>
                <SelectItem value="none">None</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sill-material">Sill Material</Label>
            <Select
              value={config.sillMaterial || "aluminum"}
              onValueChange={(value) => updateConfig({ sillMaterial: value })}
            >
              <SelectTrigger id="sill-material" data-testid="select-sill-material">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="aluminum">Aluminum</SelectItem>
                <SelectItem value="stainless_steel">Stainless Steel</SelectItem>
                <SelectItem value="galvanized_steel">Galvanized Steel</SelectItem>
                <SelectItem value="pvc">PVC</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
