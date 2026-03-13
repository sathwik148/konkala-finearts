import { Link } from "react-router-dom"
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-20 pb-10 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="inline-block group">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt="Konkala Fine Arts"
              className="h-20 object-contain"
            />
          </Link>
          <p className="text-secondary-foreground/70 leading-relaxed text-sm">
            Inspiring creativity through music and fine arts since 2013. Nurturing talent in the heart of Hyderabad.
          </p>
          <div className="flex gap-4">
            <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <Facebook size={18} />
            </a>
            <a href="#" aria-label="YouTube" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-display font-bold text-white mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {[
              { label: 'About Us', path: '/about' },
              { label: 'Our Programs', path: '/programs' },
              { label: 'Admissions', path: '/admissions' },
              { label: 'Gallery', path: '/gallery' },
              { label: 'Workshops', path: '/workshops' },
              { label: 'Contact', path: '/contact' },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  to={item.path}
                  className="text-secondary-foreground/70 hover:text-primary transition-colors flex items-center gap-2 text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h4 className="text-lg font-display font-bold text-white mb-6">Our Programs</h4>
          <ul className="space-y-3">
            {[
              'Fine Arts & Sketching',
              'Oil & Acrylic Painting',
              'Carnatic Vocal',
              'Guitar & Violin',
              'Keyboard & Piano',
              'Classical Dance',
              'Pottery & Sculpture',
            ].map((item) => (
              <li key={item}>
                <Link
                  to="/programs"
                  className="text-secondary-foreground/70 hover:text-primary transition-colors flex items-center gap-2 text-sm"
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
            <li className="flex items-start gap-3 text-secondary-foreground/70 text-sm">
              <MapPin className="text-primary shrink-0 mt-0.5" size={16} />
              <span>Near Axis Bank ATM, Balaji Grand Bazar, Madhapur, Hyderabad – 500081</span>
            </li>
            <li className="flex items-center gap-3 text-secondary-foreground/70 text-sm">
              <Phone className="text-primary shrink-0" size={16} />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3 text-secondary-foreground/70 text-sm">
              <Mail className="text-primary shrink-0" size={16} />
              <span>info@konkalafinearts.com</span>
            </li>
          </ul>
          <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
            <p className="text-sm text-white/60 mb-1">Academy Hours</p>
            <p className="text-white font-medium text-sm">Mon – Sat: 9:00 AM – 7:00 PM</p>
            <p className="text-white/50 text-xs mt-1">Sunday by appointment</p>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary-foreground/40">
        <p>© {new Date().getFullYear()} Konkala Fine Arts. All rights reserved.</p>
        <p className="italic">"Inspiring creativity through music and fine arts."</p>
      </div>
    </footer>
  )
}
