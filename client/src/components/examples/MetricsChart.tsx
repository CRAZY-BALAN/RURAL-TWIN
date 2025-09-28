import MetricsChart from '../MetricsChart';

const mockData = [
  {
    date: 'Jan',
    adarshScore: 45,
    waterSupply: 60,
    electrification: 40,
    education: 35,
    healthcare: 50
  },
  {
    date: 'Feb',
    adarshScore: 52,
    waterSupply: 65,
    electrification: 48,
    education: 42,
    healthcare: 55
  },
  {
    date: 'Mar',
    adarshScore: 58,
    waterSupply: 70,
    electrification: 55,
    education: 48,
    healthcare: 58
  },
  {
    date: 'Apr',
    adarshScore: 65,
    waterSupply: 75,
    electrification: 62,
    education: 55,
    healthcare: 62
  },
  {
    date: 'May',
    adarshScore: 72,
    waterSupply: 82,
    electrification: 68,
    education: 65,
    healthcare: 68
  },
  {
    date: 'Jun',
    adarshScore: 78,
    waterSupply: 88,
    electrification: 75,
    education: 72,
    healthcare: 75
  }
];

export default function MetricsChartExample() {
  return (
    <div className="w-full">
      <MetricsChart 
        data={mockData}
        title="Sundarpur Development Progress"
        height={300}
      />
    </div>
  );
}