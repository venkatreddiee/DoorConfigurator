import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { InsertOrderItem, CatalogProduct } from "@shared/schema";

interface BasicInfoStepProps {
  config: Partial<InsertOrderItem>;
  updateConfig: (updates: Partial<InsertOrderItem>) => void;
  product?: CatalogProduct;
}

export function BasicInfoStep({ config, updateConfig, product }: BasicInfoStepProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="quantity">Quantity *</Label>
          <Input
            id="quantity"
            type="number"
            min="1"
            value={config.quantity || 1}
            onChange={(e) => updateConfig({ quantity: parseInt(e.target.value) })}
            data-testid="input-quantity"
          />
          <p className="text-xs text-muted-foreground">Number of units to order</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="opening-type">Opening Type *</Label>
          <Select
            value={config.openingType || "single_leaf"}
            onValueChange={(value) => updateConfig({ openingType: value as any })}
          >
            <SelectTrigger id="opening-type" data-testid="select-opening-type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single_leaf">Single Leaf</SelectItem>
              <SelectItem value="double_leaf">Double Leaf</SelectItem>
              <SelectItem value="sliding">Sliding</SelectItem>
              <SelectItem value="revolving">Revolving</SelectItem>
              <SelectItem value="pass_box">Pass Box</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label>Handed</Label>
          <RadioGroup
            value={config.handed || "right"}
            onValueChange={(value) => updateConfig({ handed: value })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="left" id="left" data-testid="radio-handed-left" />
              <Label htmlFor="left" className="font-normal cursor-pointer">Left Handed</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="right" id="right" data-testid="radio-handed-right" />
              <Label htmlFor="right" className="font-normal cursor-pointer">Right Handed</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label>Orientation</Label>
          <RadioGroup
            value={config.orientation || "inward"}
            onValueChange={(value) => updateConfig({ orientation: value as any })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="inward" id="inward" data-testid="radio-orientation-inward" />
              <Label htmlFor="inward" className="font-normal cursor-pointer">Inward Opening</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="outward" id="outward" data-testid="radio-orientation-outward" />
              <Label htmlFor="outward" className="font-normal cursor-pointer">Outward Opening</Label>
            </div>
          </RadioGroup>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="panel-type">Panel Type</Label>
        <Select
          value={config.panelType || "solid"}
          onValueChange={(value) => updateConfig({ panelType: value as any })}
        >
          <SelectTrigger id="panel-type" data-testid="select-panel-type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="solid">Solid Panel</SelectItem>
            <SelectItem value="glazed">Glazed (Full Glass)</SelectItem>
            <SelectItem value="vision_panel">Vision Panel</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {(config.panelType === "glazed" || config.panelType === "vision_panel") && (
        <div className="p-4 border rounded-md bg-muted/30 space-y-4">
          <h4 className="font-medium text-sm">Glass Specifications</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="glass-type">Glass Type</Label>
              <Select
                value={config.glassType || "tempered"}
                onValueChange={(value) => updateConfig({ glassType: value, hasGlass: true })}
              >
                <SelectTrigger id="glass-type" data-testid="select-glass-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tempered">Tempered</SelectItem>
                  <SelectItem value="insulated">Insulated</SelectItem>
                  <SelectItem value="esg">ESG (Toughened)</SelectItem>
                  <SelectItem value="laminated">Laminated</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="glass-thickness">Glass Thickness (mm)</Label>
              <Input
                id="glass-thickness"
                type="number"
                min="4"
                max="20"
                value={config.glassThickness || 6}
                onChange={(e) => updateConfig({ glassThickness: parseInt(e.target.value) })}
                data-testid="input-glass-thickness"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="viewing-height">Viewing Height from Floor (mm)</Label>
              <Input
                id="viewing-height"
                type="number"
                min="800"
                max="1500"
                value={config.viewingHeightFromFloor || 1100}
                onChange={(e) => updateConfig({ viewingHeightFromFloor: parseInt(e.target.value) })}
                data-testid="input-viewing-height"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
