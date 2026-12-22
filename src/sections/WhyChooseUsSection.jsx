import BenefitCard from '../components/BenefitCard.jsx'

function WhyChooseUsSection({ benefits }) {
  if (benefits.length === 0) return null

  return (
    <section id="keunggulan" aria-labelledby="benefits-heading" className="glass-ambient glass-ambient--services py-20 text-ink sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 id="benefits-heading" className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
          Mengapa Memilih Kodela Studio?
        </h2>

        <ul className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-2 xl:grid-cols-4">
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
