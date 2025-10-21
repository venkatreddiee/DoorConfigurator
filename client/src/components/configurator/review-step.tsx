import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { InsertOrderItem, CatalogProduct } from "@shared/schema";

interface ReviewStepProps {
  config: Partial<InsertOrderItem>;
  updateConfig: (updates: Partial<InsertOrderItem>) => void;
  product?: CatalogProduct;
}

export function ReviewStep({ config, product }: ReviewStepProps) {
  const specSections = [
    {
      title: "Basic Configuration",
      items: [
        { label: "Quantity", value: config.quantity },
        { label: "Opening Type", value: config.openingType?.replace(/_/g, " ") },
        { label: "Handed", value: config.handed },
        { label: "Orientation", value: config.orientation },
        { label: "Panel Type", value: config.panelType?.replace(/_/g, " ") },
      ]
    },
    {
      title: "Dimensions",
      items: [
        { label: "Width", value: config.width ? `${config.width} mm` : undefined },
        { label: "Height", value: config.height ? `${config.height} mm` : undefined },
        { label: "Thickness", value: config.thickness ? `${config.thickness} mm` : undefined },
        { label: "Sheet Thickness", value: config.sheetThickness ? `${config.sheetThickness} mm` : undefined },
        { label: "Tolerance", value: config.tolerance ? `±${config.tolerance} mm` : undefined },
      ]
    },
    {
      title: "Materials",
      items: [
        { label: "Core Material", value: config.coreMaterial?.replace(/_/g, " ") },
        { label: "Skin Material", value: config.skinMaterial?.replace(/_/g, " ") },
        { label: "Frame Material", value: config.frameMaterial?.replace(/_/g, " ") },
        { label: "Insulation", value: config.insulationType?.replace(/_/g, " ") },
      ]
    },
    {
      title: "Finish",
      items: [
        { label: "Finish Type", value: config.finishType?.replace(/_/g, " ") },
        { label: "RAL Code", value: config.ralCode },
        { label: "Finish Details", value: config.finishDetails },
        { label: "Threshold", value: config.thresholdType },
        { label: "Sill Material", value: config.sillMaterial?.replace(/_/g, " ") },
      ]
    },
    {
      title: "Hardware",
      items: [
        { 
          label: "Hinges", 
          value: config.hinges ? `${config.hinges.type} (${config.hinges.quantity}x, ${config.hinges.finish})` : undefined 
        },
        { 
          label: "Lock", 
          value: config.lock?.type?.replace(/_/g, " ") 
        },
        { 
          label: "Handle", 
          value: config.handle ? `${config.handle.type?.replace(/_/g, " ")} (${config.handle.finish})` : undefined 
        },
        { 
          label: "Closer", 
          value: config.closer?.type !== "none" ? config.closer?.type?.replace(/_/g, " ") : undefined 
        },
        { 
          label: "Panic Bar", 
          value: config.panicBar ? `Yes ${config.panicBarSpec ? `(${config.panicBarSpec})` : ""}` : "No" 
        },
      ]
    }
  ];

  if (config.hasGlass && config.panelType !== "solid") {
    specSections.push({
      title: "Glass Specifications",
      items: [
        { label: "Glass Type", value: config.glassType },
        { label: "Thickness", value: config.glassThickness ? `${config.glassThickness} mm` : undefined },
        { label: "Viewing Height", value: config.viewingHeightFromFloor ? `${config.viewingHeightFromFloor} mm from floor` : undefined },
      ]
    });
  }

  if (config.fireRating) {
    specSections.push({
      title: "Fire Rating",
      items: [
        { label: "Rating", value: config.fireRating ? `${config.fireRating} minutes` : undefined },
        { label: "Certification", value: config.fireCertification },
        { label: "Intumescent Seals", value: config.fireRatedSpec?.intumescentSeals ? "Yes" : "No" },
        { label: "Smoke Control", value: config.fireRatedSpec?.smokeControl ? "Yes" : "No" },
      ]
    });
  }

  if (config.cleanroomClass) {
    specSections.push({
      title: "Cleanroom Specifications",
      items: [
        { label: "ISO Class", value: config.cleanroomClass },
        { label: "Seal Class", value: config.cleanroomSpec?.sealClass },
        { label: "Flush Glazing", value: config.cleanroomSpec?.flushGlazing ? "Yes" : "No" },
        { label: "Sanitary Edges", value: config.cleanroomSpec?.sanitaryEdges ? "Yes" : "No" },
        { label: "Anti-microbial", value: config.cleanroomSpec?.antimicrobialFinish ? "Yes" : "No" },
      ]
    });
  }

  if (config.accessories && config.accessories.length > 0) {
    specSections.push({
      title: "Accessories",
      items: config.accessories.map(acc => ({ label: "", value: acc }))
    });
  }

  return (
    <div className="space-y-6">
      <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
        <h3 className="text-xl font-semibold text-foreground mb-2">Configuration Summary</h3>
        <p className="text-muted-foreground">
          Review your door configuration before proceeding to order details
        </p>
      </div>

      {product && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              <span>Product Information</span>
              <Badge variant="secondary">{product.productFamily.replace(/_/g, " ")}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Name:</span>
              <span className="font-medium">{product.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Model Code:</span>
              <span className="font-mono">{product.modelCode}</span>
            </div>
          </CardContent>
        </Card>
      )}

      {specSections.map((section, idx) => (
        <Card key={idx}>
          <CardHeader>
            <CardTitle className="text-lg">{section.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {section.items.map((item, itemIdx) => (
                item.value && (
                  <div key={itemIdx}>
                    {item.label && (
                      <div className="flex justify-between items-start">
                        <span className="text-muted-foreground">{item.label}:</span>
                        <span className="font-medium text-right capitalize">{item.value}</span>
                      </div>
                    )}
                    {!item.label && (
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        <span className="text-sm">{item.value}</span>
                      </div>
                    )}
                    {itemIdx < section.items.filter(i => i.value).length - 1 && (
                      <Separator className="mt-3" />
                    )}
                  </div>
                )
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {config.productionNotes && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Production Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{config.productionNotes}</p>
          </CardContent>
        </Card>
      )}

      {config.machiningRequirements && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Machining Requirements</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{config.machiningRequirements}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
