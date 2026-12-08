interface SkillCategoryProps {
  title: string
  children: React.ReactNode
}

export function SkillCategory({ title, children }: SkillCategoryProps) {
  return (
    <div>
      <p className="text-xs font-semibold text-resume-sidebar-text mb-2">
        <span className="text-resume-accent mr-1">//</span>
        {title}
      </p>
      {children}
    </div>
  )
}
