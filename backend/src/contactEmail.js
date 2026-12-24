import nodemailer from 'nodemailer';

export function createContactNotifier(env) {
  const iCloudAddress = env.ICLOUD_ADDRESS?.trim();
  const iCloudPassword = env.ICLOUD_APP_PASSWORD?.trim();
  const useICloud = Boolean(iCloudAddress || iCloudPassword);
  const address = useICloud ? iCloudAddress : env.GMAIL_ADDRESS?.trim();
  const password = useICloud ? iCloudPassword : env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  if (!address || !password) {
    if (address || password) console.warn('Set both address and app password for the selected email provider.');
    return null;
  }

  const smtp = useICloud
    ? { host: 'smtp.mail.me.com', port: 587, secure: false, requireTLS: true }
    : { service: 'gmail' };
  const recipient = env.CONTACT_EMAIL_TO?.trim() || address;
  const transport = nodemailer.createTransport({
    ...smtp,
    auth: { user: address, pass: password },
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 10000
  });

  return async function sendContactEmail({ name, email, message }) {
    const result = await transport.sendMail({
      from: { name: 'Portfolio contact', address },
      to: { address: recipient },
      replyTo: { address: email },
      subject: 'New message from your portfolio',
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`
    });

    if (!result.accepted.length) throw new Error('No recipient was accepted');
  };
}
