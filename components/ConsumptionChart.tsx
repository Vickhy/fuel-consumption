
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FillUpEntry } from '../types';

interface ConsumptionChartProps {
  data: FillUpEntry[];
}

const ConsumptionChart: React.FC<ConsumptionChartProps> = ({ data }) => {
  const chartData = data
    .filter(entry => entry.consumption != null)
    .map(entry => ({
      date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      'L/100km': entry.consumption?.toFixed(2),
    }));

  if (chartData.length < 2) {
    return (
      <div className="bg-slate-800 p-6 rounded-xl shadow-2xl h-96 flex items-center justify-center">
        <div className="text-center text-slate-400">
          <p className="text-lg">Not enough data to display chart.</p>
          <p>Log at least two fill-ups to see your consumption trend.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-4">Consumption Trend</h2>
      <div className="w-full h-80">
        <ResponsiveContainer>
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" domain={['dataMin - 1', 'dataMax + 1']} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                borderColor: '#4b5563',
                borderRadius: '0.5rem',
              }}
              labelStyle={{ color: '#d1d5db' }}
            />
            <Legend wrapperStyle={{ color: '#d1d5db' }} />
            <Line type="monotone" dataKey="L/100km" stroke="#38bdf8" strokeWidth={2} activeDot={{ r: 8 }} dot={{fill: '#0ea5e9'}}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ConsumptionChart;
