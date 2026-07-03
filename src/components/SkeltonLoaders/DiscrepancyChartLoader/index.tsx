import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const chartWidth = 800;
const chartHeight = 220;
const gridLines = 5;
const dotCount = 18;

const DiscrepancyChartLoader = () => {
  // Generate grid lines with skeleton shimmer overlays
  const grid = Array.from({ length: gridLines }, (_, i) => {
    const y = 20 + (i * (chartHeight - 40) / (gridLines - 1));
    return (
      <g key={i}>
        <rect
          x={40}
          y={y}
          width={chartWidth - 60}
          height={2}
          fill="#f0f0f0"
          rx={1}
        />
        {/* Skeleton shimmer overlay for grid line */}
        <foreignObject x={40} y={y - 2} width={chartWidth - 60} height={6} style={{ pointerEvents: 'none' }}>
          <Skeleton height={6} width={chartWidth - 60} borderRadius={3} style={{ opacity: 0.5 }} />
        </foreignObject>
      </g>
    );
  });

  // No chart lines, only grid

  // Dots for legend
  const dots = Array.from({ length: dotCount }, (_, i) => (
    <circle
      key={i}
      cx={50 + i * ((chartWidth - 100) / (dotCount - 1))}
      cy={chartHeight - 10}
      r={6}
      fill="#222"
      opacity={0.15}
    />
  ));

  return (
    <div style={{ width: chartWidth, margin: '0 auto', background: 'white', borderRadius: 16, padding: 24 }}>
      {/* Chart area */}
      <svg width={chartWidth} height={chartHeight} style={{ display: 'block', margin: '0 auto' }}>
        {/* Grid lines only, with skeleton shimmer */}
        {grid}
      </svg>
      {/* Legend */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 32, marginTop: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#222', display: 'inline-block' }} />
          <Skeleton width={110} height={16} borderRadius={6} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#3ba4c6', display: 'inline-block' }} />
          <Skeleton width={80} height={16} borderRadius={6} />
        </div>
      </div>
    </div>
  );
};

export default DiscrepancyChartLoader;