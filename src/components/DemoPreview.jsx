import './demo-preview.css'

const orderVolume = [
  { day: 'Sen', amount: 12 },
  { day: 'Sel', amount: 16 },
  { day: 'Rab', amount: 10 },
  { day: 'Kam', amount: 20 },
  { day: 'Jum', amount: 18 },
  { day: 'Sab', amount: 24 },
  { day: 'Min', amount: 15 },
]

function DashboardPreview() {
  return (
    <div className="demo-dashboard">
      <div className="demo-sidebar">
        <div className="demo-app-name">Operasional</div>
        <div className="demo-nav">
          <span className="demo-nav-current">Ringkasan</span>
          <span>Pesanan</span>
          <span>Produk</span>
          <span>Laporan</span>
        </div>
      </div>
      <div className="demo-workspace">
        <div className="demo-dashboard-heading">
          <strong>Ringkasan pesanan</strong>
          <span>7 hari terakhir</span>
        </div>
        <div className="demo-metrics">
          <div className="demo-metric"><span>Total pesanan</span><strong>115</strong></div>
          <div className="demo-metric"><span>Selesai</span><strong>96</strong></div>
          <div className="demo-metric"><span>Diproses</span><strong>19</strong></div>
        </div>
        <div className="demo-chart-panel">
          <div className="demo-chart-title">Pesanan per hari <span>115 pesanan</span></div>
          <div className="demo-chart">
            <div className="demo-chart-axis"><span>24</span><span>12</span><span>0</span></div>
            <div className="demo-chart-columns">
              {orderVolume.map(({ day, amount }) => (
                <div className="demo-chart-column" key={day}>
                  <div className="demo-chart-bar-field">
                    <span className={amount === 24 ? 'demo-chart-bar demo-chart-bar-peak' : 'demo-chart-bar'} style={{ height: `${amount / 24 * 100}%` }} />
                  </div>
                  <span>{day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="demo-recent-orders">
          <strong>Pesanan terbaru</strong>
          <div><span>PS-0115</span><span>Diproses</span><span>Rp240.000</span></div>
          <div><span>PS-0114</span><span>Selesai</span><span>Rp185.000</span></div>
        </div>
      </div>
    </div>
  )
}

function WebsitePreview() {
  return (
    <div className="demo-website">
      <div className="demo-website-nav">
        <strong>Profil usaha</strong>
        <span>Layanan &nbsp; Kontak</span>
      </div>
      <div className="demo-website-hero">
        <div>
          <div className="demo-website-eyebrow">Tentang usaha kami</div>
          <strong>Kenali layanan kami lebih dekat</strong>
          <p>Temukan informasi usaha dan layanan dalam satu halaman.</p>
        </div>
      </div>
      <div className="demo-website-bottom">
        <span>Layanan kami</span><span>Tentang kami</span><span>Kontak</span>
      </div>
    </div>
  )
}

function CatalogPreview() {
  return (
    <div className="demo-catalog">
      <div className="demo-catalog-heading">
        <strong>Katalog produk</strong><span>Peralatan kantor</span>
      </div>
      <div className="demo-catalog-filters"><span>Semua produk</span><span>Alat tulis</span><span>Arsip</span></div>
      <div className="demo-product-list">
        <div><span className="demo-product-swatch demo-product-notebook" /><span><strong>Buku catatan A5</strong><small>Alat tulis</small></span><strong>Rp28.000</strong></div>
        <div><span className="demo-product-swatch demo-product-folder" /><span><strong>Map arsip</strong><small>Arsip</small></span><strong>Rp18.500</strong></div>
        <div><span className="demo-product-swatch demo-product-paper" /><span><strong>Kertas A4</strong><small>Alat tulis</small></span><strong>Rp52.000</strong></div>
      </div>
    </div>
  )
}

const previews = {
  dashboard: { title: 'Dashboard operasional', content: DashboardPreview },
  website: { title: 'Website profil usaha', content: WebsitePreview },
  catalog: { title: 'Katalog produk', content: CatalogPreview },
}

function DemoPreview({ type }) {
  const preview = previews[type]
  if (!preview) return null

  const Content = preview.content

  return (
    <div className="demo-preview" role="img" aria-label={`Ilustrasi antarmuka ${preview.title} dengan data contoh`}>
      <div className="demo-browser" aria-hidden="true">
        <div className="demo-browser-controls"><span /><span /><span /></div>
        <span>{preview.title}</span>
        <span className="demo-browser-label">Demo</span>
      </div>
      <div aria-hidden="true"><Content /></div>
    </div>
  )
}

export default DemoPreview