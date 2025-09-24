import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { BackgroundSelector } from './BackgroundSelector';
import { GiftCardPreview } from './GiftCardPreview';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Gift, Share2 } from 'lucide-react';

interface GiftCardData {
  title: string;
  message: string;
  amount: string;
  currency: string;
  senderName: string;
  recipientName: string;
  backgroundType: string;
  backgroundData: any;
}

export const GiftCardForm: React.FC = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [createdCard, setCreatedCard] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<GiftCardData>({
    title: 'Happy Birthday!',
    message: 'Hope you have a wonderful day filled with joy and happiness!',
    amount: '50',
    currency: 'USD',
    senderName: '',
    recipientName: '',
    backgroundType: 'gradient',
    backgroundData: { gradientType: 'magic' }
  });

  const handleInputChange = (field: keyof GiftCardData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleBackgroundChange = (type: string, data: any) => {
    setFormData(prev => ({
      ...prev,
      backgroundType: type,
      backgroundData: data
    }));
  };

  const createGiftCard = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('gift_cards')
        .insert({
          title: formData.title,
          message: formData.message,
          amount: parseFloat(formData.amount) || null,
          currency: formData.currency,
          sender_name: formData.senderName,
          recipient_name: formData.recipientName,
          background_type: formData.backgroundType,
          background_data: formData.backgroundData
        })
        .select('unique_code')
        .single();

      if (error) throw error;

      setCreatedCard(data.unique_code);
      toast({
        title: 'Gift Card Created!',
        description: 'Your gift card has been created successfully.',
      });
    } catch (error) {
      console.error('Error creating gift card:', error);
      toast({
        title: 'Error',
        description: 'Failed to create gift card. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyGiftCardUrl = () => {
    const url = `${window.location.origin}/card/${createdCard}`;
    navigator.clipboard.writeText(url);
    toast({
      title: 'Link Copied!',
      description: 'Gift card link has been copied to clipboard.',
    });
  };

  const createNewCard = () => {
    setCreatedCard(null);
    setFormData({
      title: 'Happy Birthday!',
      message: 'Hope you have a wonderful day filled with joy and happiness!',
      amount: '50',
      currency: 'USD',
      senderName: '',
      recipientName: '',
      backgroundType: 'gradient',
      backgroundData: { gradientType: 'magic' }
    });
  };

  if (createdCard) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-2xl font-bold text-primary">
            <Gift className="h-8 w-8" />
            Gift Card Created!
          </div>
          <p className="text-muted-foreground">
            Your beautiful gift card is ready to share
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <GiftCardPreview
            title={formData.title}
            message={formData.message}
            amount={parseFloat(formData.amount) || 0}
            currency={formData.currency}
            senderName={formData.senderName}
            recipientName={formData.recipientName}
            backgroundType={formData.backgroundType}
            backgroundData={formData.backgroundData}
          />

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Share2 className="h-5 w-5" />
                Share Your Gift Card
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Gift Card URL</Label>
                <div className="flex gap-2">
                  <Input
                    value={`${window.location.origin}/card/${createdCard}`}
                    readOnly
                    className="font-mono text-sm"
                  />
                  <Button onClick={copyGiftCardUrl} variant="outline">
                    Copy
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Gift Card Code</Label>
                <Input
                  value={createdCard}
                  readOnly
                  className="font-mono text-lg font-bold text-center"
                />
              </div>

              <div className="pt-4 space-y-2">
                <Button onClick={createNewCard} variant="outline" className="w-full">
                  Create Another Card
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Your gift card link will work forever
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 text-3xl font-bold text-primary">
          <Gift className="h-10 w-10" />
          Gift Sparkle Maker
        </div>
        <p className="text-xl text-muted-foreground">
          Create beautiful virtual gift cards with unique URLs
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Gift Card Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Happy Birthday!"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    placeholder="50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Input
                    id="currency"
                    value={formData.currency}
                    onChange={(e) => handleInputChange('currency', e.target.value)}
                    placeholder="USD"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="Write a heartfelt message..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sender">From (Your Name)</Label>
                  <Input
                    id="sender"
                    value={formData.senderName}
                    onChange={(e) => handleInputChange('senderName', e.target.value)}
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="recipient">To (Recipient)</Label>
                  <Input
                    id="recipient"
                    value={formData.recipientName}
                    onChange={(e) => handleInputChange('recipientName', e.target.value)}
                    placeholder="Recipient name"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <BackgroundSelector
                onBackgroundChange={handleBackgroundChange}
                currentBackground={formData.backgroundData}
              />
            </CardContent>
          </Card>

          <Button 
            onClick={createGiftCard} 
            disabled={isLoading || !formData.title}
            className="w-full"
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Gift Card...
              </>
            ) : (
              <>
                <Gift className="mr-2 h-4 w-4" />
                Create Gift Card
              </>
            )}
          </Button>
        </div>

        {/* Preview */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-center">Preview</h3>
          <GiftCardPreview
            title={formData.title}
            message={formData.message}
            amount={parseFloat(formData.amount) || 0}
            currency={formData.currency}
            senderName={formData.senderName}
            recipientName={formData.recipientName}
            backgroundType={formData.backgroundType}
            backgroundData={formData.backgroundData}
          />
        </div>
      </div>
    </div>
  );
};