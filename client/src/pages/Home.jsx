import Hero from '../components/home/Hero';
import About from '../components/home/About';
import ServicesGrid from '../components/home/ServicesGrid';
import PlansPreview from '../components/home/PlansPreview';
import Testimonials from '../components/home/Testimonials';
import CTA from '../components/home/CTA';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <ServicesGrid />
      <PlansPreview />
      <Testimonials />
      <CTA />
    </main>
  );
}
