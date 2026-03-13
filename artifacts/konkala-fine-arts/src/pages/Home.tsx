import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Star, Palette, Music, MoveRight } from "lucide-react"
import { HeroParticleCanvas } from "@/components/home/HeroParticleCanvas"
import { AnimatedSection } from "@/components/home/AnimatedSection"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Cinematic Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-background">
        {/* Background Image Layer */}
        {/* hero background artist mixing paint on palette */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center opacity-40 mix-blend-luminosity"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=2000&auto=format&fit=crop)' }}
        />
        
        <HeroParticleCanvas />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm text-primary font-medium tracking-wide text-sm"
          >
            Nurturing Creativity in Hyderabad
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-foreground mb-6 leading-tight"
          >
            Where Art Meets <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent italic">Soul & Passion</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed"
          >
            Konkala Fine Arts is a premier academy dedicated to teaching fine arts, classical music, and dance. Discover your creative potential with expert guidance.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/programs">
              <Button size="lg" className="rounded-full w-full sm:w-auto text-base h-14 px-8">
                Explore Programs
              </Button>
            </Link>
            <Link to="/admissions">
              <Button variant="artistic" size="lg" className="w-full sm:w-auto h-14 px-8">
                Admissions Open
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs font-medium uppercase tracking-widest">Scroll to explore</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent"
          />
        </motion.div>
      </section>

      {/* SVG Divider */}
      <div className="w-full overflow-hidden leading-none rotate-180 -mt-1 bg-white">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-[calc(100%+1.3px)] h-[60px] fill-background">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* About Preview */}
      <AnimatedSection className="py-24 bg-white px-4 sm:px-6 lg:px-12 relative">
        <img src={`${import.meta.env.BASE_URL}images/brush-texture-bg.png`} className="absolute right-0 top-0 w-1/2 opacity-30 pointer-events-none" alt="" />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative">
              {/* about section painting process */}
              <img 
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1000&auto=format&fit=crop" 
                alt="Student painting" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/20">
                  <p className="font-display font-bold text-2xl text-primary">1000+</p>
                  <p className="text-sm font-medium text-foreground">Students Trained</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-accent/20 rounded-full blur-3xl -z-10" />
          </div>
          
          <div>
            <h2 className="text-primary font-medium tracking-wider uppercase text-sm mb-4">Our Story</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              A decade of nurturing <span className="italic text-primary">raw talent</span> into mastery.
            </h3>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Established in 2013, Konkala Fine Arts began with a simple mission: to provide a sanctuary where creativity can flourish. We believe that art is not just a skill, but a language of the soul.
            </p>
            <ul className="space-y-4 mb-10">
              {['Expert faculty with decades of experience', 'Comprehensive curriculum for all age groups', 'State-of-the-art studio facilities', 'Regular exhibitions and performances'].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Star className="w-3 h-3 text-primary fill-primary" />
                  </div>
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/about">
              <Button variant="outline" className="rounded-full gap-2 hover:bg-primary hover:text-primary-foreground hover:border-primary border-2 h-12 px-6">
                Read Our Full Story <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* Programs Overview */}
      <AnimatedSection className="py-24 bg-background px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-primary font-medium tracking-wider uppercase text-sm mb-4">Curriculum</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Discover your <span className="italic text-accent">medium</span>
              </h3>
            </div>
            <Link to="/programs" className="group flex items-center gap-2 text-primary font-medium hover:text-foreground transition-colors">
              View all programs 
              <span className="w-8 h-px bg-primary group-hover:w-12 group-hover:bg-foreground transition-all duration-300 relative">
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-current rotate-45" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Fine Arts", desc: "Drawing, Sketching, Oil Painting, Watercolors & Acrylics.", icon: Palette, bg: "from-orange-100/50" },
              { title: "Classical Music", desc: "Carnatic Vocal, Keyboard, Piano, Guitar, Flute & Violin.", icon: Music, bg: "from-blue-100/50" },
              { title: "Dance & Movement", desc: "Classical Kuchipudi, Bharatanatyam and Contemporary.", icon: Star, bg: "from-rose-100/50" }
            ].map((prog, i) => (
              <div key={i} className={`group bg-gradient-to-br ${prog.bg} to-white p-8 rounded-3xl border border-white shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2`}>
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-500">
                  <prog.icon size={28} />
                </div>
                <h4 className="text-2xl font-display font-bold mb-3">{prog.title}</h4>
                <p className="text-muted-foreground mb-6">{prog.desc}</p>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <MoveRight size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Featured Artwork Marquee */}
      <section className="py-20 bg-secondary text-white overflow-hidden flex flex-col justify-center relative">
        <img src={`${import.meta.env.BASE_URL}images/paint-splash-accent.png`} className="absolute left-0 bottom-0 w-64 opacity-20 pointer-events-none mix-blend-screen" alt="" />
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-display font-bold">Student Masterpieces</h3>
          <p className="text-secondary-foreground/60 mt-4">Creating beauty every day</p>
        </div>
        
        <div className="flex gap-6 overflow-hidden w-full relative">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
            className="flex gap-6 whitespace-nowrap min-w-max"
          >
            {/* Generate 8 images twice for seamless loop */}
            {[...Array(2)].map((_, groupIndex) => (
              <div key={groupIndex} className="flex gap-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-64 md:w-80 aspect-[4/3] rounded-xl overflow-hidden shadow-2xl flex-shrink-0 group relative">
                    <img 
                      src={`https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?q=80&w=600&auto=format&fit=crop&sig=${i + groupIndex*5}`} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      alt={`Artwork ${i}`}
                    />
                    <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <p className="font-display italic text-xl">View Work</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
        <div className="text-center mt-12">
          <Link to="/gallery">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-secondary rounded-full">
              Enter Gallery
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <AnimatedSection className="py-32 bg-white relative px-4 text-center">
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-6">
            Ready to start your <br/>
            <span className="text-primary italic">creative journey?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Join our vibrant community of artists and musicians. Enrollments are now open for the current academic session.
          </p>
          <Link to="/admissions">
            <Button size="lg" className="rounded-full h-16 px-10 text-lg shadow-xl shadow-primary/20">
              Apply for Admission
            </Button>
          </Link>
        </div>
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex justify-center items-center opacity-5">
          <h1 className="text-[20vw] font-display font-bold whitespace-nowrap text-primary">KONKALA</h1>
        </div>
      </AnimatedSection>
    </div>
  )
}
