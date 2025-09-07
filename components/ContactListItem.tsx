
import React from 'react';
import { Contact } from '../types';

interface ContactListItemProps {
  contact: Contact;
  isActive: boolean;
  onSelect: (id: string) => void;
}

const ContactListItem: React.FC<ContactListItemProps> = ({ contact, isActive, onSelect }) => {
  const activeClasses = isActive ? 'bg-gray-200' : 'hover:bg-gray-100';

  return (
    <div
      className={`flex items-center p-3 cursor-pointer border-b border-gray-200 transition ${activeClasses}`}
      onClick={() => onSelect(contact.id)}
    >
      <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full mr-4" />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center">
          <p className="font-semibold text-gray-800 truncate">{contact.name}</p>
          <p className="text-xs text-gray-500 whitespace-nowrap">{contact.lastMessageTimestamp}</p>
        </div>
        <p className="text-sm text-gray-600 truncate">{contact.lastMessage}</p>
      </div>
    </div>
  );
};

export default ContactListItem;
