'use client';
import { motion } from 'framer-motion';
import Head from 'next/head';
import Image from 'next/image';

export default function About() { const teamMembers = [
  {
    name: 'Abdullah Khaver',
    role: 'Founder & CEO',
    image: '/team-1.png',
    linkedin: 'https://www.linkedin.com/in/muhammadabdullahkhaver/',
    instagram: 'https://www.instagram.com/abdullahkhaver/',
  },
  {
    name: 'Sayyed Muhammad',
    role: 'Co-Founder & Manager',
    image: '/team-2.jpeg',
    linkedin: '#',
    instagram: 'https://www.instagram.com/xey/',
  },
  {
    name: 'Muhammad Hamza',
    role: 'Lead Designer & Ai Engineer',
    image: '/team-3.png',
    linkedin: '#',
    instagram: '#',
  },
  // {
  //   name: "Emma Rodriguez",
  //   role: "Marketing Director",
  //   image: "/team4.jpg",
  //   linkedin: "#",
  //   instagram: "#"
  // }
];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    hover: {
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const stats = [
    { value: "50+", label: "Projects Completed" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "15+", label: "Industry Awards" },
    { value: "24/7", label: "Support Available" }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  return (
    <>
      <Head>
        <title>About Us | IT-Khaver</title>
        <meta
          name="description"
          content="Learn about IT-Khaver - Fastest Growing Digital Agency"
        />
      </Head>


      <div className="relative dark bg-[#0f172a] min-h-screen text-gray-100">
        {/* Hero Banner */}
        <motion.div
          className="relative h-[50vh] w-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src="/about-banner.webp"
            alt="About IT-Khaver"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[#8315DA]/20 flex items-center justify-center">
            <motion.h1
              className="text-4xl md:text-6xl font-bold text-white"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              About <span className="text-[#8315DA]">IT-Khaver</span>
            </motion.h1>
          </div>
        </motion.div>

        {/* Our Story */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <motion.div variants={fadeInUp}>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Our <span className="text-[#8315DA]">Story</span>
                </h2>
                <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                  Founded in 2023, IT-Khaver began as a small team of passionate developers and designers with a vision to transform digital experiences.
                </p>
                <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                  Today, we're a leading digital agency serving clients worldwide, delivering innovative solutions that drive real business results.
                </p>
                {/* <motion.button
                  className="px-8 py-3 bg-[#8315DA] hover:bg-[#7b15da] rounded-full text-white font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.button> */}
              </motion.div>

              <motion.div variants={fadeInUp} className="relative h-96">
                <Image
                  src="/our-story.jpg"
                  alt="Our story"
                  fill
                  className="object-cover rounded-xl"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-[#1e293b]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="p-6"
                >
                  <div className="text-4xl font-bold text-[#8315DA] mb-2">{stat.value}</div>
                  <div className="text-gray-300">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Team */}
 <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0f172a]">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Meet Our <span className="text-[#8315DA]">Dream Team</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            The creative minds powering your digital success
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: true, margin: "-50px" }}
              variants={cardVariants}
              className="relative group"
            >
              <div className="relative overflow-hidden rounded-xl aspect-square mb-6">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex space-x-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <a
                      href={member.linkedin}
                      className="w-10 h-10 bg-[#8315DA] rounded-full flex items-center justify-center text-white hover:bg-[#7b15da] transition-colors"
                      aria-label={`${member.name} LinkedIn`}
                      target='_blank'
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </a>
                    <a
                      href={member.instagram}
                      className="w-10 h-10 bg-[#8315DA] rounded-full flex items-center justify-center text-white hover:bg-[#7b15da] transition-colors"
                      aria-label={`${member.name} Instagram`}
                      target='_blank'
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-[#8315DA] font-medium">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

        {/* CTA */}
        <section className="py-20 bg-[#8315DA]/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to start your project?
              </h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's create something amazing together. Get in touch with our team today.
              </p>
              <motion.button
                className="px-8 cursor-pointer py-3 bg-[#8315DA] hover:bg-[#7b15da] rounded-full text-white font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us
              </motion.button>
            </motion.div>
          </div>
        </section>

      </div>
    </>
  );
}
