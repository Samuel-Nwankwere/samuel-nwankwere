import { useRef, useState } from 'react'
import {
  currencies,
  emptyEnquiry,
  limits,
  projectTypes,
  timelines,
  validateEnquiry,
} from '../../shared/enquiry.js'
import { site } from '../data/site.js'
import { ArrowRightIcon, CheckIcon } from './Icons.jsx'

// Project enquiry form.
// Sends the form to /api/contact (api/contact.js), which emails it to you.
//
// The form has 4 states:
//   'idle'       → filling in the form
//   'submitting' → waiting for the server (button disabled)
//   'success'    → the server confirmed the email was sent
//   'error'      → something went wrong (message shown, form kept)
export default function ContactForm() {
  const [values, setValues] = useState(emptyEnquiry)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [serverError, setServerError] = useState('')
  const [sentTo, setSentTo] = useState({ name: '', email: '' })
  const formRef = useRef(null)
  const honeypotRef = useRef(null)

  const isSubmitting = status === 'submitting'

  // Updates one field. Clears that field's error once it becomes valid.
  function handleChange(event) {
    const { name, value, type, checked } = event.target
    const nextValues = { ...values, [name]: type === 'checkbox' ? checked : value }
    setValues(nextValues)

    if (errors[name] || (name.startsWith('budget') && errors.budget)) {
      const nextErrors = validateEnquiry(nextValues)
      setErrors((current) => {
        const key = name.startsWith('budget') ? 'budget' : name
        const updated = { ...current }
        if (nextErrors[key]) updated[key] = nextErrors[key]
        else delete updated[key]
        return updated
      })
    }
  }

  // Checks a field when the visitor leaves it.
  function handleBlur(event) {
    const { name } = event.target
    const key = name.startsWith('budget') ? 'budget' : name
    const fieldError = validateEnquiry(values)[key]
    // Only show an error on blur if the visitor has typed something,
    // so empty fields don't turn red just from tabbing through.
    if (fieldError && String(values[name] ?? '').trim() !== '') {
      setErrors((current) => ({ ...current, [key]: fieldError }))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return // stops double submissions

    const formErrors = validateEnquiry(values)
    setErrors(formErrors)
    if (Object.keys(formErrors).length > 0) {
      // Move focus to the first field with a problem
      const firstField = Object.keys(formErrors)[0]
      const selector = firstField === 'budget' ? '[name="budgetAmount"]' : `[name="${firstField}"]`
      formRef.current?.querySelector(selector)?.focus()
      return
    }

    setStatus('submitting')
    setServerError('')

    // Give up after 20 seconds so the button never spins forever
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 20000)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: honeypotRef.current?.value ?? '' }),
        signal: controller.signal,
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok || !data.ok) {
        if (data.fields) setErrors(data.fields)
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }

      setSentTo({ name: values.name.trim().split(' ')[0], email: values.email.trim() })
      setValues(emptyEnquiry)
      setErrors({})
      setStatus('success')
    } catch (error) {
      let message = error.message
      if (error.name === 'AbortError') {
        message = 'The request took too long. Please check your connection and try again.'
      } else if (error instanceof TypeError) {
        // fetch() throws a TypeError when it can't reach the server at all
        message = "I couldn't connect to the server. Please check your internet connection and try again."
      }
      setServerError(message)
      setStatus('error')
    } finally {
      clearTimeout(timeout)
    }
  }

  // ---------- Success message ----------
  if (status === 'success') {
    return (
      <div className="enquiry enquiry--success" role="status" aria-live="polite">
        <span className="enquiry__success-icon">
          <CheckIcon size={24} />
        </span>
        <h3 className="enquiry__success-title">Thank you, {sentTo.name}! Your enquiry has been sent.</h3>
        <p className="enquiry__success-text">
          I've received your message and will get back to you at <strong>{sentTo.email}</strong>.
        </p>
        <button type="button" className="btn btn-secondary" onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </div>
    )
  }

  // Small helper so each field's error is linked to it for screen readers
  const errorProps = (key) => ({
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
  })

  const fieldError = (name) =>
    errors[name] ? (
      <p className="field__error" id={`${name}-error`}>
        {errors[name]}
      </p>
    ) : null

  // ---------- Form ----------
  return (
    <form ref={formRef} className="enquiry" onSubmit={handleSubmit} noValidate>
      <div className="enquiry__grid">
        <div className={`field ${errors.name ? 'field--invalid' : ''}`}>
          <label htmlFor="name">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            maxLength={limits.name}
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            {...errorProps('name')}
          />
          {fieldError('name')}
        </div>

        <div className={`field ${errors.email ? 'field--invalid' : ''}`}>
          <label htmlFor="email">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            maxLength={limits.email}
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            {...errorProps('email')}
          />
          {fieldError('email')}
        </div>

        <div className={`field ${errors.projectType ? 'field--invalid' : ''}`}>
          <label htmlFor="projectType">
            Project type <span aria-hidden="true">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={handleChange}
            required
            {...errorProps('projectType')}
          >
            <option value="" disabled>
              Choose a project type
            </option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {fieldError('projectType')}
        </div>

        <div className={`field ${errors.timeline ? 'field--invalid' : ''}`}>
          <label htmlFor="timeline">Project timeline</label>
          <select
            id="timeline"
            name="timeline"
            value={values.timeline}
            onChange={handleChange}
            {...errorProps('timeline')}
          >
            <option value="">Choose a timeline</option>
            {timelines.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
          {fieldError('timeline')}
        </div>

        <fieldset className={`field field--full ${errors.budget ? 'field--invalid' : ''}`}>
          <legend>Estimated budget</legend>
          <div className="budget">
            <select
              name="budgetCurrency"
              aria-label="Budget currency"
              value={values.budgetCurrency}
              onChange={handleChange}
              disabled={values.budgetNotSure}
            >
              {currencies.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.label}
                </option>
              ))}
            </select>
            <input
              name="budgetAmount"
              type="text"
              inputMode="decimal"
              aria-label="Budget amount"
              placeholder="e.g. 500,000 or a range"
              maxLength={limits.budgetAmount}
              value={values.budgetAmount}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={values.budgetNotSure}
              {...errorProps('budget')}
            />
            <label className="checkbox">
              <input
                type="checkbox"
                name="budgetNotSure"
                checked={values.budgetNotSure}
                onChange={handleChange}
              />
              <span>Not sure yet</span>
            </label>
          </div>
          {fieldError('budget')}
        </fieldset>

        <div className={`field field--full ${errors.message ? 'field--invalid' : ''}`}>
          <label htmlFor="message">
            Tell me about your project <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            placeholder="What are you looking to build or improve? Share your idea, any requirements, or the problem you'd like to solve."
            maxLength={limits.message}
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            {...errorProps('message')}
          />
          {fieldError('message')}
        </div>

        {/* Spam trap: hidden from people, but bots fill it in. Leave it empty. */}
        <div className="enquiry__trap" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" ref={honeypotRef} />
        </div>
      </div>

      {status === 'error' && serverError && (
        <div className="enquiry__alert" role="alert">
          <strong>Your message wasn't sent.</strong> {serverError} You can also email me directly
          at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </div>
      )}

      <div className="enquiry__footer">
        <p className="enquiry__note">
          <span aria-hidden="true">*</span> Required fields
        </p>
        <button type="submit" className="btn btn-primary enquiry__submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="spinner" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send enquiry <ArrowRightIcon />
            </>
          )}
        </button>
      </div>
      <p className="visually-hidden" aria-live="polite">
        {isSubmitting ? 'Sending your enquiry…' : ''}
      </p>
    </form>
  )
}
