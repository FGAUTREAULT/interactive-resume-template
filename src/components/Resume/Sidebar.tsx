import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from '@/lib/i18n'
import { resumeConfig } from '@/data/resume-config'
import { assetUrl } from '@/lib/utils'
import { detectedAssets } from 'virtual:detected-assets'
import { SidebarSection } from './SidebarSection'
import { ContactItem } from './ContactItem'
import { SkillCategory } from './SkillCategory'
import { bookshelfLink } from '@/data/bookshelf'

const PHOTO_ANIMATION_DURATION = 0.8

function SidebarPhoto({ photo, name, emoji, backImage }: { photo?: string; name: string; emoji?: string; backImage?: string }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [hasError, setHasError] = useState(false)

  const handleFlip = () => setIsFlipped((f) => !f)

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleFlip()
    }
  }

  const ring = 'rounded-full ring-4 ring-resume-accent/80 ring-offset-4 ring-offset-resume-sidebar-from shadow-xl'

  if (!photo || hasError) {
    return (
      <div className="flex justify-center mb-8">
        <div className={`w-36 h-36 ${ring} bg-resume-accent/20 flex items-center justify-center`}>
          <span className="text-4xl">{emoji || '👨‍💻'}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-center mb-8" style={{ perspective: '600px' }}>
      <motion.div
        onClick={handleFlip}
        onKeyDown={handleKeyDown}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        aria-pressed={isFlipped}
        transition={{ duration: PHOTO_ANIMATION_DURATION, ease: 'easeInOut' }}
        className="relative w-36 h-36 cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        role="button"
        tabIndex={0}
        aria-label={`Photo of ${name}, click to flip`}
      >
        <div className={`absolute inset-0 overflow-hidden ${ring}`} style={{ backfaceVisibility: 'hidden' }}>
          <img
            src={photo}
            alt={`Profile photo of ${name}`}
            className="object-cover w-full h-full"
            onError={() => setHasError(true)}
          />
        </div>
        <div
          className={`absolute inset-0 overflow-hidden ${ring} bg-resume-accent flex items-center justify-center`}
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          {backImage ? (
            <img src={backImage} alt="" className="object-cover w-full h-full" />
          ) : (
            <span className="text-5xl">{emoji || '👨‍💻'}</span>
          )}
        </div>
      </motion.div>
    </div>
  )
}

const PILL_CLASS =
  'inline-block px-2.5 py-1 rounded-full text-[11px] font-medium leading-tight text-resume-sidebar-text bg-resume-sidebar-text/10 ring-1 ring-resume-sidebar-text/10 hover:bg-resume-accent/25 hover:ring-resume-accent/60 transition-colors'

function SkillPill({ label, href }: { label: string; href?: string }) {
  if (!href) return <span className={PILL_CLASS}>{label}</span>
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${PILL_CLASS} underline decoration-resume-accent/60 underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-resume-accent`}
    >
      {label}
      <span aria-hidden="true" className="ml-1 text-resume-accent">↗</span>
    </a>
  )
}

export function Sidebar() {
  const { resolve } = useTranslation()
  const { personal, contact, skills, hobbies, labels } = resumeConfig

  const languageCategory = skills.find((c) => c.type === 'languages')
  const skillCategories = skills.filter((c) => c.type !== 'languages')

  return (
    <aside className="md:w-[36%] bg-gradient-to-b from-resume-sidebar-from to-resume-sidebar-to text-resume-sidebar-text p-7 md:p-8">
      {/* Photo — priority: config > auto-detected > emoji fallback */}
      <SidebarPhoto
        photo={(personal.photo || detectedAssets.photo) ? assetUrl(personal.photo || detectedAssets.photo!) : undefined}
        name={personal.name}
        emoji={personal.photoBackEmoji}
        backImage={personal.photoBackImage ? assetUrl(personal.photoBackImage) : undefined}
      />

      {/* Contact */}
      <SidebarSection title={resolve(labels.sections.contact)}>
        <div className="space-y-3">
          {contact.map((item) => (
            <ContactItem key={`${item.type}-${item.label}`} type={item.type} label={item.label} href={item.href} />
          ))}
        </div>
      </SidebarSection>

      {/* Skills */}
      <SidebarSection title={resolve(labels.sections.skills)}>
        <div className="space-y-5">
          {skillCategories.map((category, i) => (
            <SkillCategory key={`${resolve(category.title)}-${i}`} title={resolve(category.title)}>
              {category.type === 'badges' && (
                <div className="flex flex-wrap gap-1.5">
                  {category.items.map((item, j) => {
                    const name = typeof item.name === 'string' ? item.name : resolve(item.name)
                    // Slug from the English name, so both languages link to the same book.
                    const slugSource = typeof item.name === 'string' ? item.name : (item.name.en ?? name)
                    return <SkillPill key={`${name}-${j}`} label={name} href={bookshelfLink(slugSource)} />
                  })}
                </div>
              )}
              {category.type === 'text' && (
                <p className="text-xs text-resume-sidebar-text-secondary">
                  {category.items
                    .map((item) => (typeof item.name === 'string' ? item.name : resolve(item.name)))
                    .join(', ')}
                </p>
              )}
            </SkillCategory>
          ))}
        </div>
      </SidebarSection>

      {/* Languages */}
      {languageCategory && (
        <SidebarSection title={resolve(labels.sections.languages ?? languageCategory.title).toUpperCase()}>
          <ul className="space-y-2">
            {languageCategory.items.map((item, j) => {
              const name = typeof item.name === 'string' ? item.name : resolve(item.name)
              return (
                <li key={`${name}-${j}`} className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-medium text-resume-sidebar-text">{name}</span>
                  <span className="text-xs text-resume-sidebar-text-secondary text-right">
                    {item.level ? resolve(item.level) : ''}
                  </span>
                </li>
              )
            })}
          </ul>
        </SidebarSection>
      )}

      {/* Interests */}
      {hobbies && hobbies.length > 0 && labels.sections.hobbies && (
        <SidebarSection title={resolve(labels.sections.hobbies)} className="mb-0">
          <ul className="space-y-1.5">
            {hobbies.map((hobby, i) => (
              <li key={`${resolve(hobby.title)}-${i}`} className="flex items-start gap-2 text-sm text-resume-sidebar-text-secondary">
                <span className="text-resume-accent mt-0.5" aria-hidden="true">▸</span>
                <span>
                  {resolve(hobby.title)}
                  {hobby.details?.map((detail, j) => (
                    <span key={j} className="block text-xs opacity-80">
                      {resolve(detail)}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </SidebarSection>
      )}
    </aside>
  )
}
