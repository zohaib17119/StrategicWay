/**
 * Preload critical images to improve LCP
 */

const criticalImages = [
  'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sidebarImage.png',
  // Add more critical images here
];

export function preloadCriticalImages() {
  if (typeof window === 'undefined') return;

  criticalImages.forEach((src) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    link.setAttribute('fetchpriority', 'high');
    document.head.appendChild(link);
  });
}

// Auto-run on module load
if (typeof window !== 'undefined') {
  // Use requestIdleCallback if available, otherwise setTimeout
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => preloadCriticalImages());
  } else {
    setTimeout(preloadCriticalImages, 1);
  }
}
