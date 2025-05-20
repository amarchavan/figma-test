import React, { useState } from 'react';
import { cn } from "../ui/utils";
import { ForestInput } from "../design-system/ForestInput";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { CheckCircle2, Circle, Menu, X, ChevronLeft, ChevronRight } from "lucide-react@0.487.0";
import { LoanOfferStep } from "./LoanOfferStep";
import { BusinessDetailsStep } from "./BusinessDetailsStep";
import { KycStep } from "./KycStep";
import { KycDocumentation } from "./KycDocumentation";
import { AddressDetailsStep } from "./AddressDetailsStep";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "../ui/sheet";

type LoanStep = 
  | "mobile-verification"
  | "kyc"
  | "business-details"
  | "address-details"
  | "loan-offer"
  | "bank-details"
  | "final-offer";

interface StepInfo {
  id: LoanStep;
  title: string;
  number: number;
}

const STEPS: StepInfo[] = [
  { id: "mobile-verification", title: "Mobile Verification", number: 1 },
  { id: "kyc", title: "KYC", number: 2 },
  { id: "business-details", title: "Business Details", number: 3 },
  { id: "address-details", title: "Address Details", number: 4 },
  { id: "loan-offer", title: "Loan Offer", number: 5 },
  { id: "bank-details", title: "Bank Details", number: 6 },
  { id: "final-offer", title: "Final Offer", number: 7 },
];

export function LoanApplication() {
  const [activeStep, setActiveStep] = useState<LoanStep>("kyc");
  const [completedSteps, setCompletedSteps] = useState<LoanStep[]>(["mobile-verification"]);
  const [formData, setFormData] = useState({
    customerName: "John Doe",
    mobileNumber: "9876543210"
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSendOTP = () => {
    console.log("Sending OTP to", formData.mobileNumber);
    // In a real implementation, this would make an API call to send an OTP
    
    // Mark this step as completed for demo purposes
    if (!completedSteps.includes("mobile-verification")) {
      setCompletedSteps([...completedSteps, "mobile-verification"]);
    }
  };

  const isStepCompleted = (stepId: LoanStep) => {
    return completedSteps.includes(stepId);
  };

  const activeStepIndex = STEPS.findIndex(step => step.id === activeStep);
  const nextStep = activeStepIndex < STEPS.length - 1 ? STEPS[activeStepIndex + 1].id : null;
  const prevStep = activeStepIndex > 0 ? STEPS[activeStepIndex - 1].id : null;

  const handleNextStep = () => {
    if (nextStep) {
      setActiveStep(nextStep);
    }
  };

  const handlePrevStep = () => {
    if (prevStep) {
      setActiveStep(prevStep);
    }
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case "mobile-verification":
        return (
          <div className="space-y-6">
            <h2 className="font-medium">Mobile Verification</h2>
            <p className="text-muted-foreground mb-6">
              Please enter customer details to begin the loan application process
            </p>
            <div className="space-y-4">
              <ForestInput
                label="Customer Name"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Enter customer's full name"
                required
              />
              <ForestInput
                label="Mobile Number"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="Enter 10-digit mobile number"
                required
              />
              <Button 
                onClick={handleSendOTP}
                disabled={!formData.customerName || !formData.mobileNumber}
                className="w-full mt-4"
              >
                Send OTP
              </Button>
            </div>
          </div>
        );
      case "kyc":
        return (
          <KycStep 
            onComplete={() => {
              if (!completedSteps.includes("kyc")) {
                setCompletedSteps([...completedSteps, "kyc"]);
              }
              setActiveStep("business-details");
            }}
          />
        );
      case "business-details":
        return (
          <BusinessDetailsStep 
            onComplete={() => {
              if (!completedSteps.includes("business-details")) {
                setCompletedSteps([...completedSteps, "business-details"]);
              }
              setActiveStep("address-details");
            }}
          />
        );
      case "address-details":
        return (
          <AddressDetailsStep
            onComplete={() => {
              if (!completedSteps.includes("address-details")) {
                setCompletedSteps([...completedSteps, "address-details"]);
              }
              setActiveStep("loan-offer");
            }}
          />
        );
      case "loan-offer":
        return (
          <LoanOfferStep 
            onComplete={() => {
              if (!completedSteps.includes("loan-offer")) {
                setCompletedSteps([...completedSteps, "loan-offer"]);
              }
              setActiveStep("bank-details");
            }} 
          />
        );
      // Other steps would be implemented similarly
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full py-12">
            <div className="bg-muted/50 rounded-full p-6 mb-4">
              <CheckCircle2 className="w-12 h-12 text-primary/60" />
            </div>
            <h3>Step Content Coming Soon</h3>
            <p className="text-muted-foreground text-center mt-2">
              This step is under development. Please select "Mobile Verification", "KYC", or "Business Details" to continue.
            </p>
          </div>
        );
    }
  };

  // Find the active step info
  const currentStep = STEPS.find(step => step.id === activeStep) || STEPS[0];

  return (
    <div className="relative">
      {/* Mobile Stepper - Only visible on mobile */}
      <div className="md:hidden mb-4 bg-background sticky top-0 z-30 pb-2 border-b-2 border-border-white">
        <div className="flex items-center justify-between mb-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[260px] p-0">
              <div className="p-6 border-b-2 border-border-white">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium">Application Steps</h3>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <X className="h-4 w-4" />
                    </Button>
                  </SheetClose>
                </div>
                <p className="text-sm text-muted-foreground">Navigate through the loan application process</p>
              </div>
              
              <div className="p-4 space-y-2">
                {STEPS.map((step, index) => (
                  <React.Fragment key={step.id}>
                    <SheetClose asChild>
                      <StepItem 
                        step={step}
                        isActive={activeStep === step.id}
                        isCompleted={isStepCompleted(step.id)}
                        onClick={() => setActiveStep(step.id)}
                      />
                    </SheetClose>
                    {index < STEPS.length - 1 && (
                      <div className="ml-[18px] h-6 w-0.5 bg-muted"></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </SheetContent>
          </Sheet>

          <div className="text-center">
            <div className="text-xs text-muted-foreground">Step {currentStep.number} of {STEPS.length}</div>
            <div className="font-medium">{currentStep.title}</div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8"
              onClick={handlePrevStep}
              disabled={!prevStep}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8"
              onClick={handleNextStep}
              disabled={!nextStep}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {/* Mobile Stepper Indicators */}
        <div className="flex justify-center gap-1.5 px-2 py-1">
          {STEPS.map((step) => (
            <div 
              key={step.id}
              className={cn(
                "h-1.5 rounded-full transition-all",
                activeStep === step.id 
                  ? "bg-primary w-5" 
                  : isStepCompleted(step.id)
                    ? "bg-status-completed w-3"
                    : "bg-muted w-3"
              )}
            />
          ))}
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
        {/* First Column - Steps (Hidden on mobile) */}
        <div className="hidden md:block bg-background rounded-lg p-6 shadow-sm border-2 border-border-white">
          <h2 className="mb-6 font-medium">Application Steps</h2>
          <div className="space-y-2">
            {STEPS.map((step, index) => (
              <React.Fragment key={step.id}>
                <StepItem 
                  step={step}
                  isActive={activeStep === step.id}
                  isCompleted={isStepCompleted(step.id)}
                  onClick={() => setActiveStep(step.id)}
                />
                {index < STEPS.length - 1 && (
                  <div className="ml-[18px] h-6 w-0.5 bg-muted"></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Second Column - Dynamic Content */}
        <div className="bg-background rounded-lg p-6 shadow-sm border-2 border-border-white">
          {renderStepContent()}
        </div>

        {/* Third Column - Information (Hidden on mobile) */}
        <div className="hidden md:block bg-background rounded-lg p-6 shadow-sm border-2 border-border-white">
          {activeStep === "kyc" ? (
            <>
              <h2 className="mb-4 font-medium">KYC Documentation Guidelines</h2>
              <KycDocumentation />
            </>
          ) : (
            <>
              <h2 className="mb-4 font-medium">Relationship Manager Guidelines</h2>
              <div className="prose prose-sm">
                <p className="text-muted-foreground mb-4">
                  In the realm of digital loan applications, the RM's touch transforms data into opportunity.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>Accuracy as the bedrock, ensuring every digit and document reflects truth.</li>
                  <li>Compliance as the compass, navigating regulations with unwavering diligence.</li>
                  <li>Technology as the tool, mastered for seamless and secure processing.</li>
                  <li>Customer-centric, guided with clarity and care.</li>
                  <li>Risk-aware, vigilant in threat detection.</li>
                </ul>
              </div>

              <div className="mt-8 p-4 bg-muted/50 rounded-md">
                <h3 className="text-sm font-medium mb-2">Need Help?</h3>
                <p className="text-sm text-muted-foreground">
                  For assistance with loan applications or troubleshooting, contact our support team at 
                  <span className="text-primary"> support@forestloans.com</span>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

interface StepItemProps {
  step: StepInfo;
  isActive: boolean;
  isCompleted: boolean;
  onClick: () => void;
}

function StepItem({ step, isActive, isCompleted, onClick }: StepItemProps) {
  return (
    <div 
      className={cn(
        "flex items-center justify-between p-3 rounded-md cursor-pointer transition-all",
        isActive 
          ? "bg-primary text-primary-foreground" 
          : isCompleted
            ? "text-primary hover:bg-muted/70"
            : "hover:bg-muted"
      )}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div 
          className={cn(
            "flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-all",
            isActive 
              ? "bg-primary-foreground text-primary border-2 border-primary-foreground" 
              : isCompleted
                ? "bg-primary/10 text-primary border-2 border-primary"
                : "bg-muted text-muted-foreground border border-muted-foreground/30"
          )}
        >
          {isCompleted ? (
            <CheckCircle2 className="w-5 h-5" />
          ) : (
            <span>{step.number}</span>
          )}
        </div>
        <span className={cn(
          "font-medium transition-colors",
          isCompleted && !isActive && "text-primary"
        )}>
          {step.title}
        </span>
      </div>
      
      {/* Status Badge */}
      <Badge
        className={cn(
          "text-xs font-medium transition-all",
          isActive 
            ? "bg-primary text-primary-foreground border-transparent"
            : isCompleted 
              ? "bg-status-completed text-status-completed-foreground border-transparent" 
              : "bg-status-pending text-status-pending-foreground border-transparent"
        )}
      >
        {isActive ? "Active" : isCompleted ? "Completed" : "Pending"}
      </Badge>
    </div>
  );
}