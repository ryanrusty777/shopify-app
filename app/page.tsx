
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/home/Hero';
import Service from '@/components/home/Service';
import ProductGallery from '@/components/home/ProductGallery';
import Contact from '@/components/home/Contact';

export default function Home() {
  
  return (
    <>
      <main className="pt-20">
        <Hero />
        <Service />
        <ProductGallery />
        <Contact />
      </main>
    </>
  );
}
