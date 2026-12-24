import express from 'express';
import { MongoClient } from 'mongodb';
import { createContactNotifier } from './contactEmail.js';
import { validateContactMessage } from './models/contactMessage.js';

const app = express();
const mongoUri = process.env.MONGODB_URI || (process.env.VERCEL ? '' : 'mongodb://127.0.0.1:27017/portfolio');
const client = mongoUri ? new MongoClient(mongoUri, { serverSelectionTimeoutMS: 5000 }) : null;
const databaseName = process.env.MONGODB_DATABASE || undefined;
const messages = client?.db(databaseName).collection('contactMessages');
const notifyContact = createContactNotifier(process.env);

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.post('/api/contact', express.json({ limit: '16kb' }), async (request, response) => {
  if (!request.is('application/json')) {
    return response.status(415).json({ error: 'Submit the form as JSON.' });
  }

  const { error, document } = validateContactMessage(request.body);
  if (error) return response.status(400).json({ error });

  if (!messages) {
    return response.status(503).json({ error: 'The contact form is temporarily unavailable. You can reach me on LinkedIn.' });
  }

  const emailNotification = notifyContact ? 'pending' : 'disabled';
  let insertedId;

  try {
    ({ insertedId } = await messages.insertOne({ ...document, emailNotification }));
  } catch (error) {
    console.error('Unable to save contact message:', error.name);
    return response.status(503).json({ error: 'Your message could not be saved right now. Please try again.' });
  }

  if (notifyContact) {
    let status = 'accepted';
    try {
      await notifyContact(document);
    } catch (error) {
      status = 'failed';
      console.error('Contact email notification failed:', error.code || error.name);
    }

    try {
      await messages.updateOne({ _id: insertedId }, { $set: { emailNotification: status } });
    } catch (error) {
      console.error('Unable to update contact email status:', error.name);
    }
  }

  return response.status(201).json({ message: 'Thanks! Your message was received.' });
});

app.use('/api', (_request, response) => {
  response.status(404).json({ error: 'API route not found.' });
});

app.use((error, _request, response, next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'The request contains invalid JSON.' });
  }
  if (error.type === 'entity.too.large') {
    return response.status(413).json({ error: 'Your message is too large.' });
  }
  return next(error);
});

export default app;
