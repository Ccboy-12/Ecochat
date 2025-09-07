
import React from 'react';
import { Message } from '../types';
import { DoubleCheckIcon } from '../constants';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === 'user';
  
  const bubbleClasses = isUser
    ? 'bg-[#dcf8c6] self-end'
    : 'bg-white self-start';
  
  const containerClasses = isUser ? 'justify-end' : 'justify-start';

  return (
    <div className={`flex w-full ${containerClasses}`}>
        <div className={`rounded-lg px-3 py-2 max-w-lg shadow-sm ${bubbleClasses}`}>
            <p className="text-sm text-gray-800" style={{ whiteSpace: 'pre-wrap' }}>{message.text}</p>
            <div className="flex items-center justify-end mt-1">
                <p className="text-xs text-gray-400 mr-1">{message.timestamp}</p>
                {isUser && <DoubleCheckIcon color="#34B7F1" />}
            </div>
        </div>
    </div>
  );
};

export default MessageBubble;
