import React, { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Info, Camera } from "lucide-react@0.487.0";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { cn } from "../ui/utils";
import { CameraModal } from "./CameraModal";

export interface CardOptionProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  status?: string;
  statusColor?: string;
  tooltip?: string;
  isActive?: boolean;
  className?: string;
  onCapture?: (imageData: string) => void;
  capturedImage?: string | null;
  showCameraButton?: boolean;
}

export function CardOption({
  title,
  description,
  icon,
  onClick,
  status,
  statusColor,
  tooltip,
  isActive = false,
  className,
  onCapture,
  capturedImage,
  showCameraButton = false,
}: CardOptionProps) {
  const [cameraOpen, setCameraOpen] = useState(false);

  const handleCardClick = () => {
    if (showCameraButton) {
      // If we're showing a dedicated camera button, the card click
      // should just call the onClick handler
      onClick();
    } else if (onCapture) {
      // Otherwise if onCapture is provided, open camera directly
      setCameraOpen(true);
    } else {
      // Fallback to onClick
      onClick();
    }
  };

  const handleCaptureComplete = (imageData: string) => {
    if (onCapture) {
      onCapture(imageData);
    }
  };

  return (
    <>
      <Card 
        className={cn(
          "p-4 transition-all cursor-pointer hover:shadow-md",
          isActive && "bg-muted/30 border-primary/30",
          className
        )} 
        onClick={handleCardClick}
      >
        <div className="flex justify-between items-start">
          <div className="flex gap-3">
            {capturedImage ? (
              <div className="size-10 rounded-full overflow-hidden shrink-0 border-2 border-primary">
                <img 
                  src={capturedImage} 
                  alt={`Captured ${title}`} 
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className={cn(
                "flex items-center justify-center w-10 h-10 rounded-full shrink-0",
                isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
              )}>
                {icon}
              </div>
            )}
            <div>
              <h3 className="text-sm font-medium">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {status && (
              <span className={cn("text-xs py-1 px-3 h-6 inline-flex items-center justify-center rounded-full", statusColor)}>
                {status}
              </span>
            )}
            {showCameraButton && onCapture && (
              <Button 
                variant="outline" 
                size="icon" 
                className="h-8 w-8 text-primary"
                onClick={(e) => {
                  e.stopPropagation();
                  setCameraOpen(true);
                }}
              >
                <Camera size={16} />
              </Button>
            )}
            {tooltip && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8" 
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Info size={16} className="text-muted-foreground" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{tooltip}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </div>
      </Card>

      {onCapture && (
        <CameraModal
          open={cameraOpen}
          onClose={() => setCameraOpen(false)}
          onCapture={handleCaptureComplete}
          title={`Capture ${title}`}
        />
      )}
    </>
  );
}