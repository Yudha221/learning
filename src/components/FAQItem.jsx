import { useId } from 'react'

function FAQItem({ question, answer, isOpen, onToggle }) {
  const panelId = useId()

  return (
    <div className={`glass-panel min-w-0 ${isOpen ? 'glass-panel--alternate border-highlight/50' : ''}`}>
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left text-lg font-semibold leading-snug text-ink hover:text-highlight focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-highlight sm:px-7 sm:text-xl"
        >
          <span className="min-w-0 wrap-anywhere">{question}</span>
          <span aria-hidden="true" className="relative flex size-8 shrink-0 items-center justify-center border border-highlight/30 text-highlight">
            <span className="absolute h-0.5 w-3.5 bg-current" />
            {!isOpen && <span className="absolute h-3.5 w-0.5 bg-current" />}
          </span>
        </button>
      </h3>
      <div id={panelId} hidden={!isOpen} className="px-5 pb-6 sm:px-7">
        <p className="max-w-3xl leading-relaxed wrap-anywhere text-muted">{answer}</p>
      </div>
    </div>
  )
}

export default FAQItem
