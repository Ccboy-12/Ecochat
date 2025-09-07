
import React, { useState } from 'react';
import { SendIcon } from '../constants';

interface ChatInputProps {
    onSendMessage: (message: string) => void;
    isSending: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isSending }) => {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim() && !isSending) {
            onSendMessage(inputValue.trim());
            setInputValue('');
        }
    };

    return (
        <div className="bg-gray-100 p-3 border-t border-gray-200 flex-shrink-0">
            <form onSubmit={handleSubmit} className="flex items-center space-x-3">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={isSending ? 'Generating response...' : 'Type a message'}
                    className="flex-1 bg-white rounded-full py-3 px-5 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    disabled={isSending}
                />
                <button
                    type="submit"
                    className={`bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center transition flex-shrink-0 ${isSending ? 'opacity-50 cursor-not-allowed' : 'hover:bg-green-600'}`}
                    disabled={isSending}
                >
                    <SendIcon />
                </button>
            </form>
        </div>
    );
};

export default ChatInput;
