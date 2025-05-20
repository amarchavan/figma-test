
import React, { useState, useEffect } from 'react';
import { Button } from "../ui/button";
import { LoanInput } from "../design-system/LoanInput";
import { BlueSelect } from "../design-system/BlueSelect";
import { Chip } from "../design-system/Chip";
import { ChipGroup } from "../design-system/ChipGroup";
import { lookupPincode } from "../utils/pincode-service";
import { Loader2 } from "lucide-react@0.487.0";

interface AddressDetailsStepProps {
  onComplete: () => void;
}

// Indian states for the dropdown
const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", 
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", 
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", 
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

export function AddressDetailsStep({ onComplete }: AddressDetailsStepProps) {
  // State for form fields
  const [formData, setFormData] = useState({
    addressLine1: '',
    addressLine2: '',
    landmark: '',
    pincode: '',
    city: '',
    state: ''
  });

  // State for form errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // State for pincode lookup
  const [isPincodeLoading, setIsPincodeLoading] = useState(false);
  const [pincodeFound, setPincodeFound] = useState<boolean | null>(null);

  // Address type selection (Office/Communication/Home)
  const [addressType, setAddressType] = useState<string>('Office');

  // Effect to handle pincode changes and auto-populate city and state
  useEffect(() => {
    const pincode = formData.pincode;
    
    // Only proceed if pincode is exactly 6 digits
    if (pincode && pincode.length === 6 && /^\d{6}$/.test(pincode)) {
      setIsPincodeLoading(true);
      setPincodeFound(null);
      
      lookupPincode(pincode)
        .then(result => {
          if (result) {
            // Auto-populate city and state
            setFormData(prev => ({
              ...prev,
              city: result.city,
              state: result.state
            }));
            
            // Clear any errors for city and state
            setErrors(prev => ({
              ...prev,
              city: '',
              state: '',
              pincode: ''
            }));
            
            setPincodeFound(true);
          } else {
            setPincodeFound(false);
            setErrors(prev => ({
              ...prev,
              pincode: 'Invalid pincode. Please check and try again.'
            }));
          }
        })
        .finally(() => {
          setIsPincodeLoading(false);
        });
    } else if (pincode && pincode.length === 6) {
      // If 6 characters but not all digits
      setPincodeFound(false);
      setErrors(prev => ({
        ...prev,
        pincode: 'Pincode must contain only digits'
      }));
    }
  }, [formData.pincode]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Special handling for pincode to ensure it's numeric
    if (name === 'pincode' && value !== '') {
      // Only allow digits
      const numericValue = value.replace(/[^\d]/g, '');
      
      // Update form data with numeric value
      setFormData(prev => ({
        ...prev,
        [name]: numericValue
      }));
      
      // Reset pincode status if we're changing the pincode
      if (numericValue.length !== 6) {
        setPincodeFound(null);
      }
      
      // Clear error if any
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: '' }));
      }
      
      return;
    }
    
    // Normal handling for other fields
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for the field being edited
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleStateChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      state: value
    }));

    // Clear error for state if it exists
    if (errors.state) {
      setErrors(prev => ({
        ...prev,
        state: ''
      }));
    }
  };

  const handleAddressTypeChange = (type: string) => {
    setAddressType(type);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Required field validation
    if (!formData.addressLine1) newErrors.addressLine1 = 'Address Line 1 is required';
    
    if (!formData.pincode) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Please enter a valid 6-digit pincode';
    } else if (pincodeFound === false) {
      newErrors.pincode = 'This pincode was not found in our database';
    }
    
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.state) newErrors.state = 'State is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      console.log('Address form submitted successfully', { ...formData, addressType });
      onComplete();
    } else {
      console.log('Form has errors');
    }
  };

  // Generate pincode right element based on loading/found state
  const getPincodeRightElement = () => {
    if (isPincodeLoading) {
      return <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />;
    } else if (pincodeFound === true) {
      return <div className="text-success">✓</div>;
    } else if (pincodeFound === false) {
      return <div className="text-destructive">✗</div>;
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <h2 className="font-medium">Address Details</h2>
      <p className="text-muted-foreground mb-6">
        Please enter the customer's address information
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="mb-4">
          <ChipGroup label="Address Type" required>
            <Chip 
              selected={addressType === 'Office'}
              onClick={() => handleAddressTypeChange('Office')}
            >
              Office
            </Chip>
            <Chip 
              selected={addressType === 'Communication'}
              onClick={() => handleAddressTypeChange('Communication')}
            >
              Communication
            </Chip>
            <Chip 
              selected={addressType === 'Home'}
              onClick={() => handleAddressTypeChange('Home')}
            >
              Home
            </Chip>
          </ChipGroup>
        </div>

        <LoanInput
          label="Address Line 1"
          name="addressLine1"
          value={formData.addressLine1}
          onChange={handleChange}
          placeholder="Enter street address"
          error={errors.addressLine1}
          required
          clearable
        />

        <LoanInput
          label="Address Line 2"
          name="addressLine2"
          value={formData.addressLine2}
          onChange={handleChange}
          placeholder="Enter apartment, floor, or landmark"
          clearable
        />

        <LoanInput
          label="Landmark"
          name="landmark"
          value={formData.landmark}
          onChange={handleChange}
          placeholder="Enter a nearby landmark"
          clearable
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <LoanInput
            label="Pincode"
            name="pincode"
            value={formData.pincode}
            onChange={handleChange}
            placeholder="Enter 6-digit pincode"
            maxLength={6}
            error={errors.pincode}
            required
            clearable
            rightElement={getPincodeRightElement()}
          />

          <LoanInput
            label="City"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter city name"
            error={errors.city}
            required
            clearable
            disabled={isPincodeLoading}
          />
        </div>

        <BlueSelect
          label="State"
          options={INDIAN_STATES.map(state => ({ label: state, value: state }))}
          value={formData.state}
          onChange={handleStateChange}
          placeholder="Select state"
          error={errors.state}
          required
          disabled={isPincodeLoading}
        />

        <div className="text-xs text-muted-foreground mt-4">
          <p>Enter a 6-digit pincode to auto-populate city and state.</p>
          <p className="mt-1">Example pincodes: 110001 (Delhi), 400001 (Mumbai), 560001 (Bangalore)</p>
        </div>

        <Button 
          type="submit"
          className="w-full mt-8 bg-primary"
          disabled={isPincodeLoading}
        >
          {isPincodeLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : 'Submit'}
        </Button>
      </form>
    </div>
  );
}
