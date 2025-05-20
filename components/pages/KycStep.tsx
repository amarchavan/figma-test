import React, { useState } from 'react';
import { Button } from "../ui/button";
import { Camera } from "lucide-react@0.487.0";
import { CardOption } from "../design-system/CardOption";

interface DocumentStatus {
  panCard: 'pending' | 'captured' | 'verified';
  aadhaarCard: 'pending' | 'captured' | 'verified';
  udyamAadhaar: 'pending' | 'captured' | 'verified';
}

interface DocumentImages {
  panCard: string | null;
  aadhaarCard: string | null;
  udyamAadhaar: string | null;
}

interface KycStepProps {
  onComplete: () => void;
}

export function KycStep({ onComplete }: KycStepProps) {
  const [documentStatus, setDocumentStatus] = useState<DocumentStatus>({
    panCard: 'pending',
    aadhaarCard: 'pending',
    udyamAadhaar: 'pending'
  });

  const [documentImages, setDocumentImages] = useState<DocumentImages>({
    panCard: null,
    aadhaarCard: null,
    udyamAadhaar: null
  });

  const handleCapture = (documentType: keyof DocumentStatus, imageData?: string) => {
    // If imageData is provided, this was called from the camera
    if (imageData) {
      setDocumentImages(prev => ({
        ...prev,
        [documentType]: imageData
      }));
      
      setDocumentStatus(prev => ({
        ...prev,
        [documentType]: 'captured'
      }));
    } 
    // If no imageData, this was just a regular click (show camera UI)
  };

  const isSubmitEnabled = () => {
    return Object.values(documentStatus).some(status => status !== 'pending');
  };

  const handleSubmit = () => {
    // In a real app, this would validate and submit the documents
    // For demo purposes, we'll just call onComplete
    onComplete();
  };

  const getStatusText = (status: 'pending' | 'captured' | 'verified') => {
    switch (status) {
      case 'pending':
        return '';
      case 'captured':
        return 'Captured';
      case 'verified':
        return 'Verified';
      default:
        return '';
    }
  };

  const getStatusColor = (status: 'pending' | 'captured' | 'verified') => {
    switch (status) {
      case 'pending':
        return '';
      case 'captured':
        return 'bg-status-pending text-status-pending-foreground';
      case 'verified':
        return 'bg-status-completed text-status-completed-foreground';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-medium">KYC Document Verification</h2>
      <p className="text-muted-foreground mb-6">
        Please capture the following documents to verify the customer's identity
      </p>
      
      <div className="space-y-4">
        {/* PAN Card */}
        <CardOption
          title="PAN Card"
          description="Capture PAN Card"
          icon={<Camera size={20} />}
          onClick={() => handleCapture('panCard')}
          onCapture={(imageData) => handleCapture('panCard', imageData)}
          status={getStatusText(documentStatus.panCard)}
          statusColor={getStatusColor(documentStatus.panCard)}
          tooltip="PAN Card is mandatory for loan verification"
          isActive={documentStatus.panCard !== 'pending'}
          capturedImage={documentImages.panCard}
          showCameraButton={true}
        />

        {/* Aadhaar Card */}
        <CardOption
          title="Aadhaar Card"
          description="Capture Aadhaar Card"
          icon={<Camera size={20} />}
          onClick={() => handleCapture('aadhaarCard')}
          onCapture={(imageData) => handleCapture('aadhaarCard', imageData)}
          status={getStatusText(documentStatus.aadhaarCard)}
          statusColor={getStatusColor(documentStatus.aadhaarCard)}
          tooltip="Aadhaar Card is required for customer verification"
          isActive={documentStatus.aadhaarCard !== 'pending'}
          capturedImage={documentImages.aadhaarCard}
          showCameraButton={true}
        />

        {/* Udyam Aadhaar */}
        <CardOption
          title="Udyam Aadhaar"
          description="Capture Udyam Aadhaar Certificate"
          icon={<Camera size={20} />}
          onClick={() => handleCapture('udyamAadhaar')}
          onCapture={(imageData) => handleCapture('udyamAadhaar', imageData)}
          status={getStatusText(documentStatus.udyamAadhaar)}
          statusColor={getStatusColor(documentStatus.udyamAadhaar)}
          tooltip="Required for business loan applications"
          isActive={documentStatus.udyamAadhaar !== 'pending'}
          capturedImage={documentImages.udyamAadhaar}
          showCameraButton={true}
        />
      </div>

      <div className="flex justify-end mt-8 sticky bottom-0 md:relative bg-background md:bg-transparent border-t md:border-0 p-[0px]">
        <Button 
          onClick={handleSubmit} 
          disabled={!isSubmitEnabled()}
          className="w-full md:w-auto"
        >
          Submit Documents
        </Button>
      </div>
    </div>
  );
}