import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useToast } from "@/hooks/use-toast"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/home/AnimatedSection"

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

export default function Contact() {
  const { toast } = useToast()
  
  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  })

  function onSubmit(values: z.infer<typeof contactSchema>) {
    toast({
      title: "Message Sent!",
      description: "We will get back to you within 24 hours.",
    })
    form.reset()
  }

  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-6">
            Get in <span className="text-primary italic">Touch</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Visit our studio or drop us a message. We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          
          <AnimatedSection className="space-y-10">
            <div className="bg-white p-8 rounded-3xl shadow-sm border space-y-8">
              <h3 className="text-2xl font-display font-bold text-foreground border-b pb-4">Contact Information</h3>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Studio Address</h4>
                  <p className="text-muted-foreground leading-relaxed">Near Axis Bank ATM,<br/>Balaji Grand Bazar,<br/>Madhapur, Hyderabad - 500081</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Phone</h4>
                  <p className="text-muted-foreground">+91 98765 43210</p>
                  <p className="text-muted-foreground">+91 98765 01234</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Email</h4>
                  <p className="text-muted-foreground">info@konkalafinearts.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Operating Hours</h4>
                  <p className="text-muted-foreground">Mon - Fri: 4:00 PM - 8:00 PM</p>
                  <p className="text-muted-foreground">Sat - Sun: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            {/* Fake Map */}
            <div className="w-full h-64 bg-muted rounded-3xl overflow-hidden relative shadow-sm border">
              <iframe 
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.326300762413!2d78.38870341487711!3d17.444061888045657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9158f201b205%3A0x11bbe7be7792411b!2sMadhapur%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1625580000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(0.8) contrast(1.2)' }} 
                loading="lazy" 
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="bg-secondary text-secondary-foreground p-8 md:p-10 rounded-3xl shadow-xl h-full">
              <h2 className="text-3xl font-display font-bold mb-8">Send a Message</h2>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Your Name</FormLabel>
                        <FormControl>
                          <Input className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-primary" placeholder="Enter your name" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Email Address</FormLabel>
                        <FormControl>
                          <Input className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-primary" placeholder="Enter your email" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Subject</FormLabel>
                        <FormControl>
                          <Input className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-primary" placeholder="How can we help?" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            className="resize-none h-32 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-primary" 
                            placeholder="Type your message here..." 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" size="lg" className="w-full h-14 bg-primary text-white hover:bg-primary/90 text-base rounded-xl mt-4">
                    Send Message
                  </Button>
                </form>
              </Form>
            </div>
          </AnimatedSection>

        </div>
      </div>
    </div>
  )
}
