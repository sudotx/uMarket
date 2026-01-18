import { useState } from 'react';

interface ChartData {
  time: string;
  values: { [key: string]: number };
}

interface Outcome {
  name: string;
  color: string;
  price: number;
}

interface PriceChartProps {
  outcomes: Outcome[];
  data?: ChartData[];
  timeRange?: string;
  onTimeRangeChange?: (range: string) => void;
}

const timeRanges = ['1H', '3H', '24H', '7D', 'ALL'];

// Generate mock chart data
const generateMockData = (outcomes: Outcome[]): ChartData[] => {
  const points = 50;
  const data: ChartData[] = [];

  for (let i = 0; i < points; i++) {
    const values: { [key: string]: number } = {};
    outcomes.forEach((outcome) => {
      const baseValue = outcome.price * 100;
      const variation = Math.sin(i / 5) * 15 + Math.random() * 10 - 5;
      values[outcome.name] = Math.max(10, Math.min(90, baseValue + variation));
    });

    const date = new Date();
    date.setHours(date.getHours() - (points - i));
    data.push({
      time: date.toISOString(),
      values,
    });
  }

  return data;
};

const PriceChart = ({ outcomes, data, timeRange = '24H', onTimeRangeChange }: PriceChartProps) => {
  const [activeRange, setActiveRange] = useState(timeRange);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const chartData = data || generateMockData(outcomes);
  const width = 800;
  const height = 250;
  const padding = { top: 20, right: 60, bottom: 30, left: 10 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Calculate min and max values
  let minValue = 100;
  let maxValue = 0;
  chartData.forEach((point) => {
    Object.values(point.values).forEach((value) => {
      minValue = Math.min(minValue, value);
      maxValue = Math.max(maxValue, value);
    });
  });
  minValue = Math.max(0, minValue - 10);
  maxValue = Math.min(100, maxValue + 10);

  // Scale functions
  const xScale = (index: number) => padding.left + (index / (chartData.length - 1)) * chartWidth;
  const yScale = (value: number) =>
    padding.top + ((maxValue - value) / (maxValue - minValue)) * chartHeight;

  // Generate path for each outcome
  const generatePath = (outcomeName: string) => {
    return chartData
      .map((point, index) => {
        const x = xScale(index);
        const y = yScale(point.values[outcomeName] || 50);
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');
  };

  // Generate area path
  const generateAreaPath = (outcomeName: string) => {
    const linePath = generatePath(outcomeName);
    const lastX = xScale(chartData.length - 1);
    const firstX = xScale(0);
    return `${linePath} L ${lastX} ${height - padding.bottom} L ${firstX} ${height - padding.bottom} Z`;
  };

  const handleTimeRangeClick = (range: string) => {
    setActiveRange(range);
    onTimeRangeChange?.(range);
  };

  return (
    <div className="bg-white rounded-2xl border border-border p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        {/* Outcome Legend */}
        <div className="flex items-center gap-4">
          {outcomes.map((outcome) => (
            <div key={outcome.name} className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: outcome.color }}
                />
                <span className="text-sm font-medium text-secondary">{outcome.name}</span>
              </div>
              <span className="text-sm font-bold" style={{ color: outcome.color }}>
                {Math.round(outcome.price * 100)}%
              </span>
            </div>
          ))}
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center gap-1 bg-surface-alt rounded-lg p-1">
          {timeRanges.map((range) => (
            <button
              key={range}
              onClick={() => handleTimeRangeClick(range)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                activeRange === range
                  ? 'bg-white text-secondary shadow-soft'
                  : 'text-muted hover:text-secondary'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="relative">
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="xMidYMid meet"
          className="overflow-visible"
          onMouseLeave={() => setHoveredPoint(null)}
        >
          {/* Grid Lines */}
          {[0, 25, 50, 75, 100].map((value) => {
            const y = yScale(value);
            if (y >= padding.top && y <= height - padding.bottom) {
              return (
                <g key={value}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={width - padding.right}
                    y2={y}
                    stroke="#E5E7EB"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={width - padding.right + 8}
                    y={y + 4}
                    className="text-xs fill-muted"
                  >
                    {value}%
                  </text>
                </g>
              );
            }
            return null;
          })}

          {/* Areas */}
          {outcomes.map((outcome) => (
            <path
              key={`area-${outcome.name}`}
              d={generateAreaPath(outcome.name)}
              fill={outcome.color}
              fillOpacity={0.1}
            />
          ))}

          {/* Lines */}
          {outcomes.map((outcome) => (
            <path
              key={`line-${outcome.name}`}
              d={generatePath(outcome.name)}
              fill="none"
              stroke={outcome.color}
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Hover Detection Areas */}
          {chartData.map((_, index) => (
            <rect
              key={index}
              x={xScale(index) - chartWidth / chartData.length / 2}
              y={padding.top}
              width={chartWidth / chartData.length}
              height={chartHeight}
              fill="transparent"
              onMouseEnter={() => setHoveredPoint(index)}
            />
          ))}

          {/* Hover Line and Points */}
          {hoveredPoint !== null && (
            <>
              <line
                x1={xScale(hoveredPoint)}
                y1={padding.top}
                x2={xScale(hoveredPoint)}
                y2={height - padding.bottom}
                stroke="#9CA3AF"
                strokeWidth={1}
                strokeDasharray="4 4"
              />
              {outcomes.map((outcome) => {
                const y = yScale(chartData[hoveredPoint].values[outcome.name] || 50);
                return (
                  <circle
                    key={outcome.name}
                    cx={xScale(hoveredPoint)}
                    cy={y}
                    r={6}
                    fill={outcome.color}
                    stroke="white"
                    strokeWidth={2}
                  />
                );
              })}
            </>
          )}

          {/* Current Value Dots */}
          {outcomes.map((outcome) => {
            const lastIndex = chartData.length - 1;
            const y = yScale(chartData[lastIndex].values[outcome.name] || 50);
            return (
              <circle
                key={`dot-${outcome.name}`}
                cx={xScale(lastIndex)}
                cy={y}
                r={4}
                fill={outcome.color}
              />
            );
          })}
        </svg>

        {/* Hover Tooltip */}
        {hoveredPoint !== null && (
          <div
            className="absolute bg-white rounded-lg shadow-elevated border border-border p-2 pointer-events-none z-10"
            style={{
              left: `${(xScale(hoveredPoint) / width) * 100}%`,
              top: 0,
              transform: 'translateX(-50%)',
            }}
          >
            <div className="text-xs text-muted mb-1">
              {new Date(chartData[hoveredPoint].time).toLocaleString()}
            </div>
            {outcomes.map((outcome) => (
              <div key={outcome.name} className="flex items-center gap-2 text-xs">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: outcome.color }}
                />
                <span className="text-muted">{outcome.name}:</span>
                <span className="font-medium" style={{ color: outcome.color }}>
                  {Math.round(chartData[hoveredPoint].values[outcome.name] || 0)}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Time Labels */}
      <div className="flex justify-between mt-2 px-2 text-xs text-muted">
        <span>{new Date(chartData[0]?.time).toLocaleDateString()}</span>
        <span>{new Date(chartData[chartData.length - 1]?.time).toLocaleDateString()}</span>
      </div>
    </div>
  );
};

export default PriceChart;
