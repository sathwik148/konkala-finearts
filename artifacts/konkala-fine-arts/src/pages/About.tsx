import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { AnimatedSection } from "@/components/home/AnimatedSection"
import { Heart, Eye, BookOpen, Users, Award, Leaf, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const values = [
  { icon: Heart, title: "Passion First", desc: "We believe passion is the foundation of every great artist. We cultivate it, protect it, and help it grow." },
  { icon: Eye, title: "Creative Vision", desc: "We teach students not just how to paint or play, but how to see and feel the world as artists do." },
  { icon: BookOpen, title: "Structured Learning", desc: "Our curriculum balances rigorous technical training with the freedom to explore personal creative expression." },
  { icon: Users, title: "Community & Belonging", desc: "Our studio is a warm, inclusive community where every student finds their people and their purpose." },
  { icon: Award, title: "Excellence", desc: "We hold high standards — not to intimidate, but because we believe every student is capable of extraordinary work." },
  { icon: Leaf, title: "Holistic Growth", desc: "Art builds focus, empathy, patience and confidence. We nurture the whole person, not just the skill." },
]

const team = [
  {
    name: "Srinivas Konkala",
    role: "Founder & Fine Arts Director",
    bio: "With 25 years of experience in fine arts and a background in the Hyderabad art scene, Srinivas founded the academy to create an accessible creative refuge for all.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Lalitha Devi",
    role: "Head of Carnatic Music",
    bio: "A disciple of Padma Bhushan awardees, Lalitha brings three decades of classical vocal expertise and a nurturing teaching style beloved by students of all ages.",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Ramesh Varma",
    role: "Head of Pottery & Sculpture",
    bio: "A ceramic artist with over 15 years of studio practice, Ramesh transforms raw clay into breathtaking works and brings that same transformative energy to every class.",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
  },
  {
    name: "Kavitha Nair",
    role: "Guitar & Western Music",
    bio: "Trained in western music theory and jazz improvisation, Kavitha makes contemporary music theory accessible and fun for all levels.",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop"
  },
]

const achievements = [
  { value: "1000+", label: "Students Trained" },
  { value: "25+", label: "Expert Faculty" },
  { value: "10+", label: "Years of Excellence" },
  { value: "50+", label: "Annual Performances" },
  { value: "12+", label: "Art Disciplines" },
  { value: "3", label: "City-wide Exhibitions" },
]

export default function About() {
  return (
    <div className="min-h-screen bg-background">

      {/* ─── HERO ─── */}
      <section className="relative pt-36 pb-24 px-4 overflow-hidden bg-secondary">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2000)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-secondary" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary font-semibold tracking-widest uppercase text-sm mb-4"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
          >
            More Than an <span className="text-primary italic">Academy</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed"
          >
            Konkala Fine Arts is a creative sanctuary — a place where passion meets discipline, and where every student discovers the artist they were always meant to be.
          </motion.p>
        </div>
      </section>

      {/* ─── ACHIEVEMENTS BAND ─── */}
      <section className="bg-primary py-10 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center text-white">
          {achievements.map((a, i) => (
            <div key={i}>
              <p className="text-3xl md:text-4xl font-display font-bold">{a.value}</p>
              <p className="text-xs font-medium text-white/70 uppercase tracking-wider mt-1">{a.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── MISSION & PHILOSOPHY ─── */}
      <AnimatedSection className="py-24 bg-white px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Our Mission</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                To awaken the artist that lives within every person
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Konkala Fine Arts, we believe that artistic expression is a fundamental human need — not a luxury or a talent reserved for the gifted few. Our mission is to build a nurturing environment where technical skill meets profound creativity, and where every student is empowered to find their unique voice.
              </p>
            </div>
            <div>
              <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Our Vision</p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be Hyderabad's most celebrated centre for creative arts education — producing not just skilled performers, but confident, expressive, culturally rooted individuals who contribute beauty and meaning to the world.
              </p>
            </div>
            <div>
              <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Our Philosophy</p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe great teaching is about listening before leading. Every student arrives with their own rhythm, their own spark. Our role is to honour that spark, provide the tools to develop it, and then step back and let the art speak for itself.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=1000&auto=format&fit=crop"
                alt="Art Studio"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-4 border-2 border-primary/20 rounded-3xl -z-10 translate-x-5 translate-y-5" />
          </div>
        </div>
      </AnimatedSection>

      {/* ─── CORE VALUES ─── */}
      <AnimatedSection className="py-24 bg-background px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">What We Stand For</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Our Core <span className="italic text-primary">Values</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                  <v.icon size={26} />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">{v.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── FACULTY ─── */}
      <AnimatedSection className="py-24 bg-white px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">The People Behind the Art</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Meet Our <span className="italic text-primary">Faculty</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Our instructors are practising artists and performers who bring their stage experience into every classroom.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group text-center"
              >
                <div className="w-48 h-48 mx-auto rounded-3xl overflow-hidden mb-5 shadow-lg group-hover:shadow-xl transition-shadow">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground">{member.name}</h3>
                <p className="text-primary font-medium text-sm mt-1 mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── COMMUNITY IMPACT ─── */}
      <AnimatedSection className="py-24 bg-background px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=600" alt="Students" className="rounded-2xl shadow-lg w-full aspect-square object-cover" />
              <img src="https://images.unsplash.com/photo-1560785496-3c9d27877182?q=80&w=600" alt="Art class" className="rounded-2xl shadow-lg w-full aspect-square object-cover mt-8" />
              <img src="https://images.unsplash.com/photo-1545987796-200677ee1011?q=80&w=600" alt="Music class" className="rounded-2xl shadow-lg w-full aspect-square object-cover -mt-4" />
              <img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=600" alt="Pottery" className="rounded-2xl shadow-lg w-full aspect-square object-cover mt-4" />
            </div>
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm">Community Impact</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              More than lessons — <span className="italic text-primary">a movement</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every year, Konkala Fine Arts hosts Hyderabad's most anticipated student art exhibitions, drawing thousands of visitors and giving our students their first taste of real-world recognition.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We run free art and music workshops in government schools across Madhapur, believing that access to creative education should never be limited by circumstance.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our alumni have gone on to study at leading arts institutions across India and abroad, and several have become professional painters, musicians, ceramic artists and art educators.
            </p>
            <Link to="/admissions">
              <Button className="rounded-full gap-2 h-12 px-7 mt-2">
                Be Part of Our Story <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>

    </div>
  )
}
