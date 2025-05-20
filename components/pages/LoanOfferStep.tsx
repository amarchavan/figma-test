import React, { useState } from "react";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Pencil, Info } from "lucide-react@0.487.0";
import { Badge } from "../ui/badge";
import { cn } from "../ui/utils";
import { ImageWithFallback } from "../figma/ImageWithFallback";

// Import bank logos from the Figma assets
import imgHDFC from "figma:asset/6a50343bca21e2da4bd42a01d9f739fca76d350a.png";
import imgICICI from "figma:asset/fd531e249d853cae060d3b0d070f2e8616b83178.png";
import imgABC from "figma:asset/7ceab749e0acb3f4cb17905b3ba8e230a1e1b2e0.png";

interface BankOffer {
  id: string;
  name: string;
  logo: string;
  loanAmount: string;
  totalRepayment: string;
}

interface TenureOption {
  id: string;
  label: string;
  months: number;
}

interface LoanOfferStepProps {
  onComplete?: () => void;
}

export function LoanOfferStep({
  onComplete,
}: LoanOfferStepProps) {
  const [selectedBank, setSelectedBank] =
    useState<string>("hdfc");
  const [selectedTenure, setSelectedTenure] =
    useState<string>("9months");
  const [loanAmount, setLoanAmount] =
    useState<string>("$25,000");
  const [termsAccepted, setTermsAccepted] =
    useState<boolean>(false);

  const handleProceed = () => {
    if (onComplete) {
      onComplete();
    }
  };

  const tenureOptions: TenureOption[] = [
    { id: "3months", label: "3 months", months: 3 },
    { id: "6months", label: "6 months", months: 6 },
    { id: "9months", label: "9 months", months: 9 },
    { id: "12months", label: "12 months", months: 12 },
  ];

  const bankOffers: BankOffer[] = [
    {
      id: "hdfc",
      name: "HDFC",
      logo: imgHDFC,
      loanAmount: "$24,000",
      totalRepayment: "$26,225.92",
    },
    {
      id: "icici",
      name: "ICICI",
      logo: imgICICI,
      loanAmount: "$23,500",
      totalRepayment: "$25,679.55",
    },
    {
      id: "abc",
      name: "ABC",
      logo: imgABC,
      loanAmount: "$24,500",
      totalRepayment: "$26,772.29",
    },
  ];

  return (
    <div className="space-y-6 pb-16 md:pb-12 relative">
      <div className="hidden md:block">
        <h2 className="font-medium mb-1">Loan Offer</h2>
        <p className="text-muted-foreground mb-6">
          Select your preferred loan offer and tenure
        </p>
      </div>

      {/* Loan Amount Summary */}
      <Card className="w-full mb-4">
        <CardContent className="p-0">
          <div className="flex items-center justify-between py-1.5 px-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                Loan Amount
              </span>
              <span className="font-bold text-[18px]">{loanAmount}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
            >
              <Pencil className="h-3 w-3 text-muted-foreground" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tenure Selection */}
      <div className="mb-6">
        <Label className="mb-3 block">Select Loan Tenure</Label>
        <div className="flex flex-wrap gap-3">
          {tenureOptions.map((tenure) => (
            <button
              key={tenure.id}
              className={cn(
                "h-9 px-3 rounded-lg transition-all flex-1 md:flex-none",
                selectedTenure === tenure.id
                  ? "bg-white border-2 border-primary text-primary shadow-sm text-[18px] font-bold"
                  : "border-2 border-muted text-muted-foreground hover:bg-background text-sm font-medium"
              )}
              onClick={() => setSelectedTenure(tenure.id)}
            >
              {tenure.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bank Offers */}
      <div className="space-y-3">
        {bankOffers.map((bank) => (
          <Card
            key={bank.id}
            onClick={() => setSelectedBank(bank.id)}
            className={cn(
              "w-full overflow-hidden transition-all border cursor-pointer",
              selectedBank === bank.id
                ? "border-primary shadow-md bg-white"
                : "bg-muted/30 border-muted hover:shadow-md",
            )}
          >
            <CardHeader className="p-0 border-b bg-white">
              <div className="flex items-center justify-between py-2 px-3">
                <div className="flex items-center gap-1">
                  <Checkbox
                    checked={selectedBank === bank.id}
                    className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                    // Prevent propagation to avoid double-toggling when clicking directly on checkbox
                    onClick={(e) => e.stopPropagation()}
                    onCheckedChange={() =>
                      setSelectedBank(bank.id)
                    }
                  />
                  <div className="h-5 flex items-center ml-1">
                    <ImageWithFallback
                      src={bank.logo}
                      alt={bank.name}
                      className="h-full"
                    />
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-5 w-5"
                  // Prevent propagation to avoid card selection when clicking info button
                  onClick={(e) => {
                    e.stopPropagation();
                    // Add info action here
                  }}
                >
                  <Info className="h-3 w-3 text-muted-foreground" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row w-full">
                <div className="flex-1 py-2 px-3 border-b md:border-b-0 md:border-r">
                  <div className="text-xs text-muted-foreground">
                    Loan Amount
                  </div>
                  <div className={cn(
                    "transition-all",
                    selectedBank === bank.id 
                      ? "font-bold text-[18px]" 
                      : "font-semibold"
                  )}>
                    {bank.loanAmount}
                  </div>
                </div>
                <div className="flex-1 py-2 px-3">
                  <div className="text-xs text-muted-foreground">
                    Total Repayment Amount
                  </div>
                  <div className={cn(
                    "transition-all",
                    selectedBank === bank.id 
                      ? "font-bold text-[18px]" 
                      : "font-semibold"
                  )}>
                    {bank.totalRepayment}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Terms and Conditions */}
      <div className="pt-4">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="terms"
            checked={termsAccepted}
            onCheckedChange={(checked) =>
              setTermsAccepted(checked as boolean)
            }
            className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
          />
          <Label htmlFor="terms" className="text-sm">
            I agree to the{" "}
            <span className="text-accent cursor-pointer">
              Terms & Conditions
            </span>
          </Label>
        </div>
      </div>

      {/* Fixed Bottom Action Button */}
      <div className="fixed left-0 right-0 bottom-0 bg-background border-t p-4 md:hidden z-10">
        <Button
          className="w-full"
          disabled={!termsAccepted || !selectedBank}
          onClick={handleProceed}
        >
          Proceed
        </Button>
      </div>

      {/* Desktop Action Button */}
      <div className="hidden md:block mt-6">
        <Button
          className="w-full"
          disabled={!termsAccepted || !selectedBank}
          onClick={handleProceed}
        >
          Proceed
        </Button>
      </div>
    </div>
  );
}