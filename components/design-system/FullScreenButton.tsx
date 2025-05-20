import React from 'react';
import { Maximize, Minimize } from "lucide-react@0.487.0";
import { Button } from "../ui/button";
import { cn } from "../ui/utils";
import { useFullscreen } from "../utils/use-fullscreen";

interface FullScreenButtonProps {
  className?: string;
  targetRef?: React.RefObject<HTMLElement>;
  documentFullscreen?: boolean;
}

export function FullScreenButton({ 
  className, 
  targetRef, 
  documentFullscreen = false 
}: FullScreenButtonProps) {
  const { elementRef, isFullscreen, toggle } = useFullscreen(documentFullscreen);

  // Use the provided targetRef if available, otherwise use our internal ref
  const ref = targetRef || elementRef;
  
  return (
    <div
      ref={documentFullscreen ? undefined : (targetRef ? undefined : elementRef as React.RefObject<HTMLDivElement>)}
      className="contents"
    >
      <Button
        variant="outline"
        size="icon"
        onClick={toggle}
        className={cn(
          "fixed left-4 bottom-4 bg-background/80 backdrop-blur-sm hover:bg-background/90 z-40 shadow-md transition-all",
          isFullscreen && "left-8 bottom-8 h-12 w-12",
          className
        )}
        aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
      >
        {isFullscreen ? (
          <Minimize className={cn("h-4 w-4", isFullscreen && "h-5 w-5")} />
        ) : (
          <Maximize className={cn("h-4 w-4", isFullscreen && "h-5 w-5")} />
        )}
      </Button>
    </div>
  );
}