import { Calendar, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/home/AnimatedSection"

const upcoming = [
  {
    title: "Weekend Watercolor Retreat",
    date: "Oct 15 - 16, 2024",
    time: "10:00 AM - 2:00 PM",
    desc: "A two-day intensive focused on mastering watercolor flows and landscapes.",
    img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop"
  },
  {
    title: "Creative Sketching Bootcamp",
    date: "Oct 22, 2024",
    time: "11:00 AM - 4:00 PM",
    desc: "Learn portrait basics, shading techniques, and quick live sketching.",
    img: "https://images.unsplash.com/photo-1568526381923-caf3fd520382?q=80&w=600&auto=format&fit=crop"
  },
  {
    title: "Beginner Guitar Masterclass",
    date: "Nov 05, 2024",
    time: "09:00 AM - 1:00 PM",
    desc: "Start your musical journey. Finger placement, basic chords, and rhythm.",
    img: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=600&auto=format&fit=crop"
  }
]

export default function Workshops() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-6">
            Upcoming <span className="text-primary italic">Workshops</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Intensive, short-term learning experiences designed to spark your creativity.
          </p>
        </div>

        <AnimatedSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcoming.map((ws, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-border flex flex-col">
              <div className="aspect-[16/9] relative overflow-hidden">
                <img src={ws.img} alt={ws.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary">
                  Limited Seats
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-display font-bold text-foreground mb-4">{ws.title}</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-muted-foreground text-sm">
                    <Calendar size={16} className="text-accent" />
                    <span>{ws.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground text-sm">
                    <Clock size={16} className="text-accent" />
                    <span>{ws.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground text-sm">
                    <MapPin size={16} className="text-accent" />
                    <span>Main Studio, Madhapur</span>
                  </div>
                </div>
                
                <p className="text-foreground/80 text-sm mb-8 flex-grow">{ws.desc}</p>
                
                <Button className="w-full rounded-xl">Register Now</Button>
              </div>
            </div>
          ))}
        </AnimatedSection>
        
      </div>
    </div>
  )
}
