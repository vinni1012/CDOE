import React from 'react';
import { Calendar, MessageSquare } from 'lucide-react';
import { Ticket, TICKET_CATEGORIES } from '../../types';
import StatusBadge from '../StatusBadge';
import PriorityBadge from '../PriorityBadge';

interface TicketCardProps {
  ticket: Ticket;
  onClick: (ticket: Ticket) => void;
}

const TicketCard: React.FC<TicketCardProps> = ({ ticket, onClick }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div 
      onClick={() => onClick(ticket)}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {ticket.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            {TICKET_CATEGORIES[ticket.category]}
          </p>
        </div>
        <div className="flex flex-col items-end space-y-2">
          <StatusBadge status={ticket.status} />
          <PriorityBadge priority={ticket.priority} />
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {ticket.description}
      </p>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4" />
          <span>Created {formatDate(ticket.createdAt)}</span>
        </div>
        
        {ticket.adminResponse && (
          <div className="flex items-center space-x-1 text-blue-600">
            <MessageSquare className="w-4 h-4" />
            <span>Admin replied</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketCard;