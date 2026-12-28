function ProcessStep({ number, title, description }) {
  return (
    <article className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-4 py-5">
      <span aria-hidden="true" className="pt-1 font-mono text-sm tabular-nums text-muted">
        {String(number).padStart(2, '0')}
      </span>
      <div>
        <h3 className="text-xl font-medium leading-snug wrap-anywhere">{title}</h3>
        <p className="mt-2 leading-relaxed wrap-anywhere text-secondary">{description}</p>
      </div>
    </article>
  )
}

export default ProcessStep