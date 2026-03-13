import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Programs", path: "/programs" },
  { name: "Gallery", path: "/gallery" },
  { name: "Workshops", path: "/workshops" },
  { name: "Contact", path: "/contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-4 sm:px-6 lg:px-12",
          isScrolled ? "py-3 bg-white/95 backdrop-blur-md shadow-sm" : "py-5 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center z-50 group">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt="Konkala Fine Arts"
              className={cn(
                "transition-all duration-300 object-contain",
                isScrolled ? "h-14 brightness-0" : "h-16"
              )}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "relative font-medium text-sm tracking-wide transition-colors",
                    isScrolled
                      ? (isActive ? "text-primary" : "text-foreground hover:text-primary")
                      : (isActive ? "text-primary" : "text-white/90 hover:text-white")
                  )}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
            <Link
              to="/admissions"
              className={cn(
                "px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300",
                isScrolled
                  ? "bg-primary text-white hover:bg-primary/90 hover:shadow-md hover:-translate-y-0.5"
                  : "bg-white text-secondary hover:bg-white/90 hover:shadow-lg hover:-translate-y-0.5"
              )}
            >
              Admissions Open
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className={cn(
              "md:hidden z-50 p-2 rounded-md transition-colors",
              isScrolled ? "text-foreground" : "text-white"
            )}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 pb-6 flex flex-col md:hidden"
          >
            <div className="flex justify-center mb-8">
              <img
                src={`${import.meta.env.BASE_URL}images/logo.png`}
                alt="Konkala Fine Arts"
                className="h-20 object-contain brightness-0"
              />
            </div>
            <nav className="flex flex-col gap-5 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-2xl font-display py-2 border-b border-border/40",
                    location.pathname === link.path ? "text-primary italic" : "text-foreground"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/admissions"
                className="mt-4 bg-primary text-white py-4 rounded-xl text-lg font-semibold"
              >
                Enroll Now
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
