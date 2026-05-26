declare module 'nodemailer' {
  interface SmtpConfig {
    host: string
    port: number
    secure?: boolean
    auth?: {
      user: string
      pass: string
    }
  }

  interface TransportOptions {
    from?: string
    to: string
    subject: string
    text?: string
    html?: string
  }

  interface Transporter {
    sendMail(options: TransportOptions): Promise<unknown>
  }

  function createTransport(config: SmtpConfig): Transporter
  export { createTransport }
}
