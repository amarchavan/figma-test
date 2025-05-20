
/**
 * Checks if camera permissions are available
 * @returns Promise<boolean> indicating if camera is available
 */
export async function checkCameraPermission(): Promise<boolean> {
  try {
    // Check if permissions API exists
    if (!navigator.permissions || !navigator.permissions.query) {
      // Fallback to directly trying to access the camera
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        // Important: Stop tracks immediately to release camera
        stream.getTracks().forEach(track => track.stop());
        return true;
      } catch (err) {
        return false;
      }
    }
    
    // Use the permissions API if available
    const result = await navigator.permissions.query({ name: 'camera' as PermissionName });
    return result.state === 'granted' || result.state === 'prompt';
  } catch (err) {
    console.error('Error checking camera permissions:', err);
    return false;
  }
}

/**
 * Detects if the device has a camera
 * @returns Promise<boolean> indicating if a camera is available
 */
export async function hasCamera(): Promise<boolean> {
  try {
    // Check if mediaDevices API is supported
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
      return false;
    }
    
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices.some(device => device.kind === 'videoinput');
  } catch (err) {
    console.error('Error detecting camera:', err);
    return false;
  }
}
