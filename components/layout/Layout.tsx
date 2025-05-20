import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LentraLogo } from '../assets/LentraLogo';

export function Layout() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background">
      {/* Logo removed from here - now displayed in the loan application header */}

      {/* Simple Navigation */}
      <div className="fixed top-4 right-4 z-50">
        <nav className="bg-card shadow-md rounded-lg overflow-hidden border">
          <ul className="flex">
            <li>
              <Link 
                to="/"
                className={`px-4 py-2 block transition-colors hover:bg-muted ${isActive('/') ? 'bg-primary text-primary-foreground' : 'text-foreground'}`}
              >
                Design System
              </Link>
            </li>
            <li>
              <Link 
                to="/loan-application"
                className={`px-4 py-2 block transition-colors hover:bg-muted ${isActive('/loan-application') ? 'bg-primary text-primary-foreground' : 'text-foreground'}`}
              >
                Loan Application
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <main className="container mx-auto py-8 px-4 md:px-6">
        <Outlet />
      </main>
    </div>
  );
}