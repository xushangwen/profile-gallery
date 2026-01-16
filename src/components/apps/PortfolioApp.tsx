"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { CoverFlow } from "@/components/coverflow/CoverFlow";
import { portfolioData } from "@/data/portfolio";
import { Project, Photo } from "@/types";
import { cn } from "@/lib/utils";
import Image from "next/image";

type View = "categories" | "coverflow" | "fullscreen";

export function PortfolioApp() {
  const [view, setView] = useState<View>("categories");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    setView("coverflow");
  };

  const handlePhotoSelect = (photo: Photo) => {
    setSelectedPhoto(photo);
    setView("fullscreen");
  };

  const handleBack = () => {
    if (view === "fullscreen") {
      setSelectedPhoto(null);
      setView("coverflow");
    } else if (view === "coverflow") {
      setSelectedProject(null);
      setView("categories");
    }
  };

  return (
    <div className="h-full bg-[#1a1a2e]">
      <AnimatePresence mode="wait">
        {/* 分类视图 */}
        {view === "categories" && (
          <motion.div
            key="categories"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full p-6"
          >
            <h2 className="text-2xl font-light text-white/90 mb-6">Collections</h2>
            <div className="grid grid-cols-2 gap-4">
              {portfolioData.map((project) => (
                <motion.button
                  key={project.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleProjectSelect(project)}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden group"
                >
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 900px) 50vw, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-lg font-medium text-white">{project.title}</h3>
                    <p className="text-sm text-white/60">{project.photos.length} photos</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* CoverFlow 视图 */}
        {view === "coverflow" && selectedProject && (
          <motion.div
            key="coverflow"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="h-full flex flex-col"
          >
            {/* 头部 */}
            <div className="flex items-center gap-4 p-4 border-b border-white/5">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleBack}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </motion.button>
              <h2 className="text-lg font-medium text-white/90">{selectedProject.title}</h2>
            </div>

            {/* CoverFlow */}
            <div className="flex-1">
              <CoverFlow photos={selectedProject.photos} onSelect={handlePhotoSelect} />
            </div>
          </motion.div>
        )}

        {/* 全屏视图 */}
        {view === "fullscreen" && selectedPhoto && (
          <motion.div
            key="fullscreen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full relative bg-black"
          >
            <Image
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />

            {/* 关闭按钮 */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleBack}
              className={cn(
                "absolute top-4 right-4",
                "w-10 h-10 rounded-full",
                "bg-white/10 backdrop-blur-sm",
                "flex items-center justify-center",
                "text-white/80 hover:text-white hover:bg-white/20",
                "transition-colors"
              )}
            >
              <X className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
