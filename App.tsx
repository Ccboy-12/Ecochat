
import React, { useState } from 'react';
import { Contact, Conversation, Message } from './types';
import { CONTACTS } from './constants';
import { getAiResponse } from './services/geminiService';
import ContactList from './components/ContactList';
import ChatWindow from './components/ChatWindow';

const initialConversations = CONTACTS.reduce((acc, contact) => {
    acc[contact.id] = {
        contactId: contact.id,
        messages: [{
            id: `initial-${contact.id}`,
            text: contact.lastMessage,
            sender: 'contact',
            timestamp: contact.lastMessageTimestamp,
        }],
    };
    return acc;
}, {} as Record<string, Conversation>);


const App: React.FC = () => {
    const [contacts, setContacts] = useState<Contact[]>(CONTACTS);
    const [activeContactId, setActiveContactId] = useState<string | null>(null);
    const [conversations, setConversations] = useState<Record<string, Conversation>>(initialConversations);
    const [isSending, setIsSending] = useState(false);

    const handleSelectContact = (id: string) => {
        setActiveContactId(id);
    };

    const handleSendMessage = async (text: string) => {
        if (!activeContactId) return;

        const userMessage: Message = {
            id: crypto.randomUUID(),
            text,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setConversations(prev => ({
            ...prev,
            [activeContactId]: {
                ...prev[activeContactId],
                messages: [...prev[activeContactId].messages, userMessage],
            },
        }));

        updateContactLastMessage(activeContactId, `You: ${text}`, userMessage.timestamp);

        setIsSending(true);

        const activeContact = contacts.find(c => c.id === activeContactId);
        if (!activeContact) {
            setIsSending(false);
            return;
        }

        const aiResponseText = await getAiResponse(activeContact.id, activeContact.systemInstruction, text);
        
        setIsSending(false);

        const aiMessage: Message = {
            id: crypto.randomUUID(),
            text: aiResponseText,
            sender: 'contact',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        
        setConversations(prev => ({
            ...prev,
            [activeContactId]: {
                ...prev[activeContactId],
                messages: [...prev[activeContactId].messages, aiMessage],
            },
        }));

        updateContactLastMessage(activeContactId, aiResponseText, aiMessage.timestamp);
    };

    const updateContactLastMessage = (contactId: string, text: string, timestamp: string) => {
        setContacts(prevContacts => {
            let updatedContact: Contact | undefined;
            const otherContacts = prevContacts.filter(c => {
                if (c.id === contactId) {
                    updatedContact = { ...c, lastMessage: text, lastMessageTimestamp: timestamp };
                    return false;
                }
                return true;
            });
            return updatedContact ? [updatedContact, ...otherContacts] : otherContacts;
        });
    }
    
    const activeContact = contacts.find(c => c.id === activeContactId);
    const activeConversation = activeContactId ? conversations[activeContactId] : undefined;

    return (
        <div className="h-screen w-screen bg-gray-200 flex font-sans antialiased text-gray-800">
            <div className="h-full w-full flex shadow-2xl">
                <ContactList
                    contacts={contacts}
                    activeContactId={activeContactId}
                    onSelectContact={handleSelectContact}
                />
                <ChatWindow
                    contact={activeContact}
                    conversation={activeConversation}
                    onSendMessage={handleSendMessage}
                    isSending={isSending}
                />
            </div>
        </div>
    );
};

export default App;
