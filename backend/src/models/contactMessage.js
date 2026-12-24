export function validateContactMessage(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (!name || name.length > 100) return { error: 'Enter a name of 1 to 100 characters.' };
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Enter a valid email address.' };
  }
  if (!message || message.length > 2000) return { error: 'Enter a message of 1 to 2,000 characters.' };

  return { document: { name, email, message, createdAt: new Date() } };
}
