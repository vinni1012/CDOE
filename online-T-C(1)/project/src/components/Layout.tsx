import React from 'react';
import { LogOut, User, TicketIcon, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  const { user, logout, isAdmin } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img 
                src="/download.png" 
                alt="Kalasalingam Academy Logo" 
                className="w-10 h-10 object-contain"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Kalasalingam Academy of Research and Education</h1>
                <p className="text-sm text-gray-500">Support Portal - CDOE</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
              </div>
              
              <div className="h-6 w-px bg-gray-300" />
              
              <button
                onClick={logout}
                className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        </div>
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              <img 
                src="/download copy copy.png" 
                alt="Kalasalingam Academy Logo" 
                className="w-16 h-16 object-contain"
              />
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Kalasalingam Academy of Research and Education <br />(Deemed to be University under SEC(3) of UGC Act)
                </h3>
                <p className="text-sm text-gray-600">Centre for Distance and Online Education</p>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-600">
                © 2025 Kalasalingam Academy of Research and Education
              </p>
              <p className="text-xs text-gray-500 mt-1">
                All rights reserved | Accredited by NAAC with "A++" Grade
              </p>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">University Contact</h4>
                <p>Krishnankoil, Virudhunagar District</p>
                <p>Tamil Nadu - 626126, India</p>
                <p>Phone: +91-4563-289000</p>
                <p>Email: info@klu.ac.in</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Quick Links</h4>
                <ul className="space-y-1">
                  <li><a href="https://klu.ac.in" className="hover:text-blue-600 transition-colors">University Website</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Academic Calendar</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Student Handbook</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Online Learning Portal</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Support Categories</h4>
                <ul className="space-y-1">
                  <li>Login & Access Issues</li>
                  <li>Video Streaming Issues</li>
                  <li>Assignment Upload Problems</li>
                  <li>Password Reset Support</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;