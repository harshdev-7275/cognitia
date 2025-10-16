import React from 'react';
import type { Message } from '../../types/chat';
import { LoaderCircleIcon } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  return (
    <div className="flex justify-start">
      <div className="flex items-start max-w-[100%] flex-row space-x-3">
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-full flex-shrink-0 ${isUser
            ? 'bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center'
            : 'bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center'
          }`}>
          {isUser ? (
            <span className="text-white text-sm font-semibold">U</span>
          ) : (
            <span className="text-white text-sm">🧞</span>
          )}
        </div>

        {/* Message Content */}
        <div className="flex flex-col items-start">
          {/* User/Assistant Label and Time */}
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-sm font-medium text-gray-300">
              {isUser ? 'You' : 'Genie'}
            </span>
            <span className="text-xs text-gray-500">
              {currentTime}
            </span>
          </div>

          {/* Message Bubble */}
          <div
            className={`rounded-2xl px-4 py-3 ${isUser
                ? 'border border-gray-700 text-white'
                : ` text-white  ${message.isStreaming ? 'animate-pulse' : 'border border-gray-700'}`
              }`}
          >
            {/* Thinking Phase */}
            {!isUser && message.phase === 'thinking' && (
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <LoaderCircleIcon className='animate-spin w-4 h-4' />
                {
                  message.reasoning && (
                    <div className="mb-3 p-3 bg-gray-700 rounded-lg border-l-4 border-blue-500">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-xs font-medium text-blue-400">💭 Reasoning</span>
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {message.reasoning}
                      </p>
                    </div>
                  )
                }
              </div>
            )}
            {!isUser && message.phase === 'complete' && message.reasoning && (
              <div className="mt-3 p-3 bg-slate-800 rounded-lg ">
                <p className="text-xs text-gray-300 leading-relaxed">
                  {message.reasoning}
                </p>
              </div>
            )}
            {(message.phase === 'answering' || message.phase === 'complete' || isUser) && (
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {message.content}

              </p>
            )}


          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

