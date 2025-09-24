import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, Youtube, Palette, Sparkles } from 'lucide-react';
import { BackgroundOption } from '@/types/gift-card';

interface BackgroundSelectorProps {
  onBackgroundChange: (type: string, data: any) => void;
  currentBackground: any;
}

const gradientOptions: BackgroundOption[] = [
  {
    type: 'gradient',
    id: 'magic',
    name: 'Magic',
    preview: 'bg-gradient-to-br from-pink-500 to-purple-600',
    value: { gradientType: 'magic' }
  },
  {
    type: 'gradient',
    id: 'ocean',
    name: 'Ocean',
    preview: 'bg-gradient-to-br from-blue-400 to-purple-600',
    value: { gradientType: 'ocean' }
  },
  {
    type: 'gradient',
    id: 'sunset',
    name: 'Sunset',
    preview: 'bg-gradient-to-br from-red-400 to-yellow-400',
    value: { gradientType: 'sunset' }
  },
  {
    type: 'gradient',
    id: 'forest',
    name: 'Forest',
    preview: 'bg-gradient-to-br from-indigo-400 to-purple-600',
    value: { gradientType: 'forest' }
  }
];

const patternOptions: BackgroundOption[] = [
  {
    type: 'pattern',
    id: 'hearts',
    name: 'Hearts',
    preview: 'bg-pink-100',
    value: { patternType: 'hearts' }
  },
  {
    type: 'pattern',
    id: 'stars',
    name: 'Stars',
    preview: 'bg-yellow-100',
    value: { patternType: 'stars' }
  },
  {
    type: 'pattern',
    id: 'confetti',
    name: 'Confetti',
    preview: 'bg-gradient-to-br from-pink-200 to-blue-200',
    value: { patternType: 'confetti' }
  }
];

export const BackgroundSelector: React.FC<BackgroundSelectorProps> = ({
  onBackgroundChange,
  currentBackground
}) => {
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        onBackgroundChange('image', { url: e.target?.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUrl = (url: string) => {
    onBackgroundChange('video', { url });
  };

  return (
    <div className="space-y-4">
      <Label className="text-lg font-semibold">Choose Background</Label>
      
      <Tabs defaultValue="gradients" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="gradients" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Gradients
          </TabsTrigger>
          <TabsTrigger value="patterns" className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            Patterns
          </TabsTrigger>
          <TabsTrigger value="image" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Image
          </TabsTrigger>
          <TabsTrigger value="video" className="flex items-center gap-2">
            <Youtube className="h-4 w-4" />
            Video
          </TabsTrigger>
        </TabsList>

        <TabsContent value="gradients" className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {gradientOptions.map((option) => (
              <Card
                key={option.id}
                className={`p-4 cursor-pointer transition-all hover:scale-105 ${
                  currentBackground?.gradientType === option.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => onBackgroundChange('gradient', option.value)}
              >
                <div className={`h-16 w-full rounded-lg mb-2 ${option.preview}`} />
                <p className="text-sm font-medium text-center">{option.name}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {patternOptions.map((option) => (
              <Card
                key={option.id}
                className={`p-4 cursor-pointer transition-all hover:scale-105 ${
                  currentBackground?.patternType === option.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => onBackgroundChange('pattern', option.value)}
              >
                <div className={`h-16 w-full rounded-lg mb-2 ${option.preview} relative overflow-hidden`}>
                  {option.id === 'hearts' && (
                    <div className="absolute inset-0 flex items-center justify-center text-pink-500 text-2xl">
                      💕
                    </div>
                  )}
                  {option.id === 'stars' && (
                    <div className="absolute inset-0 flex items-center justify-center text-yellow-500 text-2xl">
                      ⭐
                    </div>
                  )}
                  {option.id === 'confetti' && (
                    <div className="absolute inset-0 flex items-center justify-center text-xl">
                      🎉
                    </div>
                  )}
                </div>
                <p className="text-sm font-medium text-center">{option.name}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="image" className="space-y-4">
          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
            <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <Label htmlFor="image-upload" className="cursor-pointer">
              <span className="text-lg font-medium">Upload Image</span>
              <p className="text-muted-foreground mt-1">Click to browse files</p>
            </Label>
            <Input
              id="image-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </div>
        </TabsContent>

        <TabsContent value="video" className="space-y-4">
          <div className="space-y-3">
            <Label htmlFor="youtube-url">YouTube Video URL</Label>
            <Input
              id="youtube-url"
              placeholder="https://www.youtube.com/watch?v=..."
              onChange={(e) => handleVideoUrl(e.target.value)}
            />
            <p className="text-sm text-muted-foreground">
              The video will be embedded as the card background
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};