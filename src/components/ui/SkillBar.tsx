"use client"

import { motion } from "framer-motion"
import Tooltip from "@/components/ui/Tooltip"

interface SkillBarProps {
  name: string
  percentage: number
  level: string
  delay?: number
}

export default function SkillBar({ name, percentage, level, delay = 0 }: SkillBarProps) {
  const value = Math.min(100, Math.max(0, percentage))

  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-semibold text-foreground">{name}</span>
        <span className="text-xs font-bold text-primary">{level}</span>
      </div>
      <Tooltip content={`${value}% · ${level}`}>
        <div
          role="progressbar"
          tabIndex={0}
          aria-label={`${name}: ${level}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          aria-valuetext={`${level} (${value}%)`}
          className="group/skill h-2.5 rounded-full bg-muted/80 overflow-hidden cursor-pointer outline-none transition-[height,box-shadow] duration-200 focus-visible:h-3 focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <motion.div
            className="h-full rounded-full bg-primary transition-[filter] duration-200 group-hover/skill:brightness-110"
            initial={{ width: "0%" }}
            whileInView={{ width: `${value}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay, ease: [0.4, 0, 0.2, 1] }}
          />
        </div>
      </Tooltip>
    </div>
  )
}
