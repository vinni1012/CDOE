import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Ticket, TicketCategory } from '../types';

interface TicketContextType {
  tickets: Ticket[];
  createTicket: (ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTicket: (id: string, updates: Partial<Ticket>) => void;
  getTicketsByStudent: (studentId: string) => Ticket[];
  getAllTickets: () => Ticket[];
}

const TicketContext = createContext<TicketContextType | undefined>(undefined);

// Demo tickets
const DEMO_TICKETS: Ticket[] = [
  {
    id: '1',
    title: 'Unable to log in to my student portal',
    description: 'I am unable to access my student portal account. When I enter my credentials, it shows "Invalid username or password" error even though I am sure my details are correct.',
    category: 'login-problems',
    priority: 'high',
    status: 'open',
    studentId: '1',
    studentName: 'Arjun Krishnan',
    studentEmail: 'student@kare.ac.in',
    createdAt: '2025-01-27T10:30:00Z',
    updatedAt: '2025-01-27T10:30:00Z'
  },
  {
    id: '2',
    title: 'Live class video is buffering or not loading',
    description: 'During online classes, the video keeps buffering every few minutes and sometimes completely stops loading. This is affecting my ability to follow the lectures properly. The issue occurs on both Chrome and Firefox browsers.',
    category: 'video-streaming',
    priority: 'medium',
    status: 'in-progress',
    studentId: '1',
    studentName: 'Arjun Krishnan',
    studentEmail: 'student@kare.ac.in',
    createdAt: '2025-01-26T14:20:00Z',
    updatedAt: '2025-01-27T09:15:00Z',
    adminResponse: 'We are investigating the video streaming issue. Please try clearing your browser cache, ensure you have a stable internet connection with at least 2 Mbps speed, and try using the latest version of Chrome browser. Our technical team is also working on server optimization.',
    adminId: '2'
  }
];

export const TicketProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tickets, setTickets] = useState<Ticket[]>(DEMO_TICKETS);

  const createTicket = (ticketData: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTicket: Ticket = {
      ...ticketData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setTickets(prev => [newTicket, ...prev]);
  };

  const updateTicket = (id: string, updates: Partial<Ticket>) => {
    setTickets(prev => prev.map(ticket => 
      ticket.id === id 
        ? { ...ticket, ...updates, updatedAt: new Date().toISOString() }
        : ticket
    ));
  };

  const getTicketsByStudent = (studentId: string) => {
    return tickets.filter(ticket => ticket.studentId === studentId);
  };

  const getAllTickets = () => {
    return tickets;
  };

  const value = {
    tickets,
    createTicket,
    updateTicket,
    getTicketsByStudent,
    getAllTickets
  };

  return (
    <TicketContext.Provider value={value}>
      {children}
    </TicketContext.Provider>
  );
};

export const useTickets = () => {
  const context = useContext(TicketContext);
  if (context === undefined) {
    throw new Error('useTickets must be used within a TicketProvider');
  }
  return context;
};