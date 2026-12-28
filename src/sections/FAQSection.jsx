import { useLayoutEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FAQItem from '../components/FAQItem.jsx'

function FAQSection({ faqs }) {
  const [activeFaqId, setActiveFaqId] = useState(null)

  useLayoutEffect(() => {
    ScrollTrigger.refresh()
  }, [activeFaqId])

  if (faqs.length === 0) return null

  function toggleFaq(id) {
    setActiveFaqId((currentId) => (currentId === id ? null : id))
  }

  return (
    <section id="faq" aria-labelledby="faq-heading" className="page-section bg-surface">
      <div className="page-container grid gap-10 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-16">
        <h2 id="faq-heading" className="section-title max-w-sm">
          Pertanyaan yang sering diajukan
        </h2>

        <ul data-reveal className="border-t border-line">
          {faqs.map(({ id, question, answer }) => (
            <li key={id} className="min-w-0 border-b border-line">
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