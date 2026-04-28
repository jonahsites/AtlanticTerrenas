import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { MapPin, Calendar, Users, ArrowRight, Wind, Sun, Waves, Palmtree } from 'lucide-react';

// --- Sub-components ---

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center group"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      <div className="flex items-center gap-2 relative z-10">
        <Palmtree className="text-secondary w-6 h-6" />
        <span className="font-display font-medium text-white tracking-[0.3em] uppercase text-xs">Atlantic Terrenas</span>
      </div>
      
      <div className="hidden md:flex gap-10 items-center font-sans text-[10px] uppercase tracking-[0.25em] text-white/70 relative z-10 font-medium">
        <a href="#about" className="hover:text-white transition-colors cursor-pointer">The Villa</a>
        <a href="#gallery" className="hover:text-white transition-colors cursor-pointer">Gallery</a>
        <a href="#amenities" className="hover:text-white transition-colors cursor-pointer">Amenities</a>
        <a href="#contact" className="hover:text-white transition-colors cursor-pointer">Contact</a>
      </div>
      
      <div className="relative z-10">
        <button className="bg-white text-primary px-8 py-2.5 rounded-full font-display text-[10px] uppercase tracking-widest font-bold hover:bg-secondary hover:text-white transition-all duration-500 shadow-xl">
          Reserve Now
        </button>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const yHeroText = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden bg-primary flex items-center justify-center">
      <motion.div 
        style={{ y: y1, scale }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=2000" 
          alt="Atlantic Terrenas Exotic Villa Exterior"
          className="w-full h-full object-cover opacity-70 brightness-[0.85]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-primary" />
      </motion.div>

      <motion.div 
        style={{ y: yHeroText, opacity }}
        className="relative z-10 text-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, letterSpacing: "1em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="font-sans text-[10px] uppercase text-secondary font-semibold">Las Terrenas • Dominican Republic</span>
        </motion.div>
        
        <motion.h1 
          className="font-serif italic text-7xl md:text-[11rem] text-white leading-[0.75] mb-12 tracking-tighter"
        >
          Atlantic <br />
          <motion.span 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="not-italic font-display font-light text-secondary/90 tracking-normal"
          >
            Terrenas Exotic
          </motion.span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex flex-col md:flex-row items-center justify-center gap-10 text-white/50"
        >
          <div className="flex items-center gap-3 font-sans text-[9px] uppercase tracking-[0.3em] font-medium group">
            <Wind className="w-4 h-4 text-secondary group-hover:rotate-12 transition-transform" /> Ocean Breeze
          </div>
          <div className="flex items-center gap-3 font-sans text-[9px] uppercase tracking-[0.3em] font-medium group">
            <Sun className="w-4 h-4 text-secondary group-hover:scale-125 transition-transform" /> Endless Summer
          </div>
          <div className="flex items-center gap-3 font-sans text-[9px] uppercase tracking-[0.3em] font-medium group">
            <Waves className="w-4 h-4 text-secondary group-hover:-translate-y-1 transition-transform" /> Beachfront Access
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 1] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="font-sans text-[8px] uppercase tracking-[0.4em] text-white/30 font-bold">Scroll to Explore</span>
        <div className="w-px h-16 bg-gradient-to-b from-secondary to-transparent" />
      </motion.div>
    </section>
  );
};

const SectionHeader = ({ title, subtitle, light = false }: { title: string, subtitle: string, light?: boolean }) => (
  <div className="mb-24 relative">
    <motion.span 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`font-sans text-[9px] uppercase tracking-[0.6em] ${light ? 'text-white/40' : 'text-accent/60'} mb-6 block font-bold`}
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`font-serif text-5xl md:text-8xl ${light ? 'text-white font-extralight' : 'text-primary font-extralight'} leading-tight tracking-[calc(-0.02em)]`}
    >
      {title}
    </motion.h2>
  </div>
);

const About = () => {
  return (
    <section id="about" className="py-40 px-6 bg-[#FDFBF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 items-center">
        
        <div className="md:col-span-5 space-y-12">
          <SectionHeader title="The Spirit of Samaná" subtitle="Curated Solitude" />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif italic text-3xl text-primary/80 leading-snug"
          >
            "A dialogue between modern minimalism and the feral energy of the jungle."
          </motion.p>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-6 font-sans text-primary/70 leading-relaxed text-lg font-light tracking-wide max-w-sm"
          >
            <p>
              Atlantic Terrenas Exotic is an architectural masterpiece designed for those who seek high-aesthetic seclusion. 
            </p>
            <p>
              Every material—from the hand-poured concrete to the volcanic stone accents—was chosen to resonate with the raw landscapes of the Dominican Republic's north coast.
            </p>
          </motion.div>
          <div className="pt-12 grid grid-cols-2 gap-12 border-t border-primary/5">
            <div>
              <span className="font-display text-5xl block mb-2 font-light">08</span>
              <span className="font-sans text-[9px] uppercase tracking-widest text-primary/40 font-bold">Bespoke Living Areas</span>
            </div>
            <div>
              <span className="font-display text-5xl block mb-2 font-light">1,200</span>
              <span className="font-sans text-[9px] uppercase tracking-widest text-primary/40 font-bold">Square Meters</span>
            </div>
          </div>
        </div>

        <div className="md:col-start-7 md:col-span-6 relative">
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
             className="relative z-10"
          >
            <div className="aspect-[4/6] md:aspect-[3/4] overflow-hidden rounded-[2rem] shadow-3xl">
              <img 
                src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=1200" 
                alt="Tropical Pool" 
                className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute -bottom-16 -left-16 w-3/5 aspect-square overflow-hidden rounded-[1.5rem] shadow-2xl border-[12px] border-[#FDFBF7] hidden lg:block z-20"
          >
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6199fbfd0b?auto=format&fit=crop&q=80&w=800" 
              alt="Villa Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Abstract Shape */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -z-10" />
        </div>
      </div>
    </section>
  );
};

const Amenities = () => {
  const items = [
    { icon: Waves, name: "Infinity Horizon", desc: "A heated saltwater infinity pool that merges with the Atlantic blue." },
    { icon: MapPin, name: "Secret Trail", desc: "A guarded, private path leading directly to the secluded Playa Bonita." },
    { icon: Calendar, name: "Full Concierge", desc: "From private jet transfers to Michelin-starred in-villa dining." },
    { icon: Users, name: "Zen Philosophy", desc: "Dedicated spaces for yoga, meditation, and holistic spa treatments." },
  ];

  return (
    <section id="amenities" className="py-40 px-6 bg-primary text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader title="Sensory Refinement" subtitle="The Experience" light />
        
        <div className="grid md:grid-cols-4 gap-4">
          {items.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.8 }}
              className="p-12 border border-white/5 bg-white/[0.02] rounded-3xl group hover:bg-white/[0.05] transition-all duration-500"
            >
              <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-secondary/20 transition-colors">
                <item.icon className="w-6 h-6 text-secondary group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="font-display text-xl mb-6 tracking-tight font-medium">{item.name}</h3>
              <p className="font-sans text-sm text-white/40 leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GalleryGrid = () => {
  const images = [
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1628592102173-b7a89e42956b?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1540552989939-688039ba3e44?auto=format&fit=crop&q=80&w=1200"
  ];

  return (
    <section id="gallery" className="py-40 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-24">
          <SectionHeader title="Exotic Frames" subtitle="Visual Echoes" />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-sans text-[10px] uppercase tracking-widest text-primary/40 mb-10 md:max-w-xs text-right leading-loose"
          >
            A collection of moments captured in silence and shifting golden light.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 auto-rows-[250px]">
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="col-span-2 md:col-span-4 row-span-2 rounded-[2rem] overflow-hidden shadow-2xl relative group"
          >
            <img src={images[0]} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-12">
              <span className="font-serif italic text-white text-3xl">The Master Suite</span>
            </div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="col-span-2 row-span-1 rounded-[2rem] overflow-hidden shadow-xl relative group"
          >
            <img src={images[1]} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" referrerPolicy="no-referrer" />
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="col-span-1 row-span-1 border border-primary/5 rounded-[2rem] bg-[#FDFBF7] flex items-center justify-center p-8 group"
          >
            <Palmtree className="w-12 h-12 text-secondary/30 group-hover:scale-125 transition-transform duration-700" />
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="col-span-1 row-span-1 rounded-[2rem] overflow-hidden shadow-xl relative group"
          >
            <img src={images[2]} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" referrerPolicy="no-referrer" />
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="col-span-2 row-span-2 rounded-[2rem] overflow-hidden shadow-xl relative group"
          >
             <img src={images[4]} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" referrerPolicy="no-referrer" />
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="col-span-2 md:col-span-4 row-span-2 rounded-[2rem] overflow-hidden shadow-2xl relative group"
          >
             <img src={images[3]} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" referrerPolicy="no-referrer" />
             <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-12">
              <span className="font-serif italic text-white text-3xl">Ocean Front Living</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#10241F] pt-40 pb-16 px-6 text-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-16 mb-40">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-10">
              <Palmtree className="text-secondary w-10 h-10" />
              <span className="font-display font-light text-3xl tracking-[0.3em] uppercase">Atlantic</span>
            </div>
            <p className="font-serif italic text-4xl text-white/90 mb-12 leading-tight font-extralight">
               Where the emerald jungle meets the infinity of the Atlantic.
            </p>
            <div className="flex gap-10">
              <div className="space-y-4">
                <span className="font-sans text-[8px] uppercase tracking-[0.4em] text-secondary font-bold">Email</span>
                <p className="font-sans text-sm text-white/50 hover:text-white transition-colors cursor-pointer font-light">info@atlanticterrenas.com</p>
              </div>
              <div className="space-y-4">
                <span className="font-sans text-[8px] uppercase tracking-[0.4em] text-secondary font-bold">Phone</span>
                <p className="font-sans text-sm text-white/50 font-light">+1 (809) 555-EXOTIC</p>
              </div>
            </div>
          </div>
          
          <div className="md:col-start-8 md:col-span-2">
            <h4 className="font-sans text-[9px] uppercase tracking-[0.4em] text-secondary mb-10 font-bold">Discover</h4>
            <div className="flex flex-col gap-6 font-sans text-xs text-white/40 font-medium tracking-widest">
              <a href="#about" className="hover:text-secondary transition-colors underline-offset-8 hover:underline">The Villa</a>
              <a href="#amenities" className="hover:text-secondary transition-colors underline-offset-8 hover:underline">Amenities</a>
              <a href="#gallery" className="hover:text-secondary transition-colors underline-offset-8 hover:underline">Gallery</a>
              <a href="#" className="hover:text-secondary transition-colors underline-offset-8 hover:underline">Experiences</a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-sans text-[9px] uppercase tracking-[0.4em] text-secondary mb-10 font-bold">Social Echoes</h4>
            <div className="flex flex-col gap-6 font-sans text-xs text-white/40 font-medium tracking-widest">
              <a href="#" className="hover:text-secondary transition-colors">Instagram</a>
              <a href="#" className="hover:text-secondary transition-colors">Facebook</a>
              <a href="#" className="hover:text-secondary transition-colors">Vimeo</a>
            </div>
          </div>
        </div>
        
        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-12 text-[#4A645E]">
          <span className="font-sans text-[9px] uppercase tracking-[0.4em] font-bold tracking-widest">© 2026 Atlantic Terrenas Exotic. Handcrafted Luxury.</span>
          <div className="flex gap-12 font-sans text-[9px] uppercase tracking-[0.4em] font-bold">
             <a href="#" className="hover:text-white transition-colors">Privacy</a>
             <a href="#" className="hover:text-white transition-colors">Terms</a>
             <a href="#" className="hover:text-white transition-colors">Credits</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <main className="bg-[#FDFBF7]">
      <Navbar />
      <Hero />
      <About />
      <Amenities />
      
      {/* Immersive Quote Section */}
      <section className="py-60 px-6 relative flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 z-0 bg-[#000]"
        >
          <img 
            src="https://images.unsplash.com/photo-1506929416756-35a137457cef?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-50 grayscale"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-4xl md:text-7xl text-white/90 leading-[1.1] tracking-tight"
          >
            "In Terrenas, time does not pass. It simply lingers in the salt-flecked air and the slow curve of the palms."
          </motion.p>
        </div>
      </section>

      <GalleryGrid />
      
      {/* Refined CTA Section */}
      <section className="py-48 px-6 bg-accent text-white relative overflow-hidden group">
        <div className="absolute inset-0 opacity-20 transition-transform duration-[5s] group-hover:scale-110 pointer-events-none">
           <img 
             src="https://images.unsplash.com/photo-1544144433-d50aff500b91?auto=format&fit=crop&q=80&w=2000" 
             className="w-full h-full object-cover mix-blend-overlay"
             referrerPolicy="no-referrer"
           />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-16">
          <div className="space-y-6">
            <span className="font-sans text-[10px] uppercase tracking-[0.8em] font-bold text-white/60">Begin Your Journey</span>
            <h2 className="font-serif text-6xl md:text-[9rem] leading-[0.85] font-extralight tracking-tighter">Stay <br/> Exotic.</h2>
          </div>
          
          <div className="pt-10">
            <button className="inline-flex items-center gap-6 bg-white text-accent px-16 py-7 rounded-full font-display text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-primary hover:text-white transition-all duration-700 shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:-translate-y-2">
              Book the Sanctuary <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
