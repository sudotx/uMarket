import { useState, useMemo } from 'react';

interface ChartPoint {
  time: string;
  yesVal: number;
  noVal: number;
}

interface Outcome {
  name: string;
  color: string;
  price: number;
}

interface PriceChartProps {
  outcomes: Outcome[];
}

const generateMockChartData = (yesProbability: number): ChartPoint[] => {
  const points = 40;
  const data: ChartPoint[] = [];
  const baseVal = yesProbability;

  for (let i = 0; i < points; i++) {
    const timeVal = new Date();
    timeVal.setHours(timeVal.getHours() - (points - i));

    // Smooth wave progression
    const wave = Math.sin(i / 5) * 8 + Math.cos(i / 3) * 4;
    const noise = Math.sin(i) * 2;
    const finalYes = Math.max(5, Math.min(95, baseVal + wave + noise));

    data.push({
      time: timeVal.toISOString(),
      yesVal: Math.round(finalYes),
      noVal: Math.round(100 - finalYes),
    });
  }
  return data;
};

const PriceChart = ({ outcomes }: PriceChartProps) => {
  const prob = outcomes[0]?.price * 100 || 50;
  const chartData = useMemo(() => generateMockChartData(prob), [prob]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const width = 800;
  const height = 300;
  const padding = { top: 20, right: 20, bottom: 30, left: 40 };
  
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Scale mappings
  const xScale = (index: number) => padding.left + (index / (chartData.length - 1)) * chartWidth;
  const yScale = (val: number) => padding.top + ((100 - val) / 100) * chartHeight;

  // SVG Paths
  const yesPath = useMemo(() => {
    return chartData.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(d.yesVal)}`).join(' ');
  }, [chartData]);

  const yesAreaPath = useMemo(() => {
    return `${yesPath} L ${xScale(chartData.length - 1)} ${height - padding.bottom} L ${xScale(0)} ${height - padding.bottom} Z`;
  }, [yesPath, chartData]);

  return (
    <div className="rounded-2xl border border-white/[0.06] p-6 bg-[#101016] shadow-md font-mono relative overflow-hidden">
      
      {/* Header Info */}
      <div className="flex justify-between items-center border-b border-white/[0.04] pb-4 mb-6">
        <div className="space-y-1">
          <span className="text-[10px] text-muted uppercase tracking-wider">Market Volatility Indicator</span>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">CONSENSUS HISTORY</h3>
        </div>
        
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-emerald-500" />
            <span className="text-muted">YES:</span>
            <strong className="text-white">{Math.round(prob)}%</strong>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-red-500" />
            <span className="text-muted">NO:</span>
            <strong className="text-white">{Math.round(100 - prob)}%</strong>
          </div>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative">
        <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible select-none">
          <defs>
            <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid Lines */}
          {[25, 50, 75].map((level) => {
            const y = yScale(level);
            return (
              <g key={level}>
                <line 
                  x1={padding.left} 
                  y1={y} 
                  x2={width - padding.right} 
                  y2={y} 
                  stroke="rgba(255, 255, 255, 0.04)" 
                  strokeDasharray="4 4" 
                />
                <text 
                  x={padding.left - 10} 
                  y={y + 3} 
                  className="text-[9px] font-bold fill-muted/60 text-right"
                  textAnchor="end"
                >
                  {level}%
                </text>
              </g>
            );
          })}

          {/* Area under curve */}
          <path d={yesAreaPath} fill="url(#chart-area-grad)" />

          {/* Lines */}
          <path d={yesPath} fill="none" stroke="#10B981" strokeWidth={2.5} strokeLinecap="round" />

          {/* Interactive Mouse Overlays */}
          {chartData.map((_, i) => (
            <rect
              key={i}
              x={xScale(i) - chartWidth / chartData.length / 2}
              y={padding.top}
              width={chartWidth / chartData.length}
              height={chartHeight}
              fill="transparent"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="cursor-crosshair"
            />
          ))}

          {/* Hover Pointer Visuals */}
          {hoveredIndex !== null && (
            <g>
              <line 
                x1={xScale(hoveredIndex)} 
                y1={padding.top} 
                x2={xScale(hoveredIndex)} 
                y2={height - padding.bottom} 
                stroke="rgba(255, 255, 255, 0.15)" 
                strokeDasharray="2 2" 
              />
              <circle 
                cx={xScale(hoveredIndex)} 
                cy={yScale(chartData[hoveredIndex].yesVal)} 
                r={5.5} 
                fill="#10B981" 
                stroke="#0a0a0e" 
                strokeWidth={1.5} 
              />
            </g>
          )}
        </svg>

        {/* Floating Tooltip */}
        {hoveredIndex !== null && (
          <div
            className="absolute bg-[#0a0a0e]/95 border border-white/[0.08] rounded-xl p-3.5 pointer-events-none z-30 min-w-[150px] shadow-lg"
            style={{
              left: `${(xScale(hoveredIndex) / width) * 100}%`,
              top: 10,
              transform: 'translateX(-50%)',
            }}
          >
            <div className="text-[9px] font-bold text-muted border-b border-white/[0.05] pb-1.5 mb-1.5 flex justify-between uppercase">
              <span>Timeline Slot</span>
              <span>{new Date(chartData[hoveredIndex].time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-emerald-400 font-semibold">YES odds:</span>
                <span className="font-bold text-white">{chartData[hoveredIndex].yesVal}%</span>
              </div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-red-400 font-semibold">NO odds:</span>
                <span className="font-bold text-white">{chartData[hoveredIndex].noVal}%</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Axes */}
      <div className="flex justify-between mt-3 text-[10px] text-muted border-t border-white/[0.04] pt-3 font-mono">
        <span>{new Date(chartData[0]?.time).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit' })}</span>
        <span>AGGREGATED ORACLE EVIDENCE NODES</span>
        <span>{new Date(chartData[chartData.length - 1]?.time).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit' })}</span>
      </div>

    </div>
  );
};

export default PriceChart;
