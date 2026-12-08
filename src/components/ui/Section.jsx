const TONES = {
  pitch: 'bg-pitch',
  carbon: 'bg-carbon',
  volt: 'bg-volt text-pitch',
}

export default function Section({
  id,
  tone = 'pitch',
  className = '',
  innerClassName = '',
  children,
  ...rest
}) {
  return (
    <section
      id={id}
      className={`${TONES[tone]} px-6 py-20 sm:px-8 md:py-28 ${className}`}
      {...rest}
    >
      <div className={`mx-auto max-w-7xl ${innerClassName}`}>{children}</div>
    </section>
  )
}
