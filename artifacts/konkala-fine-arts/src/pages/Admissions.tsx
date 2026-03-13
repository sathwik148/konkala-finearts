import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useToast } from "@/hooks/use-toast"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/home/AnimatedSection"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters."),
  age: z.coerce.number().min(4, "Must be at least 4 years old.").max(100),
  email: z.string().email("Invalid email address."),
  phone: z.string().min(10, "Valid phone number required."),
  course: z.string().min(1, "Please select a course."),
  message: z.string().optional(),
})

export default function Admissions() {
  const { toast } = useToast()
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      age: undefined,
      email: "",
      phone: "",
      course: "",
      message: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
      title: "Application Received!",
      description: "We'll contact you shortly to complete your enrollment.",
    })
    form.reset()
  }

  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid md:grid-cols-5 gap-16">
        
        {/* Info Col */}
        <div className="md:col-span-2 space-y-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Join the <span className="text-primary italic">Academy</span>
            </h1>
            <p className="text-muted-foreground">
              Begin your creative journey today. We welcome students of all ages and skill levels.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border">
            <h3 className="text-xl font-display font-bold mb-4">Admission Process</h3>
            <ol className="space-y-4 relative border-l-2 border-primary/20 ml-3">
              <li className="pl-6 relative">
                <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-primary" />
                <strong className="block text-foreground">1. Application</strong>
                <span className="text-sm text-muted-foreground">Submit the online form.</span>
              </li>
              <li className="pl-6 relative">
                <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white border-2 border-primary" />
                <strong className="block text-foreground">2. Consultation</strong>
                <span className="text-sm text-muted-foreground">We call to discuss your goals.</span>
              </li>
              <li className="pl-6 relative">
                <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white border-2 border-primary" />
                <strong className="block text-foreground">3. Enrollment</strong>
                <span className="text-sm text-muted-foreground">Confirm batch timings and start.</span>
              </li>
            </ol>
          </div>
        </div>

        {/* Form Col */}
        <AnimatedSection className="md:col-span-3">
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border">
            <h2 className="text-2xl font-bold mb-6">Enrollment Form</h2>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="25" className="bg-background" {...field} value={field.value || ''} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" className="bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="+91 98765 43210" className="bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="course"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select Program</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background">
                            <SelectValue placeholder="Choose a course" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="fine-arts">Fine Arts & Sketching</SelectItem>
                          <SelectItem value="painting">Oil & Acrylic Painting</SelectItem>
                          <SelectItem value="carnatic">Carnatic Vocal</SelectItem>
                          <SelectItem value="guitar">Guitar</SelectItem>
                          <SelectItem value="keyboard">Keyboard / Piano</SelectItem>
                          <SelectItem value="dance">Classical Dance (Kuchipudi)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Questions (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your prior experience or schedule preferences..." 
                          className="resize-none bg-background h-24" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-full text-base h-14 rounded-xl">
                  Submit Application
                </Button>
              </form>
            </Form>
          </div>
        </AnimatedSection>
        
      </div>
    </div>
  )
}
