-- Create colors table for RAL color management
CREATE TABLE public.colors (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  ral_code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  hex_color TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.colors ENABLE ROW LEVEL SECURITY;

-- Create policies for color access
CREATE POLICY "Anyone can view active colors" 
ON public.colors 
FOR SELECT 
USING (is_active = true);

CREATE POLICY "Admin can manage colors" 
ON public.colors 
FOR ALL 
USING (true);

-- Add trigger for automatic timestamp updates
CREATE TRIGGER update_colors_updated_at
BEFORE UPDATE ON public.colors
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default RAL colors
INSERT INTO public.colors (ral_code, name, hex_color) VALUES
('RAL 9010', 'أبيض نقي', '#F8F6F0'),
('RAL 9005', 'أسود غامق', '#0E0E10'),
('RAL 8017', 'بني شوكولاته', '#49332B'),
('RAL 7035', 'رمادي فاتح', '#CBD0CC'),
('RAL 1036', 'ذهبي لؤلؤي', '#705335'),
('RAL 9006', 'فضي أبيض', '#A0A0A0'),
('RAL 6005', 'أخضر طحلبي', '#114232'),
('RAL 5010', 'أزرق نيلي', '#004F7C'),
('RAL 3004', 'أحمر أرجواني', '#751A25'),
('RAL 2004', 'برتقالي نقي', '#E75B12');