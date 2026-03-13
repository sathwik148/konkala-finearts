import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { AnimatedSection } from "@/components/home/AnimatedSection"
import { Palette, Music, Waves, Flame, PenTool, CheckCircle2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const programs = [
  {
    id: "drawing",
    title: "Drawing & Sketching",
    icon: PenTool,
    tagline: "Foundation of all visual art",
    desc: "Drawing is the bedrock of every great artist. Our Drawing & Sketching program takes you from holding a pencil correctly to creating breathtaking portraits, landscapes and compositions.",
    details: [
      "Pencil shading and tonal gradations",
      "Geometric and perspective drawing",
      "Portrait and figure drawing",
      "Still-life and observational sketching",
      "Charcoal and ink techniques",
      "Composition and visual storytelling",
    ],
    outcomes: "Students leave with a solid artistic foundation, a personal sketchbook of completed works, and the confidence to tackle any visual medium.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    duration: "3-month, 6-month & annual modules",
    image: "https://images.unsplash.com/photo-1568526381923-caf3fd520382?q=80&w=900&auto=format&fit=crop",
    accent: "bg-amber-50 border-amber-200",
  },
  {
    id: "painting",
    title: "Painting",
    icon: Palette,
    tagline: "Colour, texture and creative expression",
    desc: "Our Painting program introduces students to the rich world of colour and medium. Whether you dream of painting vibrant acrylics, ethereal watercolours, or rich oil paintings, we guide you through each medium with depth and care.",
    details: [
      "Watercolour washes and wet-on-wet techniques",
      "Acrylic painting — texture and layering",
      "Oil painting — classical methods",
      "Colour theory and palette mastery",
      "Landscape, floral and abstract painting",
      "Canvas preparation and archival framing",
    ],
    outcomes: "Students complete a personal portfolio of finished paintings in multiple media, suitable for exhibition or gifting.",
    levels: ["Beginner", "Intermediate", "Advanced"],
    duration: "3-month, 6-month & annual modules",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=900&auto=format&fit=crop",
    accent: "bg-orange-50 border-orange-200",
  },
  {
    id: "music",
    title: "Music Training",
    icon: Music,
    tagline: "Classical roots, expressive freedom",
    desc: "Our music faculty brings decades of performing experience to every lesson. Whether you choose the timeless tradition of Carnatic classical music or a contemporary instrument, you'll build a genuine musical foundation.",
    details: [
      "Carnatic Vocal — sruti, tala, varanams, kritis",
      "Guitar — acoustic, chord theory, fingerpicking",
      "Keyboard & Piano — scales, harmony, sight-reading",
      "Violin — posture, bowing, Carnatic gayaki",
      "Flute — breath control, raga alapana",
      "Music theory, notation and ear training",
    ],
    outcomes: "Students perform in biannual recitals and are prepared for national-level music examinations.",
    levels: ["Beginner", "Intermediate", "Advanced", "Exam Preparation"],
    duration: "Monthly modules with rolling admissions",
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=900&auto=format&fit=crop",
    accent: "bg-blue-50 border-blue-200",
  },
  {
    id: "dance",
    title: "Dance",
    icon: Waves,
    tagline: "Grace, rhythm and expression",
    desc: "Our classical dance program immerses students in the profound traditions of Bharatanatyam and Kuchipudi — two of India's greatest art forms. We teach not just steps and poses, but the philosophy, history and expressive depth of each tradition.",
    details: [
      "Adavus — fundamental footwork patterns",
      "Abhinaya — facial expression and emotion",
      "Jathis and Korvais — rhythmic sequences",
      "Varnam — the centrepiece classical piece",
      "Padam and Javali — expressive compositions",
      "Stage craft, costume and makeup guidance",
    ],
    outcomes: "Students work towards their Arangetram (debut solo performance), a milestone celebration of years of dedicated training.",
    levels: ["Junior (ages 4-10)", "Beginner", "Intermediate", "Senior / Arangetram"],
    duration: "Annual curriculum with semester evaluations",
    image: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=900&auto=format&fit=crop",
    accent: "bg-rose-50 border-rose-200",
  },
  {
    id: "pottery",
    title: "Pottery & Clay Art",
    icon: Flame,
    tagline: "Earth, hands and creativity",
    desc: "There is a unique magic in shaping something beautiful from raw earth. Our Pottery program offers a deeply therapeutic, creative and rewarding experience for students of all ages and backgrounds.",
    details: [
      "Hand-building — pinch, coil and slab methods",
      "Wheel throwing — centring and pulling forms",
      "Surface decoration — carving, textures, stamps",
      "Glazing techniques and colour chemistry",
      "Kiln firing — bisque and glaze firings",
      "Functional and sculptural ceramics",
    ],
    outcomes: "Students build a collection of functional pieces — cups, bowls, vases — and decorative sculptures to take home.",
    levels: ["Beginner", "Intermediate"],
    duration: "8-week intensive or monthly open studio",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=900&auto=format&fit=crop",
    accent: "bg-stone-50 border-stone-200",
  },
]

export default function Programs() {
  return (
    <div className="min-h-screen bg-background">

      {/* ─── HERO ─── */}
      <section className="relative pt-36 pb-24 px-4 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=2000)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-secondary" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">Curriculum</motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
          >
            Explore Our <span className="text-primary italic">Programs</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto text-lg text-white/60 leading-relaxed"
          >
            Comprehensive curricula designed to take you from your very first brushstroke or note to confident, expressive artistry — at every age and every level.
          </motion.p>
        </div>
      </section>

      {/* ─── QUICK NAV ─── */}
      <section className="bg-white border-b border-border sticky top-[76px] z-40 py-4 px-4 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex gap-3 min-w-max mx-auto justify-center">
          {programs.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="px-5 py-2 rounded-full text-sm font-medium border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
            >
              {p.title}
            </a>
          ))}
        </div>
      </section>

      {/* ─── PROGRAMS ─── */}
      <div className="py-12 px-4 sm:px-6 lg:px-12 space-y-16 max-w-7xl mx-auto">
        {programs.map((prog, idx) => (
          <AnimatedSection key={prog.id} id={prog.id}>
            <div className={`rounded-3xl border overflow-hidden ${prog.accent}`}>
              <div className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-0`}>

                {/* Image */}
                <div className="lg:w-1/2 relative group overflow-hidden">
                  <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px]">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{prog.tagline}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <prog.icon size={24} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">{prog.title}</h2>
                  </div>

                  <p className="text-muted-foreground text-base leading-relaxed mb-8">{prog.desc}</p>

                  <div className="mb-8">
                    <h3 className="font-bold text-foreground mb-4">What you'll learn:</h3>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {prog.details.map((d, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                          <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={16} />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white/70 rounded-2xl p-5 mb-8">
                    <h3 className="font-bold text-foreground mb-2 text-sm uppercase tracking-wider">Learning Outcome</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{prog.outcomes}</p>
                  </div>

                  <div className="flex flex-wrap gap-3 mb-8">
                    {prog.levels.map((level) => (
                      <span key={level} className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
                        {level}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Duration</p>
                      <p className="text-foreground font-medium text-sm mt-1">{prog.duration}</p>
                    </div>
                    <Link to="/admissions">
                      <Button className="rounded-full gap-2">
                        Enroll Now <ArrowRight size={16} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* ─── CTA ─── */}
      <AnimatedSection className="py-24 bg-secondary text-white text-center px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Can't decide? <span className="text-primary italic">Try a free trial class.</span>
          </h2>
          <p className="text-white/60 text-lg mb-8">
            We offer a complimentary first class in any discipline so you can experience the energy and teaching style before committing.
          </p>
          <Link to="/admissions">
            <Button size="lg" className="rounded-full h-14 px-10">Book a Free Trial</Button>
          </Link>
        </div>
      </AnimatedSection>

    </div>
  )
}
