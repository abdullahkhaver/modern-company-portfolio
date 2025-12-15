'use client';
import Head from 'next/head';
import Hero from '@/components/Home/Hero';
import About from '@/components/Home/About';
import FunFacts from '@/components/Home/FunFacts';
import Services from '@/components/Home/Services';
import VerticalDivider from '@/components/ui/VerticalDivider';
export default function Home() {
  return (
    <div className="relative dark bg-[#0f172a] min-h-screen text-gray-100">
      <Head>
        <title>Home | IT-Khaver </title>
        <meta
          name="description"
          content="Fastest Growing Digital Agency Of World"
        />
      </Head>
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Divider Between About and FunFacts */}
      <div className="relative -mt-10 -mb-10 flex justify-center z-20">
        <VerticalDivider height="h-20" />
      </div>

      {/* FunFact Section */}
      <FunFacts />
      {/* Services Section */}
      <Services />
    </div>
  );
}
