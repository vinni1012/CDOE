export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  studentId?: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in-progress' | 'resolved';
  studentId: string;
  studentName: string;
  studentEmail: string;
  createdAt: string;
  updatedAt: string;
  adminResponse?: string;
  adminId?: string;
}

export type TicketCategory = 
  | 'login-problems'
  | 'password-reset'
  | 'video-streaming'
  | 'mic-camera'
  | 'assignment-upload'
  | 'app-crash'
  | 'other';

export const TICKET_CATEGORIES: Record<TicketCategory, string> = {
  'login-problems': 'Login Problems',
  'password-reset': 'Password Reset Failure',
  'video-streaming': 'Video Streaming Issue',
  'mic-camera': 'Mic/Camera Not Working',
  'assignment-upload': 'Assignment Upload Error',
  'app-crash': 'App/Website Crash',
  'other': 'Other Issues'
};