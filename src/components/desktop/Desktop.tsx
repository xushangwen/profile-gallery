"use client";

import { MenuBar } from "./MenuBar";
import { Dock } from "./Dock";
import { DesktopIcons } from "./DesktopIcon";

export function Desktop({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden no-select"
      style={{
        background: `
          linear-gradient(135deg,
            #1a1a2e 0%,
            #16213e 25%,
            #0f3460 50%,
            #1a1a2e 75%,
            #16213e 100%
          )
        `,
      }}
    >
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      <MenuBar />
      <DesktopIcons />

      {/* 窗口容器 */}
      <div className="absolute inset-0 pt-7 pb-20">
        {children}
      </div>

      <Dock />
    </div>
  );
}
