import PortfolioCard from '../components/PortfolioCard.jsx'
import { projectList } from '../data/project-list.js'

function PortfolioSection() {
  return (
    <section id="portofolio" aria-labelledby="portfolio-heading" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 id="portfolio-heading" className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Portofolio
        </h2>

        {projectList.length > 0 ? (
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {projectList.map(({ id, title, description, imageSrc, imageAlt, projectUrl }) => (
              <li key={id}>
                <PortfolioCard
                  title={title}
                  description={description}
                  imageSrc={imageSrc}
                  imageAlt={imageAlt}
                  projectUrl={projectUrl}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center leading-relaxed text-slate-700">
            Belum ada proyek yang ditampilkan saat ini.
          </p>
        )}
      </div>
    </section>
  )
}

export default PortfolioSection
