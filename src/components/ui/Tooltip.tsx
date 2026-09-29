"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import type { ReactNode } from "react"

interface TooltipProps {
  content: string
  children: ReactNode
}

export default function Tooltip({ content, children }: TooltipProps) {
  const [show, setShow] = useState(false)

  return (
    <div
      className="relative"
      onPointerEnter={() => setShow(true)}
      onPointerLeave={() => setShow(false)}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onMouseOver={() => setShow(true)}
      onMouseOut={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      {children}
      <AnimatePresence initial={false}>
        {show && (
          <motion.div
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 rounded-lg bg-primary px-2.5 py-1 text-[0.7rem] font-semibold text-white whitespace-nowrap shadow-lg pointer-events-none"
          >
            {content}
            <div className="absolute -bottom-1 left-1/2 h-0 w-0 -translate-x-1/2 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-primary" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
