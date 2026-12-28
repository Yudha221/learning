import PortfolioCard from '../components/PortfolioCard.jsx'
import { projectList } from '../data/project-list.js'

function PortfolioSection() {
  return (
    <section id="portofolio" aria-labelledby="portfolio-heading" className="page-section">
      <div className="page-container">
        <h2 id="portfolio-heading" className="section-title">Portofolio</h2>
        {projectList.length > 0 ? (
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
 ui-revision
 Stashed changes
 main
        ) : (
          <p className="mt-8 border-t border-line py-6 leading-relaxed text-secondary">
            Belum ada proyek yang ditampilkan saat ini.
          </p>
        )}
      </div>
    </section>
  )
}

export default PortfolioSection
