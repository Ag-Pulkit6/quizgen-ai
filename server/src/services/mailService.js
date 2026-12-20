import 'dotenv/config'
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
})

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

export async function sendPasswordResetEmail(to, name, link) {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to,
    subject: 'Reset your QuizGen AI password',
    text: `Hi ${name},\n\nReset your password using this link (valid for 15 minutes):\n${link}\n\nIf you did not ask for this, ignore this email.`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto">
        <h2>Reset your password</h2>
        <p>Hi ${escapeHtml(name)},</p>
        <p>Click the button below to choose a new password. The link is valid for <b>15 minutes</b> and works once.</p>
        <p><a href="${link}" style="background:#6C63FF;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;display:inline-block">Reset password</a></p>
        <p style="color:#666;font-size:13px">If you did not ask for this, you can ignore this email.</p>
      </div>`,
  })
}