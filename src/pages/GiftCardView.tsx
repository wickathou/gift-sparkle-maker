import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { GiftCardPreview } from '@/components/gift-card/GiftCardPreview';
import { supabase } from '@/integrations/supabase/client';
import { GiftCard } from '@/types/gift-card';
import { Loader2, ArrowLeft, Gift, Calendar, User } from 'lucide-react';

export const GiftCardView: React.FC = () => {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const [giftCard, setGiftCard] = useState<GiftCard | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGiftCard = async () => {
      if (!code) {
        setError('No gift card code provided');
        setIsLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('gift_cards')
          .select('*')
          .eq('unique_code', code)
          .maybeSingle();

        if (error) throw error;

        if (!data) {
          setError('Gift card not found');
        } else {
          setGiftCard(data);
        }
      } catch (err) {
        console.error('Error fetching gift card:', err);
        setError('Failed to load gift card');
      } finally {
        setIsLoading(false);
      }
    };

    fetchGiftCard();
  }, [code]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
          <p className="text-muted-foreground">Loading your gift card...</p>
        </div>
      </div>
    );
  }

  if (error || !giftCard) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="max-w-md mx-auto p-8 text-center space-y-4">
          <div className="text-6xl mb-4">😔</div>
          <h1 className="text-2xl font-bold">Gift Card Not Found</h1>
          <p className="text-muted-foreground">
            {error || 'This gift card doesn\'t exist or may have been removed.'}
          </p>
          <Button onClick={() => navigate('/')} className="w-full">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Home
          </Button>
        </Card>
      </div>
    );
  }

  const isExpired = giftCard.expires_at && new Date(giftCard.expires_at) < new Date();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-3xl font-bold text-primary">
              <Gift className="h-10 w-10" />
              You've Received a Gift Card!
            </div>
            <p className="text-xl text-muted-foreground">
              Someone special has sent you a beautiful gift
            </p>
          </div>

          {/* Gift Card Display */}
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <GiftCardPreview
                title={giftCard.title}
                message={giftCard.message || ''}
                amount={giftCard.amount || 0}
                currency={giftCard.currency}
                senderName={giftCard.sender_name || ''}
                recipientName={giftCard.recipient_name || ''}
                backgroundType={giftCard.background_type}
                backgroundData={giftCard.background_data}
              />
              
              {isExpired && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-center">
                  <p className="text-destructive font-medium">
                    ⚠️ This gift card has expired
                  </p>
                </div>
              )}
            </div>

            {/* Gift Card Details */}
            <Card className="p-6 space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">{giftCard.title}</h2>
                
                {giftCard.message && (
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="text-muted-foreground text-sm mb-2">Message:</p>
                    <p className="leading-relaxed">{giftCard.message}</p>
                  </div>
                )}

                {giftCard.amount && (
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Value</p>
                    <div className="text-4xl font-bold text-primary">
                      {giftCard.currency === 'USD' ? '$' : giftCard.currency}{giftCard.amount}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 text-sm">
                  {giftCard.sender_name && (
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-muted-foreground">From</p>
                        <p className="font-medium">{giftCard.sender_name}</p>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-muted-foreground">Created</p>
                      <p className="font-medium">
                        {new Date(giftCard.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/30 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-2">Gift Card Code</p>
                  <p className="font-mono text-lg font-bold text-center bg-background rounded px-3 py-2">
                    {giftCard.unique_code}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t space-y-3">
                <Button onClick={() => navigate('/')} variant="outline" className="w-full">
                  <Gift className="mr-2 h-4 w-4" />
                  Create Your Own Gift Card
                </Button>
                
                <p className="text-xs text-muted-foreground text-center">
                  Made with ❤️ using Gift Sparkle Maker
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GiftCardView;