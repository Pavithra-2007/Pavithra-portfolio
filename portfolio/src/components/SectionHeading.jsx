export default function SectionHeading({ eyebrow, title, align = 'left' }) {
  return (
    <div className={`section-heading ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {eyebrow && (
        <p className="eyebrow">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-[clamp(28px,4vw,44px)] font-semibold tracking-tight text-ink">
        {title}
      </h2>
    </div>
  )
}
