"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useDragControls, AnimatePresence } from "framer-motion";
import { WindowControls } from "./WindowControls";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

interface WindowFrameProps {
  id: string;
  children: React.ReactNode;
}

export function WindowFrame({ id, children }: WindowFrameProps) {
  const dragControls = useDragControls();
  const constraintsRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  const {
    windows,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    updateWindowPosition,
  } = useAppStore();

  const window = windows[id];

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!window || !window.isOpen || !mounted) return null;

  const { title, isMinimized, isMaximized, position, size, zIndex } = window;

  return (
    <>
      {/* 拖拽约束区域 */}
      <div ref={constraintsRef} className="fixed inset-0 pt-7 pb-20 pointer-events-none" />

      <AnimatePresence>
        {!isMinimized && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              x: isMaximized ? 0 : position.x,
              y: isMaximized ? 0 : position.y,
              width: isMaximized ? "100%" : size.width,
              height: isMaximized ? "calc(100vh - 7rem)" : size.height,
            }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            drag={!isMaximized}
            dragControls={dragControls}
            dragMomentum={false}
            dragConstraints={constraintsRef}
            dragListener={false}
            onDragEnd={(_, info) => {
              updateWindowPosition(id, {
                x: position.x + info.offset.x,
                y: position.y + info.offset.y,
              });
            }}
            onMouseDown={() => focusWindow(id)}
            style={{ zIndex }}
            className={cn(
              "fixed rounded-xl overflow-hidden window-shadow",
              "bg-[#1e1e2e]/95 backdrop-blur-xl",
              "border border-white/10",
              isMaximized && "!top-7 !left-0 !rounded-none"
            )}
          >
            {/* 标题栏 */}
            <div
              onPointerDown={(e) => {
                if (!isMaximized) {
                  dragControls.start(e);
                }
              }}
              className="h-11 flex items-center justify-between px-4 bg-[#2a2a3e]/80 border-b border-white/5 cursor-grab active:cursor-grabbing"
            >
              <WindowControls
                onClose={() => closeWindow(id)}
                onMinimize={() => minimizeWindow(id)}
                onMaximize={() => maximizeWindow(id)}
              />
              <span className="absolute left-1/2 -translate-x-1/2 text-sm text-white/60 font-medium">
                {title}
              </span>
              <div className="w-14" />
            </div>

            {/* 内容区域 */}
            <div className="h-[calc(100%-2.75rem)] overflow-auto">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
