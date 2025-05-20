import React from 'react';
import { Button } from "../components/ui/button";
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-10 text-center">
      <div className="w-24 h-24 mb-6 rounded-full bg-muted flex items-center justify-center">
        <span className="text-4xl">🌲</span>
      </div>
      
      <h1 className="mb-2">Page Not Found</h1>
      <p className="text-muted-foreground mb-6 max-w-md">
        We couldn't find the page you're looking for. It might have been removed, renamed, 
        or is temporarily unavailable.
      </p>
      
      <div className="space-x-4">
        <Button asChild>
          <Link to="/">Go to Design System</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/loan-application">Go to Loan Application</Link>
        </Button>
      </div>
    </div>
  );
}