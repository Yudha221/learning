import PortfolioCard from '../components/PortfolioCard.jsx'
import { projectList } from '../data/project-list.js'

function PortfolioSection() {
  return (
    <section id="portofolio" aria-labelledby="portfolio-heading" className="glass-ambient glass-ambient--portfolio py-20 sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 id="portfolio-heading" className="text-4xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
          Portofolio
        </h2>

        {projectList.length > 0 ? (
<<<<<<< Updated upstream
          <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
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
=======
          <>
            <p className="mt-4 max-w-2xl leading-relaxed text-secondary">
              Tiga contoh antarmuka dengan data ilustrasi
            </p>
            <ul data-reveal className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-12">
              {projectList.map(({ id, title, description, imageSrc, imageAlt, projectUrl, preview }) => (
                <li key={id} className="min-w-0 md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-0 md:first:col-span-2">
                  <PortfolioCard
                    title={title}
                    description={description}
                    imageSrc={imageSrc}
                    imageAlt={imageAlt}
                    projectUrl={projectUrl}
                    preview={preview}
                  />
                </li>
              ))}
            </ul>
          </>
>>>>>>> Stashed changes
        ) : (
          <p className="glass-panel mt-12 rounded-2xl px-7 py-10 leading-relaxed text-muted">
            Belum ada proyek yang ditampilkan saat ini.
          </p>
        )}
      </div>
    </section>
  )
}

export default PortfolioSection
