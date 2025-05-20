
import React from "react";
import { cn } from "../ui/utils";
import { Check } from "lucide-react";

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  icon?: React.ReactNode;
  isSelected?: boolean;
  showCheckmark?: boolean;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
}

export function Chip({
  className,
  label,
  icon,
  isSelected = false,
  showCheckmark = true,
  size = "md",
  onClick,
  ...props
}: ChipProps) {
  // Size variants
  const sizeClasses = {
    sm: "h-8 px-3 text-xs",
    md: "h-11 px-4 text-sm",
    lg: "h-12 px-5 text-base",
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-lg transition-all cursor-pointer select-none",
        sizeClasses[size],
        "justify-center flex-1 md:flex-none",
        isSelected
          ? "bg-primary text-primary-foreground shadow-sm" 
          : "bg-muted/50 border border-muted hover:bg-muted text-foreground",
        isSelected ? "font-bold" : "font-medium",
        className
      )}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      {...props}
    >
      {icon && (
        <span
          className={cn(
            "flex items-center justify-center",
            isSelected ? "text-primary-foreground" : "text-muted-foreground"
          )}
        >
          {icon}
        </span>
      )}
      <span className={isSelected ? "text-[18px]" : ""}>{label}</span>
      {isSelected && showCheckmark && <Check className="w-4 h-4 ml-1" />}
    </div>
  );
}
