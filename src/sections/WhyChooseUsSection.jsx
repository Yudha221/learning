import BenefitCard from '../components/BenefitCard.jsx'

function WhyChooseUsSection({ benefits }) {
  if (benefits.length === 0) return null

  return (
    <section id="keunggulan" aria-labelledby="benefits-heading" className="page-section bg-surface">
      <div className="page-container grid gap-10 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-16">
        <h2 id="benefits-heading" className="section-title max-w-sm">
          Apa yang kami utamakan
        </h2>
        <ul data-reveal className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {benefits.map(({ id, title, description }) => (
            <li key={id} className="min-w-0">
              <BenefitCard title={title} description={description} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default WhyChooseUsSection