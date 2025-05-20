"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch@1.1.3";
import { cn } from "../ui/utils";

interface ForestSwitchProps extends React.ComponentProps<typeof SwitchPrimitive.Root> {
  onText?: string;
  offText?: string;
}

export const ForestSwitch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  ForestSwitchProps
>(({ className, onText = "ON", offText = "OFF", ...props }, ref) => {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer relative inline-flex h-6 w-16 shrink-0 items-center rounded-full border border-transparent transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-switch-background focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80",
        className
      )}
      {...props}
      ref={ref}
    >
      {/* Labels container */}
      <div className="absolute inset-0 flex items-center justify-between px-[7px] text-[10px] font-semibold">
        {/* ON Text - on left side */}
        <span className="text-primary-foreground z-10">
          {onText}
        </span>
        
        {/* OFF Text - on right side */}
        <span className="text-card-foreground z-10">
          {offText}
        </span>
      </div>
      
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-5 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0 z-20 backdrop-blur-sm",
          "bg-white/90 border border-white/10 shadow-md",
        )}
      />
    </SwitchPrimitive.Root>
  );
});

ForestSwitch.displayName = "ForestSwitch";