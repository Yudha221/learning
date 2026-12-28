function BenefitCard({ title, description }) {
  return (
    <article className="h-full border-t border-line pt-5">
      <h3 className="text-xl font-medium leading-snug wrap-anywhere">{title}</h3>
      <p className="mt-3 leading-relaxed text-secondary wrap-anywhere">{description}</p>
    </article>
  )
}

export default BenefitCard