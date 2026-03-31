import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CTASection from './components/CTASection';

function App() {
  return (
    <main className="min-h-screen selection:bg-accent/20 selection:text-primary max-w-[800px] w-full mx-auto px-6 md:px-12 border-x border-primary/5">
      <HeroSection />
      <AboutSection />
      <CTASection />
      
      <footer className="py-6 border-t border-primary/10 flex justify-between items-center text-sm text-primary/60 font-medium">
        <p>© {new Date().getFullYear()} Elsa Wong.</p>
      </footer>
    </main>
  );
}

export default App;
