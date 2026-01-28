import { useRef, useState } from "react";
import { motion } from "framer-motion";

const MagneticButton = ({ 
  children, 
  className = "", 
  href, 
  onClick,
  variant = "primary",
  size = "md",
  glowColor = "rgba(139, 92, 246, 0.5)"
}) => {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  
  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    // Magnetic pull effect (stronger when closer)
    const magnetStrength = 0.3;
    setPosition({
      x: distanceX * magnetStrength,
      y: distanceY * magnetStrength,
    });
  };
  
  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
    setIsHovered(false);
  };
  
  const handleMouseEnter = () => {
    setIsHovered(true);
  };
  
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };
  
  const variantClasses = {
    primary: "bg-gradient-to-r from-primary to-purple-600 text-white",
    secondary: "bg-transparent border-2 border-primary text-primary",
    ghost: "bg-primary/10 text-primary hover:bg-primary/20",
  };
  
  const Component = href ? motion.a : motion.button;
  
  return (
    <Component
      ref={buttonRef}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      animate={{
        x: position.x,
        y: position.y,
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
        mass: 0.1,
      }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative overflow-hidden rounded-full font-medium
        transition-all duration-300 cursor-pointer
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
      style={{
        boxShadow: isHovered 
          ? `0 0 30px ${glowColor}, 0 0 60px ${glowColor}` 
          : `0 0 15px ${glowColor}`,
      }}
    >
      {/* Ripple effect background */}
      <motion.div
        className="absolute inset-0 bg-white/20 rounded-full"
        initial={{ scale: 0, opacity: 0 }}
        animate={isHovered ? { scale: 2, opacity: 0 } : { scale: 0, opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        initial={{ x: "-100%" }}
        animate={isHovered ? { x: "100%" } : { x: "-100%" }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      />
      
      {/* Button content */}
      <motion.span
        className="relative z-10 flex items-center justify-center gap-2"
        animate={{
          x: position.x * 0.1,
          y: position.y * 0.1,
        }}
      >
        {children}
      </motion.span>
      
      {/* Glow effect on hover */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            background: `radial-gradient(circle at ${50 + position.x}% ${50 + position.y}%, ${glowColor} 0%, transparent 70%)`,
          }}
        />
      )}
    </Component>
  );
};

export default MagneticButton;
