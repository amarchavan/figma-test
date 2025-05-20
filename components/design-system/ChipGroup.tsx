
import React from "react";
import { Chip, ChipProps } from "./Chip";
import { cn } from "../ui/utils";

export interface ChipOption {
  id: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface ChipGroupProps {
  options?: ChipOption[];
  value?: string | null;
  onChange?: (value: string) => void;
  size?: ChipProps["size"];
  showCheckmark?: boolean;
  error?: string;
  required?: boolean;
  className?: string;
  chipClassName?: string;
  direction?: "horizontal" | "vertical";
  label?: string;
  children?: React.ReactNode;
}

export function ChipGroup({
  options,
  value,
  onChange,
  size = "md",
  showCheckmark = true,
  error,
  required,
  className,
  chipClassName,
  direction = "horizontal",
  label,
  children
}: ChipGroupProps) {
  const handleSelect = (optionId: string) => {
    onChange?.(optionId);
  };

  return (
    <div className="space-y-2">
      {label && (
        <div className="text-sm font-medium mb-2">
          {label}
          {required && <span className="ml-1 text-destructive">*</span>}
        </div>
      )}
      <div 
        className={cn(
          direction === "horizontal" ? "flex flex-wrap gap-3" : "flex flex-col gap-2",
          className
        )}
      >
        {options ? options.map((option) => (
          <Chip
            key={option.id}
            label={option.label}
            icon={option.icon}
            isSelected={value === option.id}
            onClick={() => handleSelect(option.id)}
            showCheckmark={showCheckmark}
            size={size}
            className={cn(
              option.disabled && "opacity-50 cursor-not-allowed",
              chipClassName
            )}
            aria-disabled={option.disabled}
          />
        )) : children}
      </div>
      
      {error && (
        <p className="text-sm text-destructive mt-1">{error}</p>
      )}
    </div>
  );
}
