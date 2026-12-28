import ProcessStep from '../components/ProcessStep.jsx'

function WorkProcessSection({ processes }) {
  if (processes.length === 0) return null

  return (
    <section id="proses" aria-labelledby="process-heading" className="page-section">
      <div className="page-container">
        <h2 id="process-heading" className="section-title max-w-lg">Dari konsultasi hingga serah terima</h2>
        <p className="mt-4 max-w-lg leading-relaxed text-secondary">
          Setiap proyek mencakup pembahasan kebutuhan dan validasi hasil bersama Anda.
        </p>
        <ol data-reveal role="list" className="mt-10 grid list-none gap-x-8 border-t border-line sm:grid-cols-2 lg:mt-12">
          {processes.map(({ id, title, description }, index) => (
            <li key={id} className="min-w-0 border-b border-line">
              <ProcessStep number={index + 1} title={title} description={description} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default WorkProcessSection
