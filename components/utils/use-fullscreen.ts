import { useState, useEffect, useRef } from 'react';

export function useFullscreen<T extends HTMLElement = HTMLDivElement>(targetDocument = false) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const elementRef = useRef<T | null>(null);

  // Check if browser supports fullscreen
  const isFullscreenSupported = () => {
    return (
      document.fullscreenEnabled ||
      // @ts-ignore
      document.webkitFullscreenEnabled ||
      // @ts-ignore
      document.mozFullScreenEnabled ||
      // @ts-ignore
      document.msFullscreenEnabled
    );
  };

  // Check if an element or document is in fullscreen mode
  const isElementFullscreen = (element: HTMLElement | null) => {
    if (targetDocument) {
      return (
        document.fullscreenElement !== null ||
        // @ts-ignore
        document.webkitFullscreenElement !== null ||
        // @ts-ignore
        document.mozFullScreenElement !== null ||
        // @ts-ignore
        document.msFullscreenElement !== null
      );
    }
    
    if (!element) return false;
    
    return (
      document.fullscreenElement === element ||
      // @ts-ignore
      document.webkitFullscreenElement === element ||
      // @ts-ignore
      document.mozFullScreenElement === element ||
      // @ts-ignore
      document.msFullscreenElement === element
    );
  };

  // Enter fullscreen
  const enterFullscreen = async () => {
    try {
      if (targetDocument) {
        // Request fullscreen on the document element (entire browser)
        const docElement = document.documentElement;
        
        if (docElement.requestFullscreen) {
          await docElement.requestFullscreen();
        } else if ((docElement as any).webkitRequestFullscreen) {
          await (docElement as any).webkitRequestFullscreen();
        } else if ((docElement as any).mozRequestFullScreen) {
          await (docElement as any).mozRequestFullScreen();
        } else if ((docElement as any).msRequestFullscreen) {
          await (docElement as any).msRequestFullscreen();
        }
      } else {
        // Request fullscreen on a specific element
        const element = elementRef.current;
        if (!element) return;
        
        if (element.requestFullscreen) {
          await element.requestFullscreen();
        } else if ((element as any).webkitRequestFullscreen) {
          await (element as any).webkitRequestFullscreen();
        } else if ((element as any).mozRequestFullScreen) {
          await (element as any).mozRequestFullScreen();
        } else if ((element as any).msRequestFullscreen) {
          await (element as any).msRequestFullscreen();
        }
      }
    } catch (error) {
      console.error('Failed to enter fullscreen:', error);
    }
  };

  // Exit fullscreen
  const exitFullscreen = async () => {
    if (!isFullscreen) return;
    
    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        await (document as any).webkitExitFullscreen();
      } else if ((document as any).mozCancelFullScreen) {
        await (document as any).mozCancelFullScreen();
      } else if ((document as any).msExitFullscreen) {
        await (document as any).msExitFullscreen();
      }
    } catch (error) {
      console.error('Failed to exit fullscreen:', error);
    }
  };

  // Toggle fullscreen
  const toggle = async () => {
    if (isFullscreen) {
      await exitFullscreen();
    } else {
      await enterFullscreen();
    }
  };

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (targetDocument) {
        setIsFullscreen(
          document.fullscreenElement !== null ||
          // @ts-ignore
          document.webkitFullscreenElement !== null ||
          // @ts-ignore
          document.mozFullScreenElement !== null ||
          // @ts-ignore
          document.msFullscreenElement !== null
        );
      } else {
        const element = elementRef.current;
        setIsFullscreen(isElementFullscreen(element));
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, [targetDocument]);

  // Clean up fullscreen when component unmounts
  useEffect(() => {
    return () => {
      if (isFullscreen) {
        exitFullscreen();
      }
    };
  }, [isFullscreen]);

  return {
    elementRef,
    isFullscreen,
    isSupported: isFullscreenSupported(),
    enter: enterFullscreen,
    exit: exitFullscreen,
    toggle
  };
}