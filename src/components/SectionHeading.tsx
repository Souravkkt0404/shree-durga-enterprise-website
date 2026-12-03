import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'center' | 'left'
  as?: 'h2' | 'h3'
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  as: Heading = 'h2',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div className={`${centered ? 'mx-auto max-w-[820px] text-center' : 'text-left'} ${className}`}>
      <p className="m-0 text-[13px] font-bold uppercase tracking-[3px] text-blue max-[700px]:text-[11px] max-[700px]:tracking-[2.4px]">
        {eyebrow}
      </p>
      <Heading className="mt-3 font-manrope text-[clamp(32px,4.2vw,50px)] font-extrabold leading-[1.15] tracking-[-1.5px] text-ink max-[700px]:text-[30px] max-[700px]:tracking-[-1px]">
        {title}
      </Heading>
      {subtitle && (
        <p
          className={`mt-[14px] mb-0 text-[17px] leading-[1.65] text-muted max-[700px]:text-sm ${centered ? 'mx-auto max-w-[680px]' : 'max-w-[470px]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
