"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/store/useAppStore";
import { Image, User, Mail } from "lucide-react";

const desktopIcons = [
  { id: "portfolio", name: "Portfolio", Icon: Image },
  { id: "about", name: "About Me", Icon: User },
  { id: "contact", name: "Contact", Icon: Mail },
];

export function DesktopIcon({
  id,
  name,
  Icon,
}: {
  id: string;
  name: string;
  Icon: React.ComponentType<{ className?: string }>;
}) {
  const openWindow = useAppStore((s) => s.openWindow);

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onDoubleClick={() => openWindow(id)}
      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white/10 transition-colors no-select"
    >
      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-white/15 to-white/5 border border-white/10 flex items-center justify-center shadow-lg">
        <Icon className="w-8 h-8 text-white/90" />
      </div>
      <span className="text-xs text-white/90 text-center max-w-[80px] truncate drop-shadow-md">
        {name}
      </span>
    </motion.button>
  );
}

export function DesktopIcons() {
  return (
    <div className="absolute top-10 right-4 flex flex-col gap-2 pt-4">
      {desktopIcons.map((icon) => (
        <DesktopIcon key={icon.id} {...icon} />
      ))}
    </div>
  );
}
