import { useEffect, useState, useRef } from 'react';
import SocketService from 'src/Services/socket.service';

interface StatusLoaderProps {
  heygenAppear: boolean;
  currentSessionIdRef: React.MutableRefObject<string | null>;
}

interface StatusMessage {
  status: string;
  message: string;
  timestamp: string;
}

export const StatusLoader = ({ heygenAppear, currentSessionIdRef }: StatusLoaderProps) => {
  const [statusQueue, setStatusQueue] = useState<StatusMessage[]>([]);
  const [currentStatus, setCurrentStatus] = useState<StatusMessage | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const queueTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastStatusRef = useRef<StatusMessage | null>(null);
  const lastStatusAtRef = useRef<number>(0);

  // Process status queue - show one at a time
  useEffect(() => {
    if (statusQueue.length > 0 && !currentStatus) {
      // Show first status in queue
      const nextStatus = statusQueue[0];
      setCurrentStatus(nextStatus);
      setIsVisible(true);
      setStatusQueue((prev) => prev.slice(1));

      // Auto-hide after 2 seconds if status is "complete"
      if (nextStatus.status === 'complete') {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
          setIsVisible(false);
          setCurrentStatus(null);
        }, 2000);
      } else {
        // For other statuses, keep visible until next status arrives
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      }
    }
  }, [statusQueue, currentStatus]);

  // Clear current status when queue has next item
  useEffect(() => {
    if (statusQueue.length > 0 && currentStatus) {
      // Clear current status to show next one
      if (queueTimeoutRef.current) {
        clearTimeout(queueTimeoutRef.current);
      }
      queueTimeoutRef.current = setTimeout(() => {
        setCurrentStatus(null);
        setIsVisible(false);
      }, 300); // Small delay for smooth transition
    }
  }, [statusQueue.length, currentStatus]);

  // Socket listener for status updates
  useEffect(() => {
    if (!heygenAppear) return;

    const socket = SocketService.connect();

    const handleStatusUpdate = (data: any) => {
      // Check session match
      if (data.sessionId === currentSessionIdRef.current) {
        console.log('📊 [StatusLoader] Status update received:', data.status, data.message);
        
        const statusMessage: StatusMessage = {
          status: data.status || 'processing',
          message: data.message || 'Processing...',
          timestamp: data.timestamp || new Date().toISOString()
        };

        // Throttle duplicate status updates to reduce UI churn
        const now = Date.now();
        if (
          lastStatusRef.current &&
          lastStatusRef.current.status === statusMessage.status &&
          lastStatusRef.current.message === statusMessage.message &&
          now - lastStatusAtRef.current < 300
        ) {
          return;
        }
        lastStatusRef.current = statusMessage;
        lastStatusAtRef.current = now;

        // Add to queue
        setStatusQueue((prev) => [...prev, statusMessage]);
      }
    };

    socket.on('presentation-status-update', handleStatusUpdate);

    return () => {
      socket.off('presentation-status-update', handleStatusUpdate);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (queueTimeoutRef.current) {
        clearTimeout(queueTimeoutRef.current);
      }
    };
  }, [heygenAppear, currentSessionIdRef]);

  // Don't render if HeyGen is not visible or no status
  if (!heygenAppear || !isVisible || !currentStatus) {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        pointerEvents: 'none' // Don't block clicks
      }}
    >
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: '16px',
          padding: '16px 24px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          minWidth: '200px',
          animation: 'fadeIn 0.3s ease-in-out'
        }}
      >
        {/* Spinner */}
        <div
          style={{
            width: '16px',
            height: '16px',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            borderTop: '2px solid rgba(255, 255, 255, 0.9)',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite'
          }}
        />
        
        {/* Status Text */}
        <span
          style={{
            color: 'rgba(255, 255, 255, 0.95)',
            fontSize: '13px',
            fontWeight: 500,
            letterSpacing: '0.02em',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
          }}
        >
          {currentStatus.message}
        </span>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};
