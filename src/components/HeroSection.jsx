export default function HeroSection() {
  return (
    <section className="flex flex-col justify-center py-20 bg-background relative overflow-hidden">
      <div className="relative z-10">
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-semibold tracking-tight text-primary leading-[1.1] mb-8">
          Elsa Wong
        </h1>
        <p className="text-[18px] sm:text-[20px] text-primary/90 font-medium leading-relaxed max-w-2xl border-l-[3px] border-accent pl-6 mt-8">
          "Product professional bridging business & technology, currently exploring the AI landscape and the beautiful mountains of Colorado."
        </p>
      </div>
    </section>
  );
}
