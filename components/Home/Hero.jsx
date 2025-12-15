'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const autoPlayTimeoutRef = useRef(null);
  const slides = [
    {
      title: 'Transform Your Digital Presence',
      subtitle: 'Creative Solutions',
      description:
        'We create stunning websites and digital experiences that drive results for your business.',
      image:
        'https://leverage.codings.dev/wp-content/uploads/2021/04/hero-4.jpg?w=800&auto=format&fit=crop',
      cta: 'Get Started',
    },
    {
      title: 'Data-Driven Marketing',
      subtitle: 'Growth Focused',
      description:
        'Our marketing strategies are powered by analytics to maximize your ROI.',
      image:
        'https://leverage.codings.dev/wp-content/uploads/2021/04/hero-5.jpg?w=800&auto=format&fit=crop',
      cta: 'Get Services',
    },
    {
      title: 'Innovative Web Development',
      subtitle: 'Cutting Edge Technology',
      description:
        'From concept to launch, we build web apps that users love.',
      image:
        'https://leverage.codings.dev/wp-content/uploads/2021/04/hero-6.jpg?w=800&auto=format&fit=crop',
      cta: 'Our Services',
    },
  ];

  // Handle touch events for swipe navigation
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;

    const difference = touchStartX.current - touchEndX.current;
    if (difference > 50) {
      // Swipe left - go to next slide
      nextSlide();
    } else if (difference < -50) {
      // Swipe right - go to previous slide
      prevSlide();
    }

    // Reset values
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    pauseAutoPlay();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    pauseAutoPlay();
  };

  const pauseAutoPlay = () => {
    setIsAutoPlaying(false);
    if (autoPlayTimeoutRef.current) {
      clearTimeout(autoPlayTimeoutRef.current);
    }
    autoPlayTimeoutRef.current = setTimeout(
      () => setIsAutoPlaying(true),
      10000,
    );
  };

  // Auto-advance slides
  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);

    return () => clearTimeout(timer);
  }, [currentSlide, isAutoPlaying, slides.length]);

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (autoPlayTimeoutRef.current) {
        clearTimeout(autoPlayTimeoutRef.current);
      }
    };
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    pauseAutoPlay();
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-[#040402] min-h-[500px] h-[90vh] max-h-[1000px]"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="container mx-auto h-full px-4 sm:px-6 lg:px-8 relative flex flex-col lg:flex-row">
        {/* Content */}
        <div className="w-full lg:w-1/2 h-full flex flex-col justify-center relative z-10 pt-16 pb-24 lg:py-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.2,
                },
              }}
              exit={{
                opacity: 0,
                y: -20,
                transition: {
                  duration: 0.6,
                  ease: [0.7, 0, 0.84, 0],
                },
              }}
              className="max-w-2xl mx-auto lg:mx-0 px-4 sm:px-6 lg:px-0"
            >
              <motion.span
                className="inline-block px-4 py-1 bg-[#8315DA] text-[#facfcf] rounded-full text-sm font-medium mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: 0.4,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }}
              >
                {slides[currentSlide].subtitle}
              </motion.span>
              <motion.h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 text-white"
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: 0.5,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }}
              >
                {slides[currentSlide].title}
              </motion.h1>
              <motion.p
                className="text-lg text-gray-300 mb-6 sm:mb-8 max-w-lg"
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: 0.6,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }}
              >
                {slides[currentSlide].description}
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-12"
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: 0.7,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }}
              >
                <motion.a
                  href="#"
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-[#8315DA] hover:bg-[#8515dad9] rounded-full text-center font-medium transition flex items-center justify-center gap-2 text-white text-sm sm:text-base"
                  whileHover={{
                    scale: 1.05,
                    transition: { duration: 0.3, ease: 'easeOut' },
                  }}
                  whileTap={{
                    scale: 0.95,
                    transition: { duration: 0.2, ease: 'easeIn' },
                  }}
                >
                  {slides[currentSlide].cta}
                </motion.a>
                {/* <motion.a
                  href="#"
                  className="px-6 sm:px-8 py-3 sm:py-4 border border-gray-400 hover:border-white rounded-full text-center font-medium transition flex items-center justify-center gap-2 text-white text-sm sm:text-base"
                  whileHover={{
                    scale: 1.05,
                    transition: { duration: 0.3, ease: 'easeOut' },
                  }}
                  whileTap={{
                    scale: 0.95,
                    transition: { duration: 0.2, ease: 'easeIn' },
                  }}
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Watch Showreel
                </motion.a> */}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Dots - Centered */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex justify-center gap-2 z-10">
            {slides.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 sm:h-3 rounded-full transition-all ${
                  currentSlide === index
                    ? 'bg-[#8315DA] w-6 sm:w-8'
                    : 'bg-gray-400/50 w-2 sm:w-3 hover:bg-gray-400/70'
                }`}
                aria-label={`Go to slide ${index + 1}`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              />
            ))}
          </div>
        </div>

        {/* Image on the right side */}
        <div className="hidden lg:block w-1/2 h-full relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`image-${currentSlide}`}
              initial={{ opacity: 0, x: 100 }}
              animate={{
                opacity: 1,
                x: 0,
                transition: {
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                },
              }}
              exit={{
                opacity: 0,
                x: -100,
                transition: {
                  duration: 0.8,
                  ease: [0.7, 0, 0.84, 0],
                },
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <motion.img
                width="635"
                height="940"
                decoding="async"
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="slider-image hero-image w-auto h-full max-w-none object-contain object-right"
                loading="lazy"
                initial={{ scale: 1.05 }}
                animate={{
                  scale: 1,
                  transition: {
                    duration: 1.5,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Image (shown on small screens) */}
        <div className="lg:hidden absolute inset-0 z-0 opacity-40">
          <AnimatePresence mode="wait">
            <motion.div
              key={`mobile-${currentSlide}`}
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: {
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                },
              }}
              exit={{
                opacity: 0,
                transition: {
                  duration: 0.8,
                  ease: [0.7, 0, 0.84, 0],
                },
              }}
              className="absolute inset-0"
            >
              <motion.img
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="w-full h-full object-cover"
                loading="lazy"
                initial={{ scale: 1.05 }}
                animate={{
                  scale: 1,
                  transition: {
                    duration: 1.5,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent"></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Hero;
