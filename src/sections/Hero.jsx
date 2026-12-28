import DemoPreview from '../components/DemoPreview.jsx'

function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <div className="page-container grid items-center gap-10 py-16 sm:py-20 lg:min-h-[calc(100svh-80px)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 lg:py-24">
        <div>
          <h1 id="hero-heading" className="max-w-[15ch] text-balance text-[clamp(2.4rem,4.4vw,4rem)] font-medium leading-[1.08] tracking-[-0.035em]">
            Website dan aplikasi web untuk bisnis Anda
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-secondary">
            Kami membantu UMKM dan perusahaan memperkenalkan layanan, menampilkan katalog produk, dan mengelola pesanan sesuai alur kerja mereka.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#layanan" className="primary-button">
              Lihat layanan
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px]" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h16m-6-6 6 6-6 6" />
              </svg>
            </a>
            <a href="#portofolio" className="text-link">Lihat portofolio</a>
          </div>
        </div>

        <figure className="min-w-0">
          <div className="rounded-2xl border border-line bg-surface p-3 sm:p-6">
            <DemoPreview type="dashboard" />
          </div>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-muted">
            <span>Demo aplikasi web</span>
            <span>Data ilustrasi</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export default Hero
