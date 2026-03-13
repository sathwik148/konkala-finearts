import { motion } from "framer-motion"
import { AnimatedSection } from "@/components/home/AnimatedSection"
import { Palette, Music, Waves, PenTool, Flame } from "lucide-react"

const programs = [
  {
    id: "fine-arts",
    title: "Drawing & Painting",
    icon: Palette,
    desc: "Master the fundamentals of visual arts. We cover everything from basic sketching and shading to advanced oil painting, acrylics, and watercolor techniques. Suitable for beginners to advanced artists.",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "music",
    title: "Classical & Modern Music",
    icon: Music,
    desc: "Vocal and instrumental training. Offerings include Carnatic Vocal, acoustic/electric Guitar, Keyboard, Piano, traditional Violin, and Flute. Taught by seasoned musicians.",
    image: "https://images.unsplash.com/photo-1558556405-30717447e711?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "dance",
    title: "Classical Dance",
    icon: Waves,
    desc: "Immerse yourself in rhythm and grace with our traditional dance forms including Kuchipudi and Bharatanatyam, focusing on expressions (Abhinaya) and footwork.",
    image: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "pottery",
    title: "Pottery & Sculpture",
    icon: Flame,
    desc: "Experience the tactile joy of clay. Learn wheel throwing, hand-building, glazing, and firing techniques to create functional and decorative ceramic pieces.",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=800&auto=format&fit=crop"
  }
]

export default function Programs() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-bold text-foreground mb-6"
          >
            Explore Our <span className="text-primary italic">Programs</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-muted-foreground"
          >
            Comprehensive curriculums designed to take you from foundational basics to advanced mastery.
          </motion.p>
        </div>

        <div className="space-y-24">
          {programs.map((prog, idx) => (
            <AnimatedSection key={prog.id} className={`flex flex-col gap-10 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
              
              <div className="w-full md:w-1/2 relative group">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <img 
                    src={prog.image} 
                    alt={prog.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center text-primary group-hover:rotate-12 transition-transform">
                  <prog.icon size={40} strokeWidth={1.5} />
                </div>
              </div>

              <div className="w-full md:w-1/2 space-y-6 md:px-8">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                  {prog.title}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {prog.desc}
                </p>
                <div className="pt-4 flex gap-4">
                  <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">Beginner</span>
                  <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">Intermediate</span>
                  <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">Advanced</span>
                </div>
              </div>

            </AnimatedSection>
          ))}
        </div>

      </div>
    </div>
  )
}
