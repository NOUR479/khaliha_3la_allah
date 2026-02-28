import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Leaf, Plane, Wallet, Calendar, MapPin } from 'lucide-react';

interface Props {
  onGenerate: (profile: UserProfile) => void;
  loading: boolean;
}

export default function ProfileForm({ onGenerate, loading }: Props) {
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState('Medium');
  const [eco, setEco] = useState(true);
  const [region, setRegion] = useState('Any');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({
      days,
      budget,
      eco,
      region,
      interests: ['Culture', 'History'],
      transport: 'Public'
    });
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-sm border border-zinc-100 p-6">
      <h2 className="text-2xl font-bold text-zinc-900 mb-6">Smart Planner</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="flex items-center text-sm font-medium text-zinc-700 mb-2">
            <MapPin className="w-4 h-4 mr-2 text-indigo-500" />
            Région (Region)
          </label>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full px-4 py-2 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
          >
            <option value="Any">Toute la Tunisie (Optimisé par jour)</option>
            <option value="Tunis">Tunis (Médina, Bardo)</option>
            <option value="Carthage">Carthage</option>
            <option value="Sidi Bou Said">Sidi Bou Said</option>
            <option value="La Marsa">La Marsa</option>
            <option value="Gammarth">Gammarth</option>
            <option value="Sousse">Sousse</option>
            <option value="Kairouan">Kairouan</option>
            <option value="El Jem">El Jem</option>
            <option value="Djerba">Djerba</option>
            <option value="Tozeur">Tozeur</option>
          </select>
        </div>

        <div>
          <label className="flex items-center text-sm font-medium text-zinc-700 mb-2">
            <Calendar className="w-4 h-4 mr-2 text-indigo-500" />
            How many days?
          </label>
          <input
            type="number"
            min="1"
            max="14"
            value={days}
            onChange={(e) => setDays(parseInt(e.target.value) || 1)}
            className="w-full px-4 py-2 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>

        <div>
          <label className="flex items-center text-sm font-medium text-zinc-700 mb-2">
            <Wallet className="w-4 h-4 mr-2 text-indigo-500" />
            Budget
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full px-4 py-2 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl border border-zinc-100">
          <div className="flex items-center">
            <Leaf className="w-5 h-5 mr-3 text-emerald-500" />
            <div>
              <p className="text-sm font-medium text-zinc-900">Eco-friendly</p>
              <p className="text-xs text-zinc-500">Prioritize green transport</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={eco}
              onChange={(e) => setEco(e.target.checked)}
            />
            <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors flex items-center justify-center disabled:opacity-70"
        >
          {loading ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Plan...
            </span>
          ) : (
            <span className="flex items-center">
              <Plane className="w-5 h-5 mr-2" />
              Generate Itinerary
            </span>
          )}
        </button>
      </form>
    </div>
  );
}
