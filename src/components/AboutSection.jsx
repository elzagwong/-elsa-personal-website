export default function AboutSection() {
  return (
    <section className="py-20 bg-white/40 border-t border-b border-primary/5">
      <div className="mx-auto md:ml-0 md:mr-auto">
        <h2 className="text-sm font-semibold tracking-[0.2em] text-accent uppercase mb-8 flex items-center gap-4">
          <span className="w-12 h-[1px] bg-accent block" />
          About Me
        </h2>
        
        <p className="text-[16px] md:text-[18px] font-medium text-primary/90 leading-relaxed md:leading-[1.8]">
          I am a product professional with <strong className="font-semibold text-accent">9+ years of experience</strong> bridging business and technology. My expertise lies in stakeholder management, product discovery, and communication. Right now, I am actively exploring the AI landscape and learning to build with it. Outside of work, you'll find me hiking the Colorado mountains or slowly learning to play the guitar.
        </p>
      </div>
    </section>
  );
}
