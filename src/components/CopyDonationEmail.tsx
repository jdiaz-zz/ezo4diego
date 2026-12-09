'use client'

import { useState } from 'react'

export function CopyDonationEmail({ email }: { email: string }) {
  const [status, setStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Email copied.')
    } catch {
      setStatus('Select and copy the email address above.')
    }
  }

  return (
    <>
      <button
        type="button"
        className="site-button site-button-secondary"
        onClick={copyEmail}
      >
        Copy email
      </button>
      <p className="copy-status" role="status">
        {status}
      </p>
    </>
  )
}
