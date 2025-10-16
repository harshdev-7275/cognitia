import React, { useRef, useEffect } from 'react';
import type { Message } from '../../types/chat';
import ChatMessage from './ChatMessage';
import EmptyState from './EmptyState';
import { useNavigate } from 'react-router';

interface ChatMessageListProps {
  messages: Message[];
}

const ChatMessageList: React.FC<ChatMessageListProps> = ({ messages }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className={`flex-1 overflow-y-auto h-[calc(100vh-150px)] ${messages.length === 0 ? 'px-6 py-6' : ''}`}>
      {messages.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="mx-auto max-w-4xl">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatMessageList;

