import { useState, useEffect } from 'react';

export function useOffline() {
  const [isOnline, setIsOnline] = useState(true);
  const [pendingActions, setPendingActions] = useState<number>(0);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  function queueAction(action: () => Promise<void>) {
    if (!navigator.onLine) {
      setPendingActions(prev => prev + 1);
      const handler = () => {
        action().finally(() => {
          setPendingActions(prev => Math.max(0, prev - 1));
          window.removeEventListener('online', handler);
        });
      };
      window.addEventListener('online', handler);
    } else {
      action();
    }
  }

  return { isOnline, pendingActions, queueAction };
}
