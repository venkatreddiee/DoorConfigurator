import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ArrowRight, Save, Send } from "lucide-react";
import { DoorPreview } from "@/components/door-preview";
import { BasicInfoStep } from "@/components/configurator/basic-info-step";
import { DimensionsStep } from "@/components/configurator/dimensions-step";
import { MaterialsStep } from "@/components/configurator/materials-step";
import { HardwareStep } from "@/components/configurator/hardware-step";
import { SpecialFieldsStep } from "@/components/configurator/special-fields-step";
import { ReviewStep } from "@/components/configurator/review-step";
import type { CatalogProduct, InsertOrderItem } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";

const STEPS = [
  { id: 1, name: "Basic Info", component: BasicInfoStep },
  { id: 2, name: "Dimensions", component: DimensionsStep },
  { id: 3, name: "Materials & Finish", component: MaterialsStep },
  { id: 4, name: "Hardware", component: HardwareStep },
  { id: 5, name: "Special Fields", component: SpecialFieldsStep },
  { id: 6, name: "Review", component: ReviewStep },
];

export default function Configurator() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [productId, setProductId] = useState<string | null>(null);
  
  // Configuration state
  const [config, setConfig] = useState<Partial<InsertOrderItem>>({
    quantity: 1,
    width: 900,
    height: 2100,
    thickness: 50,
    panelType: "solid",
    hasGlass: false,
  });

  // Get product ID from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("product");
    if (id) {
      setProductId(id);
    }
  }, []);

  const { data: product } = useQuery<CatalogProduct>({
    queryKey: ["/api/products", productId],
    enabled: !!productId,
  });

  const updateConfig = (updates: Partial<InsertOrderItem>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const saveDraftMutation = useMutation({
    mutationFn: async () => {
      // Will save to draft order in backend
      return await apiRequest("POST", "/api/orders/draft", {
        items: [{ ...config, catalogProductId: productId, productFamily: product?.productFamily }]
      });
    },
    onSuccess: () => {
      toast({
        title: "Draft saved",
        description: "Your configuration has been saved as a draft",
      });
    },
  });

  const CurrentStepComponent = STEPS[currentStep - 1].component;
  const progress = ((currentStep - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/catalog")}
            className="mb-4"
            data-testid="button-back-to-catalog"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Catalog
          </Button>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Door Configurator</h1>
              {product && (
                <p className="text-muted-foreground mt-1">
                  {product.name} <span className="font-mono text-sm">({product.modelCode})</span>
                </p>
              )}
            </div>
            <Button
              variant="outline"
              onClick={() => saveDraftMutation.mutate()}
              disabled={saveDraftMutation.isPending}
              data-testid="button-save-draft"
            >
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
          </div>
        </div>

        {/* Progress Stepper */}
        <div className="mb-8">
          <div className="mb-4">
            <Progress value={progress} className="h-2" />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {STEPS.map((step) => (
              <Badge
                key={step.id}
                variant={currentStep === step.id ? "default" : currentStep > step.id ? "secondary" : "outline"}
                className="cursor-pointer"
                onClick={() => setCurrentStep(step.id)}
                data-testid={`badge-step-${step.id}`}
              >
                {step.id}. {step.name}
              </Badge>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Configuration Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{STEPS[currentStep - 1].name}</CardTitle>
                <CardDescription>
                  Step {currentStep} of {STEPS.length}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <CurrentStepComponent
                  config={config}
                  updateConfig={updateConfig}
                  product={product}
                />

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                    data-testid="button-previous-step"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Previous
                  </Button>
                  
                  {currentStep < STEPS.length ? (
                    <Button
                      onClick={handleNext}
                      data-testid="button-next-step"
                    >
                      Next
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      onClick={() => navigate("/order-review")}
                      data-testid="button-proceed-to-review"
                    >
                      Proceed to Review
                      <Send className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Live Preview */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Live Preview</CardTitle>
                  <CardDescription>Real-time door visualization</CardDescription>
                </CardHeader>
                <CardContent>
                  <DoorPreview
                    width={config.width}
                    height={config.height}
                    thickness={config.thickness}
                    panelType={config.panelType}
                    hasGlass={config.hasGlass}
                    ralCode={config.ralCode}
                    openingType={config.openingType}
                    hinges={config.hinges}
                    handle={config.handle}
                  />

                  {/* Quick Specs */}
                  <div className="mt-6 p-4 bg-muted rounded-md space-y-2 text-sm">
                    <h4 className="font-semibold text-foreground">Quick Specs</h4>
                    <div className="space-y-1 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Dimensions:</span>
                        <span className="font-mono">{config.width} × {config.height} mm</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Thickness:</span>
                        <span className="font-mono">{config.thickness} mm</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Quantity:</span>
                        <span className="font-mono">{config.quantity}</span>
                      </div>
                      {config.ralCode && (
                        <div className="flex justify-between">
                          <span>Color:</span>
                          <span className="font-mono">{config.ralCode}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
