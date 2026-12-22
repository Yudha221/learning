function BenefitCard({ title, description }) {
  return (
    <article className="h-full rounded-2xl border border-highlight/35 bg-canvas p-7 text-ink shadow-lg shadow-canvas/40 sm:p-8">
      <h3 className="text-2xl font-semibold leading-snug tracking-[-0.03em] wrap-anywhere">{title}</h3>
      <p className="mt-4 leading-relaxed text-muted wrap-anywhere">{description}</p>
    </article>
  )
}

export default BenefitCard
