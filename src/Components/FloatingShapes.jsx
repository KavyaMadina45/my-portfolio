
import React, { useMemo } from "react";
import { motion } from "framer-motion";

const FloatingStars = () => {
  const stars = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 6,
      left: Math.random() * 100,
      top: Math.random() * 100,
      floatDuration: Math.random() * 15 + 15, // slow movement
      twinkleDuration: Math.random() * 2 + 1.5,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div style={containerStyle}>
      {stars.map((star) => (
        <motion.span
          key={star.id}
          style={{
            ...starStyle,
            width: star.size,
            height: star.size,
            left: `${star.left}%`,
            top: `${star.top}%`,
          }}
          animate={{
            y: [0, -30, 0], // ⭐ gentle floating
            opacity: [0.4, 1, 0.4], // ⭐ twinkle
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: star.floatDuration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: star.delay,
          }}
        />
      ))}
    </div>
  );
};

const containerStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  overflow: "hidden",
  zIndex: -1,
  pointerEvents: "none",
};

const starStyle = {
  position: "absolute",
  background: "pink",
  clipPath:
    "polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%)",
  boxShadow: "0 0 6px #ffffff, 0 0 12px #ffffff",
};

export default FloatingStars;
