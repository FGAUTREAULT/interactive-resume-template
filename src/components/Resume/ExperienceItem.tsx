import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDownIcon } from '@/components/icons'
import { useBreakpoints } from '@/lib/hooks/useBreakpoints'
import { Modal } from '@/components/ui/Modal'
import { cn } from '@/lib/utils'
import { TechBadge } from './TechBadge'
import { ExperienceDetailsContent } from './ExperienceDetails'

interface ExperienceItemProps {
  year: string
  company: string
  type?: string
  role: string
  description: string
  techs: string[]
  expanded: boolean
  onToggle: () => void
  details?: {
    context: string
    tasks?: string[]
    training?: string[]
    env: string
  }
  subItem?: { title: string; description: string }
  labels: {
    mainTasks: string
    moreTasks: string
    training?: string
    techEnv: string
    technologies: string
  }
  isHighlighted?: boolean
}

export function ExperienceItem({
  year,
  company,
  type,
  role,
  description,
  techs,
  expanded,
  onToggle,
  details,
  subItem,
  labels,
  isHighlighted = false,
}: ExperienceItemProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { isDesktop } = useBreakpoints()
  const handleClick = () => {
    if (!details) return
    if (isDesktop) {
      onToggle()
    } else {
      setIsModalOpen(true)
    }
  }

  return (
    <motion.div
      className="relative pl-7"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Timeline dot */}
      <span
        className={cn(
          'absolute left-0 top-5 w-[15px] h-[15px] rounded-full border-[3px] border-resume-bg-card transition-colors',
          isHighlighted || expanded ? 'bg-resume-accent' : 'bg-resume-primary/40',
        )}
        aria-hidden="true"
      />

      <button
        onClick={handleClick}
        aria-expanded={details ? expanded : undefined}
        className="w-full text-left group relative z-10 cursor-pointer"
      >
        <div
          className={cn(
            'rounded-xl px-4 py-3.5 transition-all duration-300 ring-1',
            isHighlighted
              ? 'ring-resume-accent/50 bg-resume-accent/[0.06] hover:ring-resume-accent hover:shadow-lg hover:shadow-resume-accent/10'
              : 'ring-transparent hover:ring-resume-primary/15 hover:bg-resume-primary/[0.03]',
            expanded && 'ring-resume-primary/20 bg-resume-primary/[0.03]',
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-resume-accent">{year}</p>
              <h3 className="text-[0.95rem] font-semibold text-resume-text mt-1 leading-snug">{role}</h3>
              <div className="flex items-center gap-2 flex-wrap mt-0.5">
                <p className="text-sm font-medium text-resume-primary">{company}</p>
                {type && (
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-resume-primary/10 text-resume-primary rounded-full">
                    {type}
                  </span>
                )}
              </div>
            </div>
            {details && (
              <motion.div
                animate={{ rotate: expanded ? 180 : 0 }}
                className="mt-1 shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-resume-primary/5 group-hover:bg-resume-accent/20 transition-colors"
              >
                <ChevronDownIcon className="w-4 h-4 text-resume-primary" />
              </motion.div>
            )}
          </div>

          <p className="text-[0.84rem] leading-relaxed text-resume-text-secondary mt-2">{description}</p>

          {techs.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {techs.map((tech) => (
                <TechBadge key={tech} tech={tech} />
              ))}
            </div>
          )}

          {subItem && (
            <div className="mt-3 pl-3 border-l-2 border-resume-primary/20">
              <p className="text-xs font-medium text-resume-text">{subItem.title}</p>
              <p className="text-xs text-resume-text-secondary">{subItem.description}</p>
            </div>
          )}
        </div>
      </button>

      {isDesktop && details && (
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mx-1 mt-2 mb-3 p-4 bg-resume-bg rounded-xl ring-1 ring-resume-primary/10">
                <ExperienceDetailsContent
                  context={details.context}
                  tasks={details.tasks}
                  training={details.training}
                  env={details.env}
                  labels={labels}
                  variant="inline"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {details && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          header={
            <div>
              <h2 className="font-semibold text-lg text-resume-text">{role}</h2>
              <p className="text-sm text-resume-primary">{company}</p>
              <p className="text-xs text-resume-accent mt-1 uppercase tracking-wider">{year}</p>
            </div>
          }
        >
          <ExperienceDetailsContent
            context={details.context}
            tasks={details.tasks}
            training={details.training}
            env={details.env}
            techs={techs}
            description={description}
            labels={labels}
            variant="modal"
          />
          {subItem && (
            <div className="pt-3 mt-3 border-t border-resume-primary/20">
              <p className="text-sm font-medium text-resume-text mb-1">{subItem.title}</p>
              <p className="text-sm text-resume-text-secondary">{subItem.description}</p>
            </div>
          )}
        </Modal>
      )}
    </motion.div>
  )
}
