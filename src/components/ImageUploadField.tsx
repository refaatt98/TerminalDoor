import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Link2, X, Image } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
}

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  value,
  onChange,
  required = false,
  placeholder
}) => {
  const [urlInput, setUrlInput] = useState(value);
  const [activeTab, setActiveTab] = useState("url");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error("يرجى اختيار ملف صورة صالح");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("حجم الملف كبير جداً. الحد الأقصى 5 ميجابايت");
      return;
    }

    try {
      const ext = file.name.split('.').pop();
      const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const filePath = `products/${filename}`;

      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath);

      onChange(data.publicUrl);
      toast.success("تم رفع الصورة بنجاح!");
      
    } catch (error: any) {
      toast.error(`حدث خطأ أثناء رفع الصورة: ${error?.message || ''}`);
      console.error("Upload error:", error);
    }
  };

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      onChange(urlInput.trim());
      toast.success("تم حفظ رابط الصورة!");
    }
  };

  const handleClear = () => {
    onChange("");
    setUrlInput("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4">
      <Label className="text-lg font-semibold text-foreground">
        {label} {required && "*"}
      </Label>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="url" className="flex items-center gap-2">
            <Link2 className="w-4 h-4" />
            رابط
          </TabsTrigger>
          <TabsTrigger value="upload" className="flex items-center gap-2">
            <Upload className="w-4 h-4" />
            رفع ملف
          </TabsTrigger>
        </TabsList>

        <TabsContent value="url" className="space-y-3">
          <div className="flex gap-2">
            <Input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder={placeholder || "https://example.com/image.jpg"}
              className="h-12 text-lg border-2 focus:border-primary"
            />
            <Button
              type="button"
              onClick={handleUrlSubmit}
              variant="outline"
              className="px-4"
            >
              حفظ
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="upload" className="space-y-3">
          <div className="flex flex-col gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            <Button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
              className="h-12 text-lg border-2 border-dashed hover:border-primary"
            >
              <Upload className="w-5 h-5 mr-2" />
              اختيار صورة من الجهاز
            </Button>
            <p className="text-sm text-muted-foreground text-center">
              PNG, JPG, JPEG - حد أقصى 5 ميجابايت
            </p>
          </div>
        </TabsContent>
      </Tabs>

      {value && (
        <div className="space-y-3">
          <div className="relative p-4 border-2 rounded-lg bg-white border-primary/20">
            <Button
              type="button"
              onClick={handleClear}
              variant="ghost"
              size="sm"
              className="absolute top-3 right-3 h-8 w-8 p-0 bg-destructive/10 hover:bg-destructive/20 z-10"
            >
              <X className="h-4 w-4" />
            </Button>
            <img 
              src={value} 
              alt="معاينة الصورة" 
              className="w-full h-64 object-cover rounded-lg border-2 border-secondary/30"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <p className="text-sm text-muted-foreground break-all p-2 bg-secondary/10 rounded">
            {value}
          </p>
        </div>
      )}
    </div>
  );
};

export default ImageUploadField;