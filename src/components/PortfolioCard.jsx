import { useState } from 'react'
import DemoPreview from './DemoPreview.jsx'
import './portfolio-card.css'

function getProjectHref(url) {
  if (typeof url !== 'string') return null

  try {
    const parsedUrl = new URL(url)
    return ['http:', 'https:'].includes(parsedUrl.protocol) ? parsedUrl.href : null
  } catch {
    return null
  }
}

function PortfolioCard({ title, description, imageSrc, imageAlt = '', projectUrl, preview }) {
  const [failedImageSrc, setFailedImageSrc] = useState(null)
  const showImage = imageSrc && failedImageSrc !== imageSrc
  const projectHref = getProjectHref(projectUrl)

  return (
    <article className="flex h-full flex-col md:row-span-2 md:grid md:grid-rows-subgrid">
      <div className="portfolio-preview grid min-h-72 overflow-hidden rounded-2xl bg-surface md:min-h-80">
        {showImage ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            onError={() => setFailedImageSrc(imageSrc)}
            className="h-full w-full object-cover"
          />
        ) : preview ? (
          <DemoPreview type={preview} />
        ) : (
          <p className="self-center text-center text-sm text-muted">Pratinjau tidak tersedia</p>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-xl font-medium leading-snug text-ink">{title}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-secondary">{description}</p>
        {projectHref && (
          <a href={projectHref} className="text-link mt-4">
            Lihat proyek {title}
          </a>
        )}
      </div>
    </article>
  )
}

export default PortfolioCard
