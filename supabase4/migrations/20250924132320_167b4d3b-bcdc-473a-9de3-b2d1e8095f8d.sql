-- Fix the function search path security warning
-- Update the function to have an immutable search path
CREATE OR REPLACE FUNCTION generate_gift_card_code()
RETURNS TEXT AS $$
BEGIN
  RETURN upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
END;
$$ LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public;