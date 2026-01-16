"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface WindowControlsProps {
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
}

export function WindowControls({ onClose, onMinimize, onMaximize }: WindowControlsProps) {
  return (
    <div className="flex items-center gap-2 group">
      {/* 关闭 */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onClose}
        className={cn(
          "w-3 h-3 rounded-full",
          "bg-[#ff5f57] border border-[#e0443e]",
          "flex items-center justify-center",
          "hover:brightness-90 transition-all"
        )}
      >
        <span className="opacity-0 group-hover:opacity-100 text-[8px] text-black/60 font-bold leading-none">
          ×
        </span>
      </motion.button>

      {/* 最小化 */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onMinimize}
        className={cn(
          "w-3 h-3 rounded-full",
          "bg-[#febc2e] border border-[#dea123]",
          "flex items-center justify-center",
          "hover:brightness-90 transition-all"
        )}
      >
        <span className="opacity-0 group-hover:opacity-100 text-[10px] text-black/60 font-bold leading-none">
          −
        </span>
      </motion.button>

      {/* 最大化 */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onMaximize}
        className={cn(
          "w-3 h-3 rounded-full",
          "bg-[#28c840] border border-[#1aab29]",
          "flex items-center justify-center",
          "hover:brightness-90 transition-all"
        )}
      >
        <span className="opacity-0 group-hover:opacity-100 text-[8px] text-black/60 font-bold leading-none">
          ⤢
        </span>
      </motion.button>
    </div>
  );
}
