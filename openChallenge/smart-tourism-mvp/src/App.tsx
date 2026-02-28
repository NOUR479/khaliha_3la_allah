/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import AuthScreen from './components/AuthScreen';
import ProfileForm from './components/ProfileForm';
import PlanList from './components/PlanList';
import PlaceDetail from './components/PlaceDetail';
import { UserProfile, ItineraryDay, Place } from './types';
import { generateItinerary } from './services/ai';

type Screen = 'auth' | 'profile' | 'plan' | 'detail';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('auth');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setCurrentScreen('profile');
  };

  const handleGeneratePlan = async (newProfile: UserProfile) => {
    setLoading(true);
    setProfile(newProfile);
    try {
      const plan = await generateItinerary(newProfile);
      setItinerary(plan);
      setCurrentScreen('plan');
    } catch (error) {
      console.error('Failed to generate plan', error);
      alert('Failed to generate plan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlace = (place: Place) => {
    setSelectedPlace(place);
    setCurrentScreen('detail');
  };

  const handleBackToPlan = () => {
    setCurrentScreen('plan');
    setSelectedPlace(null);
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      <div className="max-w-md mx-auto pt-8 pb-24 px-4 sm:px-0">
        {currentScreen === 'auth' && (
          <AuthScreen onLogin={handleLogin} />
        )}
        
        {currentScreen === 'profile' && (
          <ProfileForm onGenerate={handleGeneratePlan} loading={loading} />
        )}
        
        {currentScreen === 'plan' && (
          <PlanList itinerary={itinerary} onSelectPlace={handleSelectPlace} />
        )}
        
        {currentScreen === 'detail' && selectedPlace && (
          <PlaceDetail place={selectedPlace} profile={profile} onBack={handleBackToPlan} />
        )}
      </div>
    </div>
  );
}

