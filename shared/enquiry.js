// Shared rules for the project enquiry form.
// Used by BOTH the form in the browser (src/components/ContactForm.jsx)
// and the server function that sends the email (api/contact.js),
// so the two always agree on what is valid.

export const projectTypes = ['Website', 'Web Application', 'WordPress Website', 'Not Sure Yet']

export const timelines = [
  'As soon as possible',
  'Within 2–4 weeks',
  'Within 1–2 months',
  'Flexible',
  'Not sure yet',
]

export const currencies = [
  { code: 'NGN', label: 'NGN (₦)' },
  { code: 'USD', label: 'USD ($)' },
  { code: 'GBP', label: 'GBP (£)' },
  { code: 'EUR', label: 'EUR (€)' },
  { code: 'Other', label: 'Other' },
]

// Maximum lengths, to keep submissions reasonable
export const limits = {
  name: 100,
  email: 200,
  budgetAmount: 50,
  message: 5000,
}

export const MIN_MESSAGE_LENGTH = 20

// A simple, practical email check: something@something.something
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// The empty form, used to start and to reset.
export const emptyEnquiry = {
  name: '',
  email: '',
  projectType: '',
  budgetCurrency: 'NGN',
  budgetAmount: '',
  budgetNotSure: false,
  timeline: '',
  message: '',
}

// Checks the form values.
// Returns an object of error messages, e.g. { email: 'Please enter a valid email address.' }
// An empty object means everything is valid.
export function validateEnquiry(values) {
  const errors = {}
  const name = String(values.name ?? '').trim()
  const email = String(values.email ?? '').trim()
  const message = String(values.message ?? '').trim()
  const budgetAmount = String(values.budgetAmount ?? '').trim()

  if (!name) errors.name = 'Please enter your full name.'
  else if (name.length > limits.name) errors.name = `Please keep your name under ${limits.name} characters.`

  if (!email) errors.email = 'Please enter your email address.'
  else if (email.length > limits.email || !EMAIL_PATTERN.test(email))
    errors.email = 'Please enter a valid email address, e.g. name@example.com.'

  if (!projectTypes.includes(values.projectType)) errors.projectType = 'Please choose a project type.'

  if (values.timeline && !timelines.includes(values.timeline))
    errors.timeline = 'Please choose a timeline from the list.'

  if (!values.budgetNotSure) {
    if (!currencies.some((c) => c.code === values.budgetCurrency))
      errors.budget = 'Please choose a currency.'
    else if (budgetAmount.length > limits.budgetAmount)
      errors.budget = 'Please shorten your budget description.'
  }

  if (!message) errors.message = 'Please tell me a little about your project.'
  else if (message.length < MIN_MESSAGE_LENGTH)
    errors.message = `Please add a bit more detail (at least ${MIN_MESSAGE_LENGTH} characters).`
  else if (message.length > limits.message)
    errors.message = `Please keep your message under ${limits.message} characters.`

  return errors
}

// Turns the budget fields into one readable line, e.g. "NGN 500,000" or "Not sure yet".
export function formatBudget(values) {
  const amount = String(values.budgetAmount ?? '').trim()
  if (values.budgetNotSure || !amount) return 'Not sure yet'
  return `${values.budgetCurrency} ${amount}`
}
