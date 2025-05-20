import React from 'react';
import { Card } from "../ui/card";
import { AlertCircle } from "lucide-react@0.487.0";

export function KycDocumentation() {
  return (
    <div className="space-y-4">
      <h3 className="font-medium text-sm">KYC Document Guidelines</h3>
      
      <Card className="p-4 bg-muted/30">
        <div className="flex gap-3 items-start">
          <AlertCircle size={18} className="text-primary mt-0.5" />
          <div>
            <h4 className="text-sm font-medium">Document Requirements</h4>
            <ul className="text-sm text-muted-foreground mt-2 space-y-2 list-disc pl-5">
              <li>All documents must be clear and readable</li>
              <li>Ensure that all corners of the document are visible</li>
              <li>Documents should be original (not photocopies)</li>
              <li>Make sure there's good lighting when capturing documents</li>
            </ul>
          </div>
        </div>
      </Card>
      
      <Card className="p-4 bg-muted/30">
        <div className="flex gap-3 items-start">
          <AlertCircle size={18} className="text-primary mt-0.5" />
          <div>
            <h4 className="text-sm font-medium">Document Verification Process</h4>
            <p className="text-sm text-muted-foreground mt-2">
              After document submission, our verification team will review the documents within 24 hours. 
              You will receive a notification once verification is complete.
            </p>
          </div>
        </div>
      </Card>
      
      <Card className="p-4 bg-muted/30">
        <div className="flex gap-3 items-start">
          <AlertCircle size={18} className="text-primary mt-0.5" />
          <div>
            <h4 className="text-sm font-medium">Need Help?</h4>
            <p className="text-sm text-muted-foreground mt-2">
              For assistance with document verification, please contact our support team at{" "}
              <span className="text-primary">support@lentra.com</span>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}