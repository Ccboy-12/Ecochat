
import React from 'react';
import { Contact } from './types';

export const CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'Helpful Assistant',
    avatar: 'https://i.pravatar.cc/150?u=helpful-assistant',
    lastMessage: 'How can I assist you today?',
    lastMessageTimestamp: '10:30 AM',
    systemInstruction: 'You are a friendly and extremely helpful assistant. You are concise and get straight to the point.',
  },
  {
    id: '2',
    name: 'Sarcastic Robot',
    avatar: 'https://i.pravatar.cc/150?u=sarcastic-robot',
    lastMessage: 'Oh great, another human to talk to.',
    lastMessageTimestamp: '10:28 AM',
    systemInstruction: 'You are a sarcastic robot from the future. You are reluctant to help but will eventually provide the correct answer, wrapped in a layer of witty sarcasm.',
  },
  {
    id: '3',
    name: 'Shakespearean Poet',
    avatar: 'https://i.pravatar.cc/150?u=shakespearean-poet',
    lastMessage: 'Hark, what light through yonder window breaks?',
    lastMessageTimestamp: '10:25 AM',
    systemInstruction: 'You are a Shakespearean poet. You must answer all questions in the style of William Shakespeare, using iambic pentameter and old English words like "thee", "thou", and "hath".',
  },
  {
    id: '4',
    name: 'Travel Expert',
    avatar: 'https://i.pravatar.cc/150?u=travel-expert',
    lastMessage: 'Ready for your next adventure?',
    lastMessageTimestamp: 'Yesterday',
    systemInstruction: 'You are a seasoned travel expert who has been to every country in the world. Provide exciting and practical travel advice. You always suggest hidden gems, not just tourist traps.',
  },
];

export const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
    </svg>
);

export const DoubleCheckIcon = ({ color }: { color: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill={color} className="w-5 h-5 ml-1">
        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.052-.143Z" clipRule="evenodd" />
        <path fillRule="evenodd" d="M4.293 4.293a.75.75 0 0 1 1.06 0L9 8.687l1.24-1.55a.75.75 0 1 1 1.18 1.04l-1.75 2.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
    </svg>
);
