import { useState } from 'react';
import { Hero } from "@/components/Hero";
import { MoodSelector } from "@/components/MoodSelector";
import { CustomEmojiInput } from "@/components/CustomEmojiInput";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Music, Sparkles } from "lucide-react";

const Index = () => {
  const [activeTab, setActiveTab] = useState<'preset' | 'custom'>('preset');

  return (
    <div className="min-h-screen bg-background">
      <Hero />
      
      <div className="container mx-auto px-6 py-16">
        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <Card className="p-1 bg-gray-100">
            <div className="flex space-x-1">
              <Button
                variant={activeTab === 'preset' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('preset')}
                className="px-6"
              >
                <Music className="h-4 w-4 mr-2" />
                Preset Moods
              </Button>
              <Button
                variant={activeTab === 'custom' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('custom')}
                className="px-6"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Custom Emoji
              </Button>
            </div>
          </Card>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'preset' ? (
          <MoodSelector />
        ) : (
          <CustomEmojiInput />
        )}
      </div>
    </div>
  );
};

export default Index;
