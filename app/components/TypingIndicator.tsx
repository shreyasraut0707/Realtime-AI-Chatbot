export default function TypingIndicator() {
    return (
        <div className="flex justify-start mb-4">
            <div className="bg-gray-200 rounded-lg px-4 py-3 rounded-bl-none">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-900">AI Assistant</span>
                    <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                </div>
            </div>
        </div>
    );
}
