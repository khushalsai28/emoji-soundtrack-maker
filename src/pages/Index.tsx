// Update this page (the content is just a fallback if you fail to update the page)

import { Hero } from "@/components/Hero";
import { MoodSelector } from "@/components/MoodSelector";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <div className="container mx-auto px-6 py-16">
        <MoodSelector />
      </div>
    </div>
  );
};

export default Index;
