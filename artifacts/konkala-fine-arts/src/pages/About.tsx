import { motion } from "framer-motion"
import { AnimatedSection } from "@/components/home/AnimatedSection"

export default function About() {
  const timeline = [
    { year: "2013", title: "Academy Established", desc: "Konkala Fine Arts was born in Madhapur with a small batch of 15 painting students." },
    { year: "2016", title: "Expanded Horizons", desc: "Introduced classical music and dance programs, hiring master instructors." },
    { year: "2018", title: "First Major Exhibition", desc: "Hosted a city-wide art gallery showcasing over 500 student artworks." },
    { year: "2022", title: "1000+ Alumni", desc: "Reached a milestone of training over a thousand students across various disciplines." },
  ]

  return (
    <div className="pt-24 min-h-screen bg-background">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6"
        >
          Our <span className="text-primary italic">Story</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground"
        >
          Fostering creativity and preserving cultural heritage through dedicated arts education.
        </motion.p>
      </section>

      {/* Main Content */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Mission & Philosophy</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Konkala Fine Arts, we believe that artistic expression is a fundamental human need. Our mission is to provide an inspiring environment where technical skill meets profound creativity.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We focus on holistic development—ensuring our students not only master the mechanics of their chosen art form but also develop the sensitivity to interpret the world beautifully.
            </p>
            <div className="pt-6 grid grid-cols-2 gap-8">
              <div className="border-l-2 border-primary pl-4">
                <p className="text-3xl font-display font-bold text-foreground mb-1">10+</p>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Years Experience</p>
              </div>
              <div className="border-l-2 border-accent pl-4">
                <p className="text-3xl font-display font-bold text-foreground mb-1">25</p>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Expert Mentors</p>
              </div>
            </div>
          </div>
          <div className="relative">
            {/* about studio environment */}
            <img 
              src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=1000&auto=format&fit=crop" 
              alt="Art Studio" 
              className="rounded-2xl shadow-xl w-full aspect-[4/3] object-cover"
            />
            <div className="absolute -inset-4 border-2 border-primary/20 rounded-2xl -z-10 translate-x-4 translate-y-4" />
          </div>
        </div>
      </AnimatedSection>

      {/* Timeline */}
      <AnimatedSection className="py-24 px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">The Journey</h2>
        </div>
        
        <div className="relative border-l border-border md:border-none md:space-y-0 space-y-12 pl-6 md:pl-0">
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />
          
          {timeline.map((item, index) => (
            <div key={item.year} className={`relative flex flex-col md:flex-row items-center justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
              <div className="md:w-5/12 w-full" />
              
              {/* Dot */}
              <div className="absolute left-[-29px] md:left-1/2 w-4 h-4 rounded-full bg-primary md:-translate-x-1/2 border-4 border-background shadow-sm z-10" />
              
              <div className="md:w-5/12 w-full bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                <span className="text-accent font-bold text-xl mb-2 block">{item.year}</span>
                <h3 className="text-xl font-display font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>

            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  )
}
