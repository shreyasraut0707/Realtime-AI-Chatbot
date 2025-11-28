'use client';

import { format } from 'date-fns';
import { useState } from 'react';

interface Message {
    id: string;
    role: 'user' | 'ai';
    content: string;
    timestamp: Date;
}

interface ChatMessageProps {
    message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
    const isUser = message.role === 'user';
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(message.content);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error('Failed to copy:', error);
        }
    };

    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
            <div
                className={`max-w-[80%] rounded-lg px-4 py-3 relative group ${isUser
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-gray-200 text-gray-900 rounded-bl-none'
                    }`}
            >
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold">
                        {isUser ? 'You' : 'AI Assistant'}
                    </span>
                    <span className={`text-xs ${isUser ? 'text-blue-200' : 'text-gray-500'}`}>
                        {format(new Date(message.timestamp), 'HH:mm')}
                    </span>
                </div>
                <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>

                {/* Copy Icon - Only for AI messages */}
                {!isUser && (
                    <button
                        onClick={handleCopy}
                        className="absolute bottom-2 right-2 p-1.5 rounded hover:bg-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        title="Copy to clipboard"
                    >
                        {copied ? (
                            // Checkmark icon when copied
                            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        ) : (
                            // Copy icon
                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                        )}
                    </button>
                )}
            </div>
        </div>
    );
}
