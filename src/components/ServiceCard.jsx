function ServiceCard({ title, description, alternate = false }) {
  return (
    <article className={`glass-panel h-full rounded-xl p-7 text-ink sm:p-8 ${alternate ? 'glass-panel--coral' : 'glass-panel--lime'}`}>
      <h3 className="text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
      <p className="mt-4 max-w-prose leading-relaxed text-muted">{description}</p>
    </article>
  )
}

export default ServiceCard
