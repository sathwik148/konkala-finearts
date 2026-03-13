import { Link } from "react-router-dom"
import { Palette, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-20 pb-10 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
        
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground transition-transform group-hover:rotate-12">
              <Palette size={20} />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-white">
              Konkala<br/><span className="text-primary italic font-normal">Fine Arts</span>
            </span>
          </Link>
          <p className="text-secondary-foreground/70 leading-relaxed">
            Inspiring creativity through music and fine arts since 2013. Nurturing talent in the heart of Hyderabad.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-display font-bold text-white mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {['About Us', 'Our Programs', 'Admissions', 'Gallery', 'Workshops'].map((item) => (
              <li key={item}>
                <Link 
                  to={`/${item.toLowerCase().replace(' ', '-')}`} 
                  className="text-secondary-foreground/70 hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h4 className="text-lg font-display font-bold text-white mb-6">Our Programs</h4>
          <ul className="space-y-3">
            {['Fine Arts & Sketching', 'Carnatic Vocal', 'Classical Dance', 'Keyboard & Piano', 'Guitar & Violin'].map((item) => (
              <li key={item}>
                <Link 
                  to="/programs" 
                  className="text-secondary-foreground/70 hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-display font-bold text-white mb-6">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-secondary-foreground/70">
              <MapPin className="text-primary shrink-0 mt-1" size={18} />
              <span>Near Axis Bank ATM, Balaji Grand Bazar, Madhapur, Hyderabad - 500081</span>
            </li>
            <li className="flex items-center gap-3 text-secondary-foreground/70">
              <Phone className="text-primary shrink-0" size={18} />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3 text-secondary-foreground/70">
              <Mail className="text-primary shrink-0" size={18} />
              <span>hello@konkalafinearts.com</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary-foreground/50">
        <p>© {new Date().getFullYear()} Konkala Fine Arts. All rights reserved.</p>
        <p>Crafted with passion for the arts.</p>
      </div>
    </footer>
  )
}
