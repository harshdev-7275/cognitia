import React, { useState } from 'react';
import ChatHeader from '../components/chat/ChatHeader';
import ChatMessageList from '../components/chat/ChatMessageList';
import ChatInput from '../components/chat/ChatInput';
import { useChatAPI } from '../hooks/useChatAPI';
import { useNavigate } from 'react-router';

const EmptyStateDashboard: React.FC = () => {
  const [input, setInput] = useState('');
  const { messages, isLoading, sendMessage } = useChatAPI();
  const navigate = useNavigate();
  const handleSend = async () => {


    navigate('/chat-bot', {
        state: {
            query: input.trim(),
        }
    });
  };

  return (
    <div className="flex h-screen text-white overflow-hidden">      
      <div className="flex-1 flex flex-col ml-16 lg:ml-20">
        <ChatHeader />
        <div className="flex- overflow">
          <ChatMessageList messages={messages} />
        </div>
        <ChatInput
          value={input}
          onChange={setInput}
          onSend={handleSend}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default EmptyStateDashboard;