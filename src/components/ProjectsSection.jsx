import { useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ExternalLink, Github, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import MagneticButton from "./MagneticButton";

const projects = [
  {
    id: 1,
    title: "FraudGuard AI",
    subtitle: "Misinformation Detection Platform",
    description: "Full-stack misinformation detection system for SEBI using FastAPI, Gemini AI, and Pinecone. Achieves 95%+ accuracy in detecting pump-and-dump schemes across 8+ platforms.",
    image: "/projects/fraud_guard.png",
    tags: ["FastAPI", "Gemini AI", "Pinecone", "n8n", "React"],
    demoUrl: "#",
    githubUrl: "https://github.com/Niruuu2005/Sebi_misleading_utility",
    color: "#8b5cf6",
    stats: { accuracy: "95%+", platforms: "8+" },
  },
  {
    id: 2,
    title: "AegisFlow",
    subtitle: "Real-Time AI Fraud Detection",
    description: "High-performance async FastAPI backend and React dashboard processing concurrent transactions with <200ms latency. Hybrid ML model using XGBoost + Isolation Forest with SHAP explainability.",
    image: "/projects/aegis_flow.png",
    tags: ["FastAPI", "XGBoost", "SHAP", "React", "PostgreSQL"],
    demoUrl: "#",
    githubUrl: "https://github.com/AdityaPardikar/AegisFlow",
    color: "#06b6d4",
    stats: { latency: "<200ms", model: "Hybrid ML" },
  },
  {
    id: 3,
    title: "ProfileForge AI",
    subtitle: "Full-Stack AI Career Coach",
    description: "AI-driven career coaching platform leveraging LangChain and Google Gemini LLM. Features multi-tab dashboard, secure authentication, and real-time streaming AI responses.",
    image: "/projects/profile_forge.png",
    tags: ["Next.js", "LangChain", "Gemini", "FastAPI", "Supabase"],
    demoUrl: "#",
    githubUrl: "https://github.com/AdityaPardikar/ai-profile-optimizer",
    color: "#ec4899",
    stats: { type: "Full-Stack", ai: "LangChain" },
  },
];

// 3D Tilt Card Component
const ProjectCard3D = ({ project, index, isActive, onClick }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 300, damping: 30 });
  
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / rect.width);
    y.set((e.clientY - centerY) / rect.height);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };
  
  return (
    <motion.div
      ref={cardRef}
      className="relative cursor-pointer perspective-1000"
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      initial={{ opacity: 0, y: 50 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        scale: isActive ? 1.05 : 1,
        zIndex: isActive ? 10 : 1,
      }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Holographic glow effect */}
      <motion.div
        className="absolute -inset-4 rounded-3xl opacity-0"
        style={{
          background: `linear-gradient(135deg, ${project.color}40, transparent, ${project.color}40)`,
          filter: "blur(20px)",
        }}
        animate={{ opacity: isHovered ? 0.6 : 0 }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Card container */}
      <div
        className="relative rounded-2xl overflow-hidden bg-card/80 backdrop-blur-md border border-border/50"
        style={{
          transformStyle: "preserve-3d",
          boxShadow: isHovered 
            ? `0 25px 50px -12px ${project.color}40, 0 0 40px ${project.color}20`
            : "0 10px 40px rgba(0,0,0,0.2)",
        }}
      >
        {/* Image section with parallax */}
        <div className="relative h-56 overflow-hidden">
          {/* Project Image */}
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover opacity-90"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </motion.div>

          {/* Gradient Overlay for Aesthetics & Readability */}
          <div 
            className="absolute inset-0 mix-blend-overlay opacity-60"
            style={{
              background: `linear-gradient(135deg, ${project.color}, transparent)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          
          {/* Animated grid overlay */}
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(${project.color}20 1px, transparent 1px),
                linear-gradient(90deg, ${project.color}20 1px, transparent 1px)
              `,
              backgroundSize: "20px 20px",
            }}
            animate={{
              backgroundPosition: isHovered ? ["0px 0px", "20px 20px"] : "0px 0px",
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Project title overlay */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 via-transparent to-transparent">
            <motion.div
              className="w-12 h-12 rounded-xl mb-3 flex items-center justify-center"
              style={{ 
                backgroundColor: `${project.color}30`,
                border: `1px solid ${project.color}50`,
              }}
              animate={isHovered ? { rotate: 360 } : {}}
              transition={{ duration: 0.5 }}
            >
              <Sparkles className="w-6 h-6" style={{ color: project.color }} />
            </motion.div>
            <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            <p className="text-white/70 text-sm">{project.subtitle}</p>
          </div>
          
          {/* Floating particles */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                backgroundColor: project.color,
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
        
        {/* Content section */}
        <div className="p-6" style={{ transform: "translateZ(20px)" }}>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.slice(0, 4).map((tag, idx) => (
              <motion.span
                key={tag}
                className="px-3 py-1 text-xs font-medium rounded-full"
                style={{
                  backgroundColor: `${project.color}15`,
                  color: project.color,
                  border: `1px solid ${project.color}30`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + idx * 0.05 }}
                whileHover={{ scale: 1.1 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
          
          {/* Description */}
          <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
            {project.description}
          </p>
          
          {/* Stats */}
          <div className="flex gap-4 mb-4">
            {Object.entries(project.stats).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="text-lg font-bold" style={{ color: project.color }}>{value}</div>
                <div className="text-xs text-muted-foreground capitalize">{key}</div>
              </div>
            ))}
          </div>
          
          {/* Action buttons */}
          <div className="flex justify-between items-center pt-4 border-t border-border/50">
            <div className="flex gap-3">
              <motion.a
                href={project.demoUrl}
                target="_blank"
                className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
              >
                <ExternalLink size={18} />
              </motion.a>
              <motion.a
                href={project.githubUrl}
                target="_blank"
                className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                whileHover={{ scale: 1.2, rotate: -10 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github size={18} />
              </motion.a>
            </div>
            
            <motion.span
              className="text-sm font-medium flex items-center gap-1"
              style={{ color: project.color }}
              whileHover={{ x: 5 }}
            >
              View Details <ArrowRight size={14} />
            </motion.span>
          </div>
        </div>
        
        {/* Reflection effect */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1/2 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(255,255,255,0.05), transparent)",
          }}
        />
      </div>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(1);
  
  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };
  
  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };
  
  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="py-32 px-4 relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full blur-3xl opacity-10"
          style={{
            background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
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
            <span className="text-sm text-primary font-medium">Featured Work</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Featured{" "}
            <span className="bg-gradient-to-r from-primary via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            AI-powered applications built with modern technologies and a focus on real-world impact.
          </p>
        </motion.div>
        
        {/* Navigation arrows */}
        <div className="flex justify-center gap-4 mb-8">
          <motion.button
            onClick={prevProject}
            className="p-3 rounded-full bg-card/50 border border-border/50 text-foreground hover:bg-primary/20 hover:border-primary/50 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft size={24} />
          </motion.button>
          <motion.button
            onClick={nextProject}
            className="p-3 rounded-full bg-card/50 border border-border/50 text-foreground hover:bg-primary/20 hover:border-primary/50 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight size={24} />
          </motion.button>
        </div>
        
        {/* Project cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              index={index}
              isActive={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        
        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-10">
          {projects.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveIndex(index)}
              className="relative"
              whileHover={{ scale: 1.2 }}
            >
              <motion.div
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: index === activeIndex ? "#8b5cf6" : "rgba(139, 92, 246, 0.3)",
                }}
                animate={{
                  scale: index === activeIndex ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 1, repeat: index === activeIndex ? Infinity : 0 }}
              />
              {index === activeIndex && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    border: "2px solid #8b5cf6",
                  }}
                  layoutId="activeDot"
                />
              )}
            </motion.button>
          ))}
        </div>
        
        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <MagneticButton
            href="https://github.com/AdityaPardikar"
            variant="primary"
            size="lg"
          >
            <Github className="w-5 h-5" />
            Explore All Projects
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
};
