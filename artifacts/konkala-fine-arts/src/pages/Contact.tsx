import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, MessageCircle } from "lucide-react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useToast } from "@/hooks/use-toast"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/home/AnimatedSection"
import { Link } from "react-router-dom"

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone number required"),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

const faqs = [
  {
    q: "Do I need any prior experience to join?",
    a: "Absolutely not. We welcome complete beginners and have carefully designed beginner tracks for every discipline. All you need is enthusiasm."
  },
  {
    q: "What age groups do you teach?",
    a: "We teach students from age 4 all the way through to senior adults. We have age-appropriate batches for children, teens, and adults in every program."
  },
  {
    q: "Can I attend a trial class before enrolling?",
    a: "Yes! We offer one complimentary trial class for every new student in any discipline. You can experience our teaching style before making any commitment."
  },
  {
    q: "What are your fee structures?",
    a: "Fees vary by discipline and batch duration. We offer monthly, term (3-month), and annual payment options. Contact us or visit the studio for a detailed fee breakdown."
  },
  {
    q: "Do you offer online classes?",
    a: "Yes, we offer hybrid learning options — particularly for music and theory-based learning. Please enquire about availability for your chosen discipline."
  },
]

export default function Contact() {
  const { toast } = useToast()

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "" },
  })

  function onSubmit(values: z.infer<typeof contactSchema>) {
    console.log(values)
    toast({
      title: "Message sent! 🎉",
      description: "We'll get back to you within 24 hours.",
    })
    form.reset()
  }

  return (
    <div className="min-h-screen bg-background">

      {/* ─── HERO ─── */}
      <section className="relative pt-36 pb-24 px-4 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2000)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/85 to-secondary" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">We'd Love to Meet You</motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
          >
            Get in <span className="text-primary italic">Touch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto text-lg text-white/60 leading-relaxed"
          >
            Whether you want to enroll, ask a question, plan a visit, or simply say hello — our doors and inboxes are always open. We personally respond to every enquiry.
          </motion.p>
        </div>
      </section>

      {/* ─── QUICK CONTACT CARDS ─── */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MapPin, title: "Visit Us", detail: "Near Axis Bank ATM, Balaji Grand Bazar, Madhapur, Hyderabad – 500081", link: null, linkLabel: null },
              { icon: Phone, title: "Call Us", detail: "+91 98765 43210\n+91 98765 01234", link: "tel:+919876543210", linkLabel: "Call Now" },
              { icon: Mail, title: "Email Us", detail: "info@konkalafinearts.com\nadmissions@konkalafinearts.com", link: "mailto:info@konkalafinearts.com", linkLabel: "Send Email" },
              { icon: Clock, title: "Studio Hours", detail: "Mon–Fri: 9 AM – 7 PM\nSat: 9 AM – 6 PM\nSun: By Appointment", link: null, linkLabel: null },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background p-7 rounded-3xl border border-border hover:shadow-lg transition-shadow group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                  <card.icon size={24} />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-3">{card.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line mb-4">{card.detail}</p>
                {card.link && (
                  <a href={card.link} className="text-primary font-semibold text-sm hover:underline">
                    {card.linkLabel} →
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ─── MAP + FORM ─── */}
      <AnimatedSection className="py-16 px-4 sm:px-6 lg:px-12 bg-background">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">

          {/* Left: Map & Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Find Our <span className="italic text-primary">Studio</span></h2>
              <p className="text-muted-foreground leading-relaxed">
                We are located in the heart of Madhapur — one of Hyderabad's most vibrant creative and professional neighbourhoods. The studio is easily accessible by road, metro and auto.
              </p>
            </div>

            {/* Map */}
            <div className="w-full h-80 bg-muted rounded-3xl overflow-hidden shadow-md border border-border">
              <iframe
                title="Konkala Fine Arts Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.326300762413!2d78.38870341487711!3d17.444061888045657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9158f201b205%3A0x11bbe7be7792411b!2sMadhapur%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1625580000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
              />
            </div>

            {/* Social Links */}
            <div className="bg-white p-7 rounded-3xl border border-border">
              <h3 className="font-display font-bold text-xl text-foreground mb-5">Follow Our Journey</h3>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, label: "Instagram", handle: "@konkalafinearts" },
                  { icon: Facebook, label: "Facebook", handle: "Konkala Fine Arts" },
                  { icon: Youtube, label: "YouTube", handle: "Konkala Fine Arts" },
                ].map((s, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex-1 flex flex-col items-center gap-2 p-4 rounded-2xl border border-border hover:border-primary hover:text-primary transition-colors text-center group"
                  >
                    <s.icon size={22} className="text-primary" />
                    <p className="text-xs font-bold text-foreground">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.handle}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-secondary text-white p-8 md:p-10 rounded-3xl shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <MessageCircle className="text-primary" size={28} />
              <h2 className="text-3xl font-display font-bold">Send a Message</h2>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-sm">Your Name</FormLabel>
                      <FormControl>
                        <Input className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-primary h-11 rounded-xl" placeholder="Full name" {...field} />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-sm">Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-primary h-11 rounded-xl" placeholder="+91 98765 43210" {...field} />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )} />
                </div>

                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/70 text-sm">Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-primary h-11 rounded-xl" placeholder="your@email.com" {...field} />
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs" />
                  </FormItem>
                )} />

                <FormField control={form.control} name="subject" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/70 text-sm">Subject</FormLabel>
                    <FormControl>
                      <Input className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-primary h-11 rounded-xl" placeholder="How can we help?" {...field} />
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs" />
                  </FormItem>
                )} />

                <FormField control={form.control} name="message" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/70 text-sm">Your Message</FormLabel>
                    <FormControl>
                      <Textarea className="resize-none h-32 bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-primary rounded-xl" placeholder="Tell us what's on your mind..." {...field} />
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs" />
                  </FormItem>
                )} />

                <Button type="submit" size="lg" className="w-full h-14 text-base rounded-xl mt-2">
                  Send Message
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </AnimatedSection>

      {/* ─── FAQs ─── */}
      <AnimatedSection className="py-20 bg-white px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">Common Questions</p>
            <h2 className="text-4xl font-display font-bold text-foreground">
              Frequently Asked <span className="italic text-primary">Questions</span>
            </h2>
          </div>
          <div className="space-y-5">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-background p-7 rounded-2xl border border-border"
              >
                <h3 className="font-bold text-foreground mb-3">{faq.q}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-muted-foreground mb-4">Still have questions? We're happy to help.</p>
            <Link to="/admissions">
              <Button variant="outline" className="rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white h-12 px-8">
                Apply for Admission
              </Button>
            </Link>
          </div>
        </div>
      </AnimatedSection>

    </div>
  )
}
