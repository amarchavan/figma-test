"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select@2.1.6";
import { ChevronDownIcon, ChevronUpIcon, CheckIcon } from "lucide-react@0.487.0";
import { cn } from "../ui/utils";

interface ForestSelectProps extends React.ComponentProps<typeof SelectPrimitive.Root> {
  label: string;
  placeholder?: string;
  error?: string;
}

const ForestSelect = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  ForestSelectProps
>(({ label, placeholder, error, children, disabled, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const [hasValue, setHasValue] = React.useState(!!props.value);
  
  // Update hasValue when the value changes
  React.useEffect(() => {
    setHasValue(!!props.value);
  }, [props.value]);
  
  return (
    <SelectPrimitive.Root 
      {...props} 
      onOpenChange={setOpen}
      onValueChange={(value) => {
        setHasValue(!!value);
        if (props.onValueChange) {
          props.onValueChange(value);
        }
      }}
    >
      <div className="relative">
        <ForestSelectTrigger 
          ref={ref} 
          disabled={disabled} 
          error={!!error} 
          open={open}
          hasValue={hasValue}
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          <div
            className={cn(
              "absolute left-3 cursor-text transition-all text-muted-foreground",
              "text-xs top-1"
            )}
          >
            {label}
            {props.required && <span className="ml-1 text-destructive">*</span>}
          </div>
        </ForestSelectTrigger>
        <SelectPrimitive.Portal>
          <ForestSelectContent>
            {children}
          </ForestSelectContent>
        </SelectPrimitive.Portal>
        {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
      </div>
    </SelectPrimitive.Root>
  );
});

ForestSelect.displayName = "ForestSelect";

const ForestSelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
    error?: boolean;
    open?: boolean;
    hasValue?: boolean;
  }
>(({ className, children, error, open, hasValue, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "group relative flex w-full min-w-0 rounded-md border border-border bg-input-background",
      "hover:bg-white hover:shadow-[0_4px_12px_rgba(48,60,4,0.15)] active:bg-white",
      "transition-all outline-none",
      "data-[state=open]:bg-white data-[state=open]:shadow-[0_4px_12px_rgba(48,60,4,0.15)]",
      "data-[state=open]:border-ring data-[state=open]:ring-[3px] data-[state=open]:ring-ring/30",
      error && "border-destructive ring-destructive/20",
      props.disabled && "opacity-50 cursor-not-allowed hover:shadow-none data-[state=open]:shadow-none",
      open && "bg-white shadow-[0_4px_12px_rgba(48,60,4,0.15)] border-ring ring-[3px] ring-ring/30",
      hasValue ? "h-16 pb-1 pt-6" : "h-14 py-1 pt-5 pb-1", // Adjust height and padding for value
      className
    )}
    {...props}
  >
    <div className={cn(
      "flex flex-1 items-center text-foreground px-3",
      hasValue && "text-[18px] font-bold" // Make selected value bold and larger
    )}>
      {children}
    </div>
    <SelectPrimitive.Icon asChild>
      <ChevronDownIcon className="size-4 opacity-50 mr-3" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));

ForestSelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

const ForestSelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Content
    ref={ref}
    className={cn(
      "bg-white text-foreground z-50 min-w-[8rem] overflow-hidden rounded-md border border-border shadow-[0_4px_12px_rgba(48,60,4,0.15)]",
      "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
      "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      position === "popper" &&
        "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
      className
    )}
    position={position}
    {...props}
  >
    <ForestSelectScrollUpButton />
    <SelectPrimitive.Viewport 
      className={cn(
        "p-1",
        position === "popper" &&
          "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
      )}
    >
      {children}
    </SelectPrimitive.Viewport>
    <ForestSelectScrollDownButton />
  </SelectPrimitive.Content>
));

ForestSelectContent.displayName = SelectPrimitive.Content.displayName;

const ForestSelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-pointer select-none items-center rounded-sm py-2 px-3 text-sm outline-none",
      "focus:bg-accent focus:text-accent-foreground hover:bg-muted",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
      className
    )}
    {...props}
  >
    <span className="absolute right-2 flex h-3.5 w-3.5 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <CheckIcon className="size-4" />
      </SelectPrimitive.ItemIndicator>
    </span>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));

ForestSelectItem.displayName = SelectPrimitive.Item.displayName;

const ForestSelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn("flex cursor-default items-center justify-center py-1", className)}
    {...props}
  >
    <ChevronUpIcon className="size-4" />
  </SelectPrimitive.ScrollUpButton>
));

ForestSelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

const ForestSelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn("flex cursor-default items-center justify-center py-1", className)}
    {...props}
  >
    <ChevronDownIcon className="size-4" />
  </SelectPrimitive.ScrollDownButton>
));

ForestSelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;

const ForestSelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn("py-1.5 px-2 text-sm font-medium text-muted-foreground", className)}
    {...props}
  />
));

ForestSelectLabel.displayName = SelectPrimitive.Label.displayName;

const ForestSelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn("-mx-1 my-1 h-px bg-border", className)}
    {...props}
  />
));

ForestSelectSeparator.displayName = SelectPrimitive.Separator.displayName;

export {
  ForestSelect,
  ForestSelectContent,
  ForestSelectItem,
  ForestSelectLabel,
  ForestSelectSeparator,
  ForestSelectTrigger,
};