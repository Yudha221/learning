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
    <article className="glass-panel flex h-full flex-col rounded-2xl p-7">
      {showImage ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          onError={() => setFailedImageSrc(imageSrc)}
          className="mb-6 aspect-[16/10] w-full object-cover"
        />
      ) : (
        <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          <span aria-hidden="true" className="size-2 rotate-45 bg-highlight" />
          Pratinjau tidak tersedia
        </p>
      )}

      <div className="flex flex-1 flex-col">
        <h3 className="max-w-sm text-2xl font-semibold leading-snug tracking-[-0.03em] text-ink">{title}</h3>
        <p className="mt-4 flex-1 leading-relaxed text-muted">{description}</p>
        {projectHref && (
          <a
            href={projectHref}
            className="mt-7 w-fit border-b border-accent pb-1 font-semibold text-ink transition-colors hover:border-highlight hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
          >
            Lihat proyek {title}
          </a>
        )}
      </div>
    </article>
  )
}

export default PortfolioCard
