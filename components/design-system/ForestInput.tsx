
"use client";

import * as React from "react";
import { cn } from "../ui/utils";
import { X } from "lucide-react";

interface ForestInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  error?: string;
  clearable?: boolean;
}

export const ForestInput = React.forwardRef<HTMLInputElement, ForestInputProps>(
  ({ className, label, error, id, required, disabled, clearable, onChange, value: propValue, defaultValue, placeholder, ...props }, ref) => {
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
    
    const inputId = id || `forest-input-${React.useId()}`;
    const showClearButton = clearable && hasValue && !disabled;
    
    return (
      <div className="relative">
        <div
          className={cn(
            "group relative flex w-full min-w-0 rounded-md border border-border bg-white transition-all",
            "hover:border-primary/50 hover:shadow-[0_4px_12px_rgba(48,60,4,0.15)]",
            isFocused && "border-ring ring-[3px] ring-ring/30 shadow-[0_8px_16px_rgba(48,60,4,0.25)]",
            error && "border-destructive ring-destructive/20",
            disabled && "opacity-50 cursor-not-allowed hover:shadow-none",
            hasValue || isFocused ? "h-20" : "h-14", // Reduced height when focused or has value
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
            {required && <span className="ml-1 text-destructive">*</span>}
          </label>
          
          <input
            id={inputId}
            ref={ref}
            disabled={disabled}
            required={required}
            value={value}
            placeholder={effectivePlaceholder}
            className={cn(
              "peer w-full h-full bg-transparent px-4 outline-none text-foreground",
              "transition-colors disabled:cursor-not-allowed active:bg-transparent",
              "focus:bg-transparent z-10",
              showClearButton ? "pr-10" : "",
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
        </div>
        
        {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
      </div>
    );
  }
);

ForestInput.displayName = "ForestInput";
