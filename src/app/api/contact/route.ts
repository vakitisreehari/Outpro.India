import { NextResponse } from 'next/server'

type ContactPayload = {
  name: string
  email: string
  phone?: string
  company?: string
  eventType: string
  message: string
}

async function saveToFile(payload: ContactPayload) {
  const fs = await import('fs/promises')
  const path = await import('path')
  const dataDir = path.join(process.cwd(), 'data')
  const filePath = path.join(dataDir, 'contacts.json')

  try {
    await fs.mkdir(dataDir, { recursive: true })
    let existing = []
    try {
      const raw = await fs.readFile(filePath, 'utf8')
      existing = JSON.parse(raw)
    } catch (err) {
      existing = []
    }
    existing.push({ ...payload, receivedAt: new Date().toISOString() })
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8')
    return true
  } catch (err) {
    console.error('Failed to persist contact:', err)
    return false
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const payload: ContactPayload = {
      name: String(body.name || '').trim(),
      email: String(body.email || '').trim(),
      phone: body.phone ? String(body.phone).trim() : undefined,
      company: body.company ? String(body.company).trim() : undefined,
      eventType: String(body.eventType || '').trim(),
      message: String(body.message || '').trim(),
    }

    // Basic validation
    if (!payload.name || !payload.email || !payload.eventType || !payload.message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // If SMTP is configured, attempt to send an email using nodemailer
    const SMTP_HOST = process.env.SMTP_HOST
    if (SMTP_HOST) {
      try {
        // Dynamically import nodemailer - optional dependency
        let nodemailer: typeof import('nodemailer') | null = null
        try {
          nodemailer = await import('nodemailer')
        } catch {
          console.warn('nodemailer not installed, skipping email send')
        }

        if (nodemailer) {
          const SMTP_USER = process.env.SMTP_USER
          const SMTP_PASS = process.env.SMTP_PASS

          const transporter = nodemailer.createTransport({
            host: SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_SECURE === 'true',
            auth: SMTP_USER && SMTP_PASS
              ? {
                  user: SMTP_USER,
                  pass: SMTP_PASS,
                }
              : undefined,
          })

          const mailBody = [`Name: ${payload.name}`, `Email: ${payload.email}`, `Phone: ${payload.phone || '-'}`, `Company: ${payload.company || '-'}`, `Event Type: ${payload.eventType}`, '', payload.message].join('\n')

          await transporter.sendMail({
            from: process.env.SMTP_FROM || `no-reply@${process.env.NEXT_PUBLIC_APP_URL || 'localhost'}`,
            to: process.env.CONTACT_RECIPIENT || SMTP_USER || process.env.SMTP_FROM || 'info@outpro.india',
            subject: `New event inquiry: ${payload.eventType}`,
            text: mailBody,
          })
        }

        // also persist locally
        await saveToFile(payload)

        return NextResponse.json({ ok: true })
      } catch (err) {
        console.error('SMTP send failed, falling back to file storage', err)
      }
    }

    // Fallback: persist to local file (data/contacts.json)
    const saved = await saveToFile(payload)
    if (saved) {
      return NextResponse.json({ ok: true, stored: true })
    }

    return NextResponse.json({ error: 'Unable to process request' }, { status: 500 })
  } catch (err) {
    console.error('Contact API error', err)
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}
