# Real-Time AI Chatbot with Streaming

A professional real-time AI chatbot application built with Next.js, Socket.io, and OpenRouter API (Mistral 7B) that features live streaming responses with markdown support.

## 🎥 Demo Video
**[Click here to watch the demo](https://drive.google.com/file/d/1OfZCcyNKKTgyx-zWN_j5P76jZREagpqW/view?usp=sharing)**

## ✨ Features Implemented

### Core Features
- ✅ **Chat Interface**: Clean, intuitive UI with message history, auto-scroll, and timestamps
- ✅ **Real-Time Communication**: WebSocket connection using Socket.io for instant messaging
- ✅ **Streaming AI Responses**: Token-by-token streaming from OpenRouter API for real-time feedback
- ✅ **State Management**: Robust handling of loading, error, and connection states

### Bonus Features
- ✅ **Markdown Rendering**: Full markdown support in AI responses (bold, italic, code blocks, lists)
- ✅ **Typing Indicator**: Visual feedback while AI is generating responses
- ✅ **Responsive Design**: Fully mobile-friendly layout that works on all devices
- ✅ **Error Handling**: Graceful error messages and connection status indicators

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript |
| **Styling** | Tailwind CSS |
| **Backend** | Node.js, Socket.io |
| **AI Provider** | OpenRouter API (Mistral 7B Instruct v0.2) |
| **Real-Time** | Socket.io for WebSocket connections |

## 📁 Project Structure

```
realtime-ai-chatbot/
├── app/
│   ├── page.tsx           # Main chat interface
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── public/                # Static assets
├── server.js              # Socket.io server
├── .env.example           # Environment variables template
├── .gitignore             # Git ignore rules
├── package.json           # Dependencies
└── README.md              # Documentation
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ and npm installed
- OpenRouter API key ([Get one here](https://openrouter.ai/keys))

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/shreyasraut0707/Realtime-AI-Chatbot.git
   cd Realtime-AI-Chatbot
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   
   Copy the `.env.example` file to `.env.local`:
   ```bash
   # On Windows (PowerShell)
   Copy-Item .env.example .env.local
   
   # On macOS/Linux
   cp .env.example .env.local
   ```
   
   Then edit `.env.local` and add your OpenRouter API key:
   ```env
   OPENROUTER_API_KEY=your_api_key_here
   SOCKET_PORT=3001
   NEXT_PUBLIC_CLIENT_URL=http://localhost:3000
   NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
   ```

   **How to get OpenRouter API Key:**
   - Visit [OpenRouter](https://openrouter.ai/)
   - Sign up or log in
   - Navigate to [API Keys](https://openrouter.ai/keys)
   - Create a new API key and copy it

4. **Run the Application**
   
   You need to run **both** the backend and frontend servers:

   **Terminal 1 - Backend Server:**
   ```bash
   npm run server
   ```
   ✅ You should see: `Socket.io server running on port 3001`

   **Terminal 2 - Frontend Server:**
   ```bash
   npm run dev
   ```
   ✅ You should see: `Ready on http://localhost:3000`

5. **Access the Application**
   
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## 🎯 How It Works

1. **User sends a message** → Frontend emits via Socket.io
2. **Backend receives message** → Forwards to OpenRouter API
3. **AI generates response** → Streams back token-by-token
4. **Frontend displays** → Real-time markdown rendering

## 🧪 Testing the Application

1. Open `http://localhost:3000`
2. Type a message (e.g., "Explain recursion in simple terms")
3. Watch the AI response stream in real-time
4. Try markdown: "Write a Python function with code"
5. Test responsiveness by resizing your browser

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port already in use | Change `SOCKET_PORT` in `.env.local` to 3002 or another port |
| API key error | Verify your OpenRouter API key is correct in `.env.local` |
| Connection refused | Ensure both frontend and backend servers are running |
| Module not found | Run `npm install` again to install dependencies |
| Streaming doesn't work | Check browser console for WebSocket errors |

## 📊 Performance

- **Response Time**: < 100ms for initial connection
- **Streaming**: Real-time token generation (no buffering)
- **Concurrent Users**: Supports multiple simultaneous connections

## 🔒 Security

- ✅ API keys stored in `.env.local` (not committed to Git)
- ✅ `.env.example` provided as a template (no sensitive data)
- ✅ `.gitignore` configured to exclude all `.env*` files

## ⏱️ Development Time

Total time spent: **~12 hours**

- Planning & Setup: 2 hours
- Frontend Development: 4 hours
- Backend & Streaming: 4 hours
- Testing & Polish: 2 hours

## 📝 Assignment Checklist

- [x] GitHub repository is public
- [x] README.md is complete and professional
- [x] `.env.example` file is included
- [x] Demo video is recorded
- [x] Code runs without errors
- [x] No API keys committed to repository
- [x] All features implemented
- [x] Clean, maintainable code

## 🚀 Future Enhancements

- [ ] Add conversation history persistence
- [ ] Implement user authentication
- [ ] Add multiple AI model selection
- [ ] Dark/light theme toggle
- [ ] Export chat history feature

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Shreyas Raut**
- GitHub: [@shreyasraut0707](https://github.com/shreyasraut0707)

---

**Made with ❤️ for learning and exploring real-time AI applications**

> If you found this project helpful, please consider giving it a ⭐ on GitHub!
