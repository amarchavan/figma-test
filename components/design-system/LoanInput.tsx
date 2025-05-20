
"use client";

import * as React from "react";
import { cn } from "../ui/utils";
import { Search, X, ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/button";

interface LoanInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  error?: string;
  clearable?: boolean;
  maxLength?: number;
  showCount?: boolean;
  searchable?: boolean;
  dropdown?: boolean;
  verify?: boolean;
  yesNo?: boolean;
  rightElement?: React.ReactNode;
}

export const LoanInput = React.forwardRef<HTMLInputElement, LoanInputProps>(
  ({ 
    className,
    label,
    error,
    id,
    required,
    disabled,
    clearable,
    maxLength,
    showCount,
    searchable,
    dropdown,
    verify,
    yesNo,
    rightElement,
    onChange,
    value: propValue,
    defaultValue,
    placeholder,
    ...props 
  }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false);
    
    // Track if component is controlled
    const isControlled = propValue !== undefined;
    
    // State for uncontrolled component only
    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue?.toString() || '');
    
    // Get the current value based on whether it's controlled or not
    const value = isControlled ? propValue?.toString() || '' : uncontrolledValue;
    
    // Has value state depends on the current value
    const hasValue = !!value;
    
    // Always show placeholder when focused
    const effectivePlaceholder = isFocused ? placeholder : '';
    
    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      props.onFocus?.(e);
    };
    
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      props.onBlur?.(e);
    };
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      // For uncontrolled component, update internal state
      if (!isControlled) {
        setUncontrolledValue(e.target.value);
      }
      
      // Always call parent onChange if provided
      onChange?.(e);
    };
    
    const handleClear = () => {
      // For uncontrolled component, update internal state
      if (!isControlled) {
        setUncontrolledValue('');
      }
      
      // Create a synthetic event for onChange
      const syntheticEvent = {
        target: { value: '', name: props.name },
        currentTarget: { value: '', name: props.name }
      } as React.ChangeEvent<HTMLInputElement>;
      
      onChange?.(syntheticEvent);
    };
    
    const inputId = id || `loan-input-${React.useId()}`;
    
    const showClearButton = clearable && hasValue && !disabled;
    const showCharCount = showCount && maxLength && !disabled;
    
    return (
      <div className="relative">
        <div
          className={cn(
            "group relative flex w-full min-w-0 rounded-md border border-border bg-white transition-all",
            "hover:border-primary/50 hover:shadow-[0_4px_12px_rgba(7,73,148,0.15)]",
            isFocused && "border-ring ring-[3px] ring-ring/30 bg-white shadow-[0_8px_16px_rgba(7,73,148,0.25)]",
            error && "border-destructive ring-destructive/20",
            disabled && "opacity-50 cursor-not-allowed hover:shadow-none",
            hasValue || isFocused ? "h-20" : "h-14", // Reduced height when focused or has value
            yesNo ? "pr-[100px]" : "",
            className
          )}
        >
          <label
            htmlFor={inputId}
            className={cn(
              "absolute left-3 cursor-text transition-all text-muted-foreground",
              isFocused || hasValue 
                ? "top-2 text-[12px]" /* Reduced from top-3 to top-2 (4px reduction) */
                : "top-1/2 -translate-y-1/2 text-base"
            )}
          >
            {label}
            {required && !hasValue && <span className="ml-1 text-destructive">*</span>}
          </label>
          
          <div className="flex items-center relative w-full">
            {searchable && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Search size={18} />
              </div>
            )}
            
            <input
              id={inputId}
              ref={ref}
              disabled={disabled}
              required={required}
              maxLength={maxLength}
              value={value}
              placeholder={effectivePlaceholder}
              className={cn(
                "peer w-full h-full bg-transparent outline-none text-foreground",
                "transition-all",
                "disabled:cursor-not-allowed",
                "focus:bg-transparent z-10",
                searchable ? "pl-9" : "pl-4",
                (clearable || showCharCount || dropdown || verify || rightElement) ? "pr-10" : "pr-4",
                "placeholder:text-[20px] placeholder:font-bold", // Make placeholder match value font size
                hasValue || isFocused
                  ? "text-[20px] font-bold pt-9 pb-0" // Reduced from pt-10 to pt-9 to match label position change
                  : "pt-5 pb-1"
              )}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handleChange}
              {...props}
            />
            
            {showClearButton && (
              <button 
                type="button"
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
                tabIndex={-1}
              >
                <X size={16} />
              </button>
            )}
            
            {rightElement && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                {rightElement}
              </div>
            )}
            
            {dropdown && !showClearButton && !rightElement && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col text-muted-foreground">
                <ChevronUp size={14} className="mb-[2px]" />
                <ChevronDown size={14} className="mt-[2px]" />
              </div>
            )}
            
            {verify && !showClearButton && !rightElement && !dropdown && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <Button 
                  size="sm" 
                  className="h-8 text-xs flex items-center bg-primary text-primary-foreground"
                >
                  <CheckCircle2 size={14} className="mr-1" /> Verify
                </Button>
              </div>
            )}
            
            {yesNo && (
              <div className="absolute right-1 top-1/2 -translate-y-1/2 flex">
                <Button 
                  size="sm" 
                  className="h-8 w-12 text-xs bg-primary text-primary-foreground mr-1"
                >
                  Yes
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  className="h-8 w-12 text-xs border-primary text-primary"
                >
                  No
                </Button>
              </div>
            )}
          </div>
          
          {showCharCount && (
            <div className="absolute right-3 bottom-1 text-xs text-muted-foreground">
              {value.length}/{maxLength}
            </div>
          )}
        </div>
        
        {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
      </div>
    );
  }
);

LoanInput.displayName = "LoanInput";
