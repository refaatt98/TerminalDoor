import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Trash2, Eye } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const ProjectImagesManager = () => {
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  // Fetch project images
  const { data: projectImages = [], isLoading } = useQuery({
    queryKey: ['project-images'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('project_images')
        .select('*')
        .eq('is_active', true)
        .order('uploaded_at', { ascending: false });

      if (error) throw error;
      return data;
    }
  });

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error('يرجى اختيار ملف صورة صالح');
        return;
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('حجم الملف كبير جداً (الحد الأقصى 5MB)');
        return;
      }

      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    try {
      const fileExt = selectedFile.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `projects/${fileName}`;

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('project-images')
        .upload(filePath, selectedFile, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) throw uploadError;

      // Add record to database
      const { error: dbError } = await supabase
        .from('project_images')
        .insert({
          file_name: selectedFile.name,
          file_path: filePath,
          file_size: selectedFile.size
        });

      if (dbError) throw dbError;

      toast.success('تم رفع الصورة بنجاح!');
      
      // Reset form and refresh data
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      queryClient.invalidateQueries({ queryKey: ['project-images'] });

    } catch (error) {
      console.error('Upload error:', error);
      toast.error(`خطأ في رفع الصورة: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (imageId: string, filePath: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الصورة؟')) return;

    try {
      // Delete from storage
      const { error: storageError } = await supabase.storage
        .from('project-images')
        .remove([filePath]);

      if (storageError) throw storageError;

      // Delete from database
      const { error: dbError } = await supabase
        .from('project_images')
        .delete()
        .eq('id', imageId);

      if (dbError) throw dbError;

      toast.success('تم حذف الصورة بنجاح!');
      queryClient.invalidateQueries({ queryKey: ['project-images'] });

    } catch (error) {
      console.error('Delete error:', error);
      toast.error(`خطأ في حذف الصورة: ${error.message}`);
    }
  };

  const getImageUrl = (filePath: string) => {
    const { data } = supabase.storage
      .from('project-images')
      .getPublicUrl(filePath);
    return data.publicUrl;
  };

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            رفع صور المشاريع
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            
            {selectedFile ? (
              <div className="space-y-4">
                <div className="w-64 h-64 mx-auto bg-muted rounded-lg overflow-hidden">
                  <img
                    src={URL.createObjectURL(selectedFile)}
                    alt="معاينة"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                </p>
                <div className="flex gap-2 justify-center">
                  <Button onClick={handleUpload} disabled={uploading}>
                    {uploading ? 'جارٍ الرفع...' : 'رفع الصورة'}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSelectedFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                  >
                    إلغاء
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                <p className="text-lg font-medium">اختر صورة للرفع</p>
                <p className="text-sm text-muted-foreground">
                  PNG, JPG, JPEG (حد أقصى 5MB)
                  <br />
                  الحجم المفضل: 250x250 بكسل أو أعلى
                </p>
                <Button onClick={() => fileInputRef.current?.click()}>
                  اختيار ملف
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Images Gallery */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5" />
            الصور المرفوعة ({projectImages.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <p className="mt-2 text-muted-foreground">جارٍ تحميل الصور...</p>
            </div>
          ) : projectImages.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">لا توجد صور مرفوعة</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {projectImages.map((image) => (
                <div key={image.id} className="group relative">
                  <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                    <img
                      src={getImageUrl(image.file_path)}
                      alt={image.file_name}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(image.id, image.file_path)}
                      className="h-8 w-8 p-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="mt-2">
                    <p className="text-xs text-muted-foreground truncate">
                      {image.file_name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {image.file_size ? `${(image.file_size / 1024 / 1024).toFixed(2)} MB` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectImagesManager;