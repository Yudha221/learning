function ServiceCard({ type, title, description }) {
  return (
    <article className="h-full rounded-xl border border-line bg-canvas p-6 sm:p-8">
      <span className="mb-8 inline-flex size-10 items-center justify-center rounded-lg border border-line text-accent">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18" />
          {type === 'aplikasi-web-kustom' && <path d="M9 9v11m4-7h4m-4 3h4" />}
        </svg>
      </span>
      <h3 className="text-2xl font-medium leading-tight">{title}</h3>
      <p className="mt-3 max-w-prose leading-relaxed text-secondary">{description}</p>
    </article>
  )
}

export default ServiceCard