import { useState } from 'react'

function getProjectHref(url) {
  if (typeof url !== 'string') return null

  try {
    const parsedUrl = new URL(url)
    return ['http:', 'https:'].includes(parsedUrl.protocol) ? parsedUrl.href : null
  } catch {
    return null
  }
}

function PortfolioCard({ title, description, imageSrc, imageAlt = '', projectUrl }) {
  const [failedImageSrc, setFailedImageSrc] = useState(null)
  const showImage = imageSrc && failedImageSrc !== imageSrc
  const projectHref = getProjectHref(projectUrl)

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex aspect-[16/10] items-center justify-center bg-slate-100">
        {showImage ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            onError={() => setFailedImageSrc(imageSrc)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="px-6 text-center text-sm font-medium text-slate-600">Pratinjau tidak tersedia</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <h3 className="text-2xl font-semibold tracking-tight text-slate-950">{title}</h3>
        <p className="mt-4 flex-1 leading-relaxed text-slate-700">{description}</p>
        {projectHref && (
          <a
            href={projectHref}
            className="mt-7 w-fit rounded-sm font-semibold text-cyan-800 underline decoration-cyan-600/50 underline-offset-4 hover:text-cyan-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700"
          >
            Lihat proyek {title}
          </a>
        )}
      </div>
    </article>
  )
}

export default PortfolioCard
