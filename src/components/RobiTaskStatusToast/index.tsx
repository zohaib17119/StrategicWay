import { useEffect, useCallback, useRef, useState } from 'react';
import SocketService from 'src/Services/socket.service';
import Styles from './styles.module.scss';

type RobiTaskStatus = 'processing' | 'completed' | 'failed';

interface RobiTaskNotification {
  id: string;
  taskId: string;
  taskTitle: string;
  status: RobiTaskStatus;
  step: string;
  resultId?: string;
  timestamp: number;
}

const AUTO_DISMISS_MS = 5000;

function RobiStatusIcon({ status }: { status: RobiTaskStatus }) {
  if (status === 'processing') {
    return (
      <span className={Styles.spinner} aria-label="Processing">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeDasharray="28" strokeDashoffset="10" />
        </svg>
      </span>
    );
  }
  if (status === 'completed') {
    return (
      <span className={Styles.iconCompleted} aria-label="Completed">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 8l4 4 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }
  return (
    <span className={Styles.iconFailed} aria-label="Failed">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function RobiTaskStatusToast() {
  const [notifications, setNotifications] = useState<RobiTaskNotification[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const scheduleAutoDismiss = useCallback((notifId: string) => {
    if (timersRef.current.has(notifId)) {
      clearTimeout(timersRef.current.get(notifId)!);
    }
    const timer = setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== notifId));
      timersRef.current.delete(notifId);
    }, AUTO_DISMISS_MS);
    timersRef.current.set(notifId, timer);
  }, []);

  const dismiss = useCallback((notifId: string) => {
    if (timersRef.current.has(notifId)) {
      clearTimeout(timersRef.current.get(notifId)!);
      timersRef.current.delete(notifId);
    }
    setNotifications((prev) => prev.filter((n) => n.id !== notifId));
  }, []);

  useEffect(() => {
    const handleRobiTaskStatus = (payload: any) => {
      if (!payload?.taskId) return;
      const notifId = payload.taskId;
      const status: RobiTaskStatus = payload.status || 'processing';

      setNotifications((prev) => {
        const existing = prev.find((n) => n.id === notifId);
        if (existing) {
          return prev.map((n) =>
            n.id === notifId
              ? {
                  ...n,
                  status,
                  step: payload.step || n.step,
                  taskTitle: payload.taskTitle || n.taskTitle,
                  resultId: payload.resultId ?? n.resultId,
                  timestamp: Date.now(),
                }
              : n,
          );
        }
        const newNotif: RobiTaskNotification = {
          id: notifId,
          taskId: payload.taskId,
          taskTitle: payload.taskTitle || 'Task',
          status,
          step: payload.step || '',
          resultId: payload.resultId,
          timestamp: Date.now(),
        };
        // Keep max 5 notifications
        return [newNotif, ...prev].slice(0, 5);
      });

      if (status === 'completed' || status === 'failed') {
        scheduleAutoDismiss(notifId);
      }
    };

    SocketService.on('robi-task-status', handleRobiTaskStatus);
    return () => {
      SocketService.off('robi-task-status', handleRobiTaskStatus);
    };
  }, [scheduleAutoDismiss]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current.clear();
    };
  }, []);

  if (notifications.length === 0) return null;

  return (
    <div className={Styles.container} aria-live="polite" aria-label="Robi task notifications">
      {notifications.map((notif) => (
        <div
          key={notif.id}
          className={`${Styles.toast} ${Styles[notif.status]}`}
          role="status"
        >
          <div className={Styles.header}>
            <div className={Styles.headerLeft}>
              <RobiStatusIcon status={notif.status} />
              <span className={Styles.robiLabel}>Robi</span>
            </div>
            <button
              className={Styles.closeBtn}
              onClick={() => dismiss(notif.id)}
              aria-label="Dismiss"
            >
              ×
            </button>
          </div>
          {notif.taskTitle && (
            <div className={Styles.taskTitle} title={notif.taskTitle}>
              {notif.taskTitle}
            </div>
          )}
          <div className={Styles.step}>{notif.step}</div>
        </div>
      ))}
    </div>
  );
}
