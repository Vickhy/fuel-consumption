
import React, { useState, useEffect } from 'react';
import { FillUpEntry } from '../types';

interface FillUpFormProps {
  onAddEntry: (entry: Omit<FillUpEntry, 'id' | 'consumption' | 'distance'>) => void;
  lastOdometer: number;
}

const FillUpForm: React.FC<FillUpFormProps> = ({ onAddEntry, lastOdometer }) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [odometer, setOdometer] = useState('');
  const [liters, setLiters] = useState('');
  const [pricePerLiter, setPricePerLiter] = useState('');
  const [totalCost, setTotalCost] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (liters && pricePerLiter) {
      const calculatedCost = (parseFloat(liters) * parseFloat(pricePerLiter)).toFixed(2);
      setTotalCost(calculatedCost);
    } else {
      setTotalCost('');
    }
  }, [liters, pricePerLiter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const odometerVal = parseFloat(odometer);
    const litersVal = parseFloat(liters);
    const pricePerLiterVal = parseFloat(pricePerLiter);

    if (!date || !odometerVal || !litersVal || !pricePerLiterVal) {
      setError('All fields are required.');
      return;
    }

    if (odometerVal <= lastOdometer) {
      setError(`Odometer must be greater than the last reading of ${lastOdometer} km.`);
      return;
    }

    onAddEntry({
      date,
      odometer: odometerVal,
      liters: litersVal,
      pricePerLiter: pricePerLiterVal,
      totalCost: parseFloat(totalCost),
    });

    // Reset form
    setOdometer('');
    setLiters('');
    setPricePerLiter('');
    setError('');
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-4">Log New Fill-Up</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-slate-400">Date</label>
          <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm p-2 focus:ring-brand-blue focus:border-brand-blue"/>
        </div>
        <div>
          <label htmlFor="odometer" className="block text-sm font-medium text-slate-400">Odometer (km)</label>
          <input type="number" id="odometer" value={odometer} onChange={(e) => setOdometer(e.target.value)} placeholder={`e.g., > ${lastOdometer}`} min={lastOdometer + 1} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm p-2 focus:ring-brand-blue focus:border-brand-blue"/>
        </div>
        <div>
          <label htmlFor="liters" className="block text-sm font-medium text-slate-400">Petrol (Liters)</label>
          <input type="number" id="liters" value={liters} onChange={(e) => setLiters(e.target.value)} placeholder="e.g., 40.5" className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm p-2 focus:ring-brand-blue focus:border-brand-blue"/>
        </div>
        <div>
          <label htmlFor="pricePerLiter" className="block text-sm font-medium text-slate-400">Price / Liter</label>
          <input type="number" id="pricePerLiter" value={pricePerLiter} onChange={(e) => setPricePerLiter(e.target.value)} placeholder="e.g., 1.85" className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm p-2 focus:ring-brand-blue focus:border-brand-blue"/>
        </div>
        <div>
          <label htmlFor="totalCost" className="block text-sm font-medium text-slate-400">Total Cost</label>
          <input type="text" id="totalCost" value={totalCost ? `$${totalCost}` : ''} readOnly className="mt-1 block w-full bg-slate-900 border-slate-700 rounded-md shadow-sm p-2 cursor-not-allowed"/>
        </div>
        {error && <p className="text-sm text-brand-red">{error}</p>}
        <button type="submit" className="w-full bg-brand-blue hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors shadow-lg">
          Add Entry
        </button>
      </form>
    </div>
  );
};

export default FillUpForm;
