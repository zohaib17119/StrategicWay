import React, { useRef, useEffect, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import Heading from "src/components/common/Heading";

// ---- Types ----
export type TrafficSlice = { key: string; value: number };

export type TrafficSourcesDonutProps = {
    title?: string;
    rangeLabel?: string;
    data: TrafficSlice[]; // e.g., [{ key: 'LinkedIn', value: 0 }, ...]
    total?: number; // optional; will be computed if not passed
    colors?: string[]; // optional custom colors, length >= data.length
};

// ---- Helpers ----
const defaultPalette = [
    "#233849", // LinkedIn
    "#1E70A0", // Direct
    "#2494ac", // Organic Search 
    "#000000", // Other Social
];

function sum(values: number[]) {
    return values.reduce((a, b) => a + (b || 0), 0);
}

function formatShort(n: number): string {
    if (n === 0) return "0";
    const abs = Math.abs(n);
    if (abs >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}b`;
    if (abs >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}m`;
    if (abs >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
    return `${n}`;
}

const tooltipBox: React.CSSProperties = {
    background: "rgba(255,255,255,0.95)",
    padding: "8px 10px",
    borderRadius: 10,
    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
    border: "1px solid #e5e7eb",
};


const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const p = payload[0];
    const value: number = p?.value ?? 0;
    const label: string = p?.payload?.key ?? "";
    const percent: number = p?.payload?.percent ?? 0;
    return (
        <div style={tooltipBox}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{label}</div>
            <div style={{ fontSize: 12, color: "#475569" }}>{formatShort(value)} • {(percent * 100).toFixed(1)}%</div>
        </div>
    );
};
const Bullet = ({ backgroundColor, size = "10px", }: { backgroundColor: string; size?: string; }) => {
    return (
        <div className="CirecleBullet"
            style={{
                backgroundColor,
                width: size,
                height: size,
                borderRadius: size,
                margin: "3px 0px 0px 8px",
            }}
        ></div>
    );
};

export default function SocialStrategyTrafficSourcesGraph({
    title = "TRAFFIC SOURCES",
    rangeLabel = "Last 30 Days",
    data,
    total,
    colors = defaultPalette,
}: TrafficSourcesDonutProps) {
    const computedTotal = total ?? sum(data.map((d) => d.value));
    const safeData = data.map((d) => ({ ...d, value: d.value || 0 }));
    const allZero = computedTotal === 0 || safeData.every((d) => d.value === 0);
    
    const containerRef = useRef<HTMLDivElement>(null);
    const [radii, setRadii] = useState({ innerRadius: 80, outerRadius: 120 });
    
    useEffect(() => {
        const updateRadii = () => {
            if (containerRef.current) {
                const width = containerRef.current.offsetWidth;
                if (width < 370) {
                    setRadii({ innerRadius: 55, outerRadius: 85 });
                } else {
                    setRadii({ innerRadius: 80, outerRadius: 120 });
                }
            }
        };
        
        updateRadii();
        const resizeObserver = new ResizeObserver(updateRadii);
        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }
        return () => resizeObserver.disconnect();
    }, []);

    return (
        <div className="card-body" ref={containerRef}>
            <div className="d-flex flex-column justify-content-between align-items-center gap-1">
                <Heading label={title} variant="heading3" />
                <div className="text-muted small d-flex align-items-center gap-1">
                    <span>{rangeLabel}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" opacity="0.7"><path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
            </div>

            <div className="row g-4 align-items-center">
                <div className="col-12" style={{ height: 270 }}>
                    <div className="position-relative w-100 h-100">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={safeData}
                                    dataKey="value"
                                    nameKey="key"
                                    innerRadius={radii.innerRadius}
                                    outerRadius={radii.outerRadius}
                                    stroke="#e5e7eb"
                                    strokeOpacity={0.5}
                                    paddingAngle={2}
                                    isAnimationActive
                                >
                                    {safeData.map((entry, idx) => (
                                        <Cell key={`slice-${idx}`} fill={colors[idx % colors.length]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>

                        {/* Center total label */}
                        <div
                            className="position-absolute top-50 start-50 translate-middle text-center"
                            aria-hidden
                        >
                            <div className="fw-bold" style={{ fontSize: 'clamp(16px, 7vw, 32px)', color: "#0f172a" }}>
                                {formatShort(computedTotal)}
                            </div>
                        </div>
                    </div>
                    {allZero && (
                        <div className="text-center mt-2 text-muted small">No traffic recorded for the selected range.</div>
                    )}
                </div>

                {/* Legend */}
                <ul className="d-flex flex-wrap mt-2 justify-content-center" style={{ listStyle: 'none', padding: 0, margin: '8px 0 0 0' }}>
                    {safeData.map((d, i) => (
                        <li key={d.key} className="dflexCenter align-items-start score" style={{ width: '50%', padding: '2px 4px' }}>
                            <Bullet backgroundColor={colors[i % colors.length]} size="10px" />
                            <div className="BulletLabel">
                                <div className="graphik-reg" style={{ fontSize: 'clamp(10px, 2.5vw, 14px)', lineHeight: '1.3' }}>{d.key}</div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
