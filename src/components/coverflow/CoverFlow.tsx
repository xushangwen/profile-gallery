"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Photo } from "@/types";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface CoverFlowProps {
  photos: Photo[];
  onSelect?: (photo: Photo) => void;
}

export function CoverFlow({ photos, onSelect }: CoverFlowProps) {
  const [currentIndex, setCurrentIndex] = useState(Math.floor(photos.length / 2));
  const [direction, setDirection] = useState(0);

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= photos.length) return;
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentIndex(index);
    },
    [currentIndex, photos.length]
  );

  const goNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const goPrev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  // 键盘导航
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "Enter" && onSelect) onSelect(photos[currentIndex]);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, goNext, goPrev, onSelect, photos]);

  const getItemStyle = (index: number) => {
    const diff = index - currentIndex;
    const absDiff = Math.abs(diff);

    if (absDiff > 3) {
      return { opacity: 0, scale: 0.5, x: diff * 200, rotateY: 0, zIndex: 0 };
    }

    const isCenter = diff === 0;
    const isLeft = diff < 0;

    return {
      opacity: isCenter ? 1 : Math.max(0.4, 1 - absDiff * 0.2),
      scale: isCenter ? 1 : Math.max(0.7, 1 - absDiff * 0.1),
      x: isCenter ? 0 : diff * 180 + (isLeft ? -60 : 60),
      rotateY: isCenter ? 0 : isLeft ? 45 : -45,
      zIndex: 10 - absDiff,
    };
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
      {/* 3D 容器 */}
      <div
        className="relative w-full h-[400px] flex items-center justify-center"
        style={{ perspective: "1200px" }}
      >
        <AnimatePresence initial={false}>
          {photos.map((photo, index) => {
            const style = getItemStyle(index);
            const isCenter = index === currentIndex;

            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: style.opacity,
                  scale: style.scale,
                  x: style.x,
                  rotateY: style.rotateY,
                  zIndex: style.zIndex,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
                onClick={() => {
                  if (isCenter && onSelect) {
                    onSelect(photo);
                  } else {
                    goTo(index);
                  }
                }}
                className={cn(
                  "absolute cursor-pointer",
                  "w-[280px] h-[380px]",
                  "rounded-lg overflow-hidden",
                  "shadow-2xl",
                  isCenter && "ring-2 ring-white/30"
                )}
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="280px"
                  priority={Math.abs(index - currentIndex) <= 2}
                />

                {/* 反射效果 */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* 导航按钮 */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 pointer-events-none">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={goPrev}
          disabled={currentIndex === 0}
          className={cn(
            "pointer-events-auto",
            "w-10 h-10 rounded-full",
            "bg-white/10 backdrop-blur-sm",
            "flex items-center justify-center",
            "text-white/80 hover:text-white hover:bg-white/20",
            "transition-all",
            "disabled:opacity-30 disabled:cursor-not-allowed"
          )}
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={goNext}
          disabled={currentIndex === photos.length - 1}
          className={cn(
            "pointer-events-auto",
            "w-10 h-10 rounded-full",
            "bg-white/10 backdrop-blur-sm",
            "flex items-center justify-center",
            "text-white/80 hover:text-white hover:bg-white/20",
            "transition-all",
            "disabled:opacity-30 disabled:cursor-not-allowed"
          )}
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>
      </div>

      {/* 指示器 */}
      <div className="flex gap-1.5 mt-6">
        {photos.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className={cn(
              "w-2 h-2 rounded-full transition-all",
              index === currentIndex
                ? "bg-white w-6"
                : "bg-white/30 hover:bg-white/50"
            )}
          />
        ))}
      </div>
    </div>
  );
}
