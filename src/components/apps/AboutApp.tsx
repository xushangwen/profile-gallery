"use client";

import { motion } from "framer-motion";
import { Camera, MapPin, Instagram, Twitter } from "lucide-react";
import Image from "next/image";

export function AboutApp() {
  return (
    <div className="h-full p-6 overflow-auto">
      <div className="max-w-md mx-auto">
        {/* 头像 */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-32 h-32 mx-auto mb-6"
        >
          <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30 flex items-center justify-center">
            <Camera className="w-12 h-12 text-white/60" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-green-500 border-4 border-[#1a1a2e] flex items-center justify-center">
            <span className="text-xs">✓</span>
          </div>
        </motion.div>

        {/* 名字 */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-6"
        >
          <h1 className="text-2xl font-semibold text-white mb-1">Alex Chen</h1>
          <p className="text-white/60 flex items-center justify-center gap-1">
            <MapPin className="w-4 h-4" />
            San Francisco, CA
          </p>
        </motion.div>

        {/* 简介 */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-white/70 text-center mb-8 leading-relaxed"
        >
          Visual storyteller capturing moments that matter. Specializing in portrait,
          landscape, and street photography. Available for collaborations and commissions.
        </motion.p>

        {/* 统计 */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-4 mb-8"
        >
          {[
            { label: "Photos", value: "2.4K" },
            { label: "Projects", value: "48" },
            { label: "Awards", value: "12" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-xl bg-white/5 border border-white/10"
            >
              <div className="text-xl font-semibold text-white">{stat.value}</div>
              <div className="text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* 社交链接 */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center gap-4"
        >
          {[
            { Icon: Instagram, href: "#" },
            { Icon: Twitter, href: "#" },
          ].map(({ Icon, href }, i) => (
            <a
              key={i}
              href={href}
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-colors"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
