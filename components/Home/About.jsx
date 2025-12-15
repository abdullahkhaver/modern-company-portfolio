'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#111111] min-h-screen flex items-center py-10 border-t border-[#1e293b]/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          {/* Image Section */}
          <motion.div
            className="w-full lg:w-1/2 h-[250px] sm:h-[300px] lg:h-[500px] relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src="/about-us.webp"
              alt="IT-Khaver agency team"
              fill
              className="object-cover rounded-xl"
              priority
            />
            <div className="absolute inset-0 bg-[#8315DA]/10 mix-blend-overlay rounded-xl" />
          </motion.div>

          {/* Text Section */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col justify-center h-full"
            >
              <motion.h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
                variants={itemVariants}
              >
                About <span className="text-[#8315DA]">IT-Khaver</span>
              </motion.h2>

              <motion.p
                className="text-lg text-gray-300 mb-4 leading-relaxed"
                variants={itemVariants}
              >
                We are a full-service digital agency helping businesses thrive
                through cutting-edge design, web development, branding, and
                growth-driven strategies.
              </motion.p>

              <motion.p
                className="text-lg text-gray-300 mb-6 leading-relaxed"
                variants={itemVariants}
              >
                From startups to enterprises, we deliver custom digital
                experiences that engage, convert, and grow your brand.
              </motion.p>

              <motion.div className="space-y-4" variants={itemVariants}>
                {[
                  'Creative solutions tailored to your goals',
                  'Modern design meets technical excellence',
                  'Results-driven digital transformation',
                ].map((text, i) => (
                  <div className="flex items-center" key={i}>
                    <div className="w-8 h-8 bg-[#8315DA]/10 rounded-full flex items-center justify-center mr-4 text-[#8315DA]">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-300">{text}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
