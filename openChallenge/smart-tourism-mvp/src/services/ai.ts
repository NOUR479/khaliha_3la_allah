import { GoogleGenAI, Modality } from '@google/genai';
import { UserProfile, ItineraryDay, Place } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Define region proximity for smarter planning
const REGION_ZONES: Record<string, string[]> = {
  'Tunis': ['Tunis', 'Carthage', 'La Goulette'],
  'Carthage': ['Carthage', 'Sidi Bou Said', 'La Marsa', 'Gammarth', 'La Goulette', 'Tunis'],
  'Sidi Bou Said': ['Sidi Bou Said', 'Carthage', 'La Marsa', 'Gammarth', 'La Goulette'],
  'La Marsa': ['La Marsa', 'Sidi Bou Said', 'Carthage', 'Gammarth', 'La Soukra'],
  'Gammarth': ['Gammarth', 'La Marsa', 'Sidi Bou Said', 'Carthage', 'La Soukra'],
  'El Jem': ['El Jem'],
  'La Goulette': ['La Goulette', 'Carthage', 'Tunis'],
  'La Soukra': ['La Soukra', 'La Marsa', 'Gammarth']
};

export async function generateItinerary(profile: UserProfile): Promise<ItineraryDay[]> {
  // Save user details to DB
  try {
    await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Tourist', // In a real app, this would come from auth
        email: `tourist_${Date.now()}@example.com`,
        budget_preference: profile.budget
      })
    });
  } catch (e) {
    console.error('Failed to save user', e);
  }

  // Fetch places from our MySQL backend, pre-filtered by budget and region if specified
  const queryParams = new URLSearchParams();
  queryParams.append('budget', profile.budget);
  if (profile.region !== 'Any') {
    queryParams.append('region', profile.region);
  }
  
  const response = await fetch(`/api/places?${queryParams.toString()}`);
  let availablePlaces: Place[] = await response.json();
  
  // If we don't have enough places for the requested budget, fetch all and fallback
  if (availablePlaces.length < 4) {
    const allResponse = await fetch('/api/places');
    const allPlaces: Place[] = await allResponse.json();
    availablePlaces = [...availablePlaces, ...allPlaces.filter(p => p.budgetLevel === 'Medium' && p.budgetLevel !== profile.budget)];
  }

  const usedIds = new Set<string>();
  
  // Helper to get an unused place, with a fallback if all are used
  const getUnusedPlace = (pool: Place[], fallbackPool: Place[]): Place => {
    let place = pool.find(p => !usedIds.has(p.id));
    if (!place) place = fallbackPool.find(p => !usedIds.has(p.id));
    if (!place) place = pool[0]; // Absolute fallback (will duplicate if everything is exhausted)
    if (place) usedIds.add(place.id);
    return place;
  };

  const itinerary: ItineraryDay[] = [];
  
  // Get unique regions available in our filtered set
  const uniqueRegions = Array.from(new Set(availablePlaces.map(p => p.region)));
  
  for (let i = 1; i <= profile.days; i++) {
    // Pick a primary region for this specific day
    const dayRegion = profile.region !== 'Any' ? profile.region : uniqueRegions[(i - 1) % uniqueRegions.length];
    
    // Get places for this day's region AND closer regions
    const allowedRegions = REGION_ZONES[dayRegion] || [dayRegion];
    let dayPlaces = availablePlaces.filter(p => allowedRegions.includes(p.region));
    
    if (dayPlaces.length === 0) dayPlaces = availablePlaces; // absolute fallback

    const activities = dayPlaces.filter(p => p.category === 'Activity');
    const foods = dayPlaces.filter(p => p.category === 'Food');
    
    // Fallback pools
    const allActivities = availablePlaces.filter(p => p.category === 'Activity');
    const allFoods = availablePlaces.filter(p => p.category === 'Food');

    const slots = [];
    
    // Morning Activity
    slots.push({ time: '09:00 AM', place: getUnusedPlace(activities, allActivities) });
    
    // Lunch
    slots.push({ time: '12:30 PM', place: getUnusedPlace(foods, allFoods) });
    
    // Afternoon Activity
    slots.push({ time: '03:00 PM', place: getUnusedPlace(activities, allActivities) });
    
    // Dinner
    slots.push({ time: '07:30 PM', place: getUnusedPlace(foods, allFoods) });

    itinerary.push({ day: i, slots });
  }
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  return itinerary;
}

export async function askGuide(placeName: string, question: string, profile: UserProfile | null): Promise<string> {
  try {
    const context = profile 
      ? `\n\nContext: The tourist has a ${profile.budget} budget, prefers ${profile.eco ? 'eco-friendly' : 'standard'} transport, and is staying for ${profile.days} days. Tailor your advice to this profile if relevant.` 
      : '';
      
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an expert AI tour guide for ${placeName} in Tunisia. Answer the following question from a tourist concisely and engagingly: ${question}${context}`,
    });
    return response.text || 'Sorry, I could not generate an answer.';
  } catch (error) {
    console.error('Error asking guide:', error);
    return 'Sorry, there was an error connecting to the AI guide.';
  }
}

export async function generateTTS(text: string): Promise<string | null> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return `data:audio/pcm;rate=24000;base64,${base64Audio}`;
    }
    return null;
  } catch (error) {
    console.error('Error generating TTS:', error);
    return null;
  }
}
