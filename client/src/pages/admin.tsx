import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Upload, Download, Settings, Database, FileSpreadsheet, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { apiRequest } from "@/lib/queryClient";

export default function Admin() {
  const { toast } = useToast();
  const [excelFile, setExcelFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const uploadExcelMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      return await apiRequest("POST", "/api/admin/import-catalog", formData);
    },
    onSuccess: () => {
      toast({
        title: "Catalog imported",
        description: "Product catalog has been successfully updated",
      });
      setExcelFile(null);
      setUploadProgress(0);
    },
    onError: (error: any) => {
      toast({
        title: "Import failed",
        description: error.message || "Failed to import catalog",
        variant: "destructive",
      });
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
          file.type === "application/vnd.ms-excel") {
        setExcelFile(file);
      } else {
        toast({
          title: "Invalid file type",
          description: "Please select an Excel file (.xlsx or .xls)",
          variant: "destructive",
        });
      }
    }
  };

  const handleUpload = () => {
    if (excelFile) {
      uploadExcelMutation.mutate(excelFile);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Admin Portal</h1>
          <p className="text-lg text-muted-foreground">
            Manage catalog, settings, and system configuration
          </p>
        </div>

        <Tabs defaultValue="catalog" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:w-auto">
            <TabsTrigger value="catalog" data-testid="tab-catalog">
              <Database className="mr-2 h-4 w-4" />
              Catalog Import
            </TabsTrigger>
            <TabsTrigger value="settings" data-testid="tab-settings">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Catalog Import Tab */}
          <TabsContent value="catalog">
            <div className="space-y-6">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Excel Import Instructions</AlertTitle>
                <AlertDescription>
                  Upload an Excel file with product specifications. Required columns: Model Code, Product Family, Name, Min Width, Max Width, Min Height, Max Height. Optional: Fire Ratings, Cleanroom Classes, Base Price.
                </AlertDescription>
              </Alert>

              <Card>
                <CardHeader>
                  <CardTitle>Upload Product Catalog</CardTitle>
                  <CardDescription>
                    Import products from Excel spreadsheet to populate the catalog
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* File Upload */}
                  <div className="space-y-2">
                    <Label htmlFor="excel-file">Excel File</Label>
                    <div className="flex gap-4">
                      <Input
                        id="excel-file"
                        type="file"
                        accept=".xlsx,.xls"
                        onChange={handleFileChange}
                        data-testid="input-excel-file"
                      />
                      <Button
                        onClick={handleUpload}
                        disabled={!excelFile || uploadExcelMutation.isPending}
                        data-testid="button-upload-catalog"
                      >
                        <Upload className="mr-2 h-4 w-4" />
                        {uploadExcelMutation.isPending ? "Uploading..." : "Upload"}
                      </Button>
                    </div>
                    {excelFile && (
                      <p className="text-sm text-muted-foreground">
                        Selected: {excelFile.name} ({(excelFile.size / 1024).toFixed(2)} KB)
                      </p>
                    )}
                  </div>

                  {/* Download Template */}
                  <div className="pt-6 border-t">
                    <h3 className="text-sm font-semibold mb-3">Download Template</h3>
                    <Button variant="outline" data-testid="button-download-template">
                      <Download className="mr-2 h-4 w-4" />
                      Download Excel Template
                    </Button>
                    <p className="text-sm text-muted-foreground mt-2">
                      Get a pre-formatted template with all required columns
                    </p>
                  </div>

                  {/* Recent Imports */}
                  <div className="pt-6 border-t">
                    <h3 className="text-sm font-semibold mb-3">Recent Imports</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-muted rounded-md">
                        <div className="flex items-center gap-3">
                          <FileSpreadsheet className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium">No imports yet</p>
                            <p className="text-xs text-muted-foreground">Upload your first catalog</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Email Configuration</CardTitle>
                  <CardDescription>
                    Configure notification emails for orders (to be added later)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="sales-email">Sales Email</Label>
                    <Input
                      id="sales-email"
                      type="email"
                      placeholder="sales@doorwin.com"
                      disabled
                      data-testid="input-sales-email"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-email">Admin Email</Label>
                    <Input
                      id="admin-email"
                      type="email"
                      placeholder="admin@doorwin.com"
                      disabled
                      data-testid="input-admin-email"
                    />
                  </div>
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Email functionality will be enabled after core features are tested
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Terms & Conditions</CardTitle>
                  <CardDescription>
                    Manage terms and conditions displayed during checkout
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" disabled data-testid="button-manage-terms">
                    Manage Terms
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    Feature coming soon
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
