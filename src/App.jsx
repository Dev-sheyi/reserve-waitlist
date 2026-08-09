import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { HowItWorks } from './components/HowItWorks.jsx';
import { Features } from './components/Features.jsx';
import { FAQ } from './components/FAQ.jsx';
import { FinalCTA, Footer } from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
