import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Github,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import MagneticButton from "./MagneticButton";

// Animated input field with glow
const GlowInput = ({ label, type = "text", placeholder, name, required = true, textarea = false }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState("");
  
  const InputComponent = textarea ? motion.textarea : motion.input;
  
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <label className="block text-sm font-medium mb-2 text-foreground/80">
        {label}
      </label>
      
      {/* Glow effect container */}
      <div className="relative">
        {/* Animated glow border */}
        <motion.div
          className="absolute -inset-[2px] rounded-xl opacity-0"
          style={{
            background: "linear-gradient(45deg, #8b5cf6, #06b6d4, #ec4899, #8b5cf6)",
            backgroundSize: "300% 300%",
          }}
          animate={{
            opacity: isFocused ? 1 : 0,
            backgroundPosition: isFocused ? ["0% 50%", "100% 50%", "0% 50%"] : "0% 50%",
          }}
          transition={{
            opacity: { duration: 0.3 },
            backgroundPosition: { duration: 3, repeat: Infinity },
          }}
        />
        
        <InputComponent
          type={type}
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required={required}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          rows={textarea ? 4 : undefined}
          className={cn(
            "relative w-full px-5 py-4 rounded-xl",
            "bg-card/80 backdrop-blur-md border border-border/50",
            "text-foreground placeholder:text-muted-foreground/50",
            "focus:outline-none transition-all duration-300",
            textarea && "resize-none"
          )}
          whileFocus={{ scale: 1.01 }}
        />
        
        {/* Success indicator */}
        {value && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2"
          >
            <CheckCircle className="w-5 h-5 text-green-500" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

// 3D Social icon
const SocialIcon3D = ({ icon: Icon, href, label, color, delay }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="relative group"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ scale: 1.2, y: -5 }}
    whileTap={{ scale: 0.9 }}
  >
    {/* Glow effect */}
    <motion.div
      className="absolute inset-0 rounded-xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity"
      style={{ backgroundColor: color }}
    />
    
    <motion.div
      className="relative p-4 rounded-xl backdrop-blur-md border transition-all duration-300"
      style={{
        backgroundColor: `${color}15`,
        borderColor: `${color}30`,
      }}
      whileHover={{
        borderColor: color,
        boxShadow: `0 0 20px ${color}50`,
        rotateY: 360,
      }}
      transition={{ duration: 0.5 }}
    >
      <Icon className="w-6 h-6" style={{ color }} />
    </motion.div>
  </motion.a>
);

// Contact info card
const ContactInfoCard = ({ icon: Icon, title, value, href, color, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <motion.a
      ref={ref}
      href={href}
      className="group flex items-center gap-4 p-4 rounded-xl bg-card/30 backdrop-blur-sm border border-border/30 hover:border-primary/50 transition-all duration-300"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        x: 10, 
        backgroundColor: "rgba(139, 92, 246, 0.1)",
        boxShadow: `0 0 30px ${color}20`,
      }}
    >
      <motion.div
        className="p-3 rounded-xl"
        style={{
          backgroundColor: `${color}15`,
          border: `1px solid ${color}30`,
        }}
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.5 }}
      >
        <Icon className="w-5 h-5" style={{ color }} />
      </motion.div>
      <div className="text-left">
        <div className="text-sm text-muted-foreground">{title}</div>
        <div className="font-medium group-hover:text-primary transition-colors">{value}</div>
      </div>
    </motion.a>
  );
};

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    const name = formData.get("user_name");
    const email = formData.get("user_email");
    const message = formData.get("message");

    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    
    // Construct mailto link
    const mailtoLink = `mailto:adityapardikar.09@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Simulate sending delay for effect
    setTimeout(() => {
      window.location.href = mailtoLink;
      
      toast({
        title: "🚀 Email Client Opened!",
        description: "Please hit send in your email client to complete the process.",
      });
      setIsSubmitting(false);
      e.target.reset();
    }, 1500);
  };
  
  const socialLinks = [
    { icon: Github, href: "https://github.com/AdityaPardikar", label: "GitHub", color: "#f05032" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/aditya-pardikar-25593a292/", label: "LinkedIn", color: "#0077b5" },
    { icon: Instagram, href: "https://www.instagram.com/pardikaraditya_09/", label: "Instagram", color: "#e4405f" },
  ];
  
  const contactInfo = [
    { icon: Mail, title: "Email", value: "adityapardikar.09@gmail.com", href: "mailto:adityapardikar.09@gmail.com", color: "#8b5cf6" },
    { icon: Phone, title: "Phone", value: "+91 9021919492", href: "tel:+919021919492", color: "#06b6d4" },
    { icon: MapPin, title: "Location", value: "Pune, Maharashtra", href: "#", color: "#ec4899" },
  ];
  
  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-32 px-4 relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{
            background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
            right: "-10%",
            top: "20%",
          }}
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full blur-3xl opacity-15"
          style={{
            background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
            left: "-5%",
            bottom: "10%",
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            y: [0, 50, 0],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">Let's Connect</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Get In{" "}
            <span className="bg-gradient-to-r from-primary via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? Let's create something extraordinary together.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info side */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <ContactInfoCard key={info.title} {...info} index={index} />
                ))}
              </div>
            </div>
            
            {/* Social links */}
            <div>
              <h4 className="font-semibold mb-4 text-foreground/80">Connect With Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <SocialIcon3D
                    key={social.label}
                    {...social}
                    delay={0.4 + index * 0.1}
                  />
                ))}
              </div>
            </div>
            
            {/* Decorative element */}
            <motion.div
              className="relative p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-cyan-500/10 border border-primary/20 overflow-hidden"
              whileHover={{ scale: 1.02 }}
            >
              {/* Animated particles */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-primary/50"
                  style={{
                    left: `${20 + i * 15}%`,
                    top: `${20 + i * 10}%`,
                  }}
                  animate={{
                    y: [0, -15, 0],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 2 + i * 0.3,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
              
              <div className="relative z-10">
                <div className="text-5xl mb-4">🚀</div>
                <h4 className="text-xl font-bold mb-2">Ready to collaborate?</h4>
                <p className="text-muted-foreground">
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                </p>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Contact form */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Glassmorphism card */}
            <div className="relative p-8 rounded-2xl bg-card/50 backdrop-blur-xl border border-border/50 overflow-hidden">
              {/* Animated gradient border */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-50"
                style={{
                  background: "linear-gradient(45deg, #8b5cf640, transparent, #06b6d440, transparent, #ec489940)",
                  backgroundSize: "400% 400%",
                }}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 10, repeat: Infinity }}
              />
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  <GlowInput
                    label="Your Name"
                    name="user_name"
                    placeholder="John Doe"
                  />
                  
                  <GlowInput
                    label="Your Email"
                    type="email"
                    name="user_email"
                    placeholder="john@example.com"
                  />
                  
                  <GlowInput
                    label="Your Message"
                    name="message"
                    placeholder="Tell me about your project..."
                    textarea
                  />
                  
                  <MagneticButton
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => {}} // Removed manual onClick
                  >
                    <button type="submit" className="flex items-center gap-2 w-full justify-center">
                    {isSubmitting ? (
                      <>
                        <motion.div
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                    </button>
                  </MagneticButton>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
