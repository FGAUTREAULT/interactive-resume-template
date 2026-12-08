import { useId } from 'react'
import { cn } from '@/lib/utils'

interface SidebarSectionProps {
  title: string
  children: React.ReactNode
  className?: string
}

export function SidebarSection({ title, children, className }: SidebarSectionProps) {
  const titleId = useId()

  return (
    <section className={cn('mb-8', className)} aria-labelledby={titleId}>
      <h3
        id={titleId}
        className="font-display text-xs font-bold tracking-[0.2em] text-resume-accent mb-3 flex items-center gap-3"
      >
        {title}
        <span className="flex-1 h-px bg-resume-sidebar-text/15" aria-hidden="true" />
      </h3>
      {children}
    </section>
  )
}
