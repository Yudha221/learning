import { useId } from 'react'

function FAQItem({ question, answer, isOpen, onToggle }) {
  const panelId = useId()

  return (
    <div className="min-w-0">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-lg font-medium leading-snug transition-colors duration-150 hover:text-accent"
        >
          <span className="min-w-0 wrap-anywhere">{question}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-[18px] shrink-0 text-muted" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M5 12h14" />
            {!isOpen && <path d="M12 5v14" />}
          </svg>
        </button>
      </h3>
      <div id={panelId} hidden={!isOpen} className="pb-6 pr-8">
        <p className="leading-relaxed wrap-anywhere text-secondary">{answer}</p>
      </div>
    </div>
  )
}

export default FAQItem