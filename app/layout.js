import { Geist, Geist_Mono } from 'next/font/google';
import { Navbar } from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import './globals.css';
import ClientProtection from '@/components/ClientProtection';
import BackToTop from '@/components/ui/BackToTop';
import CustomCursor from '@/components/ui/CustomCursor';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ClientProtection />
        <Navbar />
<CustomCursor/>
        
        {children}
      <BackToTop />

        <Footer />
      </body>
    </html>
  );
}
