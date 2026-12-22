function ProcessStep({ number, title, description }) {
  return (
    <article className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4 sm:gap-6">
      <div aria-hidden="true" className="flex flex-col items-center">
        <span className="text-xl font-medium leading-snug tabular-nums text-highlight">{number}</span>
        <span className="my-2 w-px flex-1 bg-highlight/25 group-last:hidden" />
      </div>
      <div className="pb-8 group-last:pb-0">
        <h3 className="text-xl font-semibold leading-snug tracking-[-0.03em] wrap-anywhere text-ink sm:text-2xl">
          {title}
        </h3>
        <p className="mt-2 leading-relaxed wrap-anywhere text-muted">{description}</p>
      </div>
    </article>
  )
}

export default ProcessStep
