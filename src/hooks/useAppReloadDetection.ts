import { useEffect } from 'react';
import { useAppDispatch } from 'src/store';
import { resetAllAdminFilters } from 'src/store/apps/adminFilters';

const APP_START_TIME_KEY = 'stretegic_app_start_time';
const APP_RELOAD_THRESHOLD = 1000; // 1 second

/**
 * Hook to detect app reload and reset filters when necessary
 * Should be called once in your main App component or root component
 */
export const useAppReloadDetection = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const checkAppReload = () => {
      try {
        // Clear chunk-reload flag on successful boot
        sessionStorage.removeItem('reloaded-on-chunk-error');
        const appStartTime = localStorage.getItem(APP_START_TIME_KEY);
        const currentTime = Date.now();
        
        if (!appStartTime || (currentTime - parseInt(appStartTime)) > APP_RELOAD_THRESHOLD) {
          // This is an app reload, reset all filters
          dispatch(resetAllAdminFilters());
          localStorage.setItem(APP_START_TIME_KEY, currentTime.toString());
        }
      } catch (error) {
        // If any error occurs, treat as reload and reset
        dispatch(resetAllAdminFilters());
        localStorage.setItem(APP_START_TIME_KEY, Date.now().toString());
      }
    };

    checkAppReload();
  }, [dispatch]);
};

/**
 * Hook specifically for admin filter components
 * Returns whether this is the initial app load (filters should be reset)
 */
export const useAdminFilterInit = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Set app navigation state to indicate we're navigating within the app
    const markNavigation = () => {
      localStorage.setItem(APP_START_TIME_KEY, Date.now().toString());
    };

    markNavigation();
    
    // Update timestamp on any user interaction to mark as navigation
    const handleUserInteraction = () => {
      localStorage.setItem(APP_START_TIME_KEY, Date.now().toString());
    };

    // Listen for user interactions that indicate navigation
    window.addEventListener('click', handleUserInteraction);
    window.addEventListener('keydown', handleUserInteraction);

    return () => {
      window.removeEventListener('click', handleUserInteraction);
      window.removeEventListener('keydown', handleUserInteraction);
    };
  }, [dispatch]);
};
