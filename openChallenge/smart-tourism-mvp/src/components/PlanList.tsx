import React from 'react';
import { ItineraryDay, Place } from '../types';
import { Clock, MapPin, ChevronRight } from 'lucide-react';

interface Props {
  itinerary: ItineraryDay[];
  onSelectPlace: (place: Place) => void;
}

export default function PlanList({ itinerary, onSelectPlace }: Props) {
  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-zinc-900 mb-6">Your Itinerary</h2>
      
      <div className="space-y-8">
        {itinerary.map((day) => (
          <div key={day.day} className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
            <div className="bg-zinc-50 px-6 py-4 border-b border-zinc-100">
              <h3 className="text-lg font-semibold text-zinc-800">Day {day.day}</h3>
            </div>
            
            <div className="divide-y divide-zinc-100">
              {day.slots.map((slot, index) => (
                <button
                  key={index}
                  onClick={() => onSelectPlace(slot.place)}
                  className="w-full text-left px-6 py-4 hover:bg-zinc-50 transition-colors flex items-start group"
                >
                  <div className="flex-shrink-0 mr-4 mt-1">
                    <div className="flex items-center text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
                      <Clock className="w-3 h-3 mr-1" />
                      {slot.time}
                    </div>
                  </div>
                  
                  <div className="flex-grow">
                    <h4 className="text-base font-medium text-zinc-900 group-hover:text-indigo-600 transition-colors">
                      {slot.place.name}
                    </h4>
                    <p className="text-sm text-zinc-500 mt-1 line-clamp-2">
                      {slot.place.description}
                    </p>
                  </div>
                  
                  <div className="flex-shrink-0 ml-4 self-center text-zinc-300 group-hover:text-indigo-400 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
