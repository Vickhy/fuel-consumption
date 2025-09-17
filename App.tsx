
import React, { useMemo } from 'react';
import { FillUpEntry } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import FillUpForm from './components/FillUpForm';
import HistoryTable from './components/HistoryTable';
import ConsumptionChart from './components/ConsumptionChart';
import StatCard from './components/StatCard';
import { FuelPumpIcon, GaugeIcon, ChartBarIcon, CalendarIcon, RoadIcon } from './components/icons';

// Sample data for first-time users
const getInitialData = (): FillUpEntry[] => {
    return [
        { id: '1', date: '2023-10-01', odometer: 50000, liters: 40.0, pricePerLiter: 1.80, totalCost: 72.00 },
        { id: '2', date: '2023-10-15', odometer: 50550, liters: 42.5, pricePerLiter: 1.82, totalCost: 77.35, distance: 550, consumption: 7.72 },
        { id: '3', date: '2023-10-30', odometer: 51120, liters: 41.8, pricePerLiter: 1.85, totalCost: 77.33, distance: 570, consumption: 7.33 },
        { id: '4', date: '2023-11-14', odometer: 51700, liters: 43.1, pricePerLiter: 1.79, totalCost: 77.15, distance: 580, consumption: 7.43 },
    ];
};

const App: React.FC = () => {
  const [entries, setEntries] = useLocalStorage<FillUpEntry[]>('petrol-entries', getInitialData());

  const handleAddEntry = (newEntryData: Omit<FillUpEntry, 'id' | 'consumption' | 'distance'>) => {
    const lastEntry = entries.length > 0 ? entries[entries.length - 1] : null;
    let distance: number | undefined;
    let consumption: number | undefined;

    if (lastEntry) {
      distance = newEntryData.odometer - lastEntry.odometer;
      if (distance > 0) {
        consumption = (newEntryData.liters / distance) * 100;
      }
    }

    const newEntry: FillUpEntry = {
      ...newEntryData,
      id: new Date().getTime().toString(),
      distance,
      consumption,
    };
    
    // Maintain sorted order by odometer
    const updatedEntries = [...entries, newEntry].sort((a,b) => a.odometer - b.odometer);
    setEntries(updatedEntries);
  };

  const stats = useMemo(() => {
    const consumptionEntries = entries.filter(e => e.consumption != null && e.consumption > 0);
    if (consumptionEntries.length === 0) {
      return { avgConsumption: 'N/A', lastConsumption: 'N/A', totalSpent: '$0.00' };
    }
    const totalConsumption = consumptionEntries.reduce((sum, e) => sum + e.consumption!, 0);
    const avgConsumption = (totalConsumption / consumptionEntries.length).toFixed(2);
    const lastConsumption = consumptionEntries[consumptionEntries.length - 1].consumption!.toFixed(2);
    const totalSpent = entries.reduce((sum, e) => sum + e.totalCost, 0).toFixed(2);
    return { avgConsumption, lastConsumption, totalSpent };
  }, [entries]);

  const lastOdometer = useMemo(() => {
    if (entries.length === 0) return 0;
    return entries[entries.length - 1].odometer;
  }, [entries]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <div className="flex items-center justify-center gap-4">
            <FuelPumpIcon className="w-12 h-12 text-brand-blue" />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Petrol Consumption Tracker
            </h1>
          </div>
          <p className="mt-2 text-lg text-slate-400">Monitor your fuel efficiency and costs with ease.</p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 flex flex-col gap-8">
            <FillUpForm onAddEntry={handleAddEntry} lastOdometer={lastOdometer} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
               <StatCard title="Avg. Consumption" value={`${stats.avgConsumption} L/100km`} icon={<ChartBarIcon className="w-6 h-6 text-sky-300"/>} />
               <StatCard title="Last Consumption" value={`${stats.lastConsumption} L/100km`} icon={<GaugeIcon className="w-6 h-6 text-green-300"/>} />
               <StatCard title="Total Spent" value={`$${stats.totalSpent}`} icon={<RoadIcon className="w-6 h-6 text-amber-300"/>} />
               <StatCard title="Total Fill-ups" value={entries.length.toString()} icon={<CalendarIcon className="w-6 h-6 text-indigo-300"/>} />
            </div>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-8">
            <ConsumptionChart data={entries} />
            <HistoryTable entries={entries} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
