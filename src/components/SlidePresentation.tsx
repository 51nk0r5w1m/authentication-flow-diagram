import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Slide {
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  background?: string;
}

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
  onSlideSelect: (index: number) => void;
}

function SlideNavigation({ 
  currentSlide, 
  totalSlides, 
  onPrevious, 
  onNext,
  onSlideSelect 
}: SlideNavigationProps) {
  return (
    <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-6 z-10">
      <Button
        variant="outline"
        size="icon"
        onClick={onPrevious}
        disabled={currentSlide === 0}
        className="rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>
      
      <div className="flex items-center gap-2">
        {Array.from({ length: totalSlides }, (_, i) => (
          <button
            key={i}
            onClick={() => onSlideSelect(i)}
            className={`h-2 rounded-full transition-all ${
              i === currentSlide 
                ? "w-8 bg-primary" 
                : "w-2 bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
      
      <Button
        variant="outline"
        size="icon"
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        className="rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
      >
        <ChevronRight className="w-5 h-5" />
      </Button>
    </div>
  );
}

interface SlidePresentationProps {
  slides: Slide[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

export function SlidePresentation({ 
  slides, 
  autoPlay = false,
  autoPlayInterval = 5000 
}: SlidePresentationProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else if (isPlaying) {
      setCurrentSlide(0); // Loop back to start when auto-playing
    }
  };

  const previousSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-play functionality
  useState(() => {
    if (isPlaying) {
      const interval = setInterval(nextSlide, autoPlayInterval);
      return () => clearInterval(interval);
    }
  });

  const currentSlideData = slides[currentSlide];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Slide Number */}
      <div className="absolute top-8 right-8 z-10">
        <Badge variant="secondary" className="text-sm px-4 py-2">
          {currentSlide + 1} / {slides.length}
        </Badge>
      </div>

      {/* Auto-play control */}
      <div className="absolute top-8 left-8 z-10">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsPlaying(!isPlaying)}
          className="bg-white/90 backdrop-blur-sm"
        >
          {isPlaying ? (
            <>
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Play
            </>
          )}
        </Button>
      </div>

      {/* Slide Content */}
      <div className="h-full flex items-center justify-center p-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-6xl"
          >
            <Card 
              className="p-12 shadow-2xl"
              style={{ background: currentSlideData.background || "white" }}
            >
              <div className="space-y-8">
                {currentSlideData.subtitle && (
                  <Badge variant="outline" className="text-sm">
                    {currentSlideData.subtitle}
                  </Badge>
                )}
                <h1 className="text-5xl">{currentSlideData.title}</h1>
                <div className="text-xl">
                  {currentSlideData.content}
                </div>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <SlideNavigation
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onPrevious={previousSlide}
        onNext={nextSlide}
        onSlideSelect={goToSlide}
      />

      {/* Keyboard navigation hint */}
      <div className="absolute bottom-8 left-8 text-xs text-gray-400">
        Use ← → arrow keys to navigate
      </div>
    </div>
  );
}
