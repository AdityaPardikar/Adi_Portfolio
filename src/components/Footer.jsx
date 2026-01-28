import { motion } from "framer-motion";
import { ArrowUp, Heart, Sparkles, Github, Linkedin, Instagram } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { icon: Github, href: "https://github.com/AdityaPardikar", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/aditya-pardikar-25593a292/", label: "LinkedIn" },
    { icon: Instagram, href: "https://www.instagram.com/pardikaraditya_09/", label: "Instagram" },
  ];
  
  return (
    <footer className="relative py-16 px-4 overflow-hidden">
      {/* Animated wave border at top */}
      <div className="absolute top-0 left-0 right-0 h-px">
        <motion.div
          className="h-full bg-gradient-to-r from-transparent via-primary to-transparent"
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ duration: 5, repeat: Infinity }}
          style={{ backgroundSize: "200% 100%" }}
        />
      </div>
      
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute bottom-0 left-1/2 w-96 h-96 rounded-full blur-3xl opacity-10 -translate-x-1/2 translate-y-1/2"
          style={{
            background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col items-center gap-8">
          {/* Logo & Tagline */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center gap-2 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                Aditya Pardikar
              </span>
            </motion.div>
            <p className="text-muted-foreground max-w-md mx-auto">
              Building extraordinary digital experiences with modern technologies and a passion for innovation.
            </p>
          </motion.div>
          
          {/* Social links */}
          <motion.div
            className="flex gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="p-3 rounded-xl bg-card/50 border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                whileHover={{ 
                  scale: 1.1, 
                  y: -5,
                  boxShadow: "0 10px 30px rgba(139, 92, 246, 0.2)",
                }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
          
          {/* Divider */}
          <motion.div
            className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-border to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
          
          {/* Copyright & Credits */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-between w-full gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              © {currentYear} Aditya Pardikar. Made with
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-red-500 inline fill-red-500" />
              </motion.span>
              and lots of ☕
            </p>
            
            {/* Scroll to top button */}
            <motion.a
              href="#hero"
              className="group relative p-3 rounded-full bg-gradient-to-br from-primary to-purple-600 text-white overflow-hidden"
              whileHover={{ 
                scale: 1.1,
                boxShadow: "0 0 30px rgba(139, 92, 246, 0.5)",
              }}
              whileTap={{ scale: 0.9 }}
            >
              {/* Rocket animation on hover */}
              <motion.div
                className="relative z-10"
                whileHover={{ y: -30 }}
                transition={{ duration: 0.3 }}
              >
                <ArrowUp className="w-5 h-5" />
              </motion.div>
              
              {/* Smoke trail effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"
                initial={{ y: "100%" }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Particle burst on hover */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-white"
                  style={{
                    left: "50%",
                    top: "50%",
                  }}
                  initial={{ scale: 0 }}
                  whileHover={{
                    scale: [0, 1, 0],
                    x: Math.cos((i * 60 * Math.PI) / 180) * 30,
                    y: Math.sin((i * 60 * Math.PI) / 180) * 30,
                  }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                />
              ))}
            </motion.a>
          </motion.div>
        </div>
      </div>
      
      {/* Floating decorative elements */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/30"
          style={{
            left: `${20 + i * 30}%`,
            bottom: `${30 + i * 10}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}
    </footer>
  );
};
