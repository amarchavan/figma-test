import React, { useState } from 'react';
import { BlueInput } from "../design-system/BlueInput";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { cn } from "../ui/utils";
import { Check, Store, Warehouse, Briefcase } from "lucide-react@0.487.0";
import { Chip } from "../design-system/Chip";
import { ChipGroup } from "../design-system/ChipGroup";

interface BusinessDetailsStepProps {
  onComplete?: () => void;
}

type BusinessCategory = 'retail' | 'wholesale' | 'service';

interface CategoryOption {
  id: BusinessCategory;
  label: string;
  icon: React.ReactNode;
}

export function BusinessDetailsStep({ onComplete }: BusinessDetailsStepProps) {
  const [formData, setFormData] = useState({
    businessName: '',
    annualTurnover: '',
    currentStock: '',
    businessVintage: '',
    declaredAMC: ''
  });
  
  const [selectedCategory, setSelectedCategory] = useState<BusinessCategory | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Category options with icons
  const categoryOptions: CategoryOption[] = [
    { id: 'retail', label: 'Retail', icon: <Store className="h-4 w-4" /> },
    { id: 'wholesale', label: 'Wholesale', icon: <Warehouse className="h-4 w-4" /> },
    { id: 'service', label: 'Service', icon: <Briefcase className="h-4 w-4" /> }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleCategorySelect = (category: BusinessCategory) => {
    setSelectedCategory(category);
    
    // Clear category error if any
    if (errors.category) {
      setErrors((prev) => ({
        ...prev,
        category: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business name is required';
    }
    
    if (!selectedCategory) {
      newErrors.category = 'Please select a business category';
    }
    
    if (!formData.annualTurnover.trim()) {
      newErrors.annualTurnover = 'Annual turnover is required';
    } else if (isNaN(Number(formData.annualTurnover.replace(/[$,]/g, '')))) {
      newErrors.annualTurnover = 'Please enter a valid amount';
    }
    
    if (!formData.currentStock.trim()) {
      newErrors.currentStock = 'Current stock amount is required';
    } else if (isNaN(Number(formData.currentStock.replace(/[$,]/g, '')))) {
      newErrors.currentStock = 'Please enter a valid amount';
    }
    
    if (!formData.businessVintage.trim()) {
      newErrors.businessVintage = 'Business vintage is required';
    } else if (isNaN(Number(formData.businessVintage))) {
      newErrors.businessVintage = 'Please enter a valid number of years';
    }
    
    if (!formData.declaredAMC.trim()) {
      newErrors.declaredAMC = 'Declared AMC is required';
    } else if (isNaN(Number(formData.declaredAMC.replace(/[$,]/g, '')))) {
      newErrors.declaredAMC = 'Please enter a valid amount';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm() && onComplete) {
      onComplete();
    }
  };

  const formatCurrency = (value: string) => {
    // Only format if it's a valid number
    if (!value || isNaN(Number(value.replace(/[$,]/g, '')))) return value;
    
    // Remove existing $ and commas, then format
    const num = Number(value.replace(/[$,]/g, ''));
    return `$${num.toLocaleString('en-US')}`;
  };

  return (
    <div className="space-y-6 pb-16 md:pb-12 relative">
      <div className="hidden md:block">
        <h2 className="font-medium mb-1">Business Details</h2>
        <p className="text-muted-foreground mb-6">
          Please provide information about your business to determine loan eligibility
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Business Name */}
        <BlueInput
          label="Business Name"
          name="businessName"
          placeholder="Enter your business name"
          value={formData.businessName}
          onChange={handleChange}
          error={errors.businessName}
          required
        />
        
        {/* Business Category */}
        <div className="space-y-2">
          <label className="font-medium">
            Business Category <span className="text-destructive">*</span>
          </label>
          
          <ChipGroup
            options={categoryOptions}
            value={selectedCategory}
            onChange={handleCategorySelect}
            size="md"
            error={errors.category}
            direction="horizontal"
          />
        </div>
        
        {/* Annual Turnover */}
        <BlueInput
          label="Annual Turnover"
          name="annualTurnover"
          placeholder="$ Enter annual turnover"
          value={formData.annualTurnover}
          onChange={(e) => {
            // Format as currency on blur
            const value = e.target.value.startsWith('$') ? 
              e.target.value : 
              formatCurrency(e.target.value);
            
            setFormData((prev) => ({
              ...prev,
              annualTurnover: value
            }));
            
            if (errors.annualTurnover) {
              setErrors((prev) => ({
                ...prev,
                annualTurnover: ''
              }));
            }
          }}
          error={errors.annualTurnover}
          required
        />
        
        {/* Current Stock */}
        <BlueInput
          label="Current Stock in Amount"
          name="currentStock"
          placeholder="$ Enter current stock value"
          value={formData.currentStock}
          onChange={(e) => {
            // Format as currency on blur
            const value = e.target.value.startsWith('$') ? 
              e.target.value : 
              formatCurrency(e.target.value);
            
            setFormData((prev) => ({
              ...prev,
              currentStock: value
            }));
            
            if (errors.currentStock) {
              setErrors((prev) => ({
                ...prev,
                currentStock: ''
              }));
            }
          }}
          error={errors.currentStock}
          required
        />
        
        {/* Business Vintage */}
        <BlueInput
          label="Business Vintage"
          name="businessVintage"
          placeholder="Years in business"
          value={formData.businessVintage}
          onChange={handleChange}
          error={errors.businessVintage}
          required
        />
        
        {/* Declared AMC */}
        <BlueInput
          label="Declared AMC"
          name="declaredAMC" 
          placeholder="$ Enter declared AMC"
          value={formData.declaredAMC}
          onChange={(e) => {
            // Format as currency on blur
            const value = e.target.value.startsWith('$') ? 
              e.target.value : 
              formatCurrency(e.target.value);
            
            setFormData((prev) => ({
              ...prev,
              declaredAMC: value
            }));
            
            if (errors.declaredAMC) {
              setErrors((prev) => ({
                ...prev,
                declaredAMC: ''
              }));
            }
          }}
          error={errors.declaredAMC}
          required
        />
        
        {/* Submit Button (Desktop) */}
        <div className="pt-4 hidden md:block">
          <Button type="submit" className="w-full">
            Submit
          </Button>
        </div>
      </form>
      
      {/* Mobile Fixed Button */}
      <div className="fixed left-0 right-0 bottom-0 bg-background border-t p-4 md:hidden z-10">
        <Button 
          onClick={handleSubmit}
          className="w-full"
        >
          Submit
        </Button>
      </div>
    </div>
  );
}