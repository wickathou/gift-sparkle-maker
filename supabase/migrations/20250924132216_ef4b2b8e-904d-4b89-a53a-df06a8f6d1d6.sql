-- Create gift_cards table for storing virtual gift cards
CREATE TABLE public.gift_cards (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  unique_code TEXT NOT NULL UNIQUE DEFAULT gen_random_uuid()::text,
  title TEXT NOT NULL,
  message TEXT,
  amount DECIMAL(10,2),
  currency TEXT DEFAULT 'USD',
  sender_name TEXT,
  recipient_name TEXT,
  background_type TEXT NOT NULL CHECK (background_type IN ('image', 'video', 'gradient', 'pattern')),
  background_data JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE
);

-- Create index for faster lookups by unique_code
CREATE INDEX idx_gift_cards_unique_code ON public.gift_cards(unique_code);

-- Since no login is required, we'll make this table publicly accessible
-- Enable Row Level Security
ALTER TABLE public.gift_cards ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to read gift cards
CREATE POLICY "Anyone can view gift cards" 
ON public.gift_cards 
FOR SELECT 
USING (true);

-- Create policy to allow anyone to create gift cards
CREATE POLICY "Anyone can create gift cards" 
ON public.gift_cards 
FOR INSERT 
WITH CHECK (true);

-- Create function to generate a more user-friendly unique code
CREATE OR REPLACE FUNCTION generate_gift_card_code()
RETURNS TEXT AS $$
BEGIN
  RETURN upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
END;
$$ LANGUAGE plpgsql;

-- Update the table to use the custom code generator
ALTER TABLE public.gift_cards 
ALTER COLUMN unique_code SET DEFAULT generate_gift_card_code();