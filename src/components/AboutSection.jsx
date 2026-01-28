import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Code, User, Sparkles, Zap, Brain, GraduationCap, MapPin } from "lucide-react";
import MagneticButton from "./MagneticButton";

// Animated service card - compact version
const ServiceCard = ({ icon: Icon, title, description, color }) => (
  <motion.div
    whileHover={{ scale: 1.02, y: -2 }}
    className="flex items-start gap-3 p-4 rounded-xl bg-card/50 border border-border/30"
  >
    <div 
      className="p-2 rounded-lg shrink-0"
      style={{ 
        background: `linear-gradient(135deg, ${color}20, ${color}10)`,
      }}
    >
      <Icon className="h-5 w-5" style={{ color }} />
    </div>
    <div>
      <h4 className="font-semibold text-sm mb-1">{title}</h4>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

// Compact stat
const StatBadge = ({ value, label, color }) => (
  <div className="text-center">
    <div className="text-2xl font-bold" style={{ color }}>{value}</div>
    <div className="text-xs text-muted-foreground">{label}</div>
  </div>
);

export const AboutSection = ({ embedded = false }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });
  
  const services = [
    {
      icon: Code,
      title: "Full-Stack Dev",
      description: "React, Next.js, FastAPI, PostgreSQL",
      color: "#8b5cf6",
    },
    {
      icon: Brain,
      title: "AI Integration",
      description: "LangChain, XGBoost, LLMs",
      color: "#06b6d4",
    },
    {
      icon: User,
      title: "UI/UX Design",
      description: "Intuitive, beautiful interfaces",
      color: "#ec4899",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Optimized, scalable solutions",
      color: "#10b981",
    },
  ];
  
  const content = (
    <div ref={sectionRef}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <User className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">
            About <span className="text-primary">Me</span>
          </h2>
        </div>
        
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          Computer Science undergraduate specializing in building{" "}
          <span className="text-primary font-medium">production-grade full-stack applications</span>{" "}
          with AI-powered solutions. Strong foundations in{" "}
          <span className="text-cyan-400 font-medium">Data Structures & Algorithms</span>.
        </p>
        
        {/* Quick info badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
            <GraduationCap className="w-3 h-3" />
            B.Tech CSE
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-medium">
            <MapPin className="w-3 h-3" />
            India
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
            <Zap className="w-3 h-3" />
            Open to Work
          </span>
        </div>
      </motion.div>
      
      {/* Stats row */}
      <motion.div
        className="grid grid-cols-4 gap-2 p-4 rounded-xl bg-card/50 border border-border/30 mb-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.2 }}
      >
        <StatBadge value="5+" label="Projects" color="#8b5cf6" />
        <StatBadge value="10+" label="Tech Stack" color="#06b6d4" />
        <StatBadge value="95%" label="DSA" color="#ec4899" />
        <StatBadge value="∞" label="Curiosity" color="#10b981" />
      </motion.div>
      
      {/* Services grid */}
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3 }}
      >
        {services.map((service, i) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </motion.div>
      
      {/* CTA */}
      <motion.div
        className="flex flex-wrap gap-3"
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
      >
        <MagneticButton href="#contact" variant="primary" size="md">
          <Sparkles className="w-4 h-4" />
          Hire Me
        </MagneticButton>
        <MagneticButton 
          href="https://drive.google.com/file/d/1SXbLQ9n3gph_LkiiQfrM6BJsIoZ8Nd_C/view?usp=sharing" 
          variant="secondary" 
          size="md"
        >
          Download CV
        </MagneticButton>
      </motion.div>
    </div>
  );
  
  if (embedded) {
    return <div id="about">{content}</div>;
  }
  
  return (
    <section id="about" className="py-32 px-4 relative overflow-hidden">
      <div className="container mx-auto max-w-4xl">
        {content}
      </div>
    </section>
  );
};
