"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/store/useAppStore";
import { Image, User, Mail, Folder } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const dockApps = [
  { id: "portfolio", name: "Portfolio", Icon: Image },
  { id: "about", name: "About", Icon: User },
  { id: "contact", name: "Contact", Icon: Mail },
];

export function Dock() {
  const { openWindow, windows } = useAppStore();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const getScale = (index: number) => {
    if (hoveredIndex === null) return 1;
    const distance = Math.abs(index - hoveredIndex);
    if (distance === 0) return 1.5;
    if (distance === 1) return 1.25;
    if (distance === 2) return 1.1;
    return 1;
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[9998]"
    >
      <div className="flex items-end gap-2 px-3 py-2 rounded-2xl glass">
        {dockApps.map((app, index) => {
          const isOpen = windows[app.id]?.isOpen;
          const scale = getScale(index);

          return (
            <motion.button
              key={app.id}
              animate={{ scale }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => openWindow(app.id)}
              className="relative flex flex-col items-center group"
            >
              {/* 图标容器 */}
              <div
                className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center",
                  "bg-gradient-to-br from-white/20 to-white/5",
                  "border border-white/10 shadow-lg",
                  "transition-all duration-200",
                  "hover:from-white/30 hover:to-white/10"
                )}
              >
                <app.Icon className="w-6 h-6 text-white" />
              </div>

              {/* 运行指示点 */}
              {isOpen && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -bottom-1 w-1 h-1 rounded-full bg-white/80"
                />
              )}

              {/* 悬停提示 */}
              <motion.span
                initial={{ opacity: 0, y: 5 }}
                animate={{
                  opacity: hoveredIndex === index ? 1 : 0,
                  y: hoveredIndex === index ? 0 : 5,
                }}
                className="absolute -top-8 px-2 py-1 text-xs text-white bg-black/70 rounded-md whitespace-nowrap"
              >
                {app.name}
              </motion.span>
            </motion.button>
          );
        })}

        {/* 分隔线 */}
        <div className="w-px h-10 bg-white/20 mx-1" />

        {/* Finder 图标 */}
        <motion.div
          animate={{ scale: hoveredIndex === dockApps.length ? 1.5 : 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          onMouseEnter={() => setHoveredIndex(dockApps.length)}
          onMouseLeave={() => setHoveredIndex(null)}
          className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-500/80 to-blue-600/80 border border-white/10 shadow-lg cursor-pointer"
        >
          <Folder className="w-6 h-6 text-white" />
        </motion.div>
      </div>
    </motion.div>
  );
}
