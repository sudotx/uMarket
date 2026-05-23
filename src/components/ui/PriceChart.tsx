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
    <div className="glass rounded-3xl p-5 shadow-elevated relative z-10 border border-white/[0.06]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        {/* Outcome Legend */}
        <div className="flex items-center gap-2 flex-wrap">
          {outcomes.map((outcome) => (
            <div key={outcome.name} className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.06] px-3 py-1.5 rounded-full">
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: outcome.color,
                  boxShadow: `0 0 8px ${outcome.color}`,
                }}
              />
              <span className="text-sm font-semibold text-secondary">{outcome.name}</span>
              <span className="text-sm font-bold font-mono" style={{ color: outcome.color }}>
                {Math.round(outcome.price * 100)}%
              </span>
            </div>
          ))}
        </div>

        {/* Time Range Selector — pill tabs */}
        <div className="flex items-center gap-1 p-1 rounded-full self-start sm:self-auto" style={{ background: 'rgba(8,0,18,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
          {timeRanges.map((range) => (
            <button
              key={range}
              onClick={() => handleTimeRangeClick(range)}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 ${
                activeRange === range
                  ? 'text-white'
                  : 'text-muted hover:text-secondary hover:bg-white/[0.04]'
              }`}
              style={activeRange === range ? { background: 'linear-gradient(135deg, #7C3AED, #FF2E93)' } : {}}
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
                    stroke="rgba(255, 255, 255, 0.05)"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={width - padding.right + 12}
                    y={y + 4}
                    className="text-[10px] font-medium fill-muted"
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
              fillOpacity={0.06}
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
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth={1.5}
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
                    stroke="#030712"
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
            className="absolute glass-dark rounded-2xl shadow-elevated border border-white/10 p-3 pointer-events-none z-20 min-w-[160px] backdrop-blur-xl"
            style={{
              left: `${(xScale(hoveredPoint) / width) * 100}%`,
              top: -10,
              transform: 'translateX(-50%)',
            }}
          >
            <div className="text-[10px] font-semibold text-muted mb-1.5 pb-1.5 border-b border-white/5">
              {new Date(chartData[hoveredPoint].time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="space-y-1.5">
              {outcomes.map((outcome) => (
                <div key={outcome.name} className="flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: outcome.color }}
                    />
                    <span className="text-muted font-medium">{outcome.name}</span>
                  </div>
                  <span className="font-bold" style={{ color: outcome.color }}>
                    {Math.round(chartData[hoveredPoint].values[outcome.name] || 0)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Time Labels */}
      <div className="flex justify-between mt-2.5 px-2 text-xs font-semibold text-muted">
        <span>{new Date(chartData[0]?.time).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
        <span>{new Date(chartData[chartData.length - 1]?.time).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
      </div>
    </div>
  );
};

export default PriceChart;
