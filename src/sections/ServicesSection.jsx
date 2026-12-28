import ServiceCard from '../components/ServiceCard.jsx'
import { serviceList } from '../data/service-list.js'

function ServicesSection() {
  return (
    <section id="layanan" aria-labelledby="services-heading" className="glass-ambient glass-ambient--services py-20 text-ink sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
          <h2 id="services-heading" className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
            Solusi web untuk kebutuhan bisnis Anda
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-muted">
            Kodela Studio membantu membangun website dan aplikasi web yang sesuai dengan kebutuhan bisnis.
          </p>
        </div>

<<<<<<< Updated upstream
        <ul className="mt-12 grid gap-5 md:grid-cols-2 sm:mt-14">
          {serviceList.map(({ id, title, description }, index) => (
=======
        <ul data-reveal className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12">
          {serviceList.map(({ id, title, description }) => (
>>>>>>> Stashed changes
            <li key={id}>
              <ServiceCard title={title} description={description} alternate={index % 2 === 1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ServicesSection
