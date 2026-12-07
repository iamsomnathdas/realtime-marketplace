import { useEffect, useRef, useState } from "react";

/**
 * Subscribe to the live viewer count of an item.
 *
 * Opens a WebSocket to `ws/items/<id>/` and keeps `viewers`
 * up to date. Reconnects with backoff while the page stays open.
 */
const useItemViewers = (itemId) => {
    const [viewers, setViewers] = useState(null);
    const [connected, setConnected] = useState(false);
    const socketRef = useRef(null);
    const retryRef = useRef(0);
    const timerRef = useRef(null);

    useEffect(() => {
        if (!itemId) return undefined;

        let cancelled = false;

        const connect = () => {
            if (cancelled) return;

            const protocol = window.location.protocol === "https:" ? "wss" : "ws";
            const socket = new WebSocket(
                `${protocol}://${window.location.host}/ws/items/${itemId}/`
            );

            socketRef.current = socket;

            socket.onopen = () => {
                retryRef.current = 0;
                setConnected(true);
            };

            socket.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    if (data.type === "viewer_count") {
                        setViewers(data.viewers);
                    }
                } catch {
                    // Ignore malformed frames.
                }
            };

            socket.onclose = () => {
                setConnected(false);
                if (cancelled) return;

                retryRef.current += 1;
                const delay = Math.min(
                    1000 * 2 ** retryRef.current,
                    15000
                );
                timerRef.current = setTimeout(connect, delay);
            };
        };

        connect();

        return () => {
            cancelled = true;
            clearTimeout(timerRef.current);
            if (socketRef.current) {
                socketRef.current.close();
            }
        };
    }, [itemId]);

    return { viewers, connected };
};

export default useItemViewers;
