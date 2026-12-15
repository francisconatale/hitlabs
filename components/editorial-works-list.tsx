"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export interface Project {
  id: string
  index: string
  title: string
  subtitle: string
  services: string
  year: string
  href: string
  images: string[]
}

interface EditorialWorksListProps {
  title?: string
  subtitle?: string
  projects: Project[]
  viewAllHref?: string
  viewAllText?: string
}

export function EditorialWorksList({
  title = "Selected Work",
  subtitle = "Software & Solutions",
  projects,
  viewAllText,
}: EditorialWorksListProps) {
  return (
    <div className="w-full bg-transparent text-foreground">
      <div className="pt-20 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 border-b border-border pb-6">
          <p className="text-xs font-mono uppercase tracking-widest opacity-50 mb-2">
            {subtitle}
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl tracking-tighter uppercase leading-none text-foreground">
            {title}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {projects.map((p, idx) => (
            <div key={p.id} className="flex flex-col">
              <div className="flex flex-col justify-between items-start mb-4">
                <div className="text-xs font-mono uppercase tracking-widest opacity-50 mb-2">
                  {p.year} — {p.subtitle}
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl tracking-tighter uppercase leading-[0.9] opacity-90">
                  {p.title}
                </h2>
              </div>

              {/* Premium Screenshot */}
              <motion.div 
                className="w-full aspect-[4/3] bg-muted overflow-hidden flex items-center justify-center relative shadow-sm rounded-lg z-[45]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7 }}
              >
                 <Image 
                   priority={idx < 3}
                   src={p.images[0]} 
                   alt={p.title} 
                   width={400}
                   height={300}
                   className="w-1/2 h-1/2 object-contain mix-blend-multiply transition-transform hover:scale-110 duration-700" 
                 />
              </motion.div>

              <div className="mt-4 flex flex-col justify-between items-start border-t border-border pt-4 gap-4">
                <div className="text-xs uppercase tracking-widest font-bold opacity-80 flex flex-wrap gap-x-4 gap-y-2">
                  {p.services.split(' • ').map(s => <div key={s}>{s}</div>)}
                </div>
                <Link href={p.href} className="touch-target text-xs uppercase tracking-widest border-b border-foreground md:hover:opacity-50 tap-surface focus-ring transition-opacity inline-flex items-center gap-2">
                  {viewAllText || "Explore Case Study"} <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
