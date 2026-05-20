import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueProposition from './components/ValueProposition';
import Modules from './components/Modules';
import Pricing from './components/Pricing';
import Comparison from './components/Comparison';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CTAForm from './components/CTAForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Navbar />
      <main>
        <Hero />
        <ValueProposition />
        <Modules />
        <Pricing />
        <Comparison />
        <Testimonials />
        <FAQ />
        <CTAForm />
      </main>
      <Footer />
    </div>
  );
}
