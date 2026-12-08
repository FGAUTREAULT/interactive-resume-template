import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from '@/lib/i18n'
import { resumeConfig } from '@/data/resume-config'
import { ExperienceItem } from './ExperienceItem'
import { ProjectItem } from './ProjectItem'
import { EducationItem } from './EducationItem'

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-sm font-bold tracking-[0.2em] text-resume-primary mb-5 flex items-center gap-3">
      <span className="w-6 h-0.5 bg-resume-accent" aria-hidden="true" />
      {children}
      <span className="flex-1 h-px bg-resume-primary/15" aria-hidden="true" />
    </h2>
  )
}

export function MainContent() {
  const { resolve, resolveArray } = useTranslation()
  const { personal, experiences, projects, education, certifications, labels } = resumeConfig
  const [expandedExp, setExpandedExp] = useState<string | null>(null)

  const toggleExp = (id: string) => {
    setExpandedExp(expandedExp === id ? null : id)
  }

  const experienceLabels = {
    mainTasks: resolve(labels.experience.mainTasks),
    moreTasks: resolve(labels.experience.moreTasks),
    training: labels.experience.training ? resolve(labels.experience.training) : undefined,
    techEnv: resolve(labels.experience.techEnv),
    technologies: resolve(labels.experience.technologies),
  }

  return (
    <main className="md:w-[64%] p-7 md:p-10">
      {/* Header */}
      <header className="mb-8">
        <h1 className="font-display text-3xl md:text-[2.6rem] leading-tight font-extrabold tracking-[0.08em] text-resume-primary">
          {personal.name.toUpperCase()}
        </h1>
        <p className="font-display text-sm md:text-base font-semibold tracking-[0.12em] text-resume-accent mt-2">
          {resolve(personal.title).toUpperCase()}
        </p>
        {personal.subtitle && (
          <p className="text-sm text-resume-text-secondary mt-1">{resolve(personal.subtitle)}</p>
        )}
        {personal.mantra && (
          <p className="mt-4 text-sm italic text-resume-text-secondary">
            {labels.sections.mantra && (<span className="not-italic font-semibold text-resume-primary">{resolve(labels.sections.mantra)} </span>)}
            “{resolve(personal.mantra)}”
          </p>
        )}
      </header>

      {/* Summary */}
      {personal.summary && (
        <section className="mb-10">
          {labels.sections.summary && <SectionTitle>{resolve(labels.sections.summary)}</SectionTitle>}
          <p className="text-[0.92rem] leading-relaxed text-resume-text-secondary">{resolve(personal.summary)}</p>
          {personal.highlights && personal.highlights.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {personal.highlights.map((h, i) => (
                <motion.div
                  key={h.value}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="rounded-xl bg-resume-primary/[0.04] ring-1 ring-resume-primary/10 px-3 py-3 text-center"
                >
                  <p className="font-display text-xl font-extrabold text-resume-primary">{h.value}</p>
                  <p className="text-[11px] uppercase tracking-wider text-resume-text-secondary mt-0.5">
                    {resolve(h.label)}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Experiences */}
      <section className="relative">
        <SectionTitle>{resolve(labels.sections.experience)}</SectionTitle>
        <div className="relative">
          {/* Timeline rail */}
          <span className="absolute left-[7px] top-3 bottom-3 w-px bg-resume-primary/15" aria-hidden="true" />
          <div className="space-y-3">
            {experiences.map((exp) => (
              <ExperienceItem
                key={exp.id}
                year={resolve(exp.period)}
                company={resolve(exp.company)}
                type={exp.type ? resolve(exp.type) : undefined}
                role={resolve(exp.role)}
                description={resolve(exp.description)}
                techs={exp.techs}
                expanded={expandedExp === exp.id}
                onToggle={() => toggleExp(exp.id)}
                details={
                  exp.details
                    ? {
                        context: resolve(exp.details.context),
                        tasks: exp.details.tasks ? resolveArray(exp.details.tasks) : undefined,
                        training: exp.details.training ? resolveArray(exp.details.training) : undefined,
                        env: resolve(exp.details.env),
                      }
                    : undefined
                }
                subItem={
                  exp.subItem
                    ? {
                        title: resolve(exp.subItem.title),
                        description: resolve(exp.subItem.description),
                      }
                    : undefined
                }
                labels={experienceLabels}
                isHighlighted={exp.isHighlighted}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      {projects && projects.length > 0 && labels.sections.projects && (
        <section className="mt-10">
          <SectionTitle>{resolve(labels.sections.projects)}</SectionTitle>
          <div className="space-y-1">
            {projects.map((project) => (
              <ProjectItem
                key={project.id}
                title={resolve(project.title)}
                description={resolve(project.description)}
                techs={project.techs}
                url={project.url}
                github={project.github}
              />
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && labels.sections.certifications && (
        <section className="mt-10">
          <SectionTitle>{resolve(labels.sections.certifications)}</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((group, i) => (
              <div key={i} className="rounded-xl p-4 bg-resume-primary/[0.04] ring-1 ring-resume-primary/10">
                <p className="text-sm font-semibold text-resume-primary mb-2">{resolve(group.title)}</p>
                <ul className="space-y-1.5">
                  {group.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-resume-text-secondary">
                      <span className="text-resume-accent mt-0.5" aria-hidden="true">★</span>
                      <span>{resolve(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      <section className="mt-10">
        <SectionTitle>{resolve(labels.sections.education)}</SectionTitle>
        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-5">
          {education.map((edu, i) => (
            <EducationItem
              key={`${resolve(edu.school)}-${resolve(edu.degree)}-${i}`}
              school={resolve(edu.school)}
              degree={resolve(edu.degree)}
              specialty={edu.specialty ? resolve(edu.specialty) : undefined}
              period={edu.period === undefined ? undefined : typeof edu.period === 'string' ? edu.period : resolve(edu.period)}
              logo={edu.logo}
            />
          ))}
        </div>
      </section>
    </main>
  )
}
