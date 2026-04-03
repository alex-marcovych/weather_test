import { WeatherCard } from '@/components/WeatherCard';
import { SearchCity } from '@/components/SearchCity';
import { HistoryTable } from '@/components/HistoryTable';

export default function HomePage() {
  return (
      <main className="min-h-screen bg-muted/30">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 md:px-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Weather App</h1>
          </div>

          <SearchCity />
          <WeatherCard />
          <HistoryTable />
        </div>
      </main>
  );
}
