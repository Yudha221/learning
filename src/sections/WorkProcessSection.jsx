import ProcessStep from '../components/ProcessStep.jsx'

function WorkProcessSection({ processes }) {
  if (processes.length === 0) return null

  return (
    <section id="proses" aria-labelledby="process-heading" className="glass-ambient glass-ambient--portfolio py-20 text-ink sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 id="process-heading" className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
          Proses Kerja Kami
        </h2>

        <ol role="list" className="mt-12 max-w-3xl list-none sm:mt-14">
          {processes.map(({ id, title, description }, index) => (
            <li key={id} className="group min-w-0">
              <ProcessStep number={index + 1} title={title} description={description} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default WorkProcessSection
