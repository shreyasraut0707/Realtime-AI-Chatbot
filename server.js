const { createServer } = require('http');
const { Server } = require('socket.io');
const fetch = require('node-fetch');
require('dotenv').config({ path: '.env.local' });

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: process.env.NEXT_PUBLIC_CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL = 'mistralai/mistral-7b-instruct:free';

io.on('connection', (socket) => {
  console.log('✓ Client connected:', socket.id);

  socket.on('send_message', async (data) => {
    const { message, conversationHistory } = data;

    try {
      console.log('→ User message:', message);
      console.log(`→ Calling OpenRouter API (${MODEL})...`);

      // Prepare messages with system prompt
      const messages = [
        { role: 'system', content: 'You are a helpful AI assistant. Provide clear, direct answers.' }
      ];

      if (conversationHistory && conversationHistory.length > 0) {
        conversationHistory.forEach(msg => {
          messages.push({
            role: msg.role === 'ai' ? 'assistant' : 'user',
            content: msg.content
          });
        });
      }
      messages.push({ role: 'user', content: message });

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'Real-Time AI Chatbot',
        },
        body: JSON.stringify({
          model: MODEL,
          messages: messages,
          stream: true,
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error: ${response.status} - ${errorText}`);
      }

      console.log('✓ Got response stream from OpenRouter');
      console.log('→ Streaming response to client...');

      const stream = response.body;
      let buffer = '';

      stream.on('data', (chunk) => {
        const lines = (buffer + chunk.toString()).split('\n');
        buffer = lines.pop();

        for (const line of lines) {
          const trimmedLine = line.trim();
          if (!trimmedLine.startsWith('data: ')) continue;

          const dataStr = trimmedLine.replace('data: ', '');
          if (dataStr === '[DONE]') {
            console.log('✓ Response completed\n');
            return;
          }

          try {
            const json = JSON.parse(dataStr);
            const content = json.choices[0]?.delta?.content;
            // Filter out special tokens
            if (content && content !== '<s>' && content !== '</s>') {
              socket.emit('ai_response_chunk', { chunk: content });
            }
          } catch (e) {
            // Ignore parse errors
          }
        }
      });

      stream.on('end', () => {
        socket.emit('ai_response_complete');
      });

    } catch (error) {
      console.error('✗ Error:', error.message);

      let errorMsg = 'Sorry, I encountered an error. ';
      if (error.message.includes('401')) {
        errorMsg += 'Invalid API Key. Please check your OpenRouter key.';
      } else if (error.message.includes('402')) {
        errorMsg += 'Insufficient credits. Please check your OpenRouter balance.';
      } else {
        errorMsg += 'Please try again.';
      }

      socket.emit('error', { message: errorMsg });
    }
  });

  socket.on('disconnect', () => {
    console.log('✗ Client disconnected:', socket.id);
  });
});

const PORT = process.env.SOCKET_PORT || 3001;

httpServer.listen(PORT, () => {
  console.log('\n' + '═'.repeat(70));
  console.log('  🚀 REAL-TIME AI CHATBOT - OPENROUTER API');
  console.log('═'.repeat(70));
  console.log(`  Port: ${PORT}`);
  console.log(`  Model: ${MODEL}`);
  console.log(`  API Key: ${OPENROUTER_API_KEY ? '✓ Configured' : '✗ Missing'}`);
  console.log(`  Status: USING OPENROUTER (MISTRAL)`);
  console.log('═'.repeat(70));
  console.log('  Ready for connections...\n');
});
