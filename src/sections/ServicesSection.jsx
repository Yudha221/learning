import ServiceCard from '../components/ServiceCard.jsx'
import { serviceList } from '../data/service-list.js'

function ServicesSection() {
  return (
    <section id="layanan" aria-labelledby="services-heading" className="bg-slate-50 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-800">Layanan Kami</p>
          <h2 id="services-heading" className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Solusi web untuk kebutuhan bisnis Anda
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-700">
            Kodela Studio membantu membangun website dan aplikasi web yang sesuai dengan kebutuhan bisnis.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {serviceList.map(({ id, title, description }) => (
            <li key={id}>
              <ServiceCard title={title} description={description} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ServicesSection
