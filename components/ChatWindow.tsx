
import React, { useRef, useEffect } from 'react';
import { Contact, Conversation } from '../types';
import ChatInput from './ChatInput';
import MessageBubble from './MessageBubble';

interface ChatWindowProps {
  contact: Contact | undefined;
  conversation: Conversation | undefined;
  onSendMessage: (message: string) => void;
  isSending: boolean;
}

const TypingIndicator = () => (
    <div className="flex justify-start w-full">
        <div className="bg-white rounded-lg px-4 py-3 shadow-sm flex items-center space-x-1 self-start">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        </div>
    </div>
);

const ChatWindow: React.FC<ChatWindowProps> = ({ contact, conversation, onSendMessage, isSending }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation?.messages, isSending]);

  if (!contact) {
    return (
        <div className="w-2/3 bg-gray-100 flex flex-col items-center justify-center text-gray-500 text-center p-8" style={{ backgroundImage: `url('https://i.pinimg.com/736x/8c/98/99/8c98994518b575bfd8c949e91d20548b.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg">
                <img src="https://www.gstatic.com/dynamite/images/hub/chat_bubble_1x_20220721.png" alt="Chat" className="w-24 h-24 mx-auto mb-4" />
                <h2 className="text-2xl font-light text-gray-700">Select a chat to start messaging</h2>
                <p className="mt-2 text-sm text-gray-600">Your chats with AI personalities are powered by Gemini.</p>
            </div>
        </div>
    );
  }

  return (
    <div className="w-2/3 bg-gray-200 flex flex-col" style={{ backgroundImage: `url('https://i.pinimg.com/736x/8c/98/99/8c98994518b575bfd8c949e91d20548b.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <header className="bg-gray-100 p-3 flex items-center shadow-sm border-b border-gray-200 z-10 flex-shrink-0">
        <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full mr-4" />
        <div>
          <h2 className="font-semibold text-gray-800">{contact.name}</h2>
          <p className="text-xs text-green-500">{isSending ? 'typing...' : 'online'}</p>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-4">
        {conversation?.messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isSending && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </main>

      <ChatInput onSendMessage={onSendMessage} isSending={isSending} />
    </div>
  );
};

export default ChatWindow;
