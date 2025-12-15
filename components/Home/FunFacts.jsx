'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { number: 342, label: 'Great Projects' },
  { number: 128, label: 'Innovations' },
  { number: 745, label: 'Cups of Coffee' },
  { number: 691, label: 'Happy Customers' },
];

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

// Custom counter hook
const useCountUp = (end, inView, duration = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const increment = end / (duration / 16); // 60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(Math.floor(start));
    }, 16);

    return () => clearInterval(timer);
  }, [end, inView, duration]);

  return count;
};

const FunFacts = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      className="bg-[#040402] text-white min-h-screen flex items-center justify-center py-20 border-t border-[#1e293b]/30"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
        >
          Fun <span className="text-[#8315DA]">Facts</span>
        </motion.h2>

        <motion.p
          className="text-gray-400 max-w-2xl mx-auto mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
        >
          Over the years we’ve done many things that we’re proud of. This
          motivates us to keep exploring new challenges to improve our services.
        </motion.p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">
          {stats.map((fact, index) => {
            const count = useCountUp(fact.number, inView);

            return (
              <motion.div
                key={index}
                className="flex flex-col items-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={itemVariants}
              >
                <span className="text-4xl sm:text-5xl font-bold text-[#8315DA]">
                  {count}
                </span>
                <span className="mt-2 text-gray-300">{fact.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FunFacts;
