
import React from 'react';
import { Contact } from '../types';
import ContactListItem from './ContactListItem';

interface ContactListProps {
  contacts: Contact[];
  activeContactId: string | null;
  onSelectContact: (id: string) => void;
}

const ContactList: React.FC<ContactListProps> = ({ contacts, activeContactId, onSelectContact }) => {
  return (
    <div className="w-1/3 max-w-md bg-white border-r border-gray-200 flex flex-col">
      <header className="p-4 border-b border-gray-200 bg-gray-50 flex-shrink-0">
        <h1 className="text-xl font-bold text-gray-800">Gemini Chats</h1>
      </header>

      <div className="flex-1 overflow-y-auto">
        {contacts.map((contact) => (
          <ContactListItem
            key={contact.id}
            contact={contact}
            isActive={contact.id === activeContactId}
            onSelect={onSelectContact}
          />
        ))}
      </div>
    </div>
  );
};

export default ContactList;
