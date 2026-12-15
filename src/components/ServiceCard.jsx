function ServiceCard({ title, description }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md sm:p-8">
      <span aria-hidden="true" className="mb-8 h-1 w-12 rounded-full bg-cyan-600" />
      <h3 className="text-2xl font-semibold tracking-tight text-slate-950">{title}</h3>
      <p className="mt-4 max-w-prose leading-relaxed text-slate-700">{description}</p>
    </article>
  )
}

export default ServiceCard
