import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight, Star, Palette, Music, CheckCircle2, Users, Award, Clock, Quote } from "lucide-react"
import { HeroParticleCanvas } from "@/components/home/HeroParticleCanvas"
import { AnimatedSection } from "@/components/home/AnimatedSection"
import { Button } from "@/components/ui/button"

const stats = [
  { label: "Students Trained", value: "1000+" },
  { label: "Expert Mentors", value: "25+" },
  { label: "Years of Excellence", value: "10+" },
  { label: "Disciplines Offered", value: "12+" },
]

const programs = [
  {
    title: "Fine Arts",
    icon: Palette,
    desc: "Drawing, Sketching, Oil Painting, Watercolors & Acrylics taught by master artists.",
    color: "from-orange-50 to-amber-50",
    border: "border-orange-200",
    img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=500&auto=format&fit=crop"
  },
  {
    title: "Classical Music",
    icon: Music,
    desc: "Carnatic Vocal, Keyboard, Piano, Guitar, Flute & Violin from seasoned musicians.",
    color: "from-blue-50 to-indigo-50",
    border: "border-blue-200",
    img: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=500&auto=format&fit=crop"
  },
]

const testimonials = [
  {
    quote: "Konkala Fine Arts completely transformed my daughter's relationship with music. Her Carnatic vocal skills have blossomed under such patient, expert guidance.",
    name: "Priya Sharma",
    role: "Parent of Student",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
  },
  {
    quote: "I joined at 35 with zero experience in painting. Today I've sold my first artwork at an exhibition. The faculty here truly believes everyone is an artist.",
    name: "Ravi Teja",
    role: "Fine Arts Student",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
  },
  {
    quote: "My son joined the pottery class on a whim and it's become the highlight of his week. The patience and skill of the instructors is remarkable.",
    name: "Meena Reddy",
    role: "Pottery Student's Parent",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop"
  },
]

const whyUs = [
  { icon: Users, title: "Small Batch Sizes", desc: "Maximum 8 students per class ensures personalised attention and faster growth." },
  { icon: Award, title: "Award-Winning Faculty", desc: "Learn from performing artists with national and international recognition." },
  { icon: Clock, title: "Flexible Timings", desc: "Morning, evening and weekend batches to suit your lifestyle and schedule." },
  { icon: Star, title: "Performance Opportunities", desc: "Regular recitals, exhibitions and competitions to showcase your talent." },
]

const artworkImages = [
  "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=600",
  "https://images.unsplash.com/photo-1549289524-06cf8837ace5?q=80&w=600",
  "https://images.unsplash.com/photo-1569070524064-bf2847c3ad05?q=80&w=600",
  "https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=600",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600",
  "https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=600",
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ─── CINEMATIC HERO ─── */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-[#0f1a2b]">

        {/* Studio background image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?q=80&w=2000&auto=format&fit=crop)',
            opacity: 0.22,
          }}
        />

        {/* Woman with paintbrush on right */}
        <div className="absolute right-0 bottom-0 h-full w-1/2 z-[2] pointer-events-none hidden md:block">
          <div
            className="w-full h-full bg-cover bg-bottom"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop)',
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 25%, black 60%, black 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 25%, black 60%, black 100%)',
              opacity: 0.45,
            }}
          />
        </div>

        {/* Warm left-to-right vignette */}
        <div className="absolute inset-0 z-[3]" style={{
          background: 'linear-gradient(to right, rgba(15,26,43,0.92) 0%, rgba(15,26,43,0.75) 45%, rgba(15,26,43,0.3) 75%, transparent 100%)'
        }} />
        {/* Bottom vignette */}
        <div className="absolute bottom-0 left-0 right-0 h-48 z-[3]" style={{
          background: 'linear-gradient(to top, rgba(15,26,43,0.9) 0%, transparent 100%)'
        }} />

        {/* Warm golden studio light ray from top-right */}
        <div className="absolute top-0 right-1/3 w-[600px] h-[700px] z-[2] pointer-events-none opacity-30"
          style={{
            background: 'radial-gradient(ellipse at 70% 0%, rgba(212,163,115,0.5) 0%, transparent 70%)',
          }}
        />

        {/* Particle canvas */}
        <HeroParticleCanvas />

        {/* Framer Motion floating art badges */}
        {[
          { emoji: '♪', x: '62%', y: '15%', delay: 0.5, size: 'text-3xl' },
          { emoji: '🎨', x: '74%', y: '28%', delay: 1.2, size: 'text-2xl' },
          { emoji: '♫', x: '58%', y: '55%', delay: 0.8, size: 'text-4xl' },
          { emoji: '🖌️', x: '80%', y: '42%', delay: 1.6, size: 'text-2xl' },
          { emoji: '✦', x: '68%', y: '72%', delay: 2.0, size: 'text-xl text-accent' },
          { emoji: '◈', x: '85%', y: '65%', delay: 0.3, size: 'text-xl text-primary' },
        ].map((item, i) => (
          <motion.div
            key={i}
            className={`absolute z-[5] pointer-events-none ${item.size} select-none`}
            style={{ left: item.x, top: item.y }}
            initial={{ opacity: 0, scale: 0.3, y: 20 }}
            animate={{
              opacity: [0, 0.75, 0.55, 0.75],
              scale: [0.3, 1, 0.95, 1],
              y: [20, 0, -8, 0],
            }}
            transition={{
              delay: item.delay,
              duration: 4,
              repeat: Infinity,
              repeatType: 'mirror',
              ease: 'easeInOut',
            }}
          >
            {item.emoji}
          </motion.div>
        ))}

        {/* Main content — LEFT aligned */}
        <div className="relative z-[6] max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
          <div className="max-w-2xl">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 mb-4 px-5 py-2 rounded-full border border-white/15 bg-white/8 backdrop-blur-md text-white/85 font-medium tracking-widest text-xs uppercase"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Admissions Open — Madhapur, Hyderabad
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-[4.8rem] font-display font-bold text-white mb-4 leading-[1.05]"
            >
              Where Art<br />Meets{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#F4C87E] to-primary italic">
                Soul & Passion
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="text-base md:text-lg text-white/65 mb-6 leading-relaxed max-w-xl"
            >
              Hyderabad's premier creative academy for Fine Arts, Classical Music and Pottery — where imagination becomes mastery, and every brushstroke tells a story.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <Link to="/programs">
                <Button size="lg" className="rounded-full w-full sm:w-auto text-base h-14 px-10 shadow-xl shadow-primary/40 bg-primary hover:bg-primary/90">
                  Explore Programs
                </Button>
              </Link>
              <Link to="/admissions">
                <Button variant="outline" size="lg" className="rounded-full w-full sm:w-auto h-14 px-10 border-2 border-black bg-black text-white hover:bg-black/80">
                  Apply Now <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
            </motion.div>

            {/* Quick discipline pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.8 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {['Fine Arts', 'Painting', 'Music', 'Guitar', 'Carnatic Vocal', 'Pottery'].map((tag, i) => (
                <span key={tag} className="px-4 py-1.5 rounded-full text-xs font-medium bg-white/10 border border-white/20 text-white/70 backdrop-blur-sm">
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[6]"
        >
          <span className="text-xs font-medium uppercase tracking-widest text-white/35">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-white/25 to-transparent"
          />
        </motion.div>
      </section>

      {/* ─── STATS BAND ─── */}
      <section className="bg-primary py-10 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-4xl md:text-5xl font-display font-bold mb-1">{s.value}</p>
              <p className="text-sm font-medium text-white/70 uppercase tracking-wider">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── ABOUT PREVIEW ─── */}
      <AnimatedSection className="py-28 bg-background px-4 sm:px-6 lg:px-12 relative overflow-hidden">
        <img src={`${import.meta.env.BASE_URL}images/brush-texture-bg.png`} className="absolute right-0 top-0 w-1/2 opacity-20 pointer-events-none" alt="" />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1000&auto=format&fit=crop"
                alt="Student painting"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
                  <p className="font-display font-bold text-3xl text-primary">Since 2013</p>
                  <p className="text-sm font-medium text-foreground mt-1">A decade of nurturing creativity</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />
          </div>

          <div className="space-y-6">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm">Our Story</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight">
              A sanctuary where <span className="italic text-primary">raw talent</span> blossoms into mastery.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Established in 2013 in the heart of Madhapur, Hyderabad, Konkala Fine Arts was born from a simple belief — that every person carries an artist within. We exist to awaken that artist.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              From a single painting class of 15 students, we have grown into a full creative academy offering disciplines in Fine Arts, Music and Pottery — touching over 1000 lives.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                'Expert faculty with national & international recognition',
                'Comprehensive curriculum for ages 4 to 60+',
                'State-of-the-art studio & performance space',
                'Regular exhibitions, recitals & competitions',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/about">
              <Button variant="outline" className="rounded-full gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white h-12 px-7 mt-2">
                Read Our Full Story <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* ─── PROGRAMS ─── */}
      <AnimatedSection className="py-28 bg-white px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Curriculum</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Discover your <span className="italic text-accent">creative medium</span>
              </h2>
            </div>
            <Link to="/programs" className="group flex items-center gap-2 text-primary font-semibold hover:text-foreground transition-colors shrink-0">
              View all programs <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((prog, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`group bg-gradient-to-br ${prog.color} rounded-3xl border ${prog.border} overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2`}
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={prog.img} alt={prog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <div className="w-12 h-12 bg-white rounded-xl shadow flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                    <prog.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-3 text-foreground">{prog.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{prog.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* More program chips */}
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            {['Watercolour', 'Carnatic Vocal', 'Flute', 'Violin', 'Pottery', 'Keyboard', 'Piano', 'Guitar', 'Clay Sculpture'].map((tag) => (
              <span key={tag} className="px-5 py-2 rounded-full bg-background border border-border text-muted-foreground text-sm font-medium hover:border-primary hover:text-primary transition-colors cursor-default">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── ARTWORK MARQUEE ─── */}
      <section className="py-24 bg-secondary text-white overflow-hidden relative">
        <img src={`${import.meta.env.BASE_URL}images/paint-splash-accent.png`} className="absolute left-0 bottom-0 w-64 opacity-15 pointer-events-none mix-blend-screen" alt="" />
        <div className="text-center mb-14 px-4">
          <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Our Gallery</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold">Student Masterpieces</h2>
          <p className="text-white/50 mt-3 text-lg">Creating beauty every single day</p>
        </div>

        <div className="flex gap-6 overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 28, repeat: Infinity }}
            className="flex gap-6 min-w-max"
          >
            {[...artworkImages, ...artworkImages].map((src, i) => (
              <div key={i} className="w-72 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0 group relative">
                <img src={src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={`Artwork ${i}`} />
                <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Link to="/gallery" className="font-display italic text-xl text-white">View Gallery →</Link>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="text-center mt-12">
          <Link to="/gallery">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white hover:text-secondary rounded-full h-12 px-8">
              Explore Full Gallery
            </Button>
          </Link>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <AnimatedSection className="py-28 bg-background px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Why Konkala</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              The Konkala <span className="italic text-primary">Difference</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
              We don't just teach skills — we build artists, performers and lifelong creative thinkers.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUs.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <item.icon size={30} />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── TESTIMONIALS ─── */}
      <AnimatedSection className="py-28 bg-white px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Voices of our <span className="italic text-primary">community</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-background p-8 rounded-3xl border border-border hover:shadow-lg transition-shadow"
              >
                <Quote className="text-primary/30 mb-4" size={36} />
                <p className="text-foreground/80 text-base leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-foreground">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── WORKSHOPS PREVIEW ─── */}
      <AnimatedSection className="py-28 bg-background px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Events</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Upcoming <span className="italic text-accent">Workshops</span>
              </h2>
            </div>
            <Link to="/workshops" className="group flex items-center gap-2 text-primary font-semibold hover:text-foreground transition-colors shrink-0">
              All workshops <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Weekend Watercolour Retreat", date: "April 19–20, 2026", tag: "Fine Arts", color: "bg-orange-50 border-orange-200", img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600" },
              { title: "Beginner Guitar Masterclass", date: "May 3, 2026", tag: "Music", color: "bg-blue-50 border-blue-200", img: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=600" },
            ].map((ws, i) => (
              <div key={i} className={`flex gap-6 p-6 rounded-3xl border ${ws.color} hover:shadow-lg transition-shadow`}>
                <img src={ws.img} alt={ws.title} className="w-28 h-28 rounded-2xl object-cover shrink-0" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">{ws.tag}</span>
                  <h3 className="text-xl font-display font-bold mt-3 mb-2 text-foreground">{ws.title}</h3>
                  <p className="text-muted-foreground text-sm">{ws.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── CTA SECTION ─── */}
      <section className="relative py-32 bg-secondary overflow-hidden text-center px-4">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=2000"
            className="w-full h-full object-cover"
            alt=""
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-secondary via-secondary/95 to-secondary" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <img
            src={`${import.meta.env.BASE_URL}images/logo.png`}
            alt="Konkala Fine Arts"
            className="h-20 mx-auto mb-8 opacity-80"
          />
          <h2 className="text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
            Begin your <span className="text-primary italic">creative journey</span> today
          </h2>
          <p className="text-xl text-white/60 mb-10 leading-relaxed">
            Join over 1000 students who discovered their artistic voice at Konkala Fine Arts. Enrollments are open for the 2026 academic session.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions">
              <Button size="lg" className="rounded-full h-16 px-12 text-lg shadow-xl shadow-primary/30">
                Apply for Admission
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="rounded-full h-16 px-12 text-lg border-white/20 text-white hover:bg-white/10">
                Visit Our Studio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
