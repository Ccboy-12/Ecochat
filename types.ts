
export interface Message {
  id: string;
  text: string;
  timestamp: string;
  sender: 'user' | 'contact';
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTimestamp: string;
  systemInstruction: string;
}

export interface Conversation {
  contactId: string;
  messages: Message[];
}
