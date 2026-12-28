import ServiceCard from '../components/ServiceCard.jsx'
import { serviceList } from '../data/service-list.js'

function ServicesSection() {
  return (
    <section id="layanan" aria-labelledby="services-heading" className="page-section bg-surface">
      <div className="page-container">
        <h2 id="services-heading" className="section-title max-w-xl">
          Dua cara kami membantu bisnis Anda
        </h2>
        <p className="mt-4 max-w-lg leading-relaxed text-secondary">
          Perkenalkan usaha Anda lewat website atau kelola pekerjaan sehari-hari dengan aplikasi web.
        </p>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 sm:mt-14">
          {serviceList.map(({ id, title, description }, index) => (

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12">
          {serviceList.map(({ id, title, description }) => (
 main
            <li key={id}>
              <ServiceCard type={id} title={title} description={description} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ServicesSection
