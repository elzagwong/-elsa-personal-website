import { ArrowRight, Mail } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-24 bg-background relative">
      <div className="border-l-[3px] border-primary/10 pl-6 mx-0">
        <h2 className="text-4xl md:text-5xl font-semibold text-primary mb-10 tracking-tight">
          Ready to connect?
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-6">
          <a 
            href="https://www.linkedin.com/in/elsagwong/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-accent text-white px-8 py-4 rounded-sm hover:-translate-y-1 hover:bg-hoverAccent transition-all duration-300 font-medium group"
          >
            Let's Connect on LinkedIn
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a 
            href="mailto:elzagwong@gmail.com"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border border-primary/20 text-primary px-8 py-4 rounded-sm hover:-translate-y-1 hover:border-accent hover:text-accent transition-all duration-300 font-medium group bg-white/50"
          >
            <Mail className="w-5 h-5" />
            Send an Email
          </a>
        </div>
      </div>
    </section>
  );
}
