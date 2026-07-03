import axios from "axios";
import React, { useEffect, useState, useRef } from "react";

/**
 * <WolframImage query="integrate x^2" />
 * - Frontend ko sirf query pata hoti hai.
 * - Component backend endpoint /api/wolfram/simple-image?i=... ko call karta hai.
 * - Loading state + error state handle.
 * - Image clone as Blob URL (no direct upstream URL in DevTools).
 */
export default function WolframImage({
    query,
    className = '',
    style = {},
    alt = "Wolfram result",
}) {
    const [src, setSrc] = useState(null);         // object URL for cloned image
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState(null);
    const revokeRef = useRef(null);
    useEffect(() => {
        if (!query) {
            setSrc(null);
            setErr("Missing query");
            return;
        }
        let cancelled = false;
        setLoading(true);
        setErr(null);
        (async () => {
            try {
                // Axios POST request to backend API
                const endpoint = `${import.meta.env.VITE_APP_BASE_URL}/tutor-ai/image-clone`;
                const response = await axios.post(endpoint, {
                    query
                }, {
                    responseType: "blob", // important to get binary image data
                    timeout: 10000,
                });
                const blob = response.data;
                const objUrl = URL.createObjectURL(blob);
                if (cancelled) {
                    URL.revokeObjectURL(objUrl);
                    return;
                }
                if (revokeRef.current) URL.revokeObjectURL(revokeRef.current);
                revokeRef.current = objUrl;
                setSrc(objUrl);
            } catch (e) {
                if (!cancelled) setErr(e.message || "Failed to load image");
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
            if (revokeRef.current) {
                URL.revokeObjectURL(revokeRef.current);
                revokeRef.current = null;
            }
        };
    }, [query]);

    return (
        <div
            className={className}
            style={{
                ...style,
                width: "100%",
                display: "grid",
                placeItems: "center",
                borderRadius: 8,
            }}
        >
            {loading && (
                <div style={{ padding: 12, fontSize: 14 }}>
                    Loading…
                </div>
            )}

            {!loading && err && (
                <div style={{ padding: 12, color: "#b00", fontSize: 14 }}>
                    {/* Error: {err} */}
                    <code>{query}</code>
                </div>
            )}

            {!loading && !err && src && (
                <img
                    src={src}
                    alt={alt}
                    style={{ display: "block", width: "100%", height: "auto" }}
                    draggable={false}           // prevent drag revealing originals
                    onContextMenu={(e) => e.preventDefault()} // optional: soften right-click save
                />
            )}
        </div>
    );
}