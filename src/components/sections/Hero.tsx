"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import type { Locale } from "@/i18config"
import { getPersonal } from "@/lib/resume"
import Typewriter from "@/components/ui/Typewriter"
import LinkButton from "@/components/ui/LinkButton"
import { smoothScrollToElement } from "@/lib/scroll"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { useTheme } from "next-themes"

interface HeroProps {
  locale: Locale
}

const blobShapes = [
  {
    width: 280,
    height: 280,
    gradient: "from-purple-500/20 to-blue-500/10",
    initial: { x: -120, y: -80 },
    animate: { x: [-120, -90, -150, -120], y: [-80, -50, -110, -80] },
    duration: 8,
    borderRadius: "40% 60% 60% 40% / 40% 50% 50% 60%",
  },
  {
    width: 220,
    height: 220,
    gradient: "from-blue-400/15 to-cyan-400/10",
    initial: { x: 100, y: 100 },
    animate: { x: [100, 130, 70, 100], y: [100, 130, 70, 100] },
    duration: 10,
    borderRadius: "30% 70% 50% 50% / 50% 40% 60% 50%",
    rotate: 45,
  },
  {
    width: 150,
    height: 150,
    gradient: "from-amber-400/10 to-orange-400/10",
    initial: { x: 220, y: -60 },
    animate: { x: [220, 250, 190, 220], y: [-60, -30, -90, -60] },
    duration: 7,
    borderRadius: "50% 50% 50% 50%",
  },
  {
    width: 100,
    height: 100,
    gradient: "from-violet-500/15 to-pink-500/10",
    initial: { x: -200, y: 140 },
    animate: { x: [-200, -170, -230, -200], y: [140, 170, 110, 140] },
    duration: 9,
    borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
    rotate: 30,
  },
]

export default function Hero({ locale }: HeroProps) {
  const personal = getPersonal(locale)
  const { resolvedTheme } = useTheme()
  const resumePdf = personal.resumePdf[resolvedTheme === "dark" ? "dark" : "light"]
  const compactViewport = useMediaQuery("(max-width: 1023px)")

  const t = {
    dl: locale === "fa" ? "دانلود رزومه" : "Download CV",
    cta: locale === "fa" ? "بیایید صحبت کنیم" : "Let's talk",
    scroll: locale === "fa" ? "بیشتر ببینید" : "Explore",
    badge: locale === "fa" ? "آماده همکاری" : "Open to opportunities",
  }

  const scrollDown = () => {
    const about = document.getElementById("about")
    if (about) smoothScrollToElement(about)
  }

  const isRtl = locale === "fa"

  return (
    <section
      id="hero"
      className="min-h-[calc(100svh-72px)] flex flex-col items-center px-4 sm:px-8 py-8 relative overflow-hidden"
    >
      <div className="max-w-5xl w-full flex-1 relative z-10 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16">
        {/* Avatar with decorative shapes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative flex-shrink-0"
        >
          {!compactViewport && blobShapes.map((s, i) => (
            <motion.div
              key={i}
              className={`hidden lg:block absolute bg-gradient-to-br ${s.gradient} blur-2xl`}
              style={{
                width: s.width,
                height: s.height,
                borderRadius: s.borderRadius,
                rotate: s.rotate,
              }}
              initial={s.initial}
              animate={{ x: s.animate.x, y: s.animate.y }}
              transition={{
                duration: s.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
          <motion.div
            className="relative w-48 h-60 sm:w-64 sm:h-[22rem] border-4 border-white/60 dark:border-white/10 shadow-2xl overflow-hidden bg-primary/10"
            style={{ borderRadius: "40% 60% 50% 50% / 50% 40% 60% 50%" }}
            whileHover={compactViewport ? undefined : { scale: 1.05, rotate: 2 }}
            transition={{ duration: 0.3 }}
          >
            <Image src="/images/profiles/hero.jpg" alt={personal.name} fill className="object-cover" sizes="(max-width: 640px) 176px, 208px" />
          </motion.div>
        </motion.div>

        {/* Text content */}
        <div className={`text-center lg:text-left flex-1 ${isRtl ? "lg:text-right" : "lg:text-left rtl:text-right"}`}>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-muted/80 backdrop-blur border border-border text-xs font-semibold text-primary mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {t.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className={`text-[clamp(1.8rem,5vw,3.5rem)] font-black leading-none text-foreground font-display ${isRtl ? "tracking-normal" : "tracking-[-2px]"}`}
          >
            {personal.name.split(" ").map((part: string, i: number, arr: string[]) =>
              i === arr.length - 1 ? (
                <span key={i} className="text-primary"> {part}</span>
              ) : (
                <span key={i}>{i > 0 ? " " : ""}{part}</span>
              )
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-3 text-primary font-semibold text-base sm:text-lg"
          >
            {personal.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-2 text-[clamp(0.95rem,2vw,1.2rem)] text-muted-foreground"
          >
            <span>{locale === "fa" ? "حوزه کاری من: " : "My work spans "}</span>
            <span className="text-foreground font-semibold">
              <Typewriter words={personal.typewriter} />
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex gap-3 justify-center lg:justify-start flex-wrap mt-8"
          >
            <LinkButton href="#contact" variant="primary">
              <i className="fa-solid fa-paper-plane" />
              {t.cta}
            </LinkButton>
            <LinkButton href={resumePdf} download variant="outline">
              <i className="fa-solid fa-file-arrow-down" />
              {t.dl}
            </LinkButton>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.45 }}
        className="self-center mt-4 sm:mt-6 shrink-0 flex flex-col items-center gap-2 cursor-pointer bg-transparent border-none"
        aria-label={locale === "fa" ? "رفتن به بخش درباره من" : "Explore the about section"}
      >
        <div className="w-6 h-[38px] rounded-full border-2 border-border flex justify-center pt-1.5 hover:border-primary hover:shadow-[0_0_12px_rgba(var(--primary-rgb),0.3)] transition-all duration-300">
          <div className="w-1 h-2 rounded-full bg-primary animate-[scrollBounce_1.8s_ease-in-out_infinite]" />
        </div>
        <span className="text-[0.65rem] text-muted-foreground font-medium tracking-[1.5px] uppercase">
          {t.scroll}
        </span>
      </motion.button>
    </section>
  )
}
