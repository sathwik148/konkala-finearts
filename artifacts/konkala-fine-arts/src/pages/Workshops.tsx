import { Calendar, MapPin, Clock, Users, CheckCircle2, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/home/AnimatedSection"

const upcoming = [
  {
    title: "Weekend Watercolour Retreat",
    date: "April 19–20, 2026",
    time: "10:00 AM – 2:00 PM",
    seats: "12 seats remaining",
    category: "Fine Arts",
    categoryColor: "bg-orange-100 text-orange-700",
    desc: "A two-day immersive workshop focused on mastering watercolour flows, wet-on-wet techniques, and landscape composition. Suitable for beginners and intermediate artists. All materials included.",
    includes: ["All paints, paper and brushes", "Lunch on both days", "Certificate of participation", "Take-home artwork (framed)"],
    fee: "₹2,500 per person",
    img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Creative Sketching Bootcamp",
    date: "May 10, 2026",
    time: "11:00 AM – 5:00 PM",
    seats: "8 seats remaining",
    category: "Drawing",
    categoryColor: "bg-amber-100 text-amber-700",
    desc: "An intensive one-day bootcamp covering portrait basics, dynamic shading techniques, quick gesture drawing and live model sketching. Perfect for those who want to level up their drawing fundamentals fast.",
    includes: ["Sketching materials provided", "Model session (2 hours)", "Personalised feedback", "Portfolio review session"],
    fee: "₹1,200 per person",
    img: "https://images.unsplash.com/photo-1568526381923-caf3fd520382?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Beginner Guitar Masterclass",
    date: "May 24, 2026",
    time: "9:00 AM – 1:00 PM",
    seats: "10 seats remaining",
    category: "Music",
    categoryColor: "bg-blue-100 text-blue-700",
    desc: "Start your musical journey the right way. This half-day masterclass covers proper posture, finger placement, open chord shapes, basic strumming patterns, and your first two complete songs. Guitars available to borrow.",
    includes: ["Guitar loaner if needed", "Chord chart booklet", "Recorded session access", "Post-class support group"],
    fee: "₹999 per person",
    img: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Kids Summer Art Camp",
    date: "June 2–6, 2026",
    time: "9:00 AM – 12:00 PM",
    seats: "15 seats remaining",
    category: "Kids (ages 5–12)",
    categoryColor: "bg-green-100 text-green-700",
    desc: "A magical five-day summer camp designed to spark creativity in young minds. Children explore drawing, painting, clay modelling and simple crafts through play-based, project-centred activities — guided by our most nurturing faculty.",
    includes: ["All art materials", "Daily healthy snack", "Mini art exhibition on final day", "Parent–child art session on Day 5"],
    fee: "₹3,500 for full camp",
    img: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Carnatic Vocal Intensive",
    date: "June 14–15, 2026",
    time: "8:00 AM – 11:00 AM",
    seats: "6 seats remaining",
    category: "Music",
    categoryColor: "bg-blue-100 text-blue-700",
    desc: "A focused weekend intensive for students already learning Carnatic music. Covers raga alapana, swarakalpana, and stage performance nuances. Led by senior faculty Lalitha Devi. Recommended for students at intermediate level and above.",
    includes: ["Notation handouts", "Recording of your session", "Individual feedback", "Recommended listening guide"],
    fee: "₹1,800 per person",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Acrylic Abstract Painting Workshop",
    date: "July 5, 2026",
    time: "10:00 AM – 3:00 PM",
    seats: "14 seats remaining",
    category: "Fine Arts",
    categoryColor: "bg-orange-100 text-orange-700",
    desc: "Unleash your intuitive creativity in this high-energy abstract painting session. No rules, only exploration. Learn colour mixing, expressive brushwork, and texture building using acrylics. Absolutely no experience required — just willingness to play.",
    includes: ["All premium acrylic paints and canvas", "Apron to keep", "Take home your finished canvas", "Group critique and discussion"],
    fee: "₹1,500 per person",
    img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop"
  },
]

const pastEvents = [
  {
    title: "Holi Art Festival 2026",
    date: "March 2026",
    desc: "Over 200 participants created vibrant splash paintings celebrating the festival of colours.",
    img: "https://images.unsplash.com/photo-1549289524-06cf8837ace5?q=80&w=600",
  },
  {
    title: "Student Art Exhibition — Winter 2025",
    date: "December 2025",
    desc: "500+ artworks showcased across 3 galleries, attended by 2,000+ visitors over 3 days.",
    img: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=600",
  },
  {
    title: "Pottery Exhibition 2025",
    date: "October 2025",
    desc: "Students displayed 150+ handcrafted ceramic pieces at the annual pottery showcase, drawing collectors and art lovers.",
    img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=600",
  },
]

export default function Workshops() {
  return (
    <div className="min-h-screen bg-background">

      {/* ─── HERO ─── */}
      <section className="relative pt-36 pb-24 px-4 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2000)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-secondary" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">Events & Workshops</motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
          >
            Upcoming <span className="text-primary italic">Workshops</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto text-lg text-white/60 leading-relaxed"
          >
            Short-format, intensive learning experiences designed to spark creativity, build specific skills, and connect you with a vibrant creative community.
          </motion.p>
        </div>
      </section>

      {/* ─── UPCOMING WORKSHOPS ─── */}
      <AnimatedSection className="py-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">2026 Schedule</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Reserve Your <span className="italic text-primary">Spot</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcoming.map((ws, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-border flex flex-col hover:-translate-y-1"
              >
                <div className="aspect-[16/9] relative overflow-hidden">
                  <img src={ws.img} alt={ws.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${ws.categoryColor}`}>{ws.category}</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold">
                    {ws.seats}
                  </div>
                </div>
                <div className="p-7 flex flex-col flex-grow">
                  <h3 className="text-xl font-display font-bold text-foreground mb-4">{ws.title}</h3>

                  <div className="space-y-2 mb-5">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Calendar size={14} className="text-accent shrink-0" />
                      <span>{ws.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Clock size={14} className="text-accent shrink-0" />
                      <span>{ws.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <MapPin size={14} className="text-accent shrink-0" />
                      <span>Main Studio, Madhapur</span>
                    </div>
                  </div>

                  <p className="text-foreground/70 text-sm mb-5 leading-relaxed flex-grow">{ws.desc}</p>

                  <div className="mb-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Includes:</p>
                    <ul className="space-y-1.5">
                      {ws.includes.map((item, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-foreground/80">
                          <CheckCircle2 size={14} className="text-primary shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">Workshop Fee</p>
                      <p className="font-bold text-foreground">{ws.fee}</p>
                    </div>
                    <Link to="/admissions">
                      <Button size="sm" className="rounded-full gap-1.5">Register <ArrowRight size={14} /></Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── PAST EVENTS ─── */}
      <AnimatedSection className="py-20 bg-white px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Looking Back</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Past <span className="italic text-primary">Events</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">Highlights from our most celebrated events and exhibitions.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pastEvents.map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-3xl overflow-hidden shadow-lg aspect-[4/3]"
              >
                <img src={e.img} alt={e.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-accent text-xs font-bold uppercase tracking-wider">{e.date}</span>
                  <h3 className="text-white font-display font-bold text-xl mt-1 mb-2">{e.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{e.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── PRIVATE EVENTS ─── */}
      <AnimatedSection className="py-20 bg-background px-4 sm:px-6 lg:px-12">
        <div className="max-w-5xl mx-auto bg-secondary rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-cover bg-center"
            style={{ backgroundImage: "url(https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1200)" }} />
          <div className="relative z-10">
            <Users className="mx-auto mb-4 text-primary" size={48} />
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Host a Private Workshop</h2>
            <p className="text-white/60 max-w-xl mx-auto mb-8 text-lg">
              Planning a team building event, birthday party, bachelorette celebration or school excursion? We curate private art and music experiences for groups of 10 to 50 people.
            </p>
            <Link to="/contact">
              <Button variant="outline" className="rounded-full border-white/20 text-white hover:bg-white hover:text-secondary h-12 px-8">
                Enquire About Private Events
              </Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>

    </div>
  )
}
