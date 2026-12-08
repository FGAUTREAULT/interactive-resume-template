import { assetUrl } from '@/lib/utils'

interface EducationItemProps {
  school: string
  degree: string
  specialty?: string
  period?: string
  logo?: string
}

export function EducationItem({ school, degree, specialty, period, logo }: EducationItemProps) {
  return (
    <div className="flex items-start gap-3 pl-3 border-l-2 border-resume-accent/60">
      {logo && (
        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
          <img src={assetUrl(logo)} alt={`${school} logo`} className="object-contain w-full h-full" loading="lazy" />
        </div>
      )}
      <div>
        <p className="text-sm font-semibold text-resume-text">{degree}</p>
        <p className="text-sm text-resume-text-secondary">{school}</p>
        {specialty && <p className="text-xs text-resume-primary mt-0.5">{specialty}</p>}
        {period && (
          <p className="text-xs font-medium text-resume-accent mt-1 tracking-wide">{period}</p>
        )}
      </div>
    </div>
  )
}
