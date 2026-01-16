"use client";

import { useEffect, useState } from "react";
import { Apple, Wifi, Battery, Search } from "lucide-react";

export function MenuBar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-7 z-[9999] flex items-center justify-between px-4 text-[13px] font-medium text-white/90 bg-black/25 backdrop-blur-xl no-select">
      {/* 左侧 */}
      <div className="flex items-center gap-5">
        <Apple className="w-4 h-4 fill-current" />
        <span className="font-semibold">Finder</span>
        <span className="opacity-80">File</span>
        <span className="opacity-80">Edit</span>
        <span className="opacity-80">View</span>
        <span className="opacity-80">Go</span>
        <span className="opacity-80">Window</span>
        <span className="opacity-80">Help</span>
      </div>

      {/* 右侧 */}
      <div className="flex items-center gap-4">
        <Battery className="w-5 h-5 opacity-80" />
        <Wifi className="w-4 h-4 opacity-80" />
        <Search className="w-4 h-4 opacity-80" />
        <span className="opacity-90">{time}</span>
      </div>
    </div>
  );
}
