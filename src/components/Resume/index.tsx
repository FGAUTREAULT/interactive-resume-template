import { motion } from 'framer-motion'
import { useTranslation } from '@/lib/i18n'
import { resumeConfig } from '@/data/resume-config'
import { Sidebar } from './Sidebar'
import { MainContent } from './MainContent'
import { ThemeToggle } from './ThemeToggle'
import { LanguageToggle } from './LanguageToggle'
import { PdfDownload } from './PdfDownload'

export function Resume() {
  const { resolve } = useTranslation()

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 md:py-10">
      {/* Top bar: pdf + language + theme */}
      <div className="no-print flex items-center justify-between mb-4">
        <PdfDownload />
        <div className="flex items-center gap-2 ml-auto">
          <LanguageToggle />
          <ThemeToggle label={resolve(resumeConfig.labels.actions.switchTheme)} />
        </div>
      </div>

      {/* Resume card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="bg-resume-bg-card rounded-2xl shadow-2xl shadow-resume-primary/10 overflow-hidden ring-1 ring-resume-primary/10"
      >
        {/* Gold accent strip, as on the printed CV */}
        <div className="h-1.5 bg-gradient-to-r from-resume-accent via-resume-primary-light to-resume-accent" />
        <div className="flex flex-col-reverse md:flex-row">
          <Sidebar />
          <MainContent />
        </div>
      </motion.div>

      {/* Hint */}
      <p className="no-print text-center text-sm text-resume-text-secondary mt-6">
        {resolve(resumeConfig.labels.actions.clickHint)}
      </p>
    </div>
  )
}
