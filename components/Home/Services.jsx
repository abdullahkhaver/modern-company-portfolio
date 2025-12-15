'use client';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: 'Web Development',
      description:
        'Custom websites and web applications built with modern technologies like Next.js, React, and Node.js.',
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: 'UI/UX Design',
      description:
        'Beautiful, intuitive interfaces designed to enhance user experience and drive engagement.',
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
          />
        </svg>
      ),
    },
    {
      title: 'SEO',
      description:
        'Optimize your website for search engines to increase visibility and organic traffic.',
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m2-4h.01M12 6a9 9 0 110 18 9 9 0 010-18z"
          />
        </svg>
      ),
    },
    {
      title: 'Digital Marketing',
      description:
        'Reach the right audience through targeted digital marketing strategies and campaigns.',
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 17v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2a4 4 0 004 4h.5a4 4 0 004-4zM15 12h6M15 16h4M15 20h2"
          />
        </svg>
      ),
    },
    {
      title: 'WordPress Development',
      description:
        'Create powerful and easy-to-manage websites using WordPress tailored to your needs.',
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 20.5a8.5 8.5 0 110-17 8.5 8.5 0 010 17zM8.5 10h1l1.5 4.5L12 10h1.5l1.5 4.5L16 10h1.5"
          />
        </svg>
      ),
    },
    {
      title: 'Video Editing',
      description:
        'Professional video editing services to boost engagement and promote your brand.',
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M4 6h11a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"
          />
        </svg>
      ),
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <section className="relative w-full py-24 bg-[#0e0e0e] border-t border-[#1e293b]/30 overflow-hidden">
      {/* Decorative Gradient Blocks */}
      <div className="absolute top-10 left-[-100px] w-[400px] h-[400px] bg-[#8315DA]/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-[-100px] right-[-120px] w-[300px] h-[300px] bg-[#8315DA]/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight"
            variants={cardVariants}
          >
            Our <span className="text-[#8315DA]">Services</span>
          </motion.h2>
          <motion.div
            className="w-16 h-1 bg-[#8315DA] mx-auto mb-4 rounded-full"
            variants={cardVariants}
          />
          <motion.p
            className="text-gray-400 max-w-2xl mx-auto text-lg"
            variants={cardVariants}
          >
            We deliver exceptional digital solutions tailored to your business
            needs.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ scale: 1.03 }}
              className="group bg-[#191919]/40 hover:bg-[#1e1e1e]/70 backdrop-blur-sm p-8 rounded-xl border border-[#2c2c2c]/50 hover:shadow-[0_0_20px_#8315DA33] transition-all duration-300"
            >
              <div className="w-14 h-14 bg-[#8315DA]/10 rounded-lg flex items-center justify-center mb-6 text-[#8315DA] group-hover:rotate-6 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-400">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
