import React from 'react';
import { Card } from '@/components/ui/card';

interface GiftCardPreviewProps {
  title: string;
  message: string;
  amount: number;
  currency: string;
  senderName: string;
  recipientName: string;
  backgroundType: string;
  backgroundData: any;
}

const getBackgroundStyle = (type: string, data: any) => {
  switch (type) {
    case 'gradient':
      const gradientMap: Record<string, string> = {
        magic: 'var(--gradient-magic)',
        ocean: 'var(--gradient-ocean)',
        sunset: 'var(--gradient-sunset)',
        forest: 'var(--gradient-forest)'
      };
      return {
        background: gradientMap[data?.gradientType] || gradientMap.magic
      };
    case 'image':
      return {
        backgroundImage: `url(${data?.url})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      };
    case 'video':
      return {
        background: 'linear-gradient(135deg, #667eea, #764ba2)'
      };
    case 'pattern':
      const baseGradient = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
      return {
        background: baseGradient
      };
    default:
      return {
        background: 'var(--gradient-magic)'
      };
  }
};

const getPatternOverlay = (patternType: string) => {
  const patterns: Record<string, string> = {
    hearts: '💕',
    stars: '⭐',
    confetti: '🎉'
  };
  return patterns[patternType] || '';
};

export const GiftCardPreview: React.FC<GiftCardPreviewProps> = ({
  title,
  message,
  amount,
  currency,
  senderName,
  recipientName,
  backgroundType,
  backgroundData
}) => {
  const backgroundStyle = getBackgroundStyle(backgroundType, backgroundData);
  const isVideo = backgroundType === 'video' && backgroundData?.url;
  const patternEmoji = backgroundType === 'pattern' ? getPatternOverlay(backgroundData?.patternType) : '';

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="relative overflow-hidden aspect-[3/4] shadow-2xl">
        {/* Background */}
        <div className="absolute inset-0" style={backgroundStyle}>
          {isVideo && (
            <iframe
              src={backgroundData.url.replace('watch?v=', 'embed/')}
              className="absolute inset-0 w-full h-full object-cover"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          )}
          {patternEmoji && (
            <div className="absolute inset-0 opacity-20 text-6xl flex flex-wrap justify-center items-center gap-8 overflow-hidden">
              {Array.from({ length: 20 }, (_, i) => (
                <span key={i} className="animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}>
                  {patternEmoji}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-between p-6 text-white">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold drop-shadow-lg">{title || 'Gift Card'}</h1>
            {recipientName && (
              <p className="text-lg opacity-90">For {recipientName}</p>
            )}
          </div>

          <div className="text-center space-y-4">
            {amount > 0 && (
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                <div className="text-4xl font-bold">
                  {currency === 'USD' ? '$' : currency}{amount}
                </div>
              </div>
            )}

            {message && (
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sm leading-relaxed">{message}</p>
              </div>
            )}
          </div>

          <div className="text-center">
            {senderName && (
              <p className="text-sm opacity-80">From {senderName}</p>
            )}
            <p className="text-xs opacity-60 mt-2">
              Created with Gift Sparkle Maker
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};