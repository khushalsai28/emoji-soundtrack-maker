export const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white">
            Music for Every Mood
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Skip the endless scrolling. Just pick an emoji and discover the perfect playlist for how you're feeling right now.
          </p>
          <div className="flex justify-center space-x-2 text-4xl md:text-6xl mt-8">
            <span className="animate-bounce delay-0">🎵</span>
            <span className="animate-bounce delay-100">😊</span>
            <span className="animate-bounce delay-200">🎶</span>
          </div>
        </div>
      </div>
    </div>
  );
};