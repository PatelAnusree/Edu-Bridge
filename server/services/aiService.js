import Groq from 'groq-sdk';

const createGroqClient = () => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is not configured on the server');
  }

  return new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });
};

const scrubResponse = (text = '') => {
  return text
    .replace(/ChatGPT/gi, 'EduBridge AI')
    .replace(/OpenAI/gi, 'EduBridge AI')
    .replace(/Groq/gi, 'EduBridge AI')
    .trim();
};

export const generateAIResponse = async ({ prompt, message }) => {
  const groq = createGroqClient();

  const completion = await groq.chat.completions.create({
    model: 'llama-3.1-8b-instant',
    messages: [
      { role: 'system', content: prompt },
      { role: 'user', content: message },
    ],
    temperature: 0.4,
    max_tokens: 900,
  });

  return scrubResponse(completion.choices?.[0]?.message?.content || '');
};