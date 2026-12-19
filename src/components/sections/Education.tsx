"use client"

import ScrollReveal from "@/components/ui/ScrollReveal"
import GlassCard from "@/components/ui/GlassCard"
import SectionHeader from "@/components/ui/SectionHeader"
import { getEducation, getCourses } from "@/lib/resume"
import type { Locale } from "@/i18config"

interface EducationProps {
  locale: Locale
}

export default function Education({ locale }: EducationProps) {
  const education = getEducation(locale)
  const current = education.filter((edu) => edu.isCurrent)
  const previous = education.filter((edu) => !edu.isCurrent)
  const courses = getCourses(locale)
  const isPersian = locale === "fa"

  return (
    <section id="education" className="px-4 sm:px-8 py-[clamp(3.5rem,8vw,6rem)] max-w-6xl mx-auto">
      <SectionHeader
        label={isPersian ? "مسیر یادگیری من" : "How I keep learning"}
        title={isPersian ? "تحصیلات" : "Education"}
      />

      <div className="space-y-5">
        {current.map((edu) => (
          <ScrollReveal key={edu.id}>
            <GlassCard className="border border-primary/30 bg-primary/5 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white text-xl shrink-0">
                  <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-foreground">{edu.degree}</h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/25 px-3 py-1 text-xs font-semibold text-primary">
                      <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                      {edu.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-primary">{edu.school}</p>
                  {edu.period && <p className="mt-1 text-xs text-muted-foreground">{edu.period}</p>}
                </div>
              </div>
            </GlassCard>
          </ScrollReveal>
        ))}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {previous.map((edu, idx) => (
            <ScrollReveal key={edu.id} delay={idx * 0.08}>
              <GlassCard className="h-full p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-lg shrink-0">
                  <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-foreground mb-1">{edu.degree}</h3>
                  <p className="text-primary text-xs font-semibold mb-1">{edu.school}</p>
                  <p className="text-muted-foreground text-xs">
                    {[edu.period, edu.status].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {courses.length > 0 && (
        <div className="mt-10 sm:mt-12">
          <h3 className="text-lg font-bold text-foreground mb-4">
            {isPersian ? "کارآموزی‌ها" : "Internships"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {courses.map((course, idx) => (
              <ScrollReveal key={course.id} delay={idx * 0.08}>
                <GlassCard className="h-full p-4 sm:p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                    <i className="fa-solid fa-certificate" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-foreground mb-1">{course.title}</h4>
                    <p className="text-primary text-xs font-semibold mb-1">{course.institution}</p>
                    <p className="text-muted-foreground text-xs">{course.duration} · {course.year}</p>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
