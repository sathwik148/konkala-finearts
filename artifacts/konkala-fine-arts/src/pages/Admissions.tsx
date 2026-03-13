import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { motion } from "framer-motion"
import { useToast } from "@/hooks/use-toast"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/home/AnimatedSection"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, Star, Heart, Shield, Clock, Users } from "lucide-react"

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters."),
  age: z.coerce.number().min(4, "Must be at least 4 years old.").max(100),
  email: z.string().email("Invalid email address."),
  phone: z.string().min(10, "Valid phone number required."),
  course: z.string().min(1, "Please select a course."),
  level: z.string().min(1, "Please select your level."),
  message: z.string().optional(),
})

const whyJoin = [
  { icon: Star, title: "Award-Winning Faculty", desc: "Learn from nationally recognised artists and performers who bring real stage experience to every lesson." },
  { icon: Heart, title: "Nurturing Environment", desc: "We create a warm, judgment-free space where every student feels safe to experiment, make mistakes, and grow." },
  { icon: Users, title: "Small Batch Sizes", desc: "With a maximum of 8 students per class, every student receives individual attention and personalised guidance." },
  { icon: Clock, title: "Flexible Schedules", desc: "Morning, evening and weekend batches are available. We work around your life, not the other way around." },
  { icon: Shield, title: "Proven Results", desc: "Our students have won state competitions, cleared music board exams, and performed at prestigious venues across Hyderabad." },
  { icon: CheckCircle2, title: "Free Trial Class", desc: "Try before you commit. Every new student is welcome to attend one complimentary class in any discipline." },
]

const levels = [
  {
    title: "Foundation",
    age: "Ages 4–10",
    desc: "Playful, exploratory learning that builds a lifelong love for the arts. Focus on joy, curiosity and foundational motor skills.",
    features: ["Introduction to colour and sound", "Creative play and expression", "30-minute classes", "Parent observation welcome"],
  },
  {
    title: "Beginner",
    age: "All Ages",
    desc: "Structured entry-level training for those coming to an art form for the first time. Clear milestones, patient teaching, and visible progress.",
    features: ["Core technical foundations", "One-on-one assessments every 3 months", "1-hour weekly classes", "Home practice guides"],
  },
  {
    title: "Intermediate",
    age: "All Ages",
    desc: "For students with some prior training who want to deepen their craft. More nuanced techniques, repertoire building, and performance preparation.",
    features: ["Advanced technique modules", "Monthly performance practice", "Exam preparation support", "Peer learning sessions"],
  },
  {
    title: "Advanced",
    age: "All Ages",
    desc: "For dedicated students aiming for excellence — competition preparation, graduation performances (Arangetram), and professional-level refinement.",
    features: ["Competition and exam coaching", "Solo performance preparation", "Industry mentorship opportunities", "Artist residency eligibility"],
  },
]

const process = [
  { step: "01", title: "Submit Application", desc: "Fill in the enrollment form below. We review every application personally within 24–48 hours." },
  { step: "02", title: "Free Trial Class", desc: "We invite you for a complimentary class so you can experience our teaching style firsthand." },
  { step: "03", title: "Batch Placement", desc: "Based on your schedule, age and skill level, we place you in the ideal batch and pair you with the right faculty." },
  { step: "04", title: "Enroll & Begin", desc: "Complete fee payment, receive your welcome kit, and start your creative journey. It's that simple." },
]

export default function Admissions() {
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: "", age: undefined, email: "", phone: "", course: "", level: "", message: "" },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
      title: "Application Received! 🎉",
      description: "Thank you! We'll call you within 24 hours to schedule your free trial class.",
    })
    form.reset()
  }

  return (
    <div className="min-h-screen bg-background">

      {/* ─── HERO ─── */}
      <section className="relative pt-36 pb-24 px-4 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=2000)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 to-secondary" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">Admissions 2026</motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
          >
            Join the <span className="text-primary italic">Academy</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-xl mx-auto text-lg text-white/60 leading-relaxed"
          >
            Enrollments are now open for all programs. Every journey begins with a single step — and yours begins right here.
          </motion.p>
        </div>
      </section>

      {/* ─── WHY JOIN ─── */}
      <AnimatedSection className="py-24 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Why Choose Us</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Why Join Konkala <span className="italic text-primary">Fine Arts</span>?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyJoin.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-5 p-6 bg-background rounded-2xl border border-border hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <item.icon size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── WHO CAN JOIN ─── */}
      <AnimatedSection className="py-24 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm">Open to All</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Who Can <span className="italic text-primary">Join?</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Absolutely everyone. Konkala Fine Arts is for the curious four-year-old who wants to paint, the teenager who has always wanted to learn guitar, the busy professional who needs a creative outlet, and the retiree who has waited decades to finally learn Carnatic vocal.
            </p>
            <ul className="space-y-4">
              {[
                "Children from age 4 (all programs have junior tracks)",
                "Teens and young adults finding their creative identity",
                "Working professionals seeking a meaningful hobby",
                "Seniors and retirees — never too late to begin",
                "Students preparing for board or diploma exams",
                "Performers wanting to refine and elevate their craft",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={18} />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=500" alt="Kids class" className="rounded-2xl w-full aspect-square object-cover shadow-lg" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500" alt="Adult student" className="rounded-2xl w-full aspect-square object-cover shadow-lg mt-8" />
              <img src="https://images.unsplash.com/photo-1545987796-200677ee1011?q=80&w=500" alt="Teen music" className="rounded-2xl w-full aspect-square object-cover shadow-lg -mt-4" />
              <img src="https://images.unsplash.com/photo-1560785496-3c9d27877182?q=80&w=500" alt="Senior art" className="rounded-2xl w-full aspect-square object-cover shadow-lg mt-4" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* ─── LEARNING LEVELS ─── */}
      <AnimatedSection className="py-24 bg-white px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Structured Growth</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Learning <span className="italic text-primary">Levels</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">A clearly structured progression so you always know where you are and where you're heading.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {levels.map((level, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background rounded-3xl p-7 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="text-5xl font-display font-bold text-primary/20 mb-4">0{i + 1}</div>
                <h3 className="text-xl font-display font-bold text-foreground mb-1">{level.title}</h3>
                <p className="text-primary text-sm font-semibold mb-3">{level.age}</p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{level.desc}</p>
                <ul className="space-y-2">
                  {level.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-foreground/80">
                      <CheckCircle2 size={14} className="text-primary shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── ADMISSION PROCESS ─── */}
      <AnimatedSection className="py-24 bg-background px-4 sm:px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">How It Works</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Admission <span className="italic text-primary">Process</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary text-white font-display font-bold text-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-primary/20">
                  {p.step}
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-3">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── ENROLLMENT FORM ─── */}
      <AnimatedSection className="py-24 bg-white px-4 sm:px-6 lg:px-12" id="apply">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Apply Today</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              Enrollment <span className="italic text-primary">Form</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">We review every application personally. You'll hear from us within 24 hours.</p>
          </div>

          <div className="bg-background p-8 md:p-12 rounded-3xl shadow-xl border border-border">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7">
                <div className="grid sm:grid-cols-2 gap-6">
                  <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold">Full Name *</FormLabel>
                      <FormControl><Input placeholder="Your full name" className="bg-white h-12 rounded-xl" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="age" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold">Age *</FormLabel>
                      <FormControl><Input type="number" placeholder="Your age" className="bg-white h-12 rounded-xl" {...field} value={field.value || ''} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold">Email Address *</FormLabel>
                      <FormControl><Input type="email" placeholder="your@email.com" className="bg-white h-12 rounded-xl" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold">Phone Number *</FormLabel>
                      <FormControl><Input type="tel" placeholder="+91 98765 43210" className="bg-white h-12 rounded-xl" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <FormField control={form.control} name="course" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold">Select Program *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white h-12 rounded-xl"><SelectValue placeholder="Choose a course" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="drawing">Drawing & Sketching</SelectItem>
                          <SelectItem value="painting">Painting (Watercolour / Acrylic / Oil)</SelectItem>
                          <SelectItem value="carnatic">Carnatic Vocal</SelectItem>
                          <SelectItem value="guitar">Guitar</SelectItem>
                          <SelectItem value="keyboard">Keyboard / Piano</SelectItem>
                          <SelectItem value="violin">Violin</SelectItem>
                          <SelectItem value="flute">Flute</SelectItem>
                          <SelectItem value="dance">Classical Dance (Bharatanatyam / Kuchipudi)</SelectItem>
                          <SelectItem value="pottery">Pottery & Sculpture</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="level" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-semibold">Experience Level *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white h-12 rounded-xl"><SelectValue placeholder="Your current level" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="foundation">Foundation (Age 4–10)</SelectItem>
                          <SelectItem value="beginner">Beginner (No prior experience)</SelectItem>
                          <SelectItem value="intermediate">Intermediate (Some experience)</SelectItem>
                          <SelectItem value="advanced">Advanced (Significant training)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>

                <FormField control={form.control} name="message" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-semibold">Additional Message (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell us about your goals, schedule preferences, or any questions you have..."
                        className="resize-none bg-white rounded-xl h-32"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 flex items-start gap-4">
                  <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} />
                  <p className="text-sm text-foreground/80">
                    <strong>Free Trial Included:</strong> Every new applicant is invited for one complimentary class before any commitment is made. We'll arrange this during our follow-up call.
                  </p>
                </div>

                <Button type="submit" size="lg" className="w-full text-base h-14 rounded-2xl shadow-lg shadow-primary/20">
                  Submit Application
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </AnimatedSection>

    </div>
  )
}
