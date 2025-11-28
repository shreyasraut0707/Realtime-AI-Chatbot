interface ConnectionStatusProps {
    status: 'connected' | 'disconnected' | 'connecting';
}

export default function ConnectionStatus({ status }: ConnectionStatusProps) {
    const statusConfig = {
        connected: {
            color: 'bg-green-500',
            text: 'Connected',
            textColor: 'text-green-700',
        },
        disconnected: {
            color: 'bg-red-500',
            text: 'Disconnected',
            textColor: 'text-red-700',
        },
        connecting: {
            color: 'bg-yellow-500',
            text: 'Connecting...',
            textColor: 'text-yellow-700',
        },
    };

    const config = statusConfig[status];

    return (
        <div className="flex items-center gap-2 px-4 py-2 bg-white border-b border-gray-300">
            <div className={`w-2 h-2 rounded-full ${config.color} animate-pulse`} />
            <span className={`text-sm font-medium ${config.textColor}`}>
                {config.text}
            </span>
        </div>
    );
}
