
"use client";

import * as React from "react";
import { cn } from "./utils";
import { X } from "lucide-react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
    clearable?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, clearable, onChange, value: propValue, defaultValue, placeholder, ...props }, ref) => {
    // Track if component is controlled
    const isControlled = propValue !== undefined;
    
    // State for uncontrolled component only
    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue?.toString() || '');
    
    // Get the current value based on whether it's controlled or not
    const value = isControlled ? propValue?.toString() || '' : uncontrolledValue;
    
    // Has value state depends on the current value
    const hasValue = !!value;
    
    // When field is empty, don't show placeholder
    const effectivePlaceholder = hasValue ? placeholder : '';
    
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

    const showClearButton = clearable && hasValue && !props.disabled;

    return (
      <div className="relative w-full">
        <input
          type={type}
          data-slot="input"
          ref={ref}
          value={value}
          onChange={handleChange}
          placeholder={effectivePlaceholder}
          className={cn(
            "w-full flex min-w-0 rounded-md border bg-white px-3",
            "outline-none transition-colors",
            "file:border-0 file:bg-transparent",
            "focus:border-primary focus:ring-2 focus:ring-primary/20",
            "disabled:cursor-not-allowed disabled:opacity-70 disabled:bg-muted",
            "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
            hasValue ? "py-3 font-bold" : "py-2",
            showClearButton ? "pr-8" : "",
            className
          )}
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
    );
  }
);

Input.displayName = "Input";

export { Input };
