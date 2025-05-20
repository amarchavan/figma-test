
import React, { useRef, useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Camera, X, RotateCw, CheckCircle, AlertCircle, Maximize, Minimize } from "lucide-react@0.487.0";
import { cn } from "../ui/utils";
import { checkCameraPermission, hasCamera } from "../utils/permissions";
import { useFullscreen } from "../utils/use-fullscreen";

interface CameraModalProps {
  open: boolean;
  onClose: () => void;
  onCapture: (imageData: string) => void;
  title: string;
  documentFullscreen?: boolean;
}

export function CameraModal({ 
  open, 
  onClose, 
  onCapture, 
  title, 
  documentFullscreen = false 
}: CameraModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [isLoading, setIsLoading] = useState(false);
  
  // Use our fullscreen hook
  const { elementRef, isFullscreen, toggle: toggleFullscreen } = useFullscreen(documentFullscreen);

  // Start camera when the modal opens, but prevent rerunning on facingMode changes
  useEffect(() => {
    if (open) {
      startCamera();
    } else {
      stopCamera();
      setCapturedImage(null);
    }
    return () => stopCamera();
  }, [open]); // Removed facingMode dependency to prevent restarting

  // Handle camera switching separately
  useEffect(() => {
    if (open && stream) {
      // Only restart camera if we already have a stream and are switching cameras
      stopCamera();
      startCamera();
    }
  }, [facingMode]);

  const startCamera = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // First check if browser supports getUserMedia
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError("Your browser doesn't support camera access. Please try a different browser.");
        setIsLoading(false);
        return;
      }
      
      // Get camera access directly, and handle permission errors
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });
      
      setStream(mediaStream);
      
      // Connect the stream to the video element
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      
      // More detailed error handling
      if (err instanceof DOMException) {
        switch (err.name) {
          case 'NotAllowedError':
            setError('Camera access was denied. Please check your camera permissions in browser settings and try again.');
            break;
          case 'NotFoundError':
            setError('No camera detected. Please connect a camera and try again.');
            break;
          case 'NotReadableError':
            setError('Camera is in use by another application. Please close other apps using your camera.');
            break;
          case 'AbortError':
            setError('Camera access was cancelled. Please try again.');
            break;
          case 'SecurityError':
            setError('Camera access was blocked due to security restrictions. Try using HTTPS or a different browser.');
            break;
          default:
            setError(`Camera error: ${err.name}. Please try again or use a different browser.`);
        }
      } else {
        setError('An error occurred while accessing the camera. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      
      // Clear video srcObject
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject = null;
      }
    }

    // Make sure to exit fullscreen when stopping camera
    if (isFullscreen) {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(err => console.error("Error exiting fullscreen:", err));
      }
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    if (!context) return;
    
    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Draw the current video frame on the canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convert canvas to data URL
    const imageData = canvas.toDataURL('image/jpeg', 0.8); // Compress to 80% quality
    setCapturedImage(imageData);
    
    // Exit fullscreen if we're in fullscreen mode
    if (isFullscreen) {
      document.exitFullscreen().catch(err => console.error("Error exiting fullscreen:", err));
    }
  };

  const switchCamera = () => {
    setFacingMode(prevMode => prevMode === 'user' ? 'environment' : 'user');
  };

  const confirmCapture = () => {
    if (capturedImage) {
      onCapture(capturedImage);
      onClose();
    }
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    // No need to call startCamera() here as the video stream should still be active
  };
  
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md md:max-w-2xl p-0 rounded-lg overflow-hidden">
        <DialogHeader className={cn(
          "p-4 border-b flex flex-row items-center justify-between",
          isFullscreen && "hidden"
        )}>
          <div>
            <DialogTitle className="text-left text-lg flex items-center gap-2">
              <Camera className="h-5 w-5" />
              {title}
            </DialogTitle>
            <DialogDescription className="text-left text-sm text-muted-foreground">
              Position the document within the camera frame and ensure good lighting
            </DialogDescription>
          </div>
          {/* Removed duplicate close button */}
        </DialogHeader>
        
        <div 
          ref={documentFullscreen ? undefined : elementRef}
          className={cn(
            "camera-container p-0 relative bg-black aspect-[4/3] w-full flex items-center justify-center",
            isFullscreen && !documentFullscreen && "fixed inset-0 z-50 h-screen w-screen aspect-auto"
          )}
        >
          {isLoading ? (
            <div className="text-center p-6">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto"></div>
              <p className="mt-4 text-primary-foreground">Accessing camera...</p>
            </div>
          ) : error ? (
            <div className="text-center p-6 bg-destructive/10 rounded-md">
              <AlertCircle className="h-10 w-10 text-destructive mx-auto mb-2" />
              <p className="text-destructive font-medium">{error}</p>
              <Button onClick={startCamera} className="mt-4">
                Try Again
              </Button>
            </div>
          ) : capturedImage ? (
            <img 
              src={capturedImage} 
              alt="Captured document" 
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted // Add muted to ensure autoplay works consistently
                onCanPlay={(e) => e.currentTarget.play().catch(err => console.error('Error playing video:', err))}
                className={cn(
                  "max-h-full max-w-full object-contain",
                  isFullscreen && "h-full w-full"
                )}
              />
              {!error && !isLoading && (
                <Button
                  variant="outline"
                  size="icon"
                  onClick={toggleFullscreen}
                  className={cn(
                    "absolute left-4 bottom-4 bg-background/80 backdrop-blur-sm hover:bg-background/90 transition-all z-10",
                    isFullscreen && "left-8 bottom-8 h-12 w-12"
                  )}
                >
                  {isFullscreen ? (
                    <Minimize className={cn("h-4 w-4", isFullscreen && "h-6 w-6")} />
                  ) : (
                    <Maximize className={cn("h-4 w-4", isFullscreen && "h-6 w-6")} />
                  )}
                </Button>
              )}
            </>
          )}
          
          {/* Hidden canvas for capturing frames */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Fullscreen controls */}
          {isFullscreen && !capturedImage && !error && !isLoading && (
            <div className="fixed bottom-8 right-8 flex gap-4 z-50">
              <Button
                variant="outline"
                onClick={switchCamera}
                className="bg-background/80 backdrop-blur-sm hover:bg-background/90"
              >
                <RotateCw className="h-4 w-4 mr-2" />
                Switch Camera
              </Button>
              <Button 
                onClick={capturePhoto}
                className="bg-primary"
              >
                Capture Photo
              </Button>
            </div>
          )}
        </div>
        
        {!isFullscreen && (
          <DialogFooter className="p-4 border-t flex flex-row justify-between">
            {capturedImage ? (
              <>
                <Button variant="outline" onClick={retakePhoto}>
                  Retake
                </Button>
                <Button onClick={confirmCapture} className="gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Confirm
                </Button>
              </>
            ) : !error && !isLoading ? (
              <>
                <Button variant="outline" onClick={switchCamera} type="button">
                  <RotateCw className="h-4 w-4 mr-2" />
                  Switch Camera
                </Button>
                <Button onClick={capturePhoto} className="bg-primary">
                  Capture Photo
                </Button>
              </>
            ) : (
              <Button variant="outline" onClick={onClose} className="ml-auto">
                Close
              </Button>
            )}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
