import React, { useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

interface CarouselProps {
  children: React.ReactNode;
  autoplay?: boolean;
  autoplayDelay?: number;
  className?: string;
}

export function Carousel({ children, autoplay = true, autoplayDelay = 4000, className = '' }: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!autoplay || !emblaApi) return;

    const interval = setInterval(scrollNext, autoplayDelay);

    return () => clearInterval(interval);
  }, [autoplay, autoplayDelay, scrollNext, emblaApi]);

  return (
    <div className={`overflow-hidden ${className}`} ref={emblaRef}>
      <div className="flex gap-6">
        {React.Children.map(children, (child) => (
          <div className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
