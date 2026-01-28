import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Code, Zap, Brain } from "lucide-react";
import MagneticButton from "./MagneticButton";

// Animated Avatar using CSS/SVG instead of Three.js
const AnimatedAvatar = () => {
  return (
    <div className="relative w-full h-[400px] flex items-center justify-center">
      {/* Outer rotating ring */}
      <motion.div
        className="absolute w-72 h-72 rounded-full border-2 border-dashed border-primary/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Middle ring */}
      <motion.div
        className="absolute w-56 h-56 rounded-full border border-cyan-500/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Inner glow circle */}
      <motion.div
        className="absolute w-40 h-40 rounded-full bg-gradient-to-br from-primary/20 to-cyan-500/20 blur-xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      
      {/* Central avatar container */}
      <motion.div
        className="relative w-36 h-36 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-2xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{
          boxShadow: "0 0 60px rgba(139, 92, 246, 0.5), 0 0 100px rgba(139, 92, 246, 0.3)",
        }}
      >
        {/* Avatar content - stylized initials */}
        <span className="text-5xl font-bold text-white">AP</span>
        
        {/* Orbiting icons */}
        <motion.div
          className="absolute"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          style={{ width: "200px", height: "200px" }}
        >
          <motion.div 
            className="absolute -top-3 left-1/2 -translate-x-1/2 p-2 rounded-full bg-card border border-primary/30"
            whileHover={{ scale: 1.2 }}
          >
            <Code className="w-4 h-4 text-primary" />
          </motion.div>
          <motion.div 
            className="absolute top-1/2 -right-3 -translate-y-1/2 p-2 rounded-full bg-card border border-cyan-500/30"
            whileHover={{ scale: 1.2 }}
          >
            <Zap className="w-4 h-4 text-cyan-500" />
          </motion.div>
          <motion.div 
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 p-2 rounded-full bg-card border border-pink-500/30"
            whileHover={{ scale: 1.2 }}
          >
            <Brain className="w-4 h-4 text-pink-500" />
          </motion.div>
        </motion.div>
      </motion.div>
      
      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: i % 2 === 0 ? "#8b5cf6" : "#06b6d4",
            left: `${30 + Math.cos(i * 0.8) * 40}%`,
            top: `${30 + Math.sin(i * 0.8) * 40}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2 + i * 0.3,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
};

// Typewriter effect
const TypewriterText = ({ text, className = "" }) => {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  
  useEffect(() => {
    let currentIndex = 0;
    
    const typeInterval = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayText(text.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsComplete(true);
        clearInterval(typeInterval);
      }
    }, 100);
    
    return () => clearInterval(typeInterval);
  }, [text]);
  
  return (
    <span className={`${className} ${isComplete ? "" : "after:content-['|'] after:animate-pulse after:text-primary"}`}>
      {displayText}
    </span>
  );
};

// Gradient text component
const GradientText = ({ children, className = "" }) => (
  <motion.span
    className={`bg-gradient-to-r from-primary via-purple-400 to-cyan-400 bg-clip-text text-transparent bg-[length:200%_auto] ${className}`}
    animate={{
      backgroundPosition: ["0%", "200%"],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "linear",
    }}
  >
    {children}
  </motion.span>
);

export const HeroSection = () => {
  const [showContent, setShowContent] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };
  
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{
            background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
            left: "10%",
            top: "20%",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-80 h-80 rounded-full blur-3xl opacity-20"
          style={{
            background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
            right: "10%",
            bottom: "20%",
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>
      
      <motion.div
        className="container max-w-6xl mx-auto z-10"
        variants={containerVariants}
        initial="hidden"
        animate={showContent ? "visible" : "hidden"}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div className="space-y-6 text-center lg:text-left order-2 lg:order-1">
            <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              <span className="text-muted-foreground text-lg">Welcome to my universe</span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold tracking-tight"
            >
              <span className="block">Hi, I'm</span>
              <GradientText className="text-6xl md:text-8xl font-extrabold">
                Aditya
              </GradientText>
              <motion.span
                className="block text-4xl md:text-5xl mt-2 text-foreground/80"
                animate={{
                  textShadow: [
                    "0 0 10px rgba(139, 92, 246, 0)",
                    "0 0 20px rgba(139, 92, 246, 0.5)",
                    "0 0 10px rgba(139, 92, 246, 0)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <TypewriterText text="Pardikar" />
              </motion.span>
            </motion.h1>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {["Full-Stack Developer", "AI Enthusiast", "Problem Solver"].map((role, i) => (
                <motion.span
                  key={role}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm"
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)",
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  {role}
                </motion.span>
              ))}
            </motion.div>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0"
            >
              Building{" "}
              <span className="text-primary font-semibold">production-grade</span>{" "}
              full-stack applications with a keen eye for{" "}
              <span className="text-cyan-400 font-semibold">AI integration</span>{" "}
              and{" "}
              <span className="text-pink-400 font-semibold">seamless UX</span>.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
              <MagneticButton href="#projects" variant="primary" size="lg">
                <Sparkles className="w-5 h-5" />
                View My Work
              </MagneticButton>
              
              <MagneticButton href="#contact" variant="secondary" size="lg" glowColor="rgba(6, 182, 212, 0.4)">
                Let's Connect
              </MagneticButton>
            </motion.div>
          </div>
          
          {/* Animated Avatar */}
          <motion.div 
            className="order-1 lg:order-2"
            variants={itemVariants}
          >
            <AnimatedAvatar />
          </motion.div>
        </div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <motion.span 
          className="text-sm text-muted-foreground mb-2"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Scroll to explore
        </motion.span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="h-6 w-6 text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
};
