import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { InsertOrderItem, CatalogProduct } from "@shared/schema";

interface HardwareStepProps {
  config: Partial<InsertOrderItem>;
  updateConfig: (updates: Partial<InsertOrderItem>) => void;
  product?: CatalogProduct;
}

export function HardwareStep({ config, updateConfig, product }: HardwareStepProps) {
  return (
    <div className="space-y-6">
      {/* Hinges */}
      <div className="space-y-4 p-4 border rounded-md">
        <h4 className="font-semibold text-sm">Hinges</h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="hinge-type">Type</Label>
            <Select
              value={config.hinges?.type || "butt"}
              onValueChange={(type) => updateConfig({
                hinges: { ...config.hinges, type, quantity: config.hinges?.quantity || 3, finish: config.hinges?.finish || "satin" }
              })}
            >
              <SelectTrigger id="hinge-type" data-testid="select-hinge-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="butt">Butt Hinges</SelectItem>
                <SelectItem value="continuous">Continuous (Piano)</SelectItem>
                <SelectItem value="concealed">Concealed</SelectItem>
                <SelectItem value="spring">Spring Loaded</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hinge-quantity">Quantity</Label>
            <Input
              id="hinge-quantity"
              type="number"
              min="2"
              max="6"
              value={config.hinges?.quantity || 3}
              onChange={(e) => updateConfig({
                hinges: { ...config.hinges, type: config.hinges?.type || "butt", quantity: parseInt(e.target.value), finish: config.hinges?.finish || "satin" }
              })}
              data-testid="input-hinge-quantity"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="hinge-finish">Finish</Label>
            <Select
              value={config.hinges?.finish || "satin"}
              onValueChange={(finish) => updateConfig({
                hinges: { ...config.hinges, type: config.hinges?.type || "butt", quantity: config.hinges?.quantity || 3, finish }
              })}
            >
              <SelectTrigger id="hinge-finish" data-testid="select-hinge-finish">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="satin">Satin</SelectItem>
                <SelectItem value="polished">Polished</SelectItem>
                <SelectItem value="bronze">Bronze</SelectItem>
                <SelectItem value="black">Black</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Lock */}
      <div className="space-y-4 p-4 border rounded-md">
        <h4 className="font-semibold text-sm">Lock</h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="lock-type">Lock Type</Label>
            <Select
              value={config.lock?.type || "mortise"}
              onValueChange={(type) => updateConfig({
                lock: { ...config.lock, type }
              })}
            >
              <SelectTrigger id="lock-type" data-testid="select-lock-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mortise">Mortise Lock</SelectItem>
                <SelectItem value="cylinder">Cylinder Lock</SelectItem>
                <SelectItem value="deadbolt">Deadbolt</SelectItem>
                <SelectItem value="magnetic">Magnetic Lock</SelectItem>
                <SelectItem value="electronic">Electronic Lock</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="master-key">Master Key Info (Optional)</Label>
            <Input
              id="master-key"
              placeholder="Master key system details..."
              value={config.lock?.masterKeyInfo || ""}
              onChange={(e) => updateConfig({
                lock: { ...config.lock, type: config.lock?.type || "mortise", masterKeyInfo: e.target.value }
              })}
              data-testid="input-master-key"
            />
          </div>
        </div>
      </div>

      {/* Handle */}
      <div className="space-y-4 p-4 border rounded-md">
        <h4 className="font-semibold text-sm">Handle</h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="handle-type">Type</Label>
            <Select
              value={config.handle?.type || "lever"}
              onValueChange={(type) => updateConfig({
                handle: { ...config.handle, type, finish: config.handle?.finish || "satin" }
              })}
            >
              <SelectTrigger id="handle-type" data-testid="select-handle-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="lever">Lever Handle</SelectItem>
                <SelectItem value="knob">Knob</SelectItem>
                <SelectItem value="pull">Pull Handle</SelectItem>
                <SelectItem value="push_plate">Push Plate</SelectItem>
                <SelectItem value="flush_pull">Flush Pull</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="handle-finish">Finish</Label>
            <Select
              value={config.handle?.finish || "satin"}
              onValueChange={(finish) => updateConfig({
                handle: { ...config.handle, type: config.handle?.type || "lever", finish }
              })}
            >
              <SelectTrigger id="handle-finish" data-testid="select-handle-finish">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="satin">Satin Nickel</SelectItem>
                <SelectItem value="polished">Polished Chrome</SelectItem>
                <SelectItem value="bronze">Oil Rubbed Bronze</SelectItem>
                <SelectItem value="black">Matte Black</SelectItem>
                <SelectItem value="brass">Polished Brass</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Door Closer */}
      <div className="space-y-4 p-4 border rounded-md">
        <h4 className="font-semibold text-sm">Door Closer</h4>
        
        <div className="space-y-2">
          <Label htmlFor="closer-type">Closer Type</Label>
          <Select
            value={config.closer?.type || "none"}
            onValueChange={(type) => updateConfig({
              closer: { type }
            })}
          >
            <SelectTrigger id="closer-type" data-testid="select-closer-type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="hydraulic">Hydraulic</SelectItem>
              <SelectItem value="concealed">Concealed</SelectItem>
              <SelectItem value="overhead">Overhead</SelectItem>
              <SelectItem value="floor_spring">Floor Spring</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Panic Bar */}
      <div className="space-y-4 p-4 border rounded-md">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="panic-bar"
            checked={config.panicBar || false}
            onCheckedChange={(checked) => updateConfig({ panicBar: checked as boolean })}
            data-testid="checkbox-panic-bar"
          />
          <Label htmlFor="panic-bar" className="font-semibold text-sm cursor-pointer">
            Panic Bar / Exit Device
          </Label>
        </div>

        {config.panicBar && (
          <div className="space-y-2 mt-4">
            <Label htmlFor="panic-bar-spec">Specification (EN/IS Standard)</Label>
            <Input
              id="panic-bar-spec"
              placeholder="e.g., EN 179, IS 3814..."
              value={config.panicBarSpec || ""}
              onChange={(e) => updateConfig({ panicBarSpec: e.target.value })}
              data-testid="input-panic-bar-spec"
            />
          </div>
        )}
      </div>

      {/* Accessories */}
      <div className="space-y-4 p-4 border rounded-md">
        <h4 className="font-semibold text-sm">Additional Accessories</h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            "Door Stop",
            "Kick Plate",
            "Vision Panel Grill",
            "Louvers",
            "Transfer Grills",
            "Smoke Seals",
            "Automatic Opener",
            "Magnetic Catch"
          ].map((accessory) => (
            <div key={accessory} className="flex items-center space-x-2">
              <Checkbox
                id={accessory.toLowerCase().replace(/\s+/g, "-")}
                checked={(config.accessories || []).includes(accessory)}
                onCheckedChange={(checked) => {
                  const current = config.accessories || [];
                  updateConfig({
                    accessories: checked
                      ? [...current, accessory]
                      : current.filter(a => a !== accessory)
                  });
                }}
                data-testid={`checkbox-accessory-${accessory.toLowerCase().replace(/\s+/g, "-")}`}
              />
              <Label
                htmlFor={accessory.toLowerCase().replace(/\s+/g, "-")}
                className="font-normal cursor-pointer"
              >
                {accessory}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
