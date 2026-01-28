import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { Code, Database, Terminal, Cpu } from "lucide-react";

const skills = [
  // Frontend
  { name: "React", level: 90, category: "frontend", color: "#61dafb", icon: "⚛️" },
  { name: "Next.js", level: 85, category: "frontend", color: "#ffffff", icon: "▲" },
  { name: "TypeScript", level: 85, category: "frontend", color: "#3178c6", icon: "🔷" },
  { name: "JavaScript", level: 95, category: "frontend", color: "#f7df1e", icon: "📜" },
  { name: "Tailwind", level: 90, category: "frontend", color: "#06b6d4", icon: "🎨" },
  { name: "HTML/CSS", level: 95, category: "frontend", color: "#e34f26", icon: "🌐" },

  // Backend
  { name: "Python", level: 90, category: "backend", color: "#3776ab", icon: "🐍" },
  { name: "FastAPI", level: 85, category: "backend", color: "#009688", icon: "⚡" },
  { name: "Node.js", level: 80, category: "backend", color: "#339933", icon: "🟢" },
  { name: "PostgreSQL", level: 75, category: "backend", color: "#336791", icon: "🐘" },
  { name: "MongoDB", level: 75, category: "backend", color: "#47a248", icon: "🍃" },
  { name: "Supabase", level: 70, category: "backend", color: "#3ecf8e", icon: "🔥" },

  // AI & Tools
  { name: "LangChain", level: 80, category: "ai", color: "#1c9c3c", icon: "🔗" },
  { name: "XGBoost", level: 75, category: "ai", color: "#ff6600", icon: "🚀" },
  { name: "Docker", level: 70, category: "tools", color: "#2496ed", icon: "🐳" },
  { name: "Git", level: 90, category: "tools", color: "#f05032", icon: "🔀" },
];

const categoryConfig = {
  frontend: { icon: Code, label: "Frontend", color: "text-cyan-400" },
  backend: { icon: Database, label: "Backend", color: "text-green-400" },
  ai: { icon: Cpu, label: "AI & ML", color: "text-orange-400" },
  tools: { icon: Terminal, label: "DevOps & Tools", color: "text-purple-400" },
};

const SkillCard = ({ skill, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="group relative flex flex-col items-center justify-center p-4 rounded-xl bg-card/30 backdrop-blur-sm border border-border/30 hover:border-primary/50 transition-all duration-300 overflow-hidden"
    >
      {/* Hover Glow Background */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at center, ${skill.color}, transparent 70%)` }}
      />
      
      {/* Icon */}
      <div className="relative z-10 text-4xl mb-3 drop-shadow-md filter transition-transform duration-300 group-hover:scale-110">
        {skill.icon}
      </div>
      
      {/* Name */}
      <h3 className="relative z-10 font-semibold text-sm text-foreground/90 mb-1 group-hover:text-white transition-colors">
        {skill.name}
      </h3>
      
      {/* Category Badge */}
      <span 
        className="relative z-10 text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-full bg-background/50 border border-white/10 text-muted-foreground/80 group-hover:bg-white/10 group-hover:text-white/90 transition-all"
      >
        {skill.category}
      </span>
      
      {/* Progress Bar (Subtle at bottom) */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-background/50">
        <motion.div 
          className="h-full"
          style={{ backgroundColor: skill.color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ duration: 1, delay: 0.5 + index * 0.05 }}
        />
      </div>
    </motion.div>
  );
};

export const SkillsSection = ({ embedded = false }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

  const content = (
    <div ref={sectionRef}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 rounded-lg bg-cyan-500/10">
            <Code className="w-5 h-5 text-cyan-400" />
          </div>
          <h2 className="text-2xl font-bold">
            Tech <span className="text-cyan-400">Stack</span>
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          My arsenal of technologies and tools.
        </p>
      </motion.div>
      
      {/* Skills Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {skills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </div>
  );
  
  if (embedded) {
    return <div id="skills">{content}</div>;
  }
  
  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden">
      <div className="container mx-auto max-w-5xl">
        {content}
      </div>
    </section>
  );
};
