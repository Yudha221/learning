function Hero() {
  return (
<<<<<<< Updated upstream
    <section aria-labelledby="hero-heading" className="glass-ambient glass-ambient--hero text-ink">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.8fr)] lg:items-center lg:gap-16">
          <h1
            id="hero-heading"
            className="max-w-[16ch] text-balance text-[clamp(2.75rem,5.2vw,5rem)] font-semibold leading-[1.08] tracking-[-0.04em]"
          >
            Website Profesional untuk Bisnis yang Terus <span className="text-highlight">Berkembang</span>
          </h1>

          <div className="glass-panel rounded-3xl p-7 sm:p-8">
            <p className="max-w-md text-lg leading-relaxed text-muted">
              Kodela Studio membantu UMKM dan perusahaan membangun website serta aplikasi web yang modern, mudah digunakan, dan sesuai kebutuhan bisnis.
            </p>
            <a
              href="#layanan"
              className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-lg bg-accent px-4 py-2 font-semibold text-canvas transition-colors hover:bg-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
            >
=======
    <section aria-labelledby="hero-heading">
      <div className="page-container grid items-center gap-10 py-16 sm:py-20 lg:min-h-[calc(100svh-80px)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 lg:py-24">
        <div>
          <h1 data-hero-reveal id="hero-heading" className="max-w-[15ch] text-balance text-[clamp(2.4rem,4.4vw,4rem)] font-medium leading-[1.08] tracking-[-0.035em]">
            Website dan aplikasi web untuk bisnis Anda
          </h1>
          <p data-hero-reveal className="mt-6 max-w-lg text-lg leading-relaxed text-secondary">
            Kami membantu UMKM dan perusahaan memperkenalkan layanan, menampilkan katalog produk, dan mengelola pesanan sesuai alur kerja mereka.
          </p>
          <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#layanan" className="primary-button">
>>>>>>> Stashed changes
              Lihat layanan
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h15m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
<<<<<<< Updated upstream
=======

        <figure data-hero-reveal className="min-w-0">
          <div className="rounded-2xl border border-line bg-surface p-3 sm:p-6">
            <DemoPreview type="dashboard" />
          </div>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-muted">
            <span>Demo aplikasi web</span>
            <span>Data ilustrasi</span>
          </figcaption>
        </figure>
>>>>>>> Stashed changes
      </div>
    </section>
  )
}

export default Hero
