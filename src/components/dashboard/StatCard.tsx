import { LucideIcon } from "lucide-react";
import { Card } from "../ui/card";
import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    positive: boolean;
  };
  color?: "maroon" | "purple" | "teal";
}

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  color = "maroon",
}: StatCardProps) {
  const colorMap = {
    maroon: "bg-gradient-to-br from-[#00843D] to-[#00662F]", // Islamic Green
    purple: "bg-gradient-to-br from-[#7E0B0B] to-[#5a0808]", // Deep Crimson
    teal: "bg-gradient-to-br from-[#C2922E] to-[#8a6821]",   // Golden Ochre
  };

  const glowMap = {
    maroon: "shadow-[#00843D]/20",
    purple: "shadow-[#7E0B0B]/20",
    teal: "shadow-[#C2922E]/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -8,
        transition: {
          type: "spring",
          stiffness: 400,
          damping: 17
        }
      }}
      transition={{ duration: 0.5 }}
    >
      <Card className="p-6 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group">
        {/* Animated Background Gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          initial={false}
        />

        <div className="flex items-start justify-between relative z-10">
          {/* Left Side Text */}
          <div className="flex flex-col">
            <motion.span
              className="text-sm text-[#6e6e6e] font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {title}
            </motion.span>

            <motion.span
              className="text-3xl font-bold text-[#333] mt-2 bg-clip-text"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.3
              }}
            >
              {value}
            </motion.span>

            {trend && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className={`text-sm mt-2 font-medium flex items-center gap-1 ${trend.positive ? "text-green-600" : "text-red-600"
                  }`}
              >
                <motion.span
                  animate={{ y: trend.positive ? [-2, 0, -2] : [2, 0, 2] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {trend.positive ? "↑" : "↓"}
                </motion.span>
                {trend.value}
              </motion.span>
            )}
          </div>

          {/* Icon Box with Glassmorphism */}
          <motion.div
            whileHover={{
              rotate: [0, -10, 10, -10, 0],
              scale: 1.1
            }}
            transition={{
              duration: 0.5,
              ease: "easeInOut"
            }}
            className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-lg ${colorMap[color]} ${glowMap[color]} backdrop-blur-sm relative overflow-hidden`}
          >
            {/* Icon Glow Effect */}
            <motion.div
              className="absolute inset-0 bg-white/20 rounded-xl"
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.6 }}
            />

            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.1
              }}
            >
              <Icon className="w-7 h-7 text-white relative z-10" />
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Shine Effect */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </Card>
    </motion.div>
  );
}
