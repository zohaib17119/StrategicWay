/**
 * Centralized Camera Permission Manager
 * Handles camera permissions intelligently without repeated requests
 */

interface PermissionCache {
  camera: boolean | null;
  microphone: boolean | null;
  lastChecked: number;
}

class CameraPermissionManager {
  private cache: PermissionCache = {
    camera: null,
    microphone: null,
    lastChecked: 0
  };

  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  /**
   * Check camera permission without requesting it
   * Uses browser's permission API if available
   */
  async checkCameraPermission(): Promise<boolean> {
    // Return cached result if still valid
    if (this.cache.camera !== null && (Date.now() - this.cache.lastChecked) < this.CACHE_DURATION) {
      return this.cache.camera;
    }

    try {
      if (navigator.permissions) {
        const permissionStatus = await navigator.permissions.query({ name: 'camera' as PermissionName });
        
        if (permissionStatus.state === 'granted') {
          this.cache.camera = true;
          this.cache.lastChecked = Date.now();
          return true;
        } else if (permissionStatus.state === 'denied') {
          this.cache.camera = false;
          this.cache.lastChecked = Date.now();
          return false;
        }
      }

      // If permission status is not determined, check devices without requesting
      const devices = await navigator.mediaDevices.enumerateDevices();
      const hasVideoDevice = devices.some(device => device.kind === 'videoinput');
      
      this.cache.camera = hasVideoDevice;
      this.cache.lastChecked = Date.now();
      return hasVideoDevice;
    } catch (err) {
      console.warn('Camera permission check failed:', err);
      this.cache.camera = false;
      this.cache.lastChecked = Date.now();
      return false;
    }
  }

  /**
   * Request camera permission only when explicitly needed
   * This will trigger permission dialog if not already granted
   */
  async requestCameraPermission(): Promise<boolean> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach(track => track.stop());
      
      this.cache.camera = true;
      this.cache.lastChecked = Date.now();
      return true;
    } catch (err) {
      console.warn('Camera permission request failed:', err);
      this.cache.camera = false;
      this.cache.lastChecked = Date.now();
      return false;
    }
  }

  /**
   * Check microphone permission without requesting it
   */
  async checkMicrophonePermission(): Promise<boolean> {
    // Return cached result if still valid
    if (this.cache.microphone !== null && (Date.now() - this.cache.lastChecked) < this.CACHE_DURATION) {
      return this.cache.microphone;
    }

    try {
      if (navigator.permissions) {
        const permissionStatus = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        
        if (permissionStatus.state === 'granted') {
          this.cache.microphone = true;
          this.cache.lastChecked = Date.now();
          return true;
        } else if (permissionStatus.state === 'denied') {
          this.cache.microphone = false;
          this.cache.lastChecked = Date.now();
          return false;
        }
      }

      const devices = await navigator.mediaDevices.enumerateDevices();
      const hasAudioDevice = devices.some(device => device.kind === 'audioinput');
      
      this.cache.microphone = hasAudioDevice;
      this.cache.lastChecked = Date.now();
      return hasAudioDevice;
    } catch (err) {
      console.warn('Microphone permission check failed:', err);
      this.cache.microphone = false;
      this.cache.lastChecked = Date.now();
      return false;
    }
  }

  /**
   * Request microphone permission only when explicitly needed
   */
  async requestMicrophonePermission(): Promise<boolean> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      
      this.cache.microphone = true;
      this.cache.lastChecked = Date.now();
      return true;
    } catch (err) {
      console.warn('Microphone permission request failed:', err);
      this.cache.microphone = false;
      this.cache.lastChecked = Date.now();
      return false;
    }
  }

  /**
   * Clear permission cache (useful for testing or when permissions change)
   */
  clearCache(): void {
    this.cache = {
      camera: null,
      microphone: null,
      lastChecked: 0
    };
  }

  /**
   * Get current cached permission status
   */
  getCachedPermissions(): PermissionCache {
    return { ...this.cache };
  }
}

// Export singleton instance
export const cameraPermissionManager = new CameraPermissionManager();
export default cameraPermissionManager;
