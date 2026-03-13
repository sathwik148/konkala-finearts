import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AnimatedSection } from "@/components/home/AnimatedSection"

const categories = ["All", "Paintings", "Sketches", "Music Sessions", "Performances"]

const galleryImages = [
  { id: 1, cat: "Paintings", url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop", height: "h-64" },
  { id: 2, cat: "Sketches", url: "https://images.unsplash.com/photo-1568526381923-caf3fd520382?q=80&w=800&auto=format&fit=crop", height: "h-96" },
  { id: 3, cat: "Music Sessions", url: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=800&auto=format&fit=crop", height: "h-80" },
  { id: 4, cat: "Performances", url: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?q=80&w=800&auto=format&fit=crop", height: "h-64" },
  { id: 5, cat: "Paintings", url: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?q=80&w=800&auto=format&fit=crop", height: "h-96" },
  { id: 6, cat: "Sketches", url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop", height: "h-72" },
  { id: 7, cat: "Music Sessions", url: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=800&auto=format&fit=crop", height: "h-80" },
  { id: 8, cat: "Paintings", url: "https://images.unsplash.com/photo-1579783483458-83d02161294e?q=80&w=800&auto=format&fit=crop", height: "h-64" },
  { id: 9, cat: "Performances", url: "https://images.unsplash.com/photo-1533147670608-2a2f9776d3ac?q=80&w=800&auto=format&fit=crop", height: "h-96" },
]

export default function Gallery() {
  const [filter, setFilter] = useState("All")

  const filtered = filter === "All" ? galleryImages : galleryImages.filter(img => img.cat === filter)

  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-6">
            The <span className="text-primary italic">Gallery</span>
          </h1>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === cat 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "bg-white text-foreground hover:bg-muted border border-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* CSS Columns Masonry */}
        <AnimatedSection className="mt-12">
          <motion.div layout className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
            <AnimatePresence>
              {filtered.map((img) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={img.id}
                  className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl"
                >
                  <img 
                    src={img.url} 
                    alt={img.cat} 
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white font-medium tracking-wide">{img.cat}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </AnimatedSection>

      </div>
    </div>
  )
}
