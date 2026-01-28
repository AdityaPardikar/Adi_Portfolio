import { cn } from "@/lib/utils";
import { Menu, X, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

// Magnetic nav item
const MagneticNavItem = ({ item, onClick }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    setPosition({
      x: (e.clientX - centerX) * 0.2,
      y: (e.clientY - centerY) * 0.2,
    });
  };
  
  return (
    <motion.a
      href={item.href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setPosition({ x: 0, y: 0 });
        setIsHovered(false);
      }}
      animate={{
        x: position.x,
        y: position.y,
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
      }}
      className="relative px-4 py-2 text-foreground/70 hover:text-primary transition-colors duration-300 font-medium"
    >
      {item.name}
      
      {/* Hover underline effect */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-purple-400 to-cyan-400 rounded-full"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ originX: 0 }}
      />
      
      {/* Glow effect on hover */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-lg bg-primary/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.a>
  );
};

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Detect active section
      const sections = navItems.map(item => item.href.slice(1));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const menuVariants = {
    closed: {
      opacity: 0,
      clipPath: "circle(0% at calc(100% - 40px) 40px)",
    },
    open: {
      opacity: 1,
      clipPath: "circle(150% at calc(100% - 40px) 40px)",
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    },
  };
  
  const navItemVariants = {
    closed: { opacity: 0, x: 50 },
    open: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1 + 0.2,
      },
    }),
  };
  
  return (
    <>
      <motion.nav
        className={cn(
          "fixed w-full z-50 transition-all duration-500",
          isScrolled 
            ? "py-3" 
            : "py-5"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Glassmorphism background */}
        <motion.div
          className={cn(
            "absolute inset-0 transition-all duration-500",
            isScrolled
              ? "bg-background/70 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-primary/5"
              : "bg-transparent"
          )}
        />
        
        <div className="container flex items-center justify-between relative z-10">
          {/* Logo */}
          <motion.a
            href="#hero"
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Logo icon */}
            <motion.div
              className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center"
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles className="w-5 h-5 text-white" />
              
              {/* Animated ring */}
              <motion.div
                className="absolute inset-0 rounded-xl border-2 border-primary"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            
            {/* Logo text */}
            <div className="flex flex-col items-start">
              <span className="text-lg font-bold leading-none">
                <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                  Aditya
                </span>
              </span>
              <span className="text-xs text-muted-foreground leading-none">
                Portfolio
              </span>
            </div>
          </motion.a>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                <MagneticNavItem item={item} />
                
                {/* Active indicator */}
                {activeSection === item.href.slice(1) && (
                  <motion.div
                    className="absolute -bottom-1 left-1/2 w-1 h-1 rounded-full bg-primary"
                    layoutId="activeNavIndicator"
                    style={{ x: "-50%" }}
                  />
                )}
              </div>
            ))}
            
            {/* CTA button */}
            <motion.a
              href="#contact"
              className="ml-4 px-5 py-2 rounded-full bg-gradient-to-r from-primary to-purple-600 text-white font-medium text-sm"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 20px rgba(139, 92, 246, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Hire Me
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <motion.button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden relative z-50 p-2 text-foreground"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            {/* Background */}
            <div className="absolute inset-0 bg-background/95 backdrop-blur-xl" />
            
            {/* Decorative elements */}
            <motion.div
              className="absolute top-20 right-10 w-64 h-64 rounded-full blur-3xl opacity-30"
              style={{
                background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
              }}
              animate={{
                scale: [1, 1.2, 1],
                x: [0, 20, 0],
              }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-20 left-10 w-48 h-48 rounded-full blur-3xl opacity-25"
              style={{
                background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
              }}
              animate={{
                scale: [1.2, 1, 1.2],
                y: [0, -20, 0],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            
            {/* Nav items */}
            <div className="relative h-full flex flex-col items-center justify-center gap-8">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  custom={i}
                  variants={navItemVariants}
                  initial="closed"
                  animate="open"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-bold text-foreground hover:text-primary transition-colors relative group"
                >
                  {item.name}
                  
                  {/* Hover effect */}
                  <motion.div
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-cyan-400 rounded-full origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Active indicator */}
                  {activeSection === item.href.slice(1) && (
                    <motion.div
                      className="absolute -left-6 top-1/2 w-2 h-2 rounded-full bg-primary"
                      layoutId="activeMobileNavIndicator"
                      style={{ y: "-50%" }}
                    />
                  )}
                </motion.a>
              ))}
              
              {/* CTA in mobile menu */}
              <motion.a
                href="#contact"
                variants={navItemVariants}
                custom={navItems.length}
                initial="closed"
                animate="open"
                onClick={() => setIsMenuOpen(false)}
                className="mt-8 px-8 py-3 rounded-full bg-gradient-to-r from-primary to-purple-600 text-white font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Talk
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
