import { useEffect, useRef, useCallback } from 'react';

export const useTimeout = (callback, delay) => {
    const savedCallback = useRef(callback);
    const timeoutId = useRef(null);
    const start = useRef(null);
    const remaining = useRef(delay);

    const clear = useCallback(() => {
        if (timeoutId.current) {
            clearTimeout(timeoutId.current);
            timeoutId.current = null;
        }
    }, []);

    const pause = useCallback(() => {
        clear();
        remaining.current -= Date.now() - start.current;
    }, [clear]);

    const resume = useCallback(() => {
        start.current = Date.now();
        clear();
        timeoutId.current = setTimeout(savedCallback.current, remaining.current);
    }, [clear]);

    useEffect(() => {
        savedCallback.current = callback;
    }, [callback]);

    useEffect(() => {
        if (delay === null) return;

        start.current = Date.now();
        timeoutId.current = setTimeout(savedCallback.current, delay);

        return clear;
    }, [delay, clear]);

    return { pause, resume };
};
