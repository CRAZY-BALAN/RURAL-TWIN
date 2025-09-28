import VillageCard from '../VillageCard';

export default function VillageCardExample() {
  return (
    <div className="max-w-sm">
      <VillageCard
        id="1"
        name="Sundarpur"
        district="Lucknow"
        block="Sarojininagar"
        population={2450}
        adarshScore={85}
        trend="up"
        lastUpdated="2 hours ago"
        verificationStatus="verified"
        metrics={{
          waterSupply: 95,
          electrification: 88,
          education: 92,
          healthcare: 76,
          roadConnectivity: 84,
          employment: 71
        }}
        onViewDetails={(id) => console.log('View details for village:', id)}
      />
    </div>
  );
}