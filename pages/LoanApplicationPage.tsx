
import React from 'react';
import { LoanApplication } from "../components/pages/LoanApplication";
import { FullScreenButton } from "../components/design-system/FullScreenButton";

export function LoanApplicationPage() {
  return (
    <div className="space-y-6 min-h-[calc(100vh-4rem)]">
      {/* Desktop header */}
      <div className="hidden md:block">
        <div className="mb-4">
          <h2>Business Loan Application</h2>
          <p className="text-muted-foreground">
            Apply for a business loan by completing the following steps
          </p>
        </div>
      </div>

      <div className="min-h-[600px]">
        <LoanApplication />
      </div>
      
      {/* Fullscreen button - now using document fullscreen mode */}
      <FullScreenButton documentFullscreen={true} />
    </div>
  );
}
