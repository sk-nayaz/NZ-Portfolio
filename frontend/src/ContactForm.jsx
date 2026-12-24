import React, { useState } from 'react';

export default function ContactForm() {
  const [state, setState] = useState({ status: 'idle', message: '' });
  const sending = state.status === 'sending';

  async function sendMessage(event) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setState({ status: 'sending', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });
      const result = await response.json();

      if (!response.ok) {
        setState({ status: 'error', message: result.error || 'The form could not be sent. Please try again.' });
        return;
      }

      form.reset();
      setState({ status: 'success', message: result.message });
    } catch {
      setState({ status: 'error', message: 'Could not reach the contact service. Please try again.' });
    }
  }

  return (
    <form onSubmit={sendMessage}>
      <label>Name<input name="name" autoComplete="name" maxLength={100} readOnly={sending} required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} readOnly={sending} required /></label>
      <label>Message<textarea name="message" rows="4" maxLength={2000} readOnly={sending} required /></label>
      <button className="button primary" type="submit" disabled={sending}>
        {sending ? 'Sending…' : 'Send message'}
      </button>
      <div className={'form-status ' + state.status} role="status">{state.message}</div>
    </form>
  );
}
