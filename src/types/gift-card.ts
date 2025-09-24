export interface GiftCard {
  id: string;
  unique_code: string;
  title: string;
  message?: string | null;
  amount?: number | null;
  currency: string;
  sender_name?: string | null;
  recipient_name?: string | null;
  background_type: string;
  background_data: any;
  created_at: string;
  expires_at?: string | null;
}

export interface BackgroundOption {
  type: 'gradient' | 'pattern';
  id: string;
  name: string;
  preview: string;
  value: any;
}