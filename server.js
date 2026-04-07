import express from 'express';
import bodyParser from 'body-parser';
import fetch from 'node-fetch';
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = 3001;

// Middleware
app.use(bodyParser.json());

// Polyfill fetch for older Node.js versions
globalThis.fetch = fetch;

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Create a simple in-memory cache
const responseCache = new Map();

app.post('/api/rants', async (req, res) => {
  const { rant, history = [] } = req.body;

  if (!rant) {
    return res.status(400).json({ error: 'Rant content is required.' });
  }

  console.log('Received Rant:', rant);

  // Create a unique key based on the rant and the conversation history
  const cacheKey = JSON.stringify({ rant, history });
  if (responseCache.has(cacheKey)) {
    console.log('Serving Kapi\'s response from cache...');
    return res.json({ support: responseCache.get(cacheKey) });
  }

  try {
    // 1. Get the generative model
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: "You are Kapi, a friendly and supportive capybara. Respond with a short, one-sentence supportive message, as if you can feel they're emotion as a human."
    });

    // 2. Start a chat session with the provided history
    const chat = model.startChat({ history });

    // 3. Send the new rant
    const result = await chat.sendMessage(rant);
    const response = await result.response;
    const supportiveText = response.text();

    // Store Kapi's response in the cache for future identical requests
    responseCache.set(cacheKey, supportiveText);
    res.json({ support: supportiveText });

  } catch (error) {
    console.error('Error processing rant:', error);
    if (error?.status === 429) {
      res.status(429).json({ support: "I'm a little overwhelmed with so many rants! Let me catch my breath for a minute." });
    } else {
      res.status(500).json({ support: "Sorry, I'm resting right now. Please try again later." });
    }
  }
});

app.listen(port, () => {
  console.log(`Mock server listening at http://localhost:${port}`);
});