import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "react-router-dom"
import { AnimatedSection } from "@/components/home/AnimatedSection"
import { Button } from "@/components/ui/button"
import { ArrowRight, X } from "lucide-react"

const categories = ["All", "Paintings", "Sketches", "Music Sessions", "Dance Performances", "Workshops", "Pottery"]

const galleryImages = [
  { id: 1, cat: "Paintings", title: "Floral Abundance", url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=900" },
  { id: 2, cat: "Dance Performances", title: "Classical Stage", url: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?q=80&w=900" },
  { id: 3, cat: "Music Sessions", title: "Guitar Practice", url: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=900" },
  { id: 4, cat: "Paintings", title: "Acrylic Colour Play", url: "https://images.unsplash.com/photo-1549289524-06cf8837ace5?q=80&w=900" },
  { id: 5, cat: "Sketches", title: "Portrait Study", url: "https://images.unsplash.com/photo-1568526381923-caf3fd520382?q=80&w=900" },
  { id: 6, cat: "Dance Performances", title: "Bharatanatyam Recital", url: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=900" },
  { id: 7, cat: "Music Sessions", title: "Violin Class", url: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=900" },
  { id: 8, cat: "Paintings", title: "Abstract Emotions", url: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=900" },
  { id: 9, cat: "Workshops", title: "Weekend Watercolour", url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=900" },
  { id: 10, cat: "Pottery", title: "Wheel Throwing", url: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=900" },
  { id: 11, cat: "Sketches", title: "Still Life Sketch", url: "https://images.unsplash.com/photo-1494952673659-d2a26ea5c03a?q=80&w=900" },
  { id: 12, cat: "Music Sessions", title: "Keyboard Lesson", url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=900" },
  { id: 13, cat: "Paintings", title: "Watercolour Landscape", url: "https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=900" },
  { id: 14, cat: "Workshops", title: "Kids Art Camp", url: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?q=80&w=900" },
  { id: 15, cat: "Dance Performances", title: "Group Performance", url: "https://images.unsplash.com/photo-1533147670608-2a2f9776d3ac?q=80&w=900" },
  { id: 16, cat: "Pottery", title: "Hand Building", url: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=900" },
  { id: 17, cat: "Sketches", title: "Figure Drawing", url: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?q=80&w=900" },
  { id: 18, cat: "Paintings", title: "Oil Portrait", url: "https://images.unsplash.com/photo-1569070524064-bf2847c3ad05?q=80&w=900" },
]

export default function Gallery() {
  const [filter, setFilter] = useState("All")
  const [lightbox, setLightbox] = useState<null | typeof galleryImages[0]>(null)

  const filtered = filter === "All" ? galleryImages : galleryImages.filter(img => img.cat === filter)

  return (
    <div className="min-h-screen bg-background">

      {/* ─── HERO ─── */}
      <section className="relative pt-36 pb-24 px-4 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=2000)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-secondary" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">Student Work</motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
          >
            The <span className="text-primary italic">Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-xl mx-auto text-lg text-white/60 leading-relaxed"
          >
            A living archive of creativity — paintings, performances, sculptures and sketches created by our students across a decade of learning.
          </motion.p>
        </div>
      </section>

      {/* ─── FILTERS ─── */}
      <div className="bg-white border-b border-border sticky top-[76px] z-40 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "bg-background text-foreground hover:bg-muted border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ─── MASONRY GRID ─── */}
      <AnimatedSection className="py-12 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div layout className="columns-1 sm:columns-2 md:columns-3 gap-5 space-y-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((img) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  key={img.id}
                  className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-500 cursor-pointer"
                  onClick={() => setLightbox(img)}
                >
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5">
                    <div>
                      <p className="text-white font-display font-bold">{img.title}</p>
                      <p className="text-white/70 text-xs mt-1">{img.cat}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">No images in this category yet.</div>
          )}
        </div>
      </AnimatedSection>

      {/* ─── CTA ─── */}
      <AnimatedSection className="py-20 bg-white px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Ready to create your own <span className="text-primary italic">masterpiece?</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8">These works were created by students just like you — people who started with zero experience and discovered their artistic voice at Konkala.</p>
          <Link to="/admissions">
            <Button size="lg" className="rounded-full h-14 px-10">Start Your Journey</Button>
          </Link>
        </div>
      </AnimatedSection>

      {/* ─── LIGHTBOX ─── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X size={20} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-4xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <img src={lightbox.url} alt={lightbox.title} className="w-full max-h-[80vh] object-contain rounded-2xl" />
              <div className="text-center mt-4">
                <p className="text-white font-display font-bold text-xl">{lightbox.title}</p>
                <p className="text-white/50 text-sm mt-1">{lightbox.cat}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
