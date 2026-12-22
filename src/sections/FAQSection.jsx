import { useState } from 'react'
import FAQItem from '../components/FAQItem.jsx'

function FAQSection({ faqs }) {
  const [activeFaqId, setActiveFaqId] = useState(null)

  if (faqs.length === 0) return null

  function toggleFaq(id) {
    setActiveFaqId((currentId) => (currentId === id ? null : id))
  }

  return (
    <section id="faq" aria-labelledby="faq-heading" className="glass-ambient glass-ambient--services py-20 text-ink sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <h2 id="faq-heading" className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
          Pertanyaan yang Sering Diajukan
        </h2>

        <ul className="mt-12 grid max-w-3xl gap-4 sm:mt-14">
          {faqs.map(({ id, question, answer }) => (
            <li key={id} className="min-w-0">
              <FAQItem
                question={question}
                answer={answer}
                isOpen={activeFaqId === id}
                onToggle={() => toggleFaq(id)}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default FAQSection
