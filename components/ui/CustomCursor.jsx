'use client';
import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const THEME_COLOR = '#7B15DA';

const Sparkle = ({ x, y }) => (
  <motion.div
    initial={{ opacity: 1, scale: 1 }}
    animate={{ opacity: 0, scale: 1.5 }}
    transition={{ duration: 0.4 }}
    style={{
      position: 'fixed',
      left: x,
      top: y,
      width: 6,
      height: 6,
      borderRadius: '50%',
      backgroundColor: THEME_COLOR,
      pointerEvents: 'none',
      zIndex: 9999,
      filter: 'drop-shadow(0 0 6px rgba(123,21,218,0.8))',
    }}
  />
);

const CustomCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 200 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const mouseX = e.clientX - 12;
      const mouseY = e.clientY - 12;

      cursorX.set(mouseX);
      cursorY.set(mouseY);

      // Add a sparkle
      setSparkles((prev) => [
        ...prev,
        { id: Date.now(), x: mouseX + 8, y: mouseY + 8 },
      ]);
    };

    const handleClick = () => {
      setIsClicked(true);
      setTimeout(() => setIsClicked(false), 300);
    };

    const checkMobile = () => {
      if (
        window.innerWidth < 768 ||
        /Mobi|Android/i.test(navigator.userAgent)
      ) {
        setIsMobile(true);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    window.addEventListener('resize', checkMobile);
    checkMobile();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', checkMobile);
    };
  }, [cursorX, cursorY]);

  useEffect(() => {
    const targets = document.querySelectorAll('a, button, .cursor-hover');
    targets.forEach((el) => {
      el.addEventListener('mouseenter', () => setIsHovering(true));
      el.addEventListener('mouseleave', () => setIsHovering(false));
    });

    return () => {
      targets.forEach((el) => {
        el.removeEventListener('mouseenter', () => setIsHovering(true));
        el.removeEventListener('mouseleave', () => setIsHovering(false));
      });
    };
  }, []);

  // Auto-remove sparkles after short delay
  useEffect(() => {
    if (sparkles.length > 50) {
      setSparkles((prev) => prev.slice(-40));
    }
  }, [sparkles]);

  if (isMobile) return null;

  return (
    <>
      {/* Main Cursor */}
      <motion.div
        className="pointer-events-none fixed z-[9999] rounded-full transition-all duration-200 mix-blend-difference"
        style={{
          // width: isHovering ? 40 : isClicked ? 30 : 24,
          // height: isHovering ? 40 : isClicked ? 30 : 24,
          x,
          y,
          backgroundColor: THEME_COLOR,
          boxShadow: `0 0 10px ${THEME_COLOR}`,
          transition: 'width 0.2s ease, height 0.2s ease',
        }}
      />

      {/* Sparkle Trail */}
      {sparkles.map((s) => (
        <Sparkle key={s.id} x={s.x} y={s.y} />
      ))}
    </>
  );
};

export default CustomCursor;
