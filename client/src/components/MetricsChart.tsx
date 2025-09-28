import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DataPoint {
  date: string;
  adarshScore: number;
  waterSupply: number;
  electrification: number;
  education: number;
  healthcare: number;
}

interface MetricsChartProps {
  data: DataPoint[];
  title?: string;
  height?: number;
  showLegend?: boolean;
}

export default function MetricsChart({ 
  data, 
  title = "Village Development Metrics", 
  height = 300,
  showLegend = true 
}: MetricsChartProps) {
  const formatTooltipValue = (value: number, name: string) => {
    return [`${value}%`, name];
  };

  return (
    <Card data-testid="metrics-chart">
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              tickLine={false}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              tickLine={false}
              domain={[0, 100]}
            />
            <Tooltip 
              formatter={formatTooltipValue}
              labelStyle={{ color: 'var(--foreground)' }}
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px'
              }}
            />
            {showLegend && (
              <Legend 
                wrapperStyle={{ fontSize: '12px' }}
              />
            )}
            <Line 
              type="monotone" 
              dataKey="adarshScore" 
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              name="Adarsh Score"
              dot={{ r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="waterSupply" 
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              name="Water Supply"
              dot={{ r: 3 }}
            />
            <Line 
              type="monotone" 
              dataKey="electrification" 
              stroke="hsl(var(--chart-2))"
              strokeWidth={2}
              name="Electrification"
              dot={{ r: 3 }}
            />
            <Line 
              type="monotone" 
              dataKey="education" 
              stroke="hsl(var(--chart-3))"
              strokeWidth={2}
              name="Education"
              dot={{ r: 3 }}
            />
            <Line 
              type="monotone" 
              dataKey="healthcare" 
              stroke="hsl(var(--chart-4))"
              strokeWidth={2}
              name="Healthcare"
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}