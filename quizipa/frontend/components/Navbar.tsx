'use client';

import React from 'react';
import { useAuthStore } from '@/lib/store';
import Link from 'next/link';
import { LogOut, Menu, X } from 'lucide-react';
import { Button } from './ui/Button';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const dashboardRoute = user?.role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard';

  return (
    <nav className="glass fixed top-0 left-0 right-0 z-50 border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold gradient-text">
          QUIZIPA
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {user ? (
            <>
              <Link href={dashboardRoute} className="text-gray-300 hover:text-white transition">
                Dashboard
              </Link>
              <Link href="/quiz" className="text-gray-300 hover:text-white transition">
                Quiz
              </Link>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{user.name}</p>
                  <p className="text-xs text-gray-400 capitalize">{user.role}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    logout();
                    window.location.href = '/login';
                  }}
                  icon={<LogOut size={18} />}
                >
                  Logout
                </Button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm">
                  Register
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-dark-border p-4 bg-dark-card/50">
          {user ? (
            <div className="space-y-4">
              <Link href={dashboardRoute} className="block text-gray-300 hover:text-white">
                Dashboard
              </Link>
              <Link href="/quiz" className="block text-gray-300 hover:text-white">
                Quiz
              </Link>
              <button
                onClick={() => {
                  logout();
                  window.location.href = '/login';
                }}
                className="w-full text-left text-gray-300 hover:text-white flex items-center gap-2"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <Link href="/login">
                <Button variant="ghost" size="sm" className="w-full">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm" className="w-full">
                  Register
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
