'use client'

import { type FormEvent, useRef, useState } from 'react'

/** Design preview only: validates the address but sends nothing. */
export function NewsletterForm() {
  const [message, setMessage] = useState<{ kind: 'error' | 'note'; text: string } | null>(null)
  const input = useRef<HTMLInputElement>(null)

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!input.current?.value || !input.current.validity.valid) {
      setMessage({ kind: 'error', text: 'Enter an email address like name@example.com.' })
      input.current?.focus()
      return
    }
    setMessage({ kind: 'note', text: 'This is a design preview, so your address was not sent or saved.' })
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="newsletter-email" className="font-semibold">
        Email address
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          ref={input}
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          aria-invalid={message?.kind === 'error'}
          aria-describedby="newsletter-message"
          className="min-h-12 w-full min-w-0 rounded-[2px] border border-quiet bg-leaf px-4 text-base text-ink"
        />
        <button
          type="submit"
          className="min-h-12 shrink-0 rounded-[2px] bg-forest px-6 text-[0.9375rem] font-semibold text-on-forest transition-colors duration-150 hover:bg-ink hover:text-paper"
        >
          Subscribe
        </button>
      </div>
      <p id="newsletter-message" aria-live="polite" className="mt-3 min-h-6 text-sm text-quiet">
        {message?.text}
      </p>
    </form>
  )
}
