// Vercel serverless function: POST /api/contact
//
// Receives the project enquiry form, checks it, and emails it to you
// using Resend (https://resend.com). The API key is read from an
// environment variable on the server, so it is never visible in the browser.
//
// Required environment variables (see .env.example):
//   RESEND_API_KEY      Your Resend API key
//   CONTACT_TO_EMAIL    Where enquiries are sent (your Gmail)
//   CONTACT_FROM_EMAIL  The sender shown on the email

import { validateEnquiry, formatBudget, limits } from '../shared/enquiry.js'

export default async function handler(req, res) {
  // Only allow form submissions (POST requests)
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error('Contact form: missing environment variables.')
    return res.status(500).json({
      error: 'The contact form is not available right now.',
    })
  }

  const body = parseBody(req.body)
  if (!body) {
    return res.status(400).json({ error: 'Invalid request.' })
  }

  // Spam trap: real visitors never see or fill the hidden "website" field.
  // Bots often do. Pretend it worked, but don't send anything.
  if (body.website) {
    return res.status(200).json({ ok: true })
  }

  // Check the data again on the server (never trust the browser alone)
  const values = {
    name: clean(body.name, limits.name),
    email: clean(body.email, limits.email),
    projectType: clean(body.projectType, 100),
    budgetCurrency: clean(body.budgetCurrency, 10),
    budgetAmount: clean(body.budgetAmount, limits.budgetAmount),
    budgetNotSure: body.budgetNotSure === true,
    timeline: clean(body.timeline, 100),
    message: clean(body.message, limits.message, true),
  }

  const errors = validateEnquiry(values)
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'Please check the highlighted fields.', fields: errors })
  }

  const enquiry = {
    Name: values.name,
    Email: values.email,
    'Project type': values.projectType,
    Budget: formatBudget(values),
    Timeline: values.timeline || 'Not specified',
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        // Pressing "Reply" in Gmail replies straight to the client
        reply_to: values.email,
        subject: `New project enquiry: ${values.projectType} — ${values.name}`,
        html: buildHtmlEmail(enquiry, values.message),
        text: buildTextEmail(enquiry, values.message),
      }),
    })

    if (!response.ok) {
      const details = await response.text()
      console.error('Resend error:', response.status, details)
      return res.status(502).json({
        error: 'Your message could not be sent right now. Please try again in a moment.',
      })
    }

    return res.status(200).json({ ok: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return res.status(502).json({
      error: 'Your message could not be sent right now. Please try again in a moment.',
    })
  }
}

// ---------- Helpers ----------

// Vercel usually gives us the body as an object already, but handle text too.
function parseBody(body) {
  if (body && typeof body === 'object') return body
  if (typeof body === 'string') {
    try {
      return JSON.parse(body)
    } catch {
      return null
    }
  }
  return null
}

// Turns a value into trimmed text and cuts it to a maximum length.
// Line breaks are removed unless `multiline` is true.
function clean(value, maxLength, multiline = false) {
  if (typeof value !== 'string') return ''
  let text = value.trim()
  if (!multiline) text = text.replace(/[\r\n]+/g, ' ')
  return text.slice(0, maxLength + 1) // +1 so "too long" is still detected
}

// Makes user text safe to put inside HTML.
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildHtmlEmail(enquiry, message) {
  const rows = Object.entries(enquiry)
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eceef1;color:#6b717a;font-size:13px;width:130px;vertical-align:top;">${label}</td>
          <td style="padding:10px 0;border-bottom:1px solid #eceef1;color:#111418;font-size:15px;font-weight:600;">${
            label === 'Email'
              ? `<a href="mailto:${escapeHtml(value)}" style="color:#0d8a75;text-decoration:none;">${escapeHtml(value)}</a>`
              : escapeHtml(value)
          }</td>
        </tr>`,
    )
    .join('')

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f4f5f7;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;border:1px solid #e3e6ea;">
      <tr>
        <td style="padding:28px 32px 8px;">
          <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#0d8a75;font-weight:600;">New project enquiry</p>
          <h1 style="margin:0;font-size:22px;color:#111418;">${escapeHtml(buildHeadline(enquiry))}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:8px 32px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 32px 28px;">
          <p style="margin:0 0 8px;color:#6b717a;font-size:13px;">Project details</p>
          <div style="padding:16px 18px;background:#f7f8fa;border-radius:8px;color:#111418;font-size:15px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
          <p style="margin:20px 0 0;color:#6b717a;font-size:13px;">Reply to this email to respond directly to ${escapeHtml(enquiry.Name)}.</p>
        </td>
      </tr>
    </table>
    <p style="max-width:600px;margin:12px auto 0;text-align:center;color:#9ba1a9;font-size:12px;">Sent from the enquiry form on your portfolio website.</p>
  </body>
</html>`
}

// e.g. "Ada Obi wants to talk about a web application"
function buildHeadline(enquiry) {
  const type = enquiry['Project type']
  if (type === 'Not Sure Yet') return `${enquiry.Name} sent you a project enquiry`
  return `${enquiry.Name} wants to talk about a ${type.toLowerCase()}`
}

function buildTextEmail(enquiry, message) {
  const lines = Object.entries(enquiry).map(([label, value]) => `${label}: ${value}`)
  return [
    'NEW PROJECT ENQUIRY',
    '',
    ...lines,
    '',
    'Project details:',
    message,
    '',
    '— Sent from the enquiry form on your portfolio website.',
  ].join('\n')
}
