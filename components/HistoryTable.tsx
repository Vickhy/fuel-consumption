
import React from 'react';
import { FillUpEntry } from '../types';

interface HistoryTableProps {
  entries: FillUpEntry[];
}

const HistoryTable: React.FC<HistoryTableProps> = ({ entries }) => {
  if (entries.length === 0) {
    return (
      <div className="bg-slate-800 p-6 rounded-xl shadow-2xl mt-8">
        <h2 className="text-2xl font-bold text-white mb-4">Fill-Up History</h2>
        <p className="text-slate-400 text-center py-8">No entries yet. Add your first fill-up to get started!</p>
      </div>
    );
  }

  const reversedEntries = [...entries].reverse();

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-2xl mt-8">
      <h2 className="text-2xl font-bold text-white mb-4">Fill-Up History</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-400">
          <thead className="text-xs text-slate-300 uppercase bg-slate-700/50">
            <tr>
              <th scope="col" className="px-4 py-3">Date</th>
              <th scope="col" className="px-4 py-3">Odometer (km)</th>
              <th scope="col" className="px-4 py-3">Distance (km)</th>
              <th scope="col" className="px-4 py-3">Liters</th>
              <th scope="col" className="px-4 py-3">Cost</th>
              <th scope="col" className="px-4 py-3">L/100km</th>
            </tr>
          </thead>
          <tbody>
            {reversedEntries.map((entry, index) => (
              <tr key={entry.id} className="border-b border-slate-700 hover:bg-slate-700/30">
                <td className="px-4 py-4 font-medium text-white whitespace-nowrap">{new Date(entry.date).toLocaleDateString()}</td>
                <td className="px-4 py-4">{entry.odometer.toLocaleString()}</td>
                <td className="px-4 py-4">{entry.distance ? entry.distance.toFixed(1) : '-'}</td>
                <td className="px-4 py-4">{entry.liters.toFixed(2)}</td>
                <td className="px-4 py-4">${entry.totalCost.toFixed(2)}</td>
                <td className="px-4 py-4 font-bold text-sky-400">{entry.consumption ? entry.consumption.toFixed(2) : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistoryTable;
