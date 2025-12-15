'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
const Packages = () => {
  const packages = [
    {
      name: "Silver",
      price: "$199",
      description: "Perfect for small businesses getting started online",
      features: [
        "2 Page Website",
        "Basic SEO Setup",
        "1 Month Maintenance",
        "14 Day Delivery",
        "Mobile Responsive Design",
        "Contact Form"
      ],
      popular: false,
      color: "bg-gray-400"
    },
    {
      name: "Gold",
      price: "$399",
      description: "Our most popular package for growing businesses",
      features: [
        "5 Page Website",
        "Advanced SEO",
        "3 Months Maintenance",
        "10 Day Delivery",
        "Premium Design",
        "Blog Setup",
        "Basic Analytics"
      ],
      popular: true,
      color: "bg-amber-400"
    },
    {
      name: "Platinum",
      price: "$2999",
      description: "Complete solution for established businesses",
      features: [
        "10+ Page Website",
        "Full SEO Optimization",
        "6 Months Maintenance",
        "7 Day Delivery",
        "Custom Design",
        "E-commerce Functionality",
        "Advanced Analytics",
        "Priority Support"
      ],
      popular: false,
      color: "bg-blue-400"
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }),
    hover: {
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111]">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Our <span className="text-[#8315DA]">Pricing</span> Packages
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Choose the perfect package for your business needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              custom={index}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: true, margin: "-50px" }}
              variants={cardVariants}
              className={`relative rounded-xl overflow-hidden border border-[#2e2e2e] hover:border-[#8315DA]/50 transition-all ${pkg.popular ? "scale-105 z-10" : ""}`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-[#8315DA] text-white px-4 py-1 text-sm font-bold rounded-bl-lg">
                  MOST POPULAR
                </div>
              )}

              <div className="p-8 bg-[#1E293B] h-full flex flex-col">
                <div className={`w-16 h-1 ${pkg.color} mb-6 rounded-full`}></div>
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold text-white mb-4">{pkg.price}</div>
                <p className="text-gray-400 mb-6">{pkg.description}</p>

                <ul className="space-y-3 mb-8 flex-grow">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="w-5 h-5 text-[#8315DA] mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

 <Link href='/contact'>
<motion.button
  className={`w-full py-3 px-6 rounded-lg font-medium cursor-pointer ${
    pkg.popular
      ? "bg-[#8315DA] hover:bg-[#7b15da]"
      : "bg-[#1E293B] hover:bg-[#8315DA]/20 border border-2 border-[#2e2e2e]"
  } text-white transition-colors`}
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
>
  Get Started
</motion.button>
 </Link>


              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
