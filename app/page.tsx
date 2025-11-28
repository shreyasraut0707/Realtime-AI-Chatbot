'use client';

import { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import ConnectionStatus from './components/ConnectionStatus';
import TypingIndicator from './components/TypingIndicator';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

type ConnectionStatusType = 'connected' | 'disconnected' | 'connecting';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatusType>('connecting');
  const [socket, setSocket] = useState<Socket | null>(null);
  const [currentAIMessage, setCurrentAIMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentAIMessage]);

  // Initialize Socket.io connection
  useEffect(() => {
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';
    const newSocket = io(socketUrl, {
      transports: ['websocket', 'polling'],
    });

    newSocket.on('connect', () => {
      console.log('Connected to WebSocket server');
      setConnectionStatus('connected');
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
      setConnectionStatus('disconnected');
    });

    newSocket.on('ai_response_chunk', (data: { chunk: string }) => {
      setCurrentAIMessage((prev) => prev + data.chunk);
    });

    newSocket.on('ai_response_complete', () => {
      setCurrentAIMessage((current) => {
        if (current.trim()) {
          const aiMessage: Message = {
            id: `ai-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            role: 'ai',
            content: current,
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, aiMessage]);
        }
        return '';
      });
      setIsLoading(false);
    });

    newSocket.on('error', (data: { message: string }) => {
      console.error('Socket error:', data.message);
      const errorMessage: Message = {
        id: `error-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        role: 'ai',
        content: `Error: ${data.message}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      setIsLoading(false);
      setCurrentAIMessage('');
    });

    setSocket(newSocket);

    return () => {
      newSocket.off('connect');
      newSocket.off('disconnect');
      newSocket.off('ai_response_chunk');
      newSocket.off('ai_response_complete');
      newSocket.off('error');
      newSocket.close();
    };
  }, []);

  const handleSendMessage = (content: string) => {
    if (!socket || !content.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      role: 'user',
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setCurrentAIMessage('');

    // Prepare conversation history for context
    const conversationHistory = messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));

    // Send message via WebSocket
    socket.emit('send_message', {
      message: content,
      conversationHistory,
    });
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 shadow-lg">
        <h1 className="text-2xl font-bold">Real-Time AI Chatbot</h1>
      </div>

      {/* Connection Status */}
      <ConnectionStatus status={connectionStatus} />

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.length === 0 && !isLoading && (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <svg
                className="w-16 h-16 mx-auto mb-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
              <p className="text-lg font-semibold">Start a conversation</p>
              <p className="text-sm">Send a message to begin chatting with AI</p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}

        {isLoading && currentAIMessage === '' && <TypingIndicator />}

        {currentAIMessage && (
          <ChatMessage
            message={{
              id: 'streaming',
              role: 'ai',
              content: currentAIMessage,
              timestamp: new Date(),
            }}
          />
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
    </div>
  );
}
