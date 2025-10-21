import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";
import type { InsertOrderItem, CatalogProduct } from "@shared/schema";

interface SpecialFieldsStepProps {
  config: Partial<InsertOrderItem>;
  updateConfig: (updates: Partial<InsertOrderItem>) => void;
  product?: CatalogProduct;
}

export function SpecialFieldsStep({ config, updateConfig, product }: SpecialFieldsStepProps) {
  const productFamily = config.productFamily || product?.productFamily;

  return (
    <div className="space-y-6">
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Product-specific fields based on your selection. Only relevant fields are shown.
        </AlertDescription>
      </Alert>

      {/* Fire Rating (for Fire Rated Doors) */}
      {(productFamily === "fire_rated_doors" || config.fireRating) && (
        <div className="space-y-4 p-4 border rounded-md bg-red-500/5">
          <h4 className="font-semibold text-sm">Fire Rating Specifications</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fire-rating">Fire Rating (minutes)</Label>
              <Select
                value={config.fireRating || "60"}
                onValueChange={(value) => updateConfig({ fireRating: value })}
              >
                <SelectTrigger id="fire-rating" data-testid="select-fire-rating">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                  <SelectItem value="90">90 minutes</SelectItem>
                  <SelectItem value="120">120 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fire-cert">Certification Standard</Label>
              <Select
                value={config.fireCertification || "EN 1634"}
                onValueChange={(value) => updateConfig({ fireCertification: value })}
              >
                <SelectTrigger id="fire-cert" data-testid="select-fire-certification">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="EN 1634">EN 1634</SelectItem>
                  <SelectItem value="BS 476">BS 476</SelectItem>
                  <SelectItem value="IS 3614">IS 3614</SelectItem>
                  <SelectItem value="UL 10C">UL 10C</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="intumescent-seals"
              checked={config.fireRatedSpec?.intumescentSeals || false}
              onCheckedChange={(checked) => updateConfig({
                fireRatedSpec: { ...config.fireRatedSpec, intumescentSeals: checked as boolean }
              })}
              data-testid="checkbox-intumescent-seals"
            />
            <Label htmlFor="intumescent-seals" className="cursor-pointer">
              Intumescent Seals Required
            </Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="smoke-control"
              checked={config.fireRatedSpec?.smokeControl || false}
              onCheckedChange={(checked) => updateConfig({
                fireRatedSpec: { ...config.fireRatedSpec, smokeControl: checked as boolean }
              })}
              data-testid="checkbox-smoke-control"
            />
            <Label htmlFor="smoke-control" className="cursor-pointer">
              Smoke Control Required
            </Label>
          </div>
        </div>
      )}

      {/* Cleanroom (for Cleanroom Doors) */}
      {(productFamily === "cleanroom_doors" || config.cleanroomClass) && (
        <div className="space-y-4 p-4 border rounded-md bg-blue-500/5">
          <h4 className="font-semibold text-sm">Cleanroom Specifications</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cleanroom-class">ISO Cleanroom Class</Label>
              <Select
                value={config.cleanroomClass || "ISO 7"}
                onValueChange={(value) => updateConfig({ cleanroomClass: value })}
              >
                <SelectTrigger id="cleanroom-class" data-testid="select-cleanroom-class">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ISO 3">ISO 3</SelectItem>
                  <SelectItem value="ISO 4">ISO 4</SelectItem>
                  <SelectItem value="ISO 5">ISO 5</SelectItem>
                  <SelectItem value="ISO 6">ISO 6</SelectItem>
                  <SelectItem value="ISO 7">ISO 7</SelectItem>
                  <SelectItem value="ISO 8">ISO 8</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="seal-class">Seal Class</Label>
              <Input
                id="seal-class"
                placeholder="e.g., Class A"
                value={config.cleanroomSpec?.sealClass || ""}
                onChange={(e) => updateConfig({
                  cleanroomSpec: { ...config.cleanroomSpec, sealClass: e.target.value }
                })}
                data-testid="input-seal-class"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="flush-glazing"
                checked={config.cleanroomSpec?.flushGlazing || false}
                onCheckedChange={(checked) => updateConfig({
                  cleanroomSpec: { ...config.cleanroomSpec, flushGlazing: checked as boolean }
                })}
                data-testid="checkbox-flush-glazing"
              />
              <Label htmlFor="flush-glazing" className="cursor-pointer">
                Flush Glazing
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="sanitary-edges"
                checked={config.cleanroomSpec?.sanitaryEdges || false}
                onCheckedChange={(checked) => updateConfig({
                  cleanroomSpec: { ...config.cleanroomSpec, sanitaryEdges: checked as boolean }
                })}
                data-testid="checkbox-sanitary-edges"
              />
              <Label htmlFor="sanitary-edges" className="cursor-pointer">
                Sanitary Rounded Edges
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="antimicrobial"
                checked={config.cleanroomSpec?.antimicrobialFinish || false}
                onCheckedChange={(checked) => updateConfig({
                  cleanroomSpec: { ...config.cleanroomSpec, antimicrobialFinish: checked as boolean }
                })}
                data-testid="checkbox-antimicrobial"
              />
              <Label htmlFor="antimicrobial" className="cursor-pointer">
                Anti-microbial Finish
              </Label>
            </div>
          </div>
        </div>
      )}

      {/* Stainless Steel Specific */}
      {(productFamily === "stainless_steel_doors" || config.skinMaterial?.includes("ss_")) && (
        <div className="space-y-4 p-4 border rounded-md bg-gray-500/5">
          <h4 className="font-semibold text-sm">Stainless Steel Specifications</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ss-grade">Grade</Label>
              <Select
                value={config.stainlessSteelSpec?.grade || "304"}
                onValueChange={(grade) => updateConfig({
                  stainlessSteelSpec: { ...config.stainlessSteelSpec, grade }
                })}
              >
                <SelectTrigger id="ss-grade" data-testid="select-ss-grade">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="304">304 (Standard)</SelectItem>
                  <SelectItem value="316">316 (Marine Grade)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ss-finish">Surface Finish</Label>
              <Select
                value={config.stainlessSteelSpec?.finish || "2B"}
                onValueChange={(finish) => updateConfig({
                  stainlessSteelSpec: { ...config.stainlessSteelSpec, finish }
                })}
              >
                <SelectTrigger id="ss-finish" data-testid="select-ss-finish">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2B">2B (Standard Mill)</SelectItem>
                  <SelectItem value="No.4 brushed">No.4 Brushed</SelectItem>
                  <SelectItem value="mirror">Mirror Polish</SelectItem>
                  <SelectItem value="hairline">Hairline</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="electropolished"
              checked={config.stainlessSteelSpec?.electropolished || false}
              onCheckedChange={(checked) => updateConfig({
                stainlessSteelSpec: { ...config.stainlessSteelSpec, electropolished: checked as boolean }
              })}
              data-testid="checkbox-electropolished"
            />
            <Label htmlFor="electropolished" className="cursor-pointer">
              Electropolished
            </Label>
          </div>
        </div>
      )}

      {/* Acoustic Rating */}
      <div className="space-y-2">
        <Label htmlFor="acoustic-rating">Acoustic Rating (Optional)</Label>
        <Input
          id="acoustic-rating"
          placeholder="e.g., 30 dB, 40 dB..."
          value={config.acousticRating || ""}
          onChange={(e) => updateConfig({ acousticRating: e.target.value })}
          data-testid="input-acoustic-rating"
        />
        <p className="text-xs text-muted-foreground">Sound reduction rating if applicable</p>
      </div>

      {/* Production Notes */}
      <div className="space-y-2">
        <Label htmlFor="production-notes">Production Notes (Optional)</Label>
        <Textarea
          id="production-notes"
          placeholder="Any special instructions for manufacturing..."
          value={config.productionNotes || ""}
          onChange={(e) => updateConfig({ productionNotes: e.target.value })}
          rows={3}
          data-testid="textarea-production-notes"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="machining-requirements">Machining Requirements (Optional)</Label>
        <Textarea
          id="machining-requirements"
          placeholder="Specific machining or fabrication requirements..."
          value={config.machiningRequirements || ""}
          onChange={(e) => updateConfig({ machiningRequirements: e.target.value })}
          rows={3}
          data-testid="textarea-machining-requirements"
        />
      </div>
    </div>
  );
}
